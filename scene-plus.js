// 3D teaching additions: TV broadcast platform with live monitors, a lesson display
// board, moving buses, birds and clickable marchers who speak English lines.
// All objects are teaching reconstructions, not exact historical records.
import * as THREE from 'three';

import {marchers,sceneObjects} from './scene-data.js';
export {marchers,sceneObjects};

export function initScenePlus(api,{say,log,toast,mobile}){
 const {scene,camera,renderer}=api.three;
 const pick=[];const updates=[];const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const M={};const mat=(c,r=.8,m=0)=>M[c+r+m]||(M[c+r+m]=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}));
 function mesh(geo,material,x,y,z,parent){const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.castShadow=!mobile;o.receiveShadow=true;parent.add(o);return o;}
 const box=(w,h,d,x,y,z,m,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
 const cyl=(r1,r2,h,x,y,z,m,p,s=12)=>mesh(new THREE.CylinderGeometry(r1,r2,h,s),m,x,y,z,p);
 const sph=(r,x,y,z,m,p)=>mesh(new THREE.SphereGeometry(r,14,10),m,x,y,z,p);
 function clickable(root,kind,data){root.traverse(o=>{if(o.isMesh){o.userData.plus={kind,data};pick.push(o);}});}
 function canvasTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return {c,ctx:c.getContext('2d'),t};}
 const metal=mat('#59625e',.35,.6),black=mat('#1b1f1f',.5,.3),wood=mat('#7a5a3c',.85),steel=mat('#9aa3a0',.3,.8);
 const podium=new THREE.Vector3(-412.6,9.1,0);

 // ---------- Broadcast platform ----------
 const deck=new THREE.Group();deck.position.set(-335,0,-69);scene.add(deck);
 box(11,.35,6.4,0,2.6,0,wood,deck);
 for(const x of[-5,0,5])for(const z of[-2.9,2.9])cyl(.12,.12,2.6,x,1.3,z,metal,deck,6);
 for(let i=0;i<6;i++)box(1.4,.18,.55,6.1+i*.0,2.35-i*.42,1.8-i*.55,wood,deck);
 box(11,.9,.06,0,3.2,-3.15,metal,deck);
 const aim=Math.atan2(podium.x-deck.position.x,podium.z-deck.position.z);
 const tvCams=[];
 function person(parent,x,z,shirt,skin,y=0,rot=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);const s=mat(shirt,.9),k=mat(skin,.8),pants=mat('#2c3236',.9);
  const body=cyl(.27,.24,.85,0,1.2,0,s,g,12);body.scale.z=.7;sph(.22,0,1.86,0,k,g).scale.set(.9,1.1,.9);const hair=sph(.215,0,1.96,-.03,mat('#211c18',1),g);hair.scale.set(.92,.55,.92);
  const legs=[];for(const sx of[-1,1]){const leg=new THREE.Group();leg.position.set(sx*.12,.8,0);g.add(leg);cyl(.1,.09,.78,0,-.39,0,pants,leg,8);legs.push(leg);}
  const arms=[];for(const sx of[-1,1]){const arm=new THREE.Group();arm.position.set(sx*.36,1.55,0);g.add(arm);mesh(new THREE.CapsuleGeometry(.085,.46,3,8),s,0,-.3,0,arm);sph(.09,0,-.62,0,k,arm);arms.push(arm);}
  return {g,arms,legs};}
 for(let i=0;i<3;i++){
  const rig=new THREE.Group();rig.position.set(-3.6+i*3.4,2.78,.6);deck.add(rig);
  for(let k=0;k<3;k++){const a=k/3*Math.PI*2;const leg=cyl(.035,.035,1.5,Math.cos(a)*.35,.7,Math.sin(a)*.35,metal,rig,6);leg.rotation.z=Math.cos(a)*.25;leg.rotation.x=-Math.sin(a)*.25;}
  const pan=new THREE.Group();pan.position.y=1.45;rig.add(pan);
  box(.55,.6,1.1,0,.2,0,mat('#3a3f3c',.45,.4),pan);
  const turret=new THREE.Group();turret.position.set(0,.2,.6);pan.add(turret);
  for(const [dx,dy,r] of[[-.13,.13,.09],[.13,.13,.07],[0,-.13,.11]]){const lens=cyl(r,r,.4+r,dx,dy,.2,black,turret,14);lens.rotation.x=Math.PI/2;}
  box(.3,.25,.3,0,.6,-.2,black,pan);
  const op=person(rig,0,-1.05,['#d8d0bc','#a8b3b8','#e5e0d3'][i],['#c79c78','#9b6b4c','#d6b596'][i],-.0);
  tvCams.push({pan,phase:i*1.7,op});clickable(rig,'camera',sceneObjects.camera);
 }
 // Camera tower: a raised position so the main TV camera sees over the crowd.
 const tower=new THREE.Group();tower.position.set(-326,0,-63);scene.add(tower);
 for(const x of[-1.1,1.1])for(const z of[-1.1,1.1])cyl(.1,.1,12,x,6,z,metal,tower,6);
 for(let y=2;y<12;y+=2.5){box(2.4,.08,.08,0,y,1.1,metal,tower);box(2.4,.08,.08,0,y,-1.1,metal,tower);box(.08,.08,2.4,1.1,y,0,metal,tower);box(.08,.08,2.4,-1.1,y,0,metal,tower);}
 box(3,.25,3,0,12,0,wood,tower);box(3,.7,.05,0,12.5,1.5,metal,tower);box(3,.7,.05,0,12.5,-1.5,metal,tower);
 const towerPan=new THREE.Group();towerPan.position.set(0,13.3,0);tower.add(towerPan);box(.6,.65,1.2,0,0,0,mat('#3a3f3c',.45,.4),towerPan);const tl=cyl(.14,.14,.6,0,0,.85,black,towerPan,14);tl.rotation.x=Math.PI/2;cyl(.05,.05,.8,0,-.7,0,metal,towerPan,6);
 const towerOp=person(tower,0,-.9,'#c9c2ae','#9b6b4c',12.12);
 tower.rotation.y=Math.atan2(podium.x-tower.position.x,podium.z-tower.position.z);
 clickable(tower,'camera',sceneObjects.camera);
 const feedOffset=new THREE.Vector3(podium.x+326,0,podium.z+63).setLength(1.5);
 // Newsreel camera with spinning reels.
 const film=new THREE.Group();film.position.set(4.3,2.78,-.4);deck.add(film);cyl(.06,.08,1.3,0,.65,0,metal,film,6);box(.5,.55,.8,0,1.55,0,mat('#2d2a26',.6,.3),film);const reels=[];for(const z of[-.25,.25]){const r=cyl(.32,.32,.07,0,2.05,z,steel,film,20);r.rotation.x=0;r.rotation.z=Math.PI/2;reels.push(r);const spoke=box(.08,.6,.08,0,0,0,black,r);spoke.position.set(0,0,0);}
 const filmLens=cyl(.09,.09,.4,0,1.55,.55,black,film,12);filmLens.rotation.x=Math.PI/2;clickable(film,'film',sceneObjects.film);
 deck.rotation.y=aim;// cameras face +z locally; turn the deck toward the speaker

 // ---------- Control desk with three live monitors ----------
 const desk=new THREE.Group();desk.position.set(-327,0,-74.5);scene.add(desk);desk.rotation.y=-.35;desk.scale.setScalar(1.6);
 box(5.4,1,1.6,0,.5,0,mat('#4b5148',.6,.2),desk);box(5.4,.12,1.8,0,1.06,0,wood,desk);
 for(let i=0;i<14;i++){const k=cyl(.05,.05,.08,-2.3+i*.35,1.15,.55,i%3?steel:mat('#b8443a',.4),desk,8);}
 const feedTex=new THREE.WebGLRenderTarget(mobile?224:384,mobile?126:216,{samples:0});feedTex.texture.colorSpace=THREE.SRGBColorSpace;
 const feedCam=new THREE.PerspectiveCamera(2.3,16/9,5,900);
 const vu=canvasTex(384,216),info=canvasTex(384,216);
 const screens=[];
 [[feedTex.texture,-1.75],[vu.t,0],[info.t,1.75]].forEach(([map,x],i)=>{const crt=box(1.6,1.15,1.1,x,1.75,-.2,mat('#d8d2bf',.6),desk);const scr=mesh(new THREE.PlaneGeometry(1.36,.77),new THREE.MeshBasicMaterial({map,toneMapped:false}),x,1.78,.36,desk);scr.castShadow=false;screens.push(scr);});
 clickable(desk,'monitor',sceneObjects.monitor);
 let vuLevel=0,needle=[0,0];
 function drawVU(t){const c=vu.ctx;c.fillStyle='#e9dfbf';c.fillRect(0,0,384,216);c.fillStyle='#2b2b24';c.font='bold 18px monospace';c.fillText('AUDIO  VU',14,24);
  for(let k=0;k<2;k++){const cx=100+k*184,cy=190;c.strokeStyle='#3a3a30';c.lineWidth=2;c.beginPath();c.arc(cx,cy,120,Math.PI*1.15,Math.PI*1.85);c.stroke();c.strokeStyle='#b8443a';c.lineWidth=5;c.beginPath();c.arc(cx,cy,114,Math.PI*1.68,Math.PI*1.85);c.stroke();
   for(let j=0;j<=10;j++){const a=Math.PI*(1.15+j*.07);c.strokeStyle='#3a3a30';c.lineWidth=2;c.beginPath();c.moveTo(cx+Math.cos(a)*104,cy+Math.sin(a)*104);c.lineTo(cx+Math.cos(a)*120,cy+Math.sin(a)*120);c.stroke();}
   const target=Math.min(1,vuLevel*(0.75+Math.sin(t*(9+k*3))*.25)+.04);needle[k]+=(target-needle[k])*.35;const a=Math.PI*(1.15+needle[k]*.7);c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*125,cy+Math.sin(a)*125);c.stroke();c.fillStyle='#2b2b24';c.font='14px monospace';c.fillText(k?'R':'L',cx-5,cy-20);}
  c.fillStyle=vuLevel>.1?'#b8443a':'#666';c.beginPath();c.arc(360,20,8,0,7);c.fill();vu.t.needsUpdate=true;}
 let crowd=0,buses=0;
 function drawInfo(){const c=info.ctx;c.fillStyle='#10241c';c.fillRect(0,0,384,216);c.fillStyle='#9ee08a';c.font='bold 20px monospace';c.fillText('MARCH ON WASHINGTON',14,30);c.font='17px monospace';const lines=[`DATE   AUG 28 1963`,`CROWD  ${Math.round(crowd).toLocaleString('en-US')}`,`BUSES  ${(1800+buses).toLocaleString('en-US')} ARRIVED`,`TEMP   84 F / 29 C`,`STATUS ${vuLevel>.1?'ON AIR  ●':'STANDBY'}`];lines.forEach((l,i)=>c.fillText(l,14,64+i*29));for(let y=0;y<216;y+=4){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y,384,1);}info.t.needsUpdate=true;}

 // ---------- Lesson display board (teaching addition) ----------
 const board=new THREE.Group();board.position.set(-345,0,66);scene.add(board);
 for(const x of[-5.4,5.4])cyl(.18,.22,9,x,4.5,0,metal,board,10);
 box(12.2,5.4,.35,0,6.3,0,mat('#1d2a26',.5,.3),board);
 const boardTex=canvasTex(1024,440);const faceMat=new THREE.MeshBasicMaterial({map:boardTex.t,toneMapped:false});
 const front=mesh(new THREE.PlaneGeometry(11.6,4.98),faceMat,0,6.3,.19,board);const back=mesh(new THREE.PlaneGeometry(11.6,4.98),faceMat,0,6.3,-.19,board);back.rotation.y=Math.PI;
 let boardText={en:'',zh:'',label:''};
 function wrap(c,text,max){const words=text.split(' ');const lines=[];let line='';for(const w of words){const test=line?line+' '+w:w;if(c.measureText(test).width>max&&line){lines.push(line);line=w;}else line=test;}if(line)lines.push(line);return lines;}
 function drawBoard(){const c=boardTex.ctx;const g=c.createLinearGradient(0,0,0,440);g.addColorStop(0,'#183e36');g.addColorStop(1,'#0f2a24');c.fillStyle=g;c.fillRect(0,0,1024,440);c.strokeStyle='#e8bf6c';c.lineWidth=6;c.strokeRect(14,14,996,412);
  c.fillStyle='#e8bf6c';c.font='bold 30px Georgia, serif';c.fillText(boardText.label||'KEY SENTENCE',40,62);c.fillStyle='#f6efdc';let size=46;c.font=`${size}px Georgia, serif`;let lines=wrap(c,boardText.en,940);while(lines.length>4&&size>28){size-=4;c.font=`${size}px Georgia, serif`;lines=wrap(c,boardText.en,940);}
  lines.slice(0,5).forEach((l,i)=>c.fillText(l,40,120+i*(size+12)));c.fillStyle='#c9d8cf';c.font='28px "Noto Sans TC","Microsoft JhengHei",sans-serif';const zl=boardText.zh.length>34?boardText.zh.slice(0,33)+'…':boardText.zh;c.fillText(zl,40,400);boardTex.t.needsUpdate=true;}
 clickable(board,'board',sceneObjects.board);

 // ---------- Moving buses ----------
 const road=new THREE.Mesh(new THREE.PlaneGeometry(900,9),mat('#6f7569',.95));road.rotation.x=-Math.PI/2;road.position.set(110,.09,-100);road.receiveShadow=true;scene.add(road);
 const dash=new THREE.Mesh(new THREE.PlaneGeometry(900,.25),new THREE.MeshBasicMaterial({color:'#e8e2c8'}));dash.rotation.x=-Math.PI/2;dash.position.set(110,.1,-100);scene.add(dash);
 const busList=[];const busColors=['#d9a52b','#3b6e8f','#e6e1d1','#6c8a4f','#b5523e','#d9a52b'];
 const windowTex=canvasTex(256,32);{const c=windowTex.ctx;c.fillStyle='#e9e4d4';c.fillRect(0,0,256,32);for(let i=0;i<10;i++){c.fillStyle='#2c3b40';c.fillRect(6+i*25,5,20,22);}windowTex.t.needsUpdate=true;}
 for(let i=0;i<(mobile?4:6);i++){const b=new THREE.Group();scene.add(b);const lane=i%2;b.position.set(-280+i*150,0,lane?-97.8:-102.2);b.rotation.y=lane?Math.PI:0;
  box(11,2.6,2.5,0,1.9,0,mat(busColors[i],.6,.2),b);box(10.98,.08,2.52,0,3.22,0,mat('#d8d4c6',.6),b);
  for(const s of[-1,1]){const w=mesh(new THREE.PlaneGeometry(10.2,.8),new THREE.MeshStandardMaterial({map:windowTex.t,roughness:.4}),0,2.45,s*1.262,b);if(s<0)w.rotation.y=Math.PI;}
  box(.06,1.1,2.1,5.52,2.4,0,mat('#2c3b40',.2,.4),b);
  const wheels=[];for(const x of[-3.6,3.6])for(const z of[-1.2,1.2]){const w=cyl(.55,.55,.35,x,.55,z,black,b,16);w.rotation.x=Math.PI/2;wheels.push(w);}
  busList.push({g:b,wheels,dir:lane?1:-1,speed:7+i%3*2,pause:0});clickable(b,'bus',sceneObjects.bus);}

 // ---------- Birds ----------
 const birds=[];const wingMat=new THREE.MeshBasicMaterial({color:'#3a3d3a',side:THREE.DoubleSide});const wingGeo=new THREE.BufferGeometry();wingGeo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,1.2,0,.35,0,0,.7],3));
 for(let i=0;i<(mobile?8:16);i++){const g=new THREE.Group();const l=new THREE.Mesh(wingGeo,wingMat),r=new THREE.Mesh(wingGeo,wingMat);r.scale.x=-1;g.add(l,r);scene.add(g);birds.push({g,l,r,radius:50+i*6,speed:.12+i%4*.02,phase:i*.6,height:26+i%5*4});}

 // ---------- Interactive marchers ----------
 const characters=marchers.map((m,i)=>{const p=person(scene,m.x,m.z,m.shirt,m.skin,0,m.z<0?.0:Math.PI);p.g.scale.setScalar(1.08);
  // hand-held sign
  const stick=cyl(.03,.03,1.4,0,-1.25,0,wood,p.arms[1],6);const sc=canvasTex(256,128);const c=sc.ctx;c.fillStyle='#f1e8d2';c.fillRect(0,0,256,128);c.strokeStyle='#2f3f34';c.lineWidth=6;c.strokeRect(4,4,248,120);c.fillStyle='#24352b';c.textAlign='center';c.font='bold 30px Georgia';m.sign.split('|').forEach((t,k,a)=>c.fillText(t,128,70+(k-(a.length-1)/2)*36,236));sc.t.needsUpdate=true;
  const placard=mesh(new THREE.PlaneGeometry(1.2,.6),new THREE.MeshStandardMaterial({map:sc.t,side:THREE.DoubleSide,roughness:1}),0,-2.1,0,p.arms[1]);placard.rotation.x=Math.PI;
  p.arms[1].rotation.x=Math.PI;p.arms[1].rotation.z=-.15;
  // name ring on the ground
  const ring=new THREE.Mesh(new THREE.RingGeometry(.75,.95,32),new THREE.MeshBasicMaterial({color:'#e8bf6c',transparent:true,opacity:.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(m.x,.12,m.z);scene.add(ring);
  clickable(p.g,'marcher',m);return {...p,m,ring,wave:0,bubble:null};});
 function bubble(ch){const c=document.createElement('canvas');c.width=720;c.height=200;const x=c.getContext('2d');x.fillStyle='rgba(255,252,240,.96)';x.strokeStyle='#183e36';x.lineWidth=5;x.beginPath();x.roundRect(6,6,708,160,26);x.fill();x.stroke();x.beginPath();x.moveTo(330,164);x.lineTo(360,196);x.lineTo(390,164);x.fill();x.fillStyle='#183e36';x.font='bold 30px Georgia';x.fillText(`${ch.m.name} · ${ch.m.role}`,30,50);x.font='27px Georgia';const lines=wrap(x,ch.m.line,660);lines.slice(0,3).forEach((l,i)=>x.fillText(l,30,92+i*32));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.renderOrder=10;s.scale.set(5.4,1.5,1);s.position.set(ch.m.x,5.9,ch.m.z);scene.add(s);return s;}
 function talk(ch){characters.forEach(o=>{if(o.bubble){scene.remove(o.bubble);o.bubble.material.map.dispose();o.bubble=null;}});ch.wave=3.2;ch.bubble=bubble(ch);say(ch.m.line,'en');toast(`${ch.m.name}（${ch.m.zh}）：${ch.m.lineZh}`);log('scene',`與 ${ch.m.name} 對話`);
  const side=ch.m.z<0?-1:1;api.fly([ch.m.x+7,3.6,ch.m.z+side*7],[ch.m.x,2,ch.m.z],1.6);clearTimeout(ch.timer);ch.timer=setTimeout(()=>{if(ch.bubble){scene.remove(ch.bubble);ch.bubble=null;}},9000);}

 // ---------- Picking ----------
 api.onPick(ray=>{const hit=ray.intersectObjects(pick,false)[0];if(!hit)return false;const {kind,data}=hit.object.userData.plus;
  if(kind==='marcher'){talk(characters.find(c=>c.m===data));return true;}
  if(kind==='board'){if(boardText.en){say(boardText.en,'en');toast('朗讀課文顯示板上的句子。');log('scene','朗讀顯示板句子');}return true;}
  if(kind==='bus'){const b=busList.find(b=>b.g===hit.object.parent||b.g===hit.object.parent?.parent);if(b){b.pause=4;b.honk=1;}}
  if(kind==='camera'){tvCams.forEach(c=>c.boost=2.5);}
  say(data.line,'en');toast(`${data.zh}：${data.lineZh}`);log('scene',`點選${data.zh}`);return true;});
 let lastHover=0;renderer.domElement.addEventListener('pointermove',e=>{const now=performance.now();if(now-lastHover<120||e.buttons)return;lastHover=now;const r=renderer.domElement.getBoundingClientRect();const p=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new THREE.Raycaster();rc.setFromCamera(p,camera);const over=rc.intersectObjects(pick,false).length>0;if(renderer.domElement.style.cursor!=='crosshair')renderer.domElement.style.cursor=over?'pointer':'';});

 // ---------- Animation ----------
 let frame=0,boardDirty=true,extraSound=0;const tmp=new THREE.Vector3();
 api.onFrame((dt,t,moving)=>{frame++;
  const speaking=globalThis.speechSynthesis?.speaking;vuLevel+=((speaking?.75:extraSound*.6)-vuLevel)*.08;
  crowd+=(250000-crowd)*.01;
  if(moving&&!reduced){
   for(const c of tvCams){const sway=Math.sin(t*.35+c.phase)*.08*(c.boost?2:1);c.pan.rotation.y=sway;c.pan.rotation.x=Math.sin(t*.27+c.phase)*.025;if(c.boost){c.boost=Math.max(0,c.boost-dt);}c.op.arms[0].rotation.x=-.9+Math.sin(t+c.phase)*.05;c.op.arms[1].rotation.x=-.9;}
   for(const r of reels)r.rotation.x+=dt*4;
   for(const b of busList){if(b.pause>0){b.pause-=dt;b.g.position.y=Math.sin(t*30)*.02;continue;}const move=b.speed*dt*b.dir;b.g.position.x+=move;for(const w of b.wheels)w.rotation.y-=move/.55;if(b.g.position.x<-330){b.g.position.x=560;buses++;}if(b.g.position.x>560){b.g.position.x=-330;buses++;}}
   for(const bd of birds){const a=t*bd.speed+bd.phase;bd.g.position.set(-120+Math.cos(a)*bd.radius*2.2,bd.height+Math.sin(t*.8+bd.phase)*1.5,Math.sin(a)*bd.radius*.6);bd.g.rotation.y=-a;const f=Math.sin(t*9+bd.phase)*.7;bd.l.rotation.z=f;bd.r.rotation.z=-f;}
  }
  for(const ch of characters){ch.ring.material.opacity=.45+Math.sin(t*3)*.3;if(ch.wave>0){ch.wave-=dt;ch.arms[0].rotation.z=-2.6+Math.sin(t*10)*.35;ch.g.position.y=Math.abs(Math.sin(t*6))*.18;}else{ch.arms[0].rotation.z=.08+Math.sin(t+ch.m.x)*.04;ch.g.position.y=0;}}
  if(frame%3===0)drawVU(t);if(frame%30===0)drawInfo();if(boardDirty){drawBoard();boardDirty=false;}
  // Live TV feed: what the platform camera actually sees.
  if(frame%(mobile?6:3)===0&&camera.position.distanceTo(desk.position)<420){tmp.set(-326,13.3,-63).add(feedOffset);feedCam.position.copy(tmp);towerPan.rotation.y=Math.sin(t*.3)*.01;feedCam.lookAt(podium.x,podium.y+.25+Math.sin(t*.3)*.08,podium.z);const prev=renderer.getRenderTarget();renderer.setRenderTarget(feedTex);renderer.render(scene,feedCam);renderer.setRenderTarget(prev);}
 });
 drawInfo();drawVU(0);
 return {
  setBoard(en,zh='',label=''){boardText={en,zh,label};boardDirty=true;},
  sound(v){extraSound=v;},
  talkTo(id){const ch=characters.find(c=>c.m.id===id);if(ch)talk(ch);},
  focusBroadcast(){api.fly([-319,6.5,-57],[-329,3.2,-73],1.8);},
  focusBoard(){api.fly([-345,7,40],[-345,6,66],1.8);},
  telemetry(){const d=camera.position.distanceTo(podium);const dir=new THREE.Vector3();camera.getWorldDirection(dir);const heading=(Math.atan2(dir.x,-dir.z)*180/Math.PI+360)%360;return {heading,altitude:camera.position.y,distance:d,vu:vuLevel,crowd,buses:1800+buses};}
 };
}
