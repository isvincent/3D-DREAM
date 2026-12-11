// Learning history: every meaningful action is stored locally with a timestamp,
// summarised in a dialog and exported as CSV, JSON or a printable HTML report.
const KEY='dream-learning-log-v1';
const PROFILE_KEY='dream-student-profile-v1';
const MAX_EVENTS=3000;
export const eventTypes={
 session:'開始學習',tab:'開啟單元分頁',visit:'探索3D地點',read:'完成閱讀',book:'讀完課本段落',speech:'完成情境演講',
 pronounce:'發音練習',quiz:'練習作答',exam:'測驗成績',match:'配對遊戲',builder:'句子重組',writing:'寫作',unit:'教學單元',
 scene:'3D互動',word:'收藏字詞',export:'匯出紀錄'
};
let events=[];let profile={name:'',className:'',seat:''};
try{events=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(events))events=[];}catch{events=[];}
try{profile={...profile,...JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}')};}catch{}
const sessionStart=Date.now();let activeMs=0,lastBeat=Date.now(),lastPronounce={text:'',time:0};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(events.slice(-MAX_EVENTS)));}catch{}}
export function logEvent(type,detail,data={}){
 // Collapse rapid repeated pronunciation of the same text into one entry.
 if(type==='pronounce'){const now=Date.now();if(lastPronounce.text===detail&&now-lastPronounce.time<4000)return;lastPronounce={text:detail,time:now};}
 events.push({time:new Date().toISOString(),type,detail:String(detail).slice(0,240),...data});
 if(events.length>MAX_EVENTS)events=events.slice(-MAX_EVENTS);persist();
 document.dispatchEvent(new CustomEvent('dream-log',{detail:{type,detail}}));
}
export function getEvents(){return events.slice();}
export function getProfile(){return {...profile};}
export function setProfile(next){profile={...profile,...next};try{localStorage.setItem(PROFILE_KEY,JSON.stringify(profile));}catch{}}
export function clearLog(){events=[];persist();}
// Count focused minutes only while the page is visible.
setInterval(()=>{const now=Date.now(),step=now-lastBeat;lastBeat=now;if(document.hidden||step>70000)return;activeMs+=step;try{localStorage.setItem(KEY+'-ms',String((+localStorage.getItem(KEY+'-ms')||0)+step));}catch{}},15000);
document.addEventListener('visibilitychange',()=>{lastBeat=Date.now();});
export function totalMinutes(){try{return Math.round((+localStorage.getItem(KEY+'-ms')||0)/60000);}catch{return Math.round(activeMs/60000);}}
logEvent('session','開啟教材',{device:matchMedia('(max-width:760px)').matches?'mobile':'desktop'});

export function summary(){
 const count=t=>events.filter(e=>e.type===t).length;
 const exams=events.filter(e=>e.type==='exam');
 const best=exams.reduce((m,e)=>Math.max(m,e.percent||0),0);
 const days=new Set(events.map(e=>e.time.slice(0,10))).size;
 const words=new Set(events.filter(e=>e.type==='pronounce').map(e=>e.detail.toLowerCase()));
 return {events:events.length,days,minutes:totalMinutes(),pronounce:count('pronounce'),uniqueSpoken:words.size,quiz:count('quiz'),correct:events.filter(e=>e.type==='quiz'&&e.correct).length,exams:exams.length,best,latest:exams.at(-1)?.percent??null,units:new Set(events.filter(e=>e.type==='unit'&&e.done).map(e=>e.detail)).size,visits:new Set(events.filter(e=>e.type==='visit').map(e=>e.detail)).size,scene:count('scene')};
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=iso=>{const d=new Date(iso);return `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;};
function resultText(e){if(e.type==='exam')return `${e.score}/${e.total}（${e.percent}%）`;if(e.type==='quiz'||e.type==='match')return e.correct?'答對':'答錯';if(e.type==='unit')return e.done?'完成':'開始';return '';}

export function historyView(){
 const s=summary(),p=profile,list=events.slice(-60).reverse();
 const bars=Object.entries(eventTypes).map(([k,label])=>[label,events.filter(e=>e.type===k).length]).filter(x=>x[1]>0);
 const max=Math.max(1,...bars.map(b=>b[1]));
 const examRows=events.filter(e=>e.type==='exam').slice(-8);
 return `<form class="profile-form" id="profile-form" autocomplete="off"><label>姓名<input name="name" maxlength="30" value="${esc(p.name)}" placeholder="例：王小明"></label><label>班級<input name="className" maxlength="20" value="${esc(p.className)}" placeholder="例：101"></label><label>座號<input name="seat" maxlength="6" value="${esc(p.seat)}" placeholder="例：12"></label></form>
 <div class="history-stats">
  <div><strong>${s.minutes}</strong><span>專注分鐘</span></div><div><strong>${s.days}</strong><span>學習天數</span></div><div><strong>${s.pronounce}</strong><span>發音次數</span></div><div><strong>${s.uniqueSpoken}</strong><span>練過的字句</span></div>
  <div><strong>${s.quiz?Math.round(s.correct/s.quiz*100)+'%':'—'}</strong><span>練習答對率</span></div><div><strong>${s.best?s.best+'%':'—'}</strong><span>測驗最高分</span></div><div><strong>${s.units}/6</strong><span>完成單元</span></div><div><strong>${s.visits}/6</strong><span>探索地點</span></div>
 </div>
 ${examRows.length?`<h3>測驗成績趨勢</h3><div class="exam-trend" role="img" aria-label="最近${examRows.length}次測驗分數">${examRows.map(e=>`<div class="exam-bar"><i style="height:${Math.max(4,e.percent)}%"></i><span>${e.percent}</span><small>${fmt(e.time).slice(5,10)}</small></div>`).join('')}</div>`:''}
 <h3>學習活動分布</h3><div class="activity-bars">${bars.map(([l,n])=>`<div><span>${l}</span><i style="width:${n/max*100}%"></i><b>${n}</b></div>`).join('')||'<p class="small-copy">尚無紀錄。</p>'}</div>
 <h3>最近學習歷程（最新 60 筆，共 ${s.events} 筆）</h3>
 <ol class="history-timeline">${list.map(e=>`<li><time>${fmt(e.time)}</time><b>${eventTypes[e.type]||e.type}</b><span>${esc(e.detail)}</span>${resultText(e)?`<em class="${e.correct===false?'bad':''}">${resultText(e)}</em>`:''}</li>`).join('')}</ol>
 <div class="button-row history-actions"><button class="primary-button" data-history="csv">匯出 CSV（Excel）</button><button class="secondary-button" data-history="json">匯出 JSON</button><button class="secondary-button" data-history="html">學習報告（可列印）</button><button class="secondary-button" data-history="txt">筆記與文章 TXT</button></div>
 <button class="back-link danger-link" data-history="clear">清除學習歷程</button>
 <p class="signal-caption">所有紀錄只存在這台裝置的瀏覽器，不會上傳。換裝置或清除瀏覽資料前，請先匯出交給老師。</p>`;
}
function download(name,content,type){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function fileBase(){const p=profile;return ['dream-learning',p.className,p.seat,p.name].filter(Boolean).join('-').replace(/[\\/:*?"<>|\s]+/g,'_');}
export function exportHistory(kind,extra={}){
 const s=summary(),p=profile;
 if(kind==='csv'){
  const rows=[['姓名','班級','座號','時間','類型','內容','結果','分數','總分','百分比'],...events.map(e=>[p.name,p.className,p.seat,fmt(e.time),eventTypes[e.type]||e.type,e.detail,resultText(e),e.score??'',e.total??'',e.percent??''])];
  const csv='﻿'+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  download(fileBase()+'.csv',csv,'text/csv;charset=utf-8');
 }else if(kind==='json'){
  download(fileBase()+'.json',JSON.stringify({app:'I Have a Dream 3D English Classroom',exported:new Date().toISOString(),student:p,summary:s,progress:extra.state||null,events},null,2),'application/json');
 }else if(kind==='html'){
  const exams=events.filter(e=>e.type==='exam');
  const html=`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><title>學習報告 ${esc(p.name)}</title><style>body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;max-width:860px;margin:30px auto;padding:0 20px;color:#183e36}h1{border-bottom:3px solid #183e36;padding-bottom:8px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #ccd;padding:5px 7px;text-align:left}th{background:#eef2ec}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.g div{border:1px solid #ccd;border-radius:8px;padding:10px;text-align:center}.g b{display:block;font-size:24px}@media print{button{display:none}}</style></head><body><button onclick="print()">列印 / 存成 PDF</button><h1>I Have a Dream・3D 英語學習報告</h1><p>姓名：${esc(p.name)||'＿＿＿＿'}　班級：${esc(p.className)||'＿＿'}　座號：${esc(p.seat)||'＿＿'}　匯出時間：${fmt(new Date().toISOString())}</p><div class="g"><div><b>${s.minutes}</b>專注分鐘</div><div><b>${s.days}</b>學習天數</div><div><b>${s.pronounce}</b>發音次數</div><div><b>${s.best||0}%</b>測驗最高分</div><div><b>${s.units}/6</b>完成單元</div><div><b>${s.visits}/6</b>探索地點</div><div><b>${s.quiz}</b>練習題數</div><div><b>${s.quiz?Math.round(s.correct/s.quiz*100):0}%</b>練習答對率</div></div><h2>測驗紀錄</h2><table><tr><th>時間</th><th>測驗</th><th>分數</th></tr>${exams.map(e=>`<tr><td>${fmt(e.time)}</td><td>${esc(e.detail)}</td><td>${e.score}/${e.total}（${e.percent}%）</td></tr>`).join('')||'<tr><td colspan="3">尚未測驗</td></tr>'}</table><h2>完整學習歷程（${events.length} 筆）</h2><table><tr><th>時間</th><th>類型</th><th>內容</th><th>結果</th></tr>${events.map(e=>`<tr><td>${fmt(e.time)}</td><td>${eventTypes[e.type]||e.type}</td><td>${esc(e.detail)}</td><td>${resultText(e)}</td></tr>`).join('')}</table><p>老師評語：</p><div style="height:90px;border:1px solid #ccd"></div></body></html>`;
  download(fileBase()+'-report.html',html,'text/html;charset=utf-8');
 }
 logEvent('export',kind.toUpperCase());
}
