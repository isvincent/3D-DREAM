// Live scene dashboard (HUD): gauges driven by the 3D scene, speech audio and progress.
const arc=(p,r=26)=>{const a=Math.PI*(.75+1.5*Math.max(0,Math.min(1,p))),x=32+Math.cos(a)*r,y=32+Math.sin(a)*r;return `M${32+Math.cos(Math.PI*.75)*r} ${32+Math.sin(Math.PI*.75)*r} A${r} ${r} 0 ${p>2/3?1:0} 1 ${x} ${y}`;};
function gauge(id,label,en){return `<div class="gauge" data-say="${en}"><svg viewBox="0 0 64 54" aria-hidden="true"><path class="g-track" d="${arc(1)}"/><path class="g-fill" id="${id}-arc" d="${arc(0)}"/></svg><strong id="${id}-val">—</strong><span>${label}<small lang="en">${en}</small></span></div>`;}
export function initDashboard({plus,getStats}){
 const host=document.createElement('section');host.id='dashboard';host.className='dashboard';host.setAttribute('aria-label','3D現場儀表板');
 host.innerHTML=`<header><span class="live-dot"></span><b>現場儀表板</b><small lang="en">LIVE DASHBOARD・教學模擬</small><button class="icon-button dash-close" aria-label="關閉儀表板">✕</button></header>
 <div class="gauges">${gauge('crowd','現場人數','Crowd')}${gauge('vu','音量','Sound level')}${gauge('wind','風速','Wind')}${gauge('sun','日照時刻','Time of day')}</div>
 <div class="dash-rows">
  <div><span>鏡頭方位 <small lang="en">Heading</small></span><b id="d-heading">—</b><i class="compass"><em id="d-needle"></em></i></div>
  <div><span>鏡頭高度 <small lang="en">Altitude</small></span><b id="d-alt">—</b></div>
  <div><span>距離講臺 <small lang="en">To the podium</small></span><b id="d-dist">—</b></div>
  <div><span>抵達巴士 <small lang="en">Buses</small></span><b id="d-bus">—</b></div>
  <div><span>演講狀態 <small lang="en">Speech</small></span><b id="d-speech">—</b></div>
  <div><span>學習進度 <small lang="en">Progress</small></span><b id="d-prog">—</b></div>
  <div><span>渲染效能 <small lang="en">Frame rate</small></span><b id="d-fps">—</b></div>
 </div>
 <div class="vu-strip" aria-hidden="true">${'<i></i>'.repeat(24)}</div>`;
 document.getElementById('experience').appendChild(host);
 let wind=1,hour=15;const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
 document.addEventListener('dream-mood',e=>{wind=e.detail.wind;hour=e.detail.hour;});document.addEventListener('input',e=>{if(e.target.id==='wind-range')wind=+e.target.value;if(e.target.id==='light-range')hour=+e.target.value;});
 const toggle=document.getElementById('dash-toggle');
 function show(on){document.body.classList.toggle('dash-on',on);toggle?.setAttribute('aria-pressed',on);try{localStorage.setItem('dream-dash',on?'1':'0');}catch{}}
 toggle?.addEventListener('click',()=>show(!document.body.classList.contains('dash-on')));
 host.querySelector('.dash-close').addEventListener('click',()=>show(false));
 const saved=localStorage.getItem('dream-dash'),phone=matchMedia('(max-width:760px)').matches;show(phone?false:saved?saved==='1':innerWidth>1180);
 const bars=[...host.querySelectorAll('.vu-strip i')];
 setInterval(()=>{if(!document.body.classList.contains('dash-on')||document.hidden)return;const t=plus?.telemetry?.();if(!t)return;const s=getStats();
  const g=(id,p,v)=>{document.getElementById(id+'-arc')?.setAttribute('d',arc(p));set(id+'-val',v);};
  g('crowd',t.crowd/250000,`${Math.round(t.crowd/1000)}k`);g('vu',t.vu,`${Math.round(-40+t.vu*40)}dB`);g('wind',wind/3,`${wind.toFixed(1)}`);g('sun',(hour-6)/13,`${Math.floor(hour)}:${hour%1?'30':'00'}`);
  const dirs=['N','NE','E','SE','S','SW','W','NW'];set('d-heading',`${Math.round(t.heading)}° ${dirs[Math.round(t.heading/45)%8]}`);document.getElementById('d-needle').style.transform=`rotate(${t.heading}deg)`;
  set('d-alt',`${t.altitude.toFixed(1)} m`);set('d-dist',`${t.distance.toFixed(0)} m`);set('d-bus',t.buses.toLocaleString('en-US'));set('d-speech',globalThis.speechSynthesis?.speaking?'🔊 朗讀中':'待命');set('d-prog',s.progress);set('d-fps',`${s.fps} FPS`);
  bars.forEach((b,i)=>{const lv=t.vu*(.5+.5*Math.abs(Math.sin(performance.now()*.006+i*.7)));b.style.transform=`scaleY(${Math.max(.06,lv)})`;b.classList.toggle('hot',i>18&&lv>.5);});
 },200);
 return {show};
}
