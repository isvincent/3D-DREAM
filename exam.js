// Practice games and a scored test built from the vocabulary and unit questions.
import {units,order} from './units.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const blank=(sentence,word)=>{const stem=word.split(' ')[0].replace(/e$/,'').slice(0,Math.max(3,word.length-2));const re=new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\w*|\\b${stem}\\w*`,'i');return re.test(sentence)?sentence.replace(re,'_____'):sentence+' (_____)';};
let ex={mode:'home'};

export function startExam(mode,vocabulary,unitIndex){
 const pool=unitIndex!==undefined&&unitIndex!==''?units[+unitIndex].words.map(w=>vocabulary.find(v=>v.word===w)).filter(Boolean):vocabulary;
 if(mode==='match'||mode==='sentence'){const items=shuffle(pool).slice(0,mode==='match'?6:5);ex={mode,items,right:shuffle(items.map((_,i)=>i)),pairs:{},pick:null,wrong:null,moves:0,start:Date.now(),unit:unitIndex};}
 else if(mode==='listen'){const qs=shuffle(vocabulary).slice(0,8).map(w=>{const others=shuffle(vocabulary.filter(v=>v!==w)).slice(0,3);return {type:'listen',audio:w.word,prompt:'聽發音，選出正確的字詞',choices:shuffle([w,...others]).map(v=>v.word),answer:w.word,explain:`${w.word}：${w.zh}`};});ex={mode,qs,i:0,answers:[],start:Date.now(),title:'聽音選字'};}
 else if(mode==='exam'){ex={mode,qs:buildExam(vocabulary,unitIndex),i:0,answers:[],start:Date.now(),title:unitIndex!==undefined&&unitIndex!==''?`單元${+unitIndex+1}測驗`:'綜合測驗'};}
 else ex={mode:'home'};
}
function buildExam(vocabulary,unitIndex){
 const pool=unitIndex!==undefined&&unitIndex!==''?units[+unitIndex].words.map(w=>vocabulary.find(v=>v.word===w)).filter(Boolean):vocabulary;
 const pick=(w,n=3)=>shuffle(vocabulary.filter(v=>v!==w)).slice(0,n);
 const ws=shuffle(pool);const qs=[];
 ws.slice(0,2).forEach(w=>qs.push({type:'meaning',prompt:'選出這個字詞的中文意思',en:w.word,audio:w.word,choices:shuffle([w,...pick(w)]).map(v=>v.zh),answer:w.zh,explain:`${w.word} ${w.ipa}：${w.zh}。${w.definition}`}));
 ws.slice(2,4).forEach(w=>qs.push({type:'reverse',prompt:`哪個英文字詞的意思是「${w.zh}」？`,choices:shuffle([w,...pick(w)]).map(v=>v.word),answer:w.word,explain:`${w.word}：${w.example}`}));
 ws.slice(4,6).concat(ws.slice(0,1)).slice(0,2).forEach(w=>qs.push({type:'cloze',prompt:'選出最適合填入例句的字詞',en:blank(w.example,w.word),audio:null,choices:shuffle([w,...pick(w)]).map(v=>v.word),answer:w.word,explain:`${w.example}（${w.translation}）`}));
 ws.slice(1,3).forEach(w=>qs.push({type:'listen',prompt:'聽例句，選出句中出現的字詞',audio:w.example,choices:shuffle([w,...pick(w)]).map(v=>v.word),answer:w.word,explain:`${w.example}（${w.translation}）`}));
 const checks=(unitIndex!==undefined&&unitIndex!==''?[units[+unitIndex]]:shuffle(units)).flatMap(u=>u.check.map(c=>({...c,u})));
 shuffle(checks).slice(0,2).forEach(c=>qs.push({type:'reading',prompt:`課文理解・${c.u.title}`,en:c.q,audio:c.q.replace(/_+/g,'blank'),choices:shuffle(c.c),answer:c.c[c.a],explain:`正確答案：${c.c[c.a]}`}));
 return qs;
}
export function examView({icon,state,vocabulary}){
 const say=t=>`<button class="mini-say" data-pronounce="${esc(t)}" aria-label="發音">${icon('volume')}</button>`;
 if(ex.mode==='home'){const best=state.examBest||0;return `<div class="section-tag">練習與測驗</div><h3 class="content-title">選擇一種挑戰</h3><p class="small-copy">所有字詞與句子都可以按 🔊 發音；成績會自動記入「學習歷程」。</p>
  <div class="exam-grid">
   <button class="exam-card" data-exam-start="match:"><b>🧩 單字配對</b><span>英文字詞 ↔ 中文與英英解釋</span></button>
   <button class="exam-card" data-exam-start="sentence:"><b>📝 例句配對</b><span>把字詞放回正確的例句</span></button>
   <button class="exam-card" data-exam-start="listen:"><b>🎧 聽音選字</b><span>8 題聽力辨識</span></button>
   <button class="exam-card primary" data-exam-start="exam:"><b>🏆 綜合測驗</b><span>10 題・字義、克漏字、聽力、課文理解</span></button>
  </div>
  <h4>單元測驗</h4><div class="unit-exam-list">${units.map((u,i)=>`<button class="secondary-button" data-exam-start="exam:${i}">單元${i+1}・${u.title}</button>`).join('')}</div>
  <p class="detail-note">最高分：<strong>${best}%</strong>・已完成測驗 ${state.examCount||0} 次</p>`;}
 if(ex.mode==='match'||ex.mode==='sentence'){
  const done=Object.keys(ex.pairs).length,total=ex.items.length,finished=done===total;
  const left=ex.items.map((w,i)=>{const paired=ex.pairs[i]!==undefined;const text=ex.mode==='match'?w.word:blank(w.example,w.word);return `<button class="match-item ${paired?'paired':''} ${ex.pick===i?'picked':''} ${ex.wrong?.[0]===i?'shake':''}" data-match-left="${i}" ${paired?'disabled':''} lang="en" data-say="${esc(ex.mode==='match'?w.word:w.example)}">${esc(text)}</button>`;}).join('');
  const right=ex.right.map(i=>{const w=ex.items[i];const paired=Object.values(ex.pairs).includes(i);return `<button class="match-item ${paired?'paired':''} ${ex.wrong?.[1]===i?'shake':''}" data-match-right="${i}" ${paired?'disabled':''} data-say="${esc(ex.mode==='match'?w.definition:w.word)}">${ex.mode==='match'?`<b>${esc(w.zh)}</b><small lang="en">${esc(w.definition)}</small>`:`<b lang="en">${esc(w.word)}</b><small>${esc(w.zh)}</small>`}</button>`;}).join('');
  return `<div class="quiz-index">${ex.mode==='match'?'單字配對':'例句配對'}${ex.unit!==undefined&&ex.unit!==''?`・單元${+ex.unit+1}`:''} <span class="float-right">配對 ${done}/${total}・嘗試 ${ex.moves} 次</span></div>
  <p class="small-copy">先點左邊，再點右邊配對。長按（或右鍵）任一卡片可朗讀。</p>
  <div class="match-board"><div>${left}</div><div>${right}</div></div>
  ${finished?`<div class="quiz-feedback" role="status"><strong>完成！</strong> 共嘗試 ${ex.moves} 次，用時 ${Math.round((Date.now()-ex.start)/1000)} 秒，正確率 ${Math.round(total/ex.moves*100)}%。</div><div class="match-review">${ex.items.map(w=>`<p lang="en">${say(w.word)}<b>${esc(w.word)}</b> — ${say(w.example)}${esc(w.example)}</p>`).join('')}</div>`:''}
  <div class="button-row"><button class="secondary-button" data-exam-start="home:">返回</button><button class="primary-button" data-exam-start="${ex.mode}:${ex.unit??''}">再玩一次</button></div>`;}
 const q=ex.qs[ex.i];
 if(!q){const score=ex.answers.filter(a=>a.ok).length,total=ex.qs.length,pct=Math.round(score/total*100);
  return `<div class="exam-result"><div class="score-ring" style="--p:${pct}"><strong>${pct}</strong><span>分</span></div><h3>${ex.title}完成</h3><p>答對 ${score}／${total} 題・用時 ${Math.round((Date.now()-ex.start)/1000)} 秒</p><p class="detail-text">${pct>=90?'太棒了！你已掌握本課重點。':pct>=70?'表現不錯，複習錯題就更完整了。':'建議回到單元與字詞頁再複習一次。'}</p></div>
  <h4>答題檢討</h4><ol class="review-list">${ex.qs.map((q,i)=>{const a=ex.answers[i];return `<li class="${a.ok?'ok':'bad'}"><div>${q.en?`<span lang="en">${esc(q.en)}</span>`:esc(q.prompt)} ${q.audio?say(q.audio):''}</div><div>你的答案：<b>${esc(a.choice)}</b> ${a.ok?'✓':`✗ 正確：<b>${esc(q.answer)}</b>`}</div><small>${esc(q.explain)}</small></li>`;}).join('')}</ol>
  <div class="button-row"><button class="secondary-button" data-exam-start="home:">返回</button><button class="primary-button" data-exam-start="${ex.mode}:${ex.unitArg??''}">再測一次</button></div>`;}
 const a=ex.answers[ex.i];
 return `<div class="quiz-index">${ex.title} 第 ${ex.i+1}／${ex.qs.length} 題 <span class="float-right">答對 ${ex.answers.filter(x=>x.ok).length}</span></div><div class="exam-progress"><i style="width:${ex.i/ex.qs.length*100}%"></i></div>
 <div class="quiz"><h3>${esc(q.prompt)}</h3>${q.en?`<p class="english-question" lang="en">${esc(q.en)} ${q.audio&&q.type!=='listen'?say(q.audio):''}</p>`:''}
 ${q.type==='listen'?`<button class="primary-button full-width" data-pronounce="${esc(q.audio)}">${icon('volume')}播放（可重複）</button>`:''}
 ${q.choices.map(c=>`<button class="quiz-choice ${a?(c===q.answer?'correct':c===a.choice?'wrong':''):''}" data-exam-answer="${esc(c)}" ${a?'disabled':''} data-say="${esc(c)}"><span ${/[a-z]/i.test(c)?'lang="en"':''}>${esc(c)}</span></button>`).join('')}
 ${a?`<div class="quiz-feedback" role="status"><strong>${a.ok?'答對了！':'再接再厲。'}</strong> ${esc(q.explain)}</div><button class="primary-button full-width" data-exam-next="1">${ex.i===ex.qs.length-1?'查看成績':'下一題'}</button>`:''}</div>`;
}
// Returns an event for the learning log when something worth recording happens.
export function handleExam(d,{vocabulary,state,save,speak}){
 if(d.examStart!==undefined){const [mode,unit]=d.examStart.split(':');startExam(mode,vocabulary,unit);if(ex.mode==='exam'||ex.mode==='listen')ex.unitArg=unit;return {render:true};}
 if(d.matchLeft!==undefined){ex.pick=+d.matchLeft;ex.wrong=null;const w=ex.items[ex.pick];speak(ex.mode==='match'?w.word:w.example);return {render:true};}
 if(d.matchRight!==undefined){if(ex.pick===null)return {toast:'請先點選左邊的卡片。'};ex.moves++;const r=+d.matchRight,l=ex.pick,ok=r===l;ex.pick=null;
  if(ok){ex.pairs[l]=r;ex.wrong=null;}else ex.wrong=[l,r];
  const finished=Object.keys(ex.pairs).length===ex.items.length;const out={render:true,log:['match',`${ex.mode==='match'?'單字':'例句'}配對：${ex.items[l].word}`,{correct:ok}]};
  if(finished){const pct=Math.round(ex.items.length/ex.moves*100);out.log2=['exam',`${ex.mode==='match'?'單字配對':'例句配對'}遊戲`,{score:ex.items.length,total:ex.moves,percent:pct}];}
  return out;}
 if(d.examAnswer!==undefined){const q=ex.qs[ex.i];if(ex.answers[ex.i])return {};const ok=d.examAnswer===q.answer;ex.answers[ex.i]={choice:d.examAnswer,ok};if(ok)speak(q.type==='cloze'?q.explain.split('（')[0]:q.answer.match(/[a-z]/i)?q.answer:(q.en||''));return {render:true,log:['quiz',`${ex.title}：${q.en||q.prompt}`,{correct:ok}]};}
 if(d.examNext!==undefined){ex.i++;if(ex.i>=ex.qs.length){const score=ex.answers.filter(a=>a.ok).length,total=ex.qs.length,pct=Math.round(score/total*100);state.examBest=Math.max(state.examBest||0,pct);state.examCount=(state.examCount||0)+1;save();return {render:true,top:true,log:['exam',ex.title,{score,total,percent:pct}]};}return {render:true,top:true};}
 return null;
}
export function examMode(){return ex.mode;}
