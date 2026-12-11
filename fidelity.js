import * as THREE from 'three';
import {RGBELoader} from './vendor/RGBELoader.js';

export function applyPhotographicMaterials(scene,renderer,materials,ground,sun,hemi){
 const loader=new THREE.TextureLoader();
 const maxAniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 function tex(file,color=false,repeat=[1,1]){const t=loader.load(`./assets/${file}`);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...repeat);t.anisotropy=maxAniso;if(color)t.colorSpace=THREE.SRGBColorSpace;return t;}
 const marbleColor=tex('marble-color.jpg',true),marbleNormal=tex('marble-normal.jpg'),marbleRough=tex('marble-rough.jpg');
 for(const name of['stone','stoneLight','stoneShade']){const m=materials[name];m.color.set(name==='stoneLight'?'#f4f3ee':name==='stoneShade'?'#cdd0cb':'#e9e8e2');m.map=null;m.normalMap=marbleNormal;m.normalScale.set(.12,.12);m.roughnessMap=marbleRough;m.roughness=.92;m.bumpMap=null;m.needsUpdate=true;}
 materials.path.map=tex('marble-color.jpg',true,[10,2]);materials.path.roughness=.98;materials.path.needsUpdate=true;
 ground.material.map=tex('grass-color.jpg',true,[2200,1200]);ground.material.normalMap=tex('grass-normal.jpg',false,[2200,1200]);ground.material.normalScale.set(.22,.22);ground.material.roughnessMap=tex('grass-rough.jpg',false,[2200,1200]);ground.material.color.set('#84aa76');ground.material.needsUpdate=true;
 sun.intensity=2.5;hemi.intensity=1.05;renderer.toneMappingExposure=.92;
 new RGBELoader().load('./assets/daylight.hdr',texture=>{texture.mapping=THREE.EquirectangularReflectionMapping;scene.environment=texture;scene.environmentIntensity=.38;scene.background=texture;scene.backgroundIntensity=.72;scene.backgroundBlurriness=.02;renderer.shadowMap.needsUpdate=true;},undefined,()=>{});
}

function leafTexture(){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');let seed=1234;const r=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
 for(let i=0;i<720;i++){const a=r()*Math.PI*2,rad=Math.sqrt(r());const x=128+Math.cos(a)*rad*119,y=128+Math.sin(a)*rad*115;const size=3+r()*9;ctx.save();ctx.translate(x,y);ctx.rotate(r()*6.28);ctx.fillStyle=`hsl(${83+r()*27},${22+r()*23}%,${22+r()*23}%)`;ctx.beginPath();ctx.ellipse(0,0,size*.45,size,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#9ea76855';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,-size);ctx.lineTo(0,size);ctx.stroke();ctx.restore();}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
export function createDetailedTrees(scene,points,rand){
 const dummy=new THREE.Object3D();const bark=new THREE.MeshStandardMaterial({color:'#635c4a',roughness:1});
 const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.43,.85,1,9),bark,points.length);
 const branches=new THREE.InstancedMesh(new THREE.CylinderGeometry(.14,.44,1,7),bark,points.length*4);
 const patchMat=new THREE.MeshStandardMaterial({map:leafTexture(),alphaTest:.44,side:THREE.DoubleSide,roughness:1});
 const patches=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),patchMat,points.length*22);
 let n=0;for(const[x,z,h]of points){dummy.rotation.set(0,rand()*6,0);dummy.position.set(x,h*.34,z);dummy.scale.set(1,h*.68,1);dummy.updateMatrix();trunks.setMatrixAt(n,dummy.matrix);
  for(let j=0;j<4;j++){const a=j*Math.PI/2+rand();dummy.position.set(x+Math.cos(a)*h*.10,h*.56,z+Math.sin(a)*h*.10);dummy.rotation.set(Math.cos(a)*.6,a,Math.sin(a)*.6);dummy.scale.set(1,h*.42,1);dummy.updateMatrix();branches.setMatrixAt(n*4+j,dummy.matrix);}
  for(let j=0;j<22;j++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*h*.34;const y=h*.60+rand()*h*.36;dummy.position.set(x+Math.cos(a)*r,y,z+Math.sin(a)*r);dummy.rotation.set((rand()-.5)*2.7,rand()*6.28,(rand()-.5)*1.8);const size=h*(.36+rand()*.13);dummy.scale.set(size,size*(.85+rand()*.3),1);dummy.updateMatrix();patches.setMatrixAt(n*22+j,dummy.matrix);patches.setColorAt(n*22+j,new THREE.Color().setHSL(.22+rand()*.06,.14+rand()*.13,.5+rand()*.13));}n++;
 }
 trunks.castShadow=branches.castShadow=patches.castShadow=true;patches.receiveShadow=true;scene.add(trunks,branches,patches);
}

export function createPeriodCrowd(scene,mobile,rand){
 const count=mobile?4200:10500,dummy=new THREE.Object3D(),crowd=new THREE.Group();scene.add(crowd);
 const cloth=new THREE.MeshStandardMaterial({color:'#e3e0d5',roughness:.96});
 const coatProfile=[[0,.0],[.25,.02],[.245,.25],[.28,.48],[.31,.73],[.27,.85],[.15,.91]].map(p=>new THREE.Vector2(...p));
 const bodies=new THREE.InstancedMesh(new THREE.LatheGeometry(coatProfile,9),cloth,count);
 const heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.205,10,7),new THREE.MeshStandardMaterial({color:'#aa846c',roughness:.85}),count);
 const hair=new THREE.InstancedMesh(new THREE.SphereGeometry(.207,8,5),new THREE.MeshStandardMaterial({color:'#352d26',roughness:1}),count);
 const legs=new THREE.InstancedMesh(new THREE.CylinderGeometry(.105,.11,.81,6),new THREE.MeshStandardMaterial({color:'#3f4548',roughness:1}),count*2);
 const arms=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.085,.48,2,5),cloth,count*2);
 const hands=new THREE.InstancedMesh(new THREE.SphereGeometry(.085,6,5),new THREE.MeshStandardMaterial({color:'#b28d72',roughness:.9}),count*2);
 const skirts=new THREE.InstancedMesh(new THREE.CylinderGeometry(.27,.43,.74,10),cloth,Math.ceil(count*.34));
 const hatCount=Math.floor(count*.32),hats=new THREE.InstancedMesh(new THREE.CylinderGeometry(.31,.31,.035,12),new THREE.MeshStandardMaterial({color:'#d9d4c4',roughness:1}),hatCount),hatTops=new THREE.InstancedMesh(new THREE.CylinderGeometry(.205,.215,.15,10),new THREE.MeshStandardMaterial({color:'#e1ddcf',roughness:1}),hatCount);
 const shirts=['#f3f0e5','#e8e5db','#dedfd9','#626868','#313c42','#e4ded0','#a7ada9','#454e54','#d3d4ce','#8e9495'],skin=['#714c36','#9b6b4c','#b58763','#d6b596','#674a36','#c79c78'];let hIdx=0,sIdx=0;
 const colors=new THREE.Color();function set(m,i,x,y,z,sx,sy,sz,rot=0){dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,rot,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);}
 // Keep the lectern, teaching characters and fixed learning viewpoints clear.
 const clearings=[[-383,-38,5.5],[-363,40,3.5],[-413,0,6],[-382,18,2.8],[-244,38,2.8],[-391,20,2.8],[-355,47,2.8],[-375,-28,2.8],[-320,35,2.8],[-338,-31,2.6],[-326,32,2.6],[-300,-33,2.6],[-286,33,2.6],[-262,-32,2.6],[-248,31,2.6]];
 for(let i=0;i<count;i++){let x,z,y=0,attempt=0;const front=i<count*.57;
  do{if(front){x=-415+rand()*59;z=(rand()-.5)*132;}else{x=-350+rand()*690;z=(rand()>.5?1:-1)*(28.7+rand()*34);}}while(clearings.some(([cx,cz,r])=>Math.hypot(x-cx,z-cz)<r)&&++attempt<30);
  if(x<-410&&Math.abs(z)<29)y=7.58;else if(x>=-410&&x<-376){const step=Math.max(0,Math.min(27,Math.round((x+409.4)/1.2)));if(Math.abs(z)<(55-step*.2)/2)y=7.6-step*.25;}
  const scale=.91+rand()*.17,rot=-Math.PI/2+(rand()-.5)*.7,isDress=i%3===0;
  set(bodies,i,x,.72*scale+y,z,1,scale,.67,rot);bodies.setColorAt(i,colors.set(shirts[i%shirts.length]));
  set(heads,i,x,1.65*scale+y,z,scale,scale*1.1,scale*.9,rot);heads.setColorAt(i,colors.set(skin[i%skin.length]));
  set(hair,i,x,1.76*scale+y,z,scale,scale*.5,scale*.94,rot);hair.setColorAt(i,colors.set(i%11===0?'#9d9588':'#302b26'));
  for(let j=0;j<2;j++){const a=rot+(j?0:Math.PI);const dx=Math.cos(a)*.32,dz=-Math.sin(a)*.32;set(arms,i*2+j,x+dx,1.09*scale+y,z+dz,1,scale,1,rot);arms.setColorAt(i*2+j,colors.set(shirts[i%shirts.length]));set(hands,i*2+j,x+dx,.77*scale+y,z+dz,1,1,1,rot);hands.setColorAt(i*2+j,colors.set(skin[i%skin.length]));const lx=Math.cos(rot)*(j-.5)*.24,lz=-Math.sin(rot)*(j-.5)*.24;set(legs,i*2+j,x+lx,.405*scale+y,z+lz,1,scale,1,rot);}
  if(isDress&&sIdx<skirts.count){set(skirts,sIdx,x,.72*scale+y,z,1,scale,1,rot);skirts.setColorAt(sIdx,colors.set(shirts[(i+2)%shirts.length]));sIdx++;}
  if(i%3===1&&hIdx<hatCount){set(hats,hIdx,x,1.87*scale+y,z,1,1,1,rot);set(hatTops,hIdx,x,1.94*scale+y,z,1,1,1,rot);hats.setColorAt(hIdx,colors.set(i%5?'#e3dfd2':'#66645a'));hatTops.setColorAt(hIdx,colors.set(i%5?'#e3dfd2':'#66645a'));hIdx++;}
 }
 skirts.count=sIdx;hats.count=hatTops.count=hIdx;crowd.add(bodies,heads,hair,legs,arms,hands,skirts,hats,hatTops);bodies.castShadow=true;heads.castShadow=!mobile;crowd.userData.stop='volunteer';bodies.userData.stop='volunteer';return{crowd,bodies,count};
}

export function createSculptedLincoln(scene,stone){
 const g=new THREE.Group();g.position.set(-443,7.9,0);g.rotation.y=Math.PI/2;scene.add(g);
 function box(w,h,d,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),stone);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;}
 function ell(sx,sy,sz,x,y,z){const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),stone);m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;}
 box(5.2,1.1,5.1,0,.55,0);box(4.5,4.7,.8,0,3.45,-1.4);box(4.4,.8,3.6,0,1.8,.1);ell(1.35,1.8,.8,0,3.85,-.3);ell(.65,.88,.59,0,5.8,-.16);ell(.5,.42,.32,0,5.31,.24);ell(.42,.18,.16,0,5.55,.43);ell(.16,.22,.2,0,5.76,.43);
 for(const side of[-1,1]){box(.75,3.5,2.4,side*1.9,2.8,-.1);ell(.46,.86,.48,side*1.5,3.85,-.2).rotation.z=side*.2;ell(.37,.3,1.0,side*1.55,3.25,.55);ell(.3,.18,.48,side*1.55,3.12,1.2);ell(.64,.54,1.18,side*.76,2.2,.85);ell(.48,.9,.45,side*.9,1.25,1.6);ell(.47,.3,.8,side*.9,.5,1.95);for(let j=0;j<4;j++)ell(.06,.06,.27,side*1.55+(j-1.5)*.12,3.07,1.53);}
 return g;
}

export function mergeStaticModel(root,id){
 root.updateWorldMatrix(true,true);const inverse=new THREE.Matrix4().copy(root.matrixWorld).invert(),groups=new Map(),removed=[];
 root.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||Array.isArray(m.material))return;removed.push(m);const matrix=new THREE.Matrix4().multiplyMatrices(inverse,m.matrixWorld);const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();geo.applyMatrix4(matrix);const list=groups.get(m.material)||[];list.push(geo);groups.set(m.material,list);});
 root.clear();const meshes=[];
 for(const [material,geos]of groups){const total=geos.reduce((n,g)=>n+g.attributes.position.count,0),geo=new THREE.BufferGeometry();for(const[key,size]of[['position',3],['normal',3],['uv',2]]){const array=new Float32Array(total*size);let offset=0;for(const g of geos){const a=g.attributes[key];if(a)array.set(a.array,offset);offset+=g.attributes.position.count*size;}geo.setAttribute(key,new THREE.BufferAttribute(array,size));}geo.computeBoundingBox();geo.computeBoundingSphere();const mesh=new THREE.Mesh(geo,material);mesh.castShadow=mesh.receiveShadow=true;mesh.userData.stop=id;root.add(mesh);meshes.push(mesh);geos.forEach(g=>g.dispose());}
 return{meshes,removed};
}
