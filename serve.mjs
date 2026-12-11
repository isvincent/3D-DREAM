import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {projectRoot,publicFiles} from './scripts/runtime-files.mjs';
const args=process.argv.slice(2),value=key=>args[args.indexOf(key)+1];
const mount=args.includes('--base')?`/${value('--base').replace(/^\/+|\/+$/g,'')}/`:'/';
const root=args.includes('--dist')?path.join(projectRoot,'dist'):projectRoot;
const port=Number(args.includes('--port')?value('--port'):4173);
const allowed=new Set([...await publicFiles(),'precache-manifest.js']);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.hdr':'application/octet-stream','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
  try{
    const requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(mount!=='/'&&requested===mount.slice(0,-1)){res.writeHead(302,{Location:mount});res.end();return;}
    if(!requested.startsWith(mount)){res.writeHead(404);res.end('Not found');return;}
    const relative=requested.slice(mount.length)||'index.html';
    if(!allowed.has(relative)){res.writeHead(404);res.end('Not found');return;}
    const file=path.resolve(root,relative);
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
    const data=await readFile(file);
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(404);res.end('Not found');}
});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}${mount}`));
