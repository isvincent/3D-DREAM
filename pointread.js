// Point-and-read: tap any word on the page to hear it, then play the whole sentence.
// Long-press / right-click a button reads the button text; selecting text reads the selection.
const KEY='dream-pointread-v1';
const CJK=/[\u3400-\u9fff\uf900-\ufaff]/;
let enabled=localStorage.getItem(KEY)!=='off';
let onSpeak=()=>{};let popup;let current={word:'',sentence:''};
const skip='button,a,input,textarea,select,option,summary,label,canvas,video,iframe,[contenteditable],.no-pointread,#pointread-pop,.hotspot';
function rate(){try{return JSON.parse(localStorage.getItem('dream-b1-v1')||'{}').rate||.9;}catch{return .9;}}
export function langOf(text){const cjk=(text.match(new RegExp(CJK.source,'g'))||[]).length,latin=(text.match(/[A-Za-z]/g)||[]).length;return cjk>latin*.35?'zh-TW':'en';}
export function say(text,lang){
 text=String(text||'').replace(/\s+/g,' ').trim();if(!text)return false;
 if(!('speechSynthesis'in window)){toast('這個瀏覽器無法合成語音，請改用 Chrome、Edge 或 Safari。');return false;}
 lang=lang||langOf(text);speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text),voices=speechSynthesis.getVoices();
 if(lang==='zh-TW'){u.voice=voices.find(v=>/zh[-_]TW/i.test(v.lang))||voices.find(v=>/zh[-_](HK|Hant)/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang))||null;u.lang=u.voice?.lang||'zh-TW';u.rate=1;}
 else{u.voice=voices.find(v=>v.lang==='en-US'&&/Google|Natural|Samantha|Aria|Jenny/i.test(v.name))||voices.find(v=>v.lang==='en-US')||voices.find(v=>/^en[-_]/i.test(v.lang))||null;u.lang=u.voice?.lang||'en-US';u.rate=rate();}
 speechSynthesis.speak(u);onSpeak(text,lang);return true;
}
function toast(text){const t=document.getElementById('toast');if(!t)return;t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000);}
function caretAt(x,y){
 if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);return p&&{node:p.offsetNode,offset:p.offset};}
 if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);return r&&{node:r.startContainer,offset:r.startOffset};}
 return null;
}
function segments(text,granularity,locale){
 if(globalThis.Intl?.Segmenter){return [...new Intl.Segmenter(locale,{granularity}).segment(text)].map(s=>({text:s.segment,start:s.index,word:s.isWordLike!==false}));}
 const re=granularity==='word'?/[A-Za-z'’\-]+|[\u3400-\u9fff]{1,2}|\S/g:/[^.!?。！？]+[.!?。！？]*\s*/g;const out=[];let m;while((m=re.exec(text)))out.push({text:m[0],start:m.index,word:true});return out;
}
function pick(text,offset,granularity){const locale=langOf(text)==='zh-TW'?'zh-Hant':'en';for(const s of segments(text,granularity,locale)){if(offset>=s.start&&offset<=s.start+s.text.length&&(granularity==='sentence'||s.word))return s.text.trim();}return '';}
function blockOf(node){let el=node.parentElement;while(el&&el!==document.body&&getComputedStyle(el).display==='inline')el=el.parentElement;return el||document.body;}
function locate(e){
 const target=e.target;if(!(target instanceof Element)||target.closest(skip))return null;
 const c=caretAt(e.clientX,e.clientY);if(!c||c.node.nodeType!==3||!c.node.data.trim())return null;
 // Ignore clicks on empty space next to the text.
 const r=document.createRange();r.selectNodeContents(c.node);const inside=[...r.getClientRects()].some(b=>e.clientX>=b.left-2&&e.clientX<=b.right+2&&e.clientY>=b.top-2&&e.clientY<=b.bottom+2);if(!inside)return null;
 const block=blockOf(c.node),pre=document.createRange();pre.setStart(block,0);pre.setEnd(c.node,c.offset);
 const blockText=block.textContent,globalOffset=pre.toString().length;
 let word=pick(c.node.data,Math.min(c.offset,c.node.data.length-1),'word');
 if(!word||!/[\p{L}\p{N}]/u.test(word))return null;
 const sentence=pick(blockText,globalOffset,'sentence')||blockText.trim();
 return {word,sentence:sentence.slice(0,600)};
}
function show(x,y,data,label){
 if(!popup){popup=document.createElement('div');popup.id='pointread-pop';popup.setAttribute('role','dialog');popup.setAttribute('aria-label','點讀發音');document.body.appendChild(popup);
  popup.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.pr==='word')say(current.word);if(b.dataset.pr==='sentence')say(current.sentence);if(b.dataset.pr==='close')hide();});}
 current=data;const zh=langOf(data.word)==='zh-TW';
 popup.innerHTML=`<div class="pr-word" lang="${zh?'zh-Hant':'en'}">${esc(data.word)}</div><div class="pr-actions"><button data-pr="word" aria-label="再唸一次">🔊 ${label||(zh?'詞語':'單字')}</button>${data.sentence&&data.sentence!==data.word?`<button data-pr="sentence">🔊 整句</button>`:''}<button data-pr="close" aria-label="關閉">✕</button></div>${data.sentence&&data.sentence!==data.word?`<p class="pr-sentence" lang="${langOf(data.sentence)==='zh-TW'?'zh-Hant':'en'}">${esc(data.sentence.length>160?data.sentence.slice(0,157)+'…':data.sentence)}</p>`:''}`;
 popup.classList.add('show');const w=Math.min(320,innerWidth-16);popup.style.width=w+'px';
 const left=Math.max(8,Math.min(innerWidth-w-8,x-w/2));const h=popup.offsetHeight;const top=y+18+h>innerHeight-8?Math.max(8,y-h-14):y+18;
 popup.style.left=left+'px';popup.style.top=top+'px';
}
function hide(){popup?.classList.remove('show');}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function syncButton(){const b=document.getElementById('pointread-toggle');if(!b)return;b.setAttribute('aria-pressed',enabled);b.querySelector('.button-label').textContent=enabled?'點讀開':'點讀關';document.body.classList.toggle('pointread-on',enabled);}
export function initPointRead({speakHook}={}){
 if(speakHook)onSpeak=speakHook;syncButton();
 document.getElementById('pointread-toggle')?.addEventListener('click',()=>{enabled=!enabled;localStorage.setItem(KEY,enabled?'on':'off');syncButton();hide();toast(enabled?'點讀已開啟：點任何英文或中文字詞即可發音，按「整句」朗讀句子；長按按鈕可朗讀按鈕文字。':'點讀已關閉。');});
 document.addEventListener('click',e=>{
  if(e.target.closest?.('#pointread-pop'))return;
  if(!enabled){hide();return;}
  const sel=getSelection();if(sel&&!sel.isCollapsed&&sel.toString().trim().length>1){const text=sel.toString().trim();show(e.clientX,e.clientY,{word:text.slice(0,600),sentence:''},'選取文字');say(text);return;}
  const data=locate(e);if(!data){hide();return;}
  show(e.clientX,e.clientY,data);say(data.word);
 },true);
 // Long-press (touch) or right-click on buttons, choices and labels reads their text.
 document.addEventListener('contextmenu',e=>{if(!enabled)return;const el=e.target.closest?.('button,.quiz-choice,label,a,summary,option');if(!el||el.closest('#pointread-pop'))return;const text=(el.getAttribute('data-say')||el.innerText||el.getAttribute('aria-label')||'').replace(/^[A-C]\s*\n?/,'').trim();if(!text)return;e.preventDefault();show(e.clientX,e.clientY,{word:text,sentence:''},'朗讀');say(text);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
 document.addEventListener('scroll',hide,true);
 if('speechSynthesis'in window)speechSynthesis.onvoiceschanged=()=>{};
}
