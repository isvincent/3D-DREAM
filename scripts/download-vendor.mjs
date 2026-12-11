import {writeFile,mkdir} from 'node:fs/promises';
await mkdir('vendor',{recursive:true});
const files={
 'three.module.js':'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
 'OrbitControls.js':'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js',
 'Reflector.js':'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/objects/Reflector.js',
 'gsap.min.js':'https://cdn.jsdelivr.net/npm/gsap@3.12.5/gsap.min.js',
 'Tone.js':'https://cdn.jsdelivr.net/npm/tone@15.1.22/build/Tone.js',
 'THREE-LICENSE.txt':'https://cdn.jsdelivr.net/npm/three@0.170.0/LICENSE',
 'TONE-LICENSE.txt':'https://cdn.jsdelivr.net/npm/tone@15.1.22/LICENSE.md',
 'GSAP-README.md':'https://cdn.jsdelivr.net/npm/gsap@3.12.5/README.md'
};
for (const [file,url] of Object.entries(files)){
 const r=await fetch(url);if(!r.ok)throw Error(`${file}: HTTP ${r.status}`);
 const data=await r.text();await writeFile(`vendor/${file}`,data);console.log(`${file}: ${data.length} bytes`);
}
await writeFile('vendor/GSAP-LICENSE.txt','GSAP 3.12.5. Copyright GreenSock. The original copyright and license notice is preserved at the top of gsap.min.js. See https://gsap.com/standard-license/ and the bundled GSAP-README.md.');
