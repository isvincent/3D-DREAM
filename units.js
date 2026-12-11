// Six teaching units that follow the textbook (Paragraphs 1–14). Each unit sets a 3D
// mood (light, wind, camera, lesson display) that reflects the meaning of the text.
export const units=[
 {id:'u1',title:'走進 1963 年的華盛頓',en:'A Day in History',book:0,acts:[],stop:'king',mood:{hour:10,wind:.8},character:'student',
  scene:'清晨的國家廣場，巴士陸續抵達，人潮湧向林肯紀念堂。先觀察人群規模、電視轉播台，感受「歷史時刻」。',
  goals:['說出演講的時間、地點與聽眾人數','理解 deliver a speech、turn out to be 等用語','用英文描述現場情景'],
  key:{en:'That speech turned out to be a decisive moment in the civil rights movement.',zh:'那場演講後來成為民權運動的關鍵時刻。'},
  words:['march','memorial','deliver a speech','turn out','within','racism'],
  frame:'If I were in the crowd that day, I would feel ___ because ___.',
  check:[
   {q:'When did King deliver the speech?',c:['August 28, 1963','July 4, 1776','August 28, 1968'],a:0},
   {q:'How many people were in the crowd?',c:['Over 250,000','About 2,500','About 25,000'],a:0},
   {q:'In the text, "turned out to be" means ___.',c:['proved to be','turned around','refused to be'],a:0}]},
 {id:'u2',title:'一百年後，仍然不自由',en:'A Promise Unfinished',book:1,acts:[0,1],stop:'memorial',mood:{hour:13,wind:.5},character:'worker',
  scene:'正午強光下，鏡頭停在林肯雕像的「象徵陰影」。旗幟幾乎不動，氣氛沉重，對應「鎖鏈」「孤島」等隱喻。',
  goals:['理解 Five score years 與《解放奴隸宣言》的關係','說明 segregation、discrimination 的意思','找出課文中的隱喻（island of poverty）'],
  key:{en:'One hundred years later, the Negro still is not free.',zh:'一百年後，黑人仍然不自由。'},
  words:['freedom','injustice','segregation','discrimination','nation','promise'],
  frame:'One hundred years later, ___ still ___.',
  check:[
   {q:'Who is the "great American" in whose symbolic shadow they stand?',c:['Abraham Lincoln','George Washington','John F. Kennedy'],a:0},
   {q:'"Five score years" means ___ years.',c:['one hundred','fifty','five hundred'],a:0},
   {q:'"A lonely island of poverty" describes ___.',c:['Black Americans living in poverty in a rich nation','a real island in the ocean','a quiet holiday place'],a:0}]},
 {id:'u3',title:'我們不會滿足',en:'We Cannot Be Satisfied',book:2,acts:[2,3],stop:'pool',mood:{hour:15,wind:1.6},character:'pastor',
  scene:'午後風起，倒影池水面波動——「直到正義如流水滾滾而下」。觀察水波與飄揚的旗幟，體會迫切感。',
  goals:['理解 We can never be satisfied as long as… 的排比句','說明 dignity 與「For Whites Only」標語的關係','體會從困境中仍說出夢想的力量'],
  key:{en:'We will not be satisfied until justice rolls down like waters, and righteousness like a mighty stream.',zh:'除非正義如流水滾滾而下，公義如江河浩浩蕩蕩，否則我們不會滿足。'},
  words:['justice','dignity','struggle','despair','hope','dream'],
  frame:'We cannot be satisfied as long as ___.',
  check:[
   {q:'"We will not be satisfied until justice rolls down like ___."',c:['waters','stones','fire'],a:0},
   {q:'A sign stating "For Whites Only" robs children of their ___.',c:['dignity','money','homework'],a:0},
   {q:'King\'s dream is "deeply rooted in the ___ dream."',c:['American','Georgian','British'],a:0}]},
 {id:'u4',title:'我有一個夢',en:'I Have a Dream',book:3,acts:[4,5],stop:'volunteer',mood:{hour:16.5,wind:1},character:'mother',
  scene:'金黃色的午後陽光灑在人群上。走進群眾，聽母親、學生說出他們的夢想——「以品格而非膚色評價人」。',
  goals:['理解 I have a dream that… 的重複修辭','說明 table of brotherhood、oasis 的意象','用 will be able to 寫出自己的夢想'],
  key:{en:'I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character.',zh:'我夢想有一天，我的四個孩子將生活在一個不以膚色、而以品格評價他們的國家。'},
  words:['character','equal','oppression','transform','join hands','rights'],
  frame:'I have a dream that one day ___ will be able to ___.',
  check:[
   {q:'King hopes his children will be judged by the content of their ___.',c:['character','clothes','grades'],a:0},
   {q:'Where will the sons of former slaves and slave owners sit down together?',c:['At the table of brotherhood','In a courtroom','On a city bus'],a:0},
   {q:'Mississippi will be transformed into "an oasis of ___ and justice."',c:['freedom','water','money'],a:0}]},
 {id:'u5',title:'讓自由之聲響起',en:'Let Freedom Ring',book:4,acts:[6,7],stop:'monument',mood:{hour:18,wind:2.2},character:'ally',
  scene:'夕陽西下，強風吹動旗幟，鏡頭望向東方的華盛頓紀念碑。想像自由之聲從每個村莊、每座城市響起。',
  goals:['理解 mountain of despair / stone of hope 的對比','找出 together 的重複與其效果','朗讀 Free at last! 體會節奏'],
  key:{en:'With this faith, we will be able to hew out of the mountain of despair a stone of hope.',zh:'憑著這個信念，我們將能從絕望之山中，鑿出一塊希望之石。'},
  words:['hope','despair','transform','struggle','community','peaceful'],
  frame:'Together, we will be able to ___.',
  check:[
   {q:'"Hew out of the mountain of despair a stone of ___."',c:['hope','gold','faith'],a:0},
   {q:'Freedom should ring from every ___ and every hamlet.',c:['village','school','river'],a:0},
   {q:'Which image shows the nation\'s conflicts becoming harmony?',c:['A beautiful symphony of brotherhood','A mighty stream','A lonely island'],a:0}]},
 {id:'u6',title:'夢想的回響',en:'A Voice That Still Matters',book:5,acts:[],stop:'radio',mood:{hour:11,wind:1},character:'teacher',
  scene:'電視攝影機與控制監視器把演講傳到數百萬個家庭。點選轉播台，思考一場演講如何改變法律與人心。',
  goals:['說明演講帶來的影響','理解 battle cry、conscience 的意思','用英文表達今日仍存在的不平等與行動'],
  key:{en:'The speech continues to inspire people to this day and will likely do so as long as inequality exists.',zh:'這篇演講至今仍激勵人心，只要不平等存在，它很可能會一直如此。'},
  words:['protest','respect','rights','community','promise','dream'],
  frame:'Today, people still need to ___ because ___.',
  check:[
   {q:'According to the writer, King\'s dream has ___.',c:['not yet been fully realized','been completely achieved','been forgotten'],a:0},
   {q:'The speech was to civil rights supporters what a ___ is to a warrior.',c:['battle cry','sword','map'],a:0},
   {q:'Why does the speech still inspire people?',c:['Because inequality still exists','Because it is very short','Because it is funny'],a:0}]}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Stable shuffle so choices are not always in the same position.
export function order(n,seed){return Array.from({length:n},(_,i)=>i).sort((a,b)=>((a*7+seed*5)%11)-((b*7+seed*5)%11));}

export function unitsView({state,vocabulary,icon,unitIndex,speechActs}){
 const done=state.unitsDone||[];const u=units[unitIndex];const ans=(state.unitAnswers||{})[u.id]||{};
 const nav=`<div class="unit-nav" role="list">${units.map((x,i)=>`<button role="listitem" data-unit="${i}" class="${i===unitIndex?'active':''} ${done.includes(x.id)?'done':''}"><small>單元 ${i+1}${done.includes(x.id)?' ✓':''}</small><span>${x.title}</span></button>`).join('')}</div>`;
 const words=u.words.map(w=>vocabulary.find(v=>v.word===w)).filter(Boolean);
 const answered=Object.keys(ans).length,correct=u.check.filter((q,i)=>ans[i]===q.a).length;
 return `<div class="section-tag">教學單元・${done.length}／6 完成</div>${nav}
 <article class="unit-card">
  <p class="eyebrow">UNIT ${unitIndex+1}・課本 ${['第1段','第2–4段','第5–6段','第7–10段','第11–13段','第14段'][u.book]}</p>
  <h3 class="content-title">${u.title}</h3><p class="unit-en" lang="en">${u.en} <button class="mini-say" data-pronounce="${esc(u.en)}" aria-label="朗讀 ${esc(u.en)}">${icon('volume')}</button></p>
  <div class="unit-step"><b>1</b><div><h4>情境導入・3D 意境</h4><p>${u.scene}</p><div class="button-row"><button class="primary-button" data-unit-scene="${unitIndex}">${icon('play')}進入單元場景</button><button class="secondary-button" data-unit-talk="${u.character}">與現場人物對話</button></div></div></div>
  <div class="unit-step"><b>2</b><div><h4>學習目標</h4><ul>${u.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div></div>
  <div class="unit-step"><b>3</b><div><h4>關鍵句</h4><blockquote class="english-summary" lang="en">${esc(u.key.en)}</blockquote><p class="zh-line">${u.key.zh}</p><div class="button-row"><button class="secondary-button" data-pronounce="${esc(u.key.en)}">${icon('volume')}聽關鍵句</button><button class="secondary-button" data-unit-book="${u.book}">${icon('book')}閱讀課本原文</button>${u.acts.length?`<button class="secondary-button" data-speech-index="${u.acts[0]}">情境演講：${esc(speechActs[u.acts[0]].title)}</button>`:''}</div></div></div>
  <div class="unit-step"><b>4</b><div><h4>單元字詞與例句</h4><div class="unit-words">${words.map(w=>`<div class="unit-word"><div><button class="mini-say" data-pronounce="${esc(w.word)}" aria-label="發音 ${esc(w.word)}">${icon('volume')}</button><strong lang="en">${esc(w.word)}</strong> <span class="ipa">${esc(w.ipa)}</span> <em>${esc(w.part)}</em> ${esc(w.zh)}</div><p lang="en" class="small-copy">${esc(w.definition)}</p><p lang="en"><button class="mini-say" data-pronounce="${esc(w.example)}" aria-label="朗讀例句">${icon('volume')}</button>${esc(w.example)}</p><p class="zh-line">${esc(w.translation)}</p></div>`).join('')}</div><button class="back-link" data-exam-start="match:${unitIndex}">用這些字詞玩配對遊戲 →</button></div></div>
  <div class="unit-step"><b>5</b><div><h4>單元小測 <span class="float-right">${answered}/${u.check.length} 題・答對 ${correct}</span></h4>${u.check.map((q,qi)=>{const sel=ans[qi],has=sel!==undefined;return `<div class="quiz unit-quiz"><p lang="en"><button class="mini-say" data-pronounce="${esc(q.q.replace(/_+/g,'blank'))}" aria-label="朗讀題目">${icon('volume')}</button>${qi+1}. ${esc(q.q)}</p>${order(q.c.length,qi+unitIndex).map(ci=>`<button class="quiz-choice ${has?(ci===q.a?'correct':ci===sel?'wrong':''):''}" data-unit-answer="${qi}:${ci}" ${has?'disabled':''} data-say="${esc(q.c[ci])}"><span lang="en">${esc(q.c[ci])}</span></button>`).join('')}</div>`;}).join('')}${answered===u.check.length&&correct<u.check.length?'<button class="secondary-button full-width" data-unit-retry="1">重新作答</button>':''}</div></div>
  <div class="unit-step"><b>6</b><div><h4>說說看・寫寫看</h4><p class="english-summary" lang="en">${esc(u.frame)}</p><button class="secondary-button" data-pronounce="${esc(u.frame.replace(/_+/g,' blank '))}">${icon('volume')}聽句型</button></div></div>
  <div class="button-row"><button class="secondary-button" data-unit="${Math.max(0,unitIndex-1)}" ${unitIndex===0?'disabled':''}>上一單元</button><button class="primary-button" data-unit-complete="${unitIndex}">${done.includes(u.id)?'已完成 ✓ 下一單元':'完成本單元'}</button></div>
 </article>`;
}
