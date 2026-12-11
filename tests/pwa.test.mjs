import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {projectRoot} from '../scripts/runtime-files.mjs';

async function harness({offline = false, failFile = ''} = {}) {
  const scope = 'https://school.example/english-dream/';
  const handlers = new Map(), stores = new Map();
  let context, skipped = false, claimed = false;
  const key = input => typeof input === 'string' ? input : input.url;
  async function network(input) {
    const url = new URL(key(input));
    if (offline || url.pathname.endsWith(failFile || '__never__')) throw Error('Network unavailable');
    const relative = url.pathname.slice(new URL(scope).pathname.length) || 'index.html';
    try { return new Response(await readFile(path.join(projectRoot, relative))); }
    catch { return new Response('Not found', {status: 404}); }
  }
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name);
      return {
        async match(input) { return store.get(key(input))?.clone(); },
        async put(input, response) { store.set(key(input), response.clone()); },
        async addAll(inputs) {
          for (const input of inputs) {
            const response = await network(input);
            if (!response.ok) throw Error('Incomplete precache');
            store.set(key(input), response);
          }
        }
      };
    },
    async keys() { return [...stores.keys()]; },
    async delete(name) { return stores.delete(name); }
  };
  const manifest = await readFile(path.join(projectRoot, 'precache-manifest.js'), 'utf8');
  const self = {
    registration: {scope},
    addEventListener(type, handler) { handlers.set(type, handler); },
    clients: {async claim() {claimed = true;}},
    async skipWaiting() {skipped = true;}
  };
  context = vm.createContext({self, caches, Request, Response, URL, fetch: network, importScripts() {vm.runInContext(manifest, context);}});
  vm.runInContext(await readFile(path.join(projectRoot, 'service-worker.js'), 'utf8'), context);
  async function dispatch(type, properties = {}) {
    const promises = [];
    let response;
    handlers.get(type)({...properties, waitUntil(promise) {promises.push(promise);}, respondWith(promise) {response = promise;}});
    await Promise.all(promises);
    return response;
  }
  return {self, scope, stores, caches, dispatch, setOffline(value) {offline = value;}, get skipped() {return skipped;}, get claimed() {return claimed;}};
}

test('cached home, course text and 3D material work offline at a GitHub project path', async () => {
  const h = await harness();
  await h.dispatch('install');
  h.setOffline(true);
  for (const file of ['index.html', 'source-text.json', 'vendor/three.module.js', 'assets/daylight.hdr']) {
    const response = await h.dispatch('fetch', {request: {url: new URL(file, h.scope).href, method: 'GET'}});
    assert.equal(response.status, 200);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(path.join(projectRoot, file)));
  }
  const home = await h.dispatch('fetch', {request: {url: h.scope, method: 'GET', mode: 'navigate'}});
  assert.match(await home.text(), /<title>I Have a Dream/);
});

test('external video, another project path and POST requests bypass the cache', async () => {
  const h = await harness();
  for (const request of [
    {url: 'https://www.youtube-nocookie.com/embed/uaMA80xGsDc', method: 'GET'},
    {url: 'https://school.example/another-project/index.html', method: 'GET'},
    {url: `${h.scope}source-text.json`, method: 'POST'}
  ]) assert.equal(await h.dispatch('fetch', {request}), undefined);
});

test('offline installation succeeds when GitHub Pages does not serve its publishing marker', async () => {
  const h = await harness({failFile: '.nojekyll'});
  await h.dispatch('install');
  let status;
  await h.dispatch('message', {data: {type: 'OFFLINE_STATUS'}, ports: [{postMessage(value) {status = value;}}]});
  assert.ok(status.total > 0);
  assert.equal(status.cached, status.total);
});

test('unknown offline navigation shows the recovery page', async () => {
  const h = await harness();
  await h.dispatch('install');
  h.setOffline(true);
  const response = await h.dispatch('fetch', {request: {url: `${h.scope}missing-page`, method: 'GET', mode: 'navigate'}});
  assert.match(await response.text(), /回到教材首頁/);
});

test('a failed update keeps the previous lesson cache and removes partial data', async () => {
  const h = await harness({failFile: 'source-text.json'});
  const previous = 'dream-1963:/english-dream/:previous';
  await h.caches.open(previous);
  await assert.rejects(h.dispatch('install'), /Network unavailable/);
  assert.deepEqual(await h.caches.keys(), [previous]);
});

test('activation cleans only this project and an update needs an explicit message', async () => {
  const h = await harness();
  await h.caches.open('dream-1963:/english-dream/:previous');
  await h.caches.open('dream-1963:/another-project/:keep');
  await h.dispatch('install');
  assert.equal(h.skipped, false);
  await h.dispatch('activate');
  assert.equal(h.claimed, true);
  assert.ok((await h.caches.keys()).includes('dream-1963:/another-project/:keep'));
  assert.ok(!(await h.caches.keys()).includes('dream-1963:/english-dream/:previous'));
  await h.dispatch('message', {data: {type: 'ACTIVATE_UPDATE'}, ports: []});
  assert.equal(h.skipped, true);
});

test('offline status reports a missing resource instead of claiming readiness', async () => {
  const h = await harness();
  await h.dispatch('install');
  const store = [...h.stores.values()][0];
  store.delete(new URL('source-text.json', h.scope).href);
  let result;
  await h.dispatch('message', {data: {type: 'OFFLINE_STATUS'}, ports: [{postMessage(value) {result = value;}}]});
  assert.equal(result.cached, result.total - 1);
  assert.ok(result.bytes > 0);
});
