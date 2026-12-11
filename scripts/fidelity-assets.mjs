import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('assets',{recursive:true});
async function download(url,path){const r=await fetch(url);if(!r.ok)throw Error(`HTTP ${r.status} for ${path}`);const b=Buffer.from(await r.arrayBuffer());await writeFile(path,b);console.log(`${path}: ${b.length} bytes`);}
for(const [id,base]of[['leafy_grass','grass'],['marble_01','marble']]){
 const r=await fetch(`https://api.polyhaven.com/files/${id}`);if(!r.ok)throw Error('Material metadata');const d=await r.json();
 for(const [pattern,suffix]of[[/^diffuse$/i,'color'],[/^nor_gl$/i,'normal'],[/^rough$/i,'rough']]){
  const key=Object.keys(d).find(k=>pattern.test(k));const entry=d[key]?.['1k']?.jpg;if(entry)await download(entry.url,`assets/${base}-${suffix}.jpg`);
 }
}
await download('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloppenheim_05_puresky_1k.hdr','assets/daylight.hdr');
await download('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/RGBELoader.js','vendor/RGBELoader.js');
await writeFile('assets/CREDITS.txt','CC0 materials from Poly Haven: Leafy Grass, Marble 01; daylight environment: Kloppenheim 05 Pure Sky (Greg Zaal, Jarod Guest). See https://polyhaven.com/a/leafy_grass , https://polyhaven.com/a/marble_01 , https://polyhaven.com/a/kloppenheim_05_puresky and https://polyhaven.com/license . These are generic material and light assets, not historical photographs of Washington.');
