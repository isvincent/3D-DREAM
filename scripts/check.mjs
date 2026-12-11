import {readFile,access,readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {stops,vocabulary,quizzes,builders} from '../content.js';
import {lessons,grammar} from '../lesson-data.js';
import {facts} from '../facts.js';
import {mlkStories,storiesView} from '../stories.js';
import {lessonVideo,watchView} from '../video.js';
import {courseTranslations} from '../coursebook.js';
import {speechActs} from '../speech.js';
import {units} from '../units.js';
import {marchers,sceneObjects} from '../scene-data.js';
const files=(await readdir('.')).filter(f=>f.endsWith('.js'));
for(const file of files){const r=spawnSync(process.execPath,['--check',`${file}`],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);}
const html=await readFile('index.html','utf8');
assert.ok(!/\b(?:B1|CEFR)\b/i.test(html),'Level labels must not appear in the interface.');
assert.ok(html.includes('>PRACTICE</button>'),'The practice tab must use PRACTICE.');
assert.equal(facts.length,8);
assert.equal(mlkStories.length,6);
assert.ok(storiesView().includes('lang="zh-Hant"'));
for(const story of mlkStories){assert.ok(story.paragraphs.length>=2);assert.ok(story.sourceUrl.startsWith('https://'));}
assert.equal(lessonVideo.id,'uaMA80xGsDc');
assert.equal(new URL(lessonVideo.url).searchParams.get('v'),lessonVideo.id);
assert.equal(new URL(lessonVideo.embedUrl).hostname,'www.youtube-nocookie.com');
assert.ok(!new URL(lessonVideo.embedUrl).searchParams.has('autoplay'));
assert.ok(watchView().includes(lessonVideo.url));
for(const name of ['grass-color.jpg','grass-normal.jpg','grass-rough.jpg','marble-color.jpg','marble-normal.jpg','marble-rough.jpg','march-1963.jpg']){const data=await readFile(`assets/${name}`);assert.equal(data[0],255);assert.equal(data[1],216);}
const sky=await readFile('assets/daylight.hdr');assert.ok(sky.subarray(0,100).toString().includes('RADIANCE'));
for(const match of html.matchAll(/(?:src|href)="\.\/([^"#]+)"/g))await access(`${match[1]}`);
for(const file of ['vendor/three.module.js','vendor/OrbitControls.js','vendor/Reflector.js','vendor/Tone.js','vendor/gsap.min.js']){const content=await readFile(`${file}`,'utf8');assert.ok(content.length>5000,`${file} is missing or incomplete`);}
const source=JSON.parse(await readFile('source-text.json','utf8'));
assert.equal(source.length,6);assert.deepEqual(source.map(x=>x.heading),['Paragraph 1','Paragraphs 2–4','Paragraphs 5–6','Paragraphs 7–10','Paragraphs 11–13','Paragraph 14']);
assert.equal(courseTranslations.length,source.length);
for(let i=0;i<source.length;i++){assert.equal(courseTranslations[i].paragraphs.length,source[i].original.split('\n').length,`Every original paragraph needs a full Chinese translation in unit ${i}`);assert.ok(courseTranslations[i].paragraphs.every(p=>p.trim().length>0));}
assert.equal(speechActs.length,8);
const speechCoverage=new Map();
for(const act of speechActs){assert.ok(act.unit>=1&&act.unit<=4,'Only the supplied speech excerpts belong in the speech section');for(const p of act.paragraphs){assert.ok(source[act.unit].original.split('\n')[p]);const key=`${act.unit}:${p}`;speechCoverage.set(key,(speechCoverage.get(key)||0)+1);}assert.ok(act.setting&&act.narrator&&act.why&&act.english);assert.ok(act.correct<act.choices.length);}
for(let u=1;u<=4;u++)for(let p=0;p<source[u].original.split('\n').length;p++)assert.equal(speechCoverage.get(`${u}:${p}`),1,`Speech paragraph ${u}:${p} should appear in one contextual act`);
assert.ok(html.includes('lang="zh-Hant"'));
assert.ok(html.includes('id="tab-speech"'));
assert.equal(stops.length,6);assert.equal(lessons.length,8);assert.equal(new Set(vocabulary.map(x=>x.word)).size,vocabulary.length);
const stopIds=new Set(stops.map(x=>x.id));for(const lesson of lessons){assert.ok(stopIds.has(lesson.stop));if(lesson.unit!==undefined)assert.ok(source[lesson.unit]?.original.length>100);assert.ok(grammar.some(g=>g.id===lesson.grammar));for(const word of lesson.words)assert.ok(vocabulary.some(v=>v.word===word),`Missing lesson word: ${word}`);}
for(const q of [...quizzes,...grammar])assert.ok(q.correct>=0&&q.correct<q.choices.length);
for(const b of builders)assert.ok(/[.!?]$/.test(b.tokens.at(-1)));
const manifest=JSON.parse(await readFile('manifest.webmanifest','utf8'));assert.equal(manifest.start_url,'./index.html');assert.equal(manifest.scope,'./');for(const item of manifest.icons)await access(item.src);assert.ok(html.includes('responsive.css'));assert.ok(html.includes('pwa.js'));
assert.equal(units.length,6,'Six teaching units follow the six text groups');
for(const u of units){assert.ok(u.book>=0&&u.book<source.length);assert.ok(stopIds.has(u.stop));for(const w of u.words)assert.ok(vocabulary.some(v=>v.word===w),`Unit word missing from vocabulary: ${w}`);assert.equal(u.check.length,3);for(const q of u.check)assert.ok(q.a<q.c.length);for(const a of u.acts)assert.equal(speechActs[a].unit,u.book,`Unit ${u.id} speech act must match its text group`);assert.ok(marchers.some(m=>m.id===u.character));}
for(const u of units.slice(1,5)){const key=u.key.en.replace(/[^a-z ]/gi,'').toLowerCase().slice(0,40);assert.ok(source[u.book].original.replace(/[^a-z ]/gi,'').toLowerCase().includes(key),`Key sentence of ${u.id} should come from the text`);}
for(const m of marchers)assert.ok(m.line&&m.lineZh);for(const o of Object.values(sceneObjects))assert.ok(o.zh);
for(const id of ['tab-units','tab-exam','pointread-toggle','history-open','dash-toggle'])assert.ok(html.includes(`id="${id}"`),`Missing ${id}`);
console.log(`PASS: ${files.length} JavaScript modules, local assets, 6 supplied text groups, ${courseTranslations.reduce((n,u)=>n+u.paragraphs.length,0)} complete Chinese translations, ${speechActs.length} contextual speech acts covering all ${speechCoverage.size} supplied speech paragraphs, ${lessons.length} guided lessons, ${vocabulary.length} words, ${quizzes.length} checks, ${builders.length} sentence builders, ${grammar.length} language patterns, ${mlkStories.length} sourced Chinese stories, selected YouTube video and PWA manifest.`);
