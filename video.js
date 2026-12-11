export const lessonVideo={
 id:'uaMA80xGsDc',
 url:'https://www.youtube.com/watch?v=uaMA80xGsDc',
 embedUrl:'https://www.youtube-nocookie.com/embed/uaMA80xGsDc?playsinline=1&rel=0&cc_lang_pref=en',
 title:'I Have a Dream · Selected YouTube video',
 originalTitle:'史上最偉大演講：「我有一個夢想」中文版＿馬丁路德金恩',
 channel:'伊凡Ivan.C'
};

export function watchView(){return `<div class="section-tag">觀看真實影片</div><h3 class="intro-title">讓演講，真正發聲。</h3><p class="small-copy">觀看你指定的影片，連結剛剛讀過的文字與探索過的歷史現場。</p><div class="video-lesson-player" data-video-container><div class="video-placeholder"><span class="video-play-mark" aria-hidden="true">▶</span><strong>I Have a Dream</strong><span>本課程指定影片</span><button class="video-load-button" data-video-action="play">載入 YouTube 播放器</button></div></div><div class="video-source"><strong lang="zh-Hant">${lessonVideo.originalTitle}</strong><span>上傳頻道： ${lessonVideo.channel}</span></div><div class="video-actions"><button class="secondary-button" data-video-action="theatre">放大播放</button><a class="secondary-button" href="${lessonVideo.url}" target="_blank" rel="noopener">前往 YouTube 觀看</a></div><p class="signal-caption">The video streams from YouTube and needs an internet connection. Press Play in the player to start. If it is unavailable here, use 前往 YouTube 觀看.</p><div class="video-language-tip"><strong>讓觀看更容易理解</strong><p>可以放慢速度、暫停並重播短片段；若影片有提供英文字幕，也可從播放器開啟。</p></div><div class="video-learning-step"><span>觀看前・先預測</span><p>在林肯紀念堂前，你預期會看見哪些畫面？可試著用一句英文回答。</p><em>“I think I will see…”</em></div><div class="video-learning-step"><span>觀看中・聽節奏與重複</span><p>找出一個重複出現的短語，暫停後試著跟讀；也留意演講節奏與群眾的反應。</p></div><div class="video-learning-step"><span>觀看後・連結文本與自己</span><p>分享一個你注意到的細節與想法。以下英文開頭可以幫助你表達。</p><em>“One thing I noticed was…”<br>“The message matters because…”</em></div><div class="zh-support" lang="zh-Hant">觀看前先預測現場畫面；觀看時留意重複語句、說話節奏與聽眾反應；觀看後用自己的英文分享觀察與想法。播放器載入後，請再按播放鍵開始。</div>`;}

export function stopVideos(root=document){root.querySelectorAll('iframe[data-lesson-video]').forEach(frame=>{const container=frame.closest('[data-video-container]');frame.remove();if(container){const button=document.createElement('button');button.className='video-load-button video-reload-button';button.dataset.videoAction='play';button.textContent='重新載入 YouTube 播放器';container.replaceChildren(button);}});}

export function initVideo({beforePlay,showDialog}){
 function createPlayer(){const frame=document.createElement('iframe');frame.src=lessonVideo.embedUrl;frame.title=lessonVideo.title;frame.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.setAttribute('data-lesson-video',lessonVideo.id);return frame;}
 document.addEventListener('click',async event=>{const button=event.target.closest('[data-video-action]');if(!button)return;
  const action=button.dataset.videoAction;
  if(action==='play'){await beforePlay();const container=button.closest('[data-video-container]');container.replaceChildren(createPlayer());}
  if(action==='theatre'){await beforePlay();stopVideos();showDialog('影片・我有一個夢想',`<div class="video-theatre-player" data-video-theatre></div><p class="video-theatre-caption">播放、字幕與全螢幕可使用播放器本身的控制按鈕。</p><a class="source-link" href="${lessonVideo.url}" target="_blank" rel="noopener">到 YouTube 觀看這支影片</a>`);document.querySelector('[data-video-theatre]').appendChild(createPlayer());document.querySelector('#info-dialog').classList.add('video-theatre-dialog');}
 });
 const dialog=document.querySelector('#info-dialog');dialog.addEventListener('close',()=>{stopVideos(dialog);dialog.classList.remove('video-theatre-dialog');});
 window.addEventListener('pagehide',()=>stopVideos(),{once:true});
}
