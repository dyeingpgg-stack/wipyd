/* DyePocket floating search chatbot (free, read-only, no external AI). Mascot: cute teal-blue dye-drop robot ball, draggable, edge-snapping, auto-transparent on mobile when idle. */
(function(){
if(window.__dyepocketChat)return;window.__dyepocketChat=true;
var API='';try{API=window.WIPYD_API_URL||''}catch(e){}
if(!API){try{API=WIPYD_API_URL}catch(e){}}
if(!API){try{API=API_URL}catch(e){}}
if(!API){try{API=window.API_URL||''}catch(e){}}if(!API)API='https://script.google.com/macros/s/AKfycby_FjqP-r7R63aRuICe09j7UNpex4T5ZCuitE7g_1v9VhMwmm0udgFsrDPTjnMOcL2y1Q/exec';
var MODE=(document.documentElement.getAttribute('data-mode')||'admin');try{var qs=new URLSearchParams(location.search);if(qs.get('mode'))MODE=qs.get('mode');else if(/viewer\.html/.test(location.pathname))MODE='viewer';else if(/pc\.html/.test(location.pathname))MODE='pc'}catch(e){}
var css='#dpChatBall{position:fixed;z-index:99990;width:76px;height:90px;border:none;background:transparent;padding:0;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;transition:left .28s ease,top .28s ease,opacity .45s ease,transform .45s ease;filter:drop-shadow(0 6px 14px rgba(2,80,110,.35))}'
+'#dpChatBall:focus-visible{outline:3px solid #f5b301;outline-offset:3px;border-radius:20px}'
+'#dpChatBall:hover img.dpFace{animation-duration:1.5s;filter:drop-shadow(0 9px 10px rgba(2,32,48,.55))}#dpChatBall.dpIdle{opacity:.42;transform:scale(.86)}#dpChatBall.dpDrag{transition:none;opacity:1;transform:scale(1.06)}'
+'#dpChatBall svg{width:100%;height:100%;display:block;pointer-events:none}'
+'#dpChatBall .dpBob{animation:dpBob 3.2s ease-in-out infinite;transform-origin:50% 60%}@keyframes dpBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}'
+'@media (prefers-reduced-motion:reduce){#dpChatBall .dpBob{animation:none}}'
+'#dpChatPanel{position:fixed;z-index:99991;right:12px;bottom:calc(86px + env(safe-area-inset-bottom));width:min(390px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));background:#f4fafc;border-radius:20px;box-shadow:0 18px 50px rgba(3,60,90,.35);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'
+'#dpChatPanel.dpOpen{display:flex;animation:dpPanelIn .3s cubic-bezier(.2,1.4,.4,1)}@keyframes dpPanelIn{from{opacity:0;transform:translateY(16px) scale(.95)}to{opacity:1;transform:none}}.dpHead{background:linear-gradient(135deg,#0e7490,#0369a1);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}'
+'.dpHead b{font-size:15px}.dpHead small{display:block;opacity:.85;font-size:11px;font-weight:400}.dpHead button{margin-left:auto;background:rgba(255,255,255,.18);color:#fff;border:none;border-radius:10px;width:34px;height:34px;font-size:16px;cursor:pointer}.dpHead button+button{margin-left:6px}'
+'#dpChatBody{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px}'
+'.dpMsg{max-width:88%;padding:9px 12px;border-radius:16px;font-size:13.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word}'
+'.dpMe{align-self:flex-end;background:#0e7490;color:#fff;border-bottom-right-radius:5px}.dpBot{align-self:flex-start;background:#fff;color:#12303d;border:1px solid #d7e9ef;border-bottom-left-radius:5px}'
+'.dpCard{background:#eef7fa;border:1px solid #cfe6ee;border-radius:12px;padding:8px 10px;margin-top:7px;font-size:12.5px}.dpCard b{color:#075e7a}.dpCard .dpSrc{color:#5b7c8a;font-size:11px}.dpCard a{color:#0369a1;font-weight:600;text-decoration:none}'
+'.dpChips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}.dpChips button{border:1px solid #b9d9e4;background:#fff;color:#075e7a;border-radius:999px;padding:6px 10px;font-size:12px;cursor:pointer}'
+'.dpFoot{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #dcecf1}'
+'#dpChatInput{flex:1;border:1px solid #b9d9e4;border-radius:999px;padding:10px 14px;font-size:14px;outline:none;min-width:0}'
+'#dpChatSend{background:#0e7490;color:#fff;border:none;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer}#dpChatSend:disabled{opacity:.5}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var mascot='<svg viewBox="0 0 100 100" aria-hidden="true"><g class="dpBob">'
+'<line x1="50" y1="16" x2="50" y2="6" stroke="#0369a1" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="5" r="5" fill="#fbbf24" stroke="#fff" stroke-width="2"/>'
+'<path d="M50 12 C50 12 18 44 18 63 a32 30 0 0 0 64 0 C82 44 50 12 50 12Z" fill="#0e9db8" stroke="#075e7a" stroke-width="3"/>'
+'<ellipse cx="50" cy="66" rx="24" ry="20" fill="#bfeef7" opacity=".85"/>'
+'<circle cx="39" cy="60" r="6.5" fill="#fff"/><circle cx="61" cy="60" r="6.5" fill="#fff"/><circle cx="40" cy="61" r="3.4" fill="#12303d"/><circle cx="62" cy="61" r="3.4" fill="#12303d"/>'
+'<circle cx="41.5" cy="59.5" r="1.2" fill="#fff"/><circle cx="63.5" cy="59.5" r="1.2" fill="#fff"/>'
+'<path d="M44 72 Q50 77 56 72" fill="none" stroke="#12303d" stroke-width="3" stroke-linecap="round"/>'
+'<circle cx="30" cy="70" r="4.5" fill="#fda4af" opacity=".9"/><circle cx="70" cy="70" r="4.5" fill="#fda4af" opacity=".9"/>'
+'<rect x="70" y="24" width="26" height="19" rx="8" fill="#fff" stroke="#0369a1" stroke-width="2.5"/><path d="M76 43 L74 50 L84 43Z" fill="#fff" stroke="#0369a1" stroke-width="2"/>'
+'<circle cx="78" cy="33.5" r="2.4" fill="#0e9db8"/><circle cx="84" cy="33.5" r="2.4" fill="#f59e0b"/><circle cx="90" cy="33.5" r="2.4" fill="#0e9db8"/></g></svg>';
var ball=document.createElement('button');ball.id='dpChatBall';ball.type='button';
ball.setAttribute('aria-label','Buka DyeBot, chatbot pencarian DyePocket (bisa digeser)');
ball.title='Tanya DyePocket - tap untuk membuka, geser untuk memindah';ball.innerHTML=mascot;
var panel=document.createElement('section');panel.id='dpChatPanel';panel.setAttribute('aria-label','Chatbot pencarian DyePocket');
panel.innerHTML='<div class="dpHead"><div><b>🧶 DyeBot</b><small>Pencarian data · read-only · gratis</small></div>'
+'<button type="button" id="dpChatClear" title="Hapus riwayat" aria-label="Hapus riwayat chat">🗑</button>'
+'<button type="button" id="dpChatClose" title="Tutup" aria-label="Tutup panel chat">✕</button></div>'
+'<div id="dpChatBody"></div><div class="dpChips" id="dpChatChips"></div>'
+'<form class="dpFoot" id="dpChatForm"><input id="dpChatInput" autocomplete="off" placeholder="Cari lot, warna, kimia, stok…" aria-label="Pertanyaan pencarian">'
+'<button id="dpChatSend" type="submit">Kirim</button></form>';
document.body.appendChild(ball);document.body.appendChild(panel);
var body=panel.querySelector('#dpChatBody'),input=panel.querySelector('#dpChatInput'),sendBtn=panel.querySelector('#dpChatSend');
var HKEY='dyepocketChatV1',PKEY='dyepocketChatPosV1';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pageHref(p){if(!p)return'';if(/script\.google\.com/.test(location.hostname)){var m=/page(\d)\.html/.exec(p);return m?('?page='+m[1]+'&mode='+encodeURIComponent(MODE)):('?mode='+encodeURIComponent(MODE))}return p}
function addMsg(who,text,cards,save){var d=document.createElement('div');d.className='dpMsg '+(who==='me'?'dpMe':'dpBot');d.innerHTML=esc(text);
(cards||[]).forEach(function(c){var card=document.createElement('div');card.className='dpCard';var h='<b>'+esc(c.title||'')+'</b>';
if(c.source)h+=' <span class="dpSrc">· '+esc(c.source)+'</span>';
(c.lines||[]).forEach(function(l){h+='<br>'+esc(l)});
if(c.page)h+='<br><a href="'+esc(pageHref(c.page))+'">Buka halaman →</a>';card.innerHTML=h;d.appendChild(card)});
body.appendChild(d);body.scrollTop=body.scrollHeight;
if(save!==false){try{var hist=JSON.parse(localStorage.getItem(HKEY)||'[]');hist.push({who:who,text:text,cards:cards||[]});localStorage.setItem(HKEY,JSON.stringify(hist.slice(-30)))}catch(e){}}
return d}
var chips=['Outstanding hari ini','Stok kimia kritikal','Packing hari ini','Celup hari ini','Delivery terlewat','Corak / warna','Stok SOFT','Plan hari ini'];
var chipBox=panel.querySelector('#dpChatChips');
chips.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=function(){input.value=c;ask()};chipBox.appendChild(b)});
try{var old=JSON.parse(localStorage.getItem(HKEY)||'[]');
if(old.length)old.forEach(function(m){addMsg(m.who,m.text,m.cards,false)});
else addMsg('bot','Halo, aku DyeBot 🧶 Tanya aku tentang lot, stok kimia, resep, packing, corak, SPK, atau data DyePocket lainnya. Aku hanya membaca data, tidak mengubah apa pun.',null,false)}catch(e){}
var busy=false;
function ask(){var q=input.value.trim();if(!q||busy)return;input.value='';addMsg('me',q);busy=true;sendBtn.disabled=true;
var wait=addMsg('bot','Mencari di data DyePocket…',null,false);wake();
if(!API){wait.textContent='Alamat API tidak ditemukan di halaman ini.';busy=false;sendBtn.disabled=false;return}
fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'chatSearch',args:[q,MODE]})})
.then(function(r){return r.json()}).then(function(j){wait.remove();
if(j&&j.ok&&j.result)addMsg('bot',j.result.answer||'Selesai.',j.result.cards||[]);
else addMsg('bot','Maaf, pencarian gagal: '+((j&&j.error)||'respons tidak dikenal')+'. Coba kata kunci lain.')})
.catch(function(err){wait.remove();addMsg('bot','Maaf, tidak bisa menghubungi server ('+err.message+'). Periksa koneksi lalu coba lagi.')})
.then(function(){busy=false;sendBtn.disabled=false;wake()})}
panel.querySelector('#dpChatForm').addEventListener('submit',function(e){e.preventDefault();ask()});
panel.querySelector('#dpChatClose').onclick=function(){panel.classList.remove('dpOpen');wake()};
panel.querySelector('#dpChatClear').onclick=function(){try{localStorage.removeItem(HKEY)}catch(e){}body.innerHTML='';addMsg('bot','Riwayat dihapus. Silakan tanya lagi 💧',null,false)};
var SIZE=62,idleTimer=null;
function clampPos(x,y){var maxX=Math.max(4,innerWidth-SIZE-4);var maxY=Math.max(4,innerHeight-SIZE-76);return{x:Math.min(Math.max(4,x),maxX),y:Math.min(Math.max(4,y),maxY)}}
function place(x,y,save){var p=clampPos(x,y);ball.style.left=p.x+'px';ball.style.top=p.y+'px';if(save){try{localStorage.setItem(PKEY,JSON.stringify(p))}catch(e){}}return p}
function wake(){ball.classList.remove('dpIdle');clearTimeout(idleTimer);idleTimer=setTimeout(function(){if(!panel.classList.contains('dpOpen')&&innerWidth<=820)ball.classList.add('dpIdle')},3500)}
(function(){var p=null;try{p=JSON.parse(localStorage.getItem(PKEY)||'null')}catch(e){}
if(p&&typeof p.x==='number')place(p.x,p.y,false);else place(innerWidth-SIZE-14,innerHeight-SIZE-96,false);wake()})();
addEventListener('resize',function(){var r=ball.getBoundingClientRect();place(r.left,r.top,false)});
ball.addEventListener('mouseenter',wake);ball.addEventListener('focus',wake);
var drag=null,moved=false;
ball.addEventListener('pointerdown',function(e){wake();moved=false;var r=ball.getBoundingClientRect();
drag={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top,sx:e.clientX,sy:e.clientY};try{ball.setPointerCapture(e.pointerId)}catch(err){}});
ball.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;
if(Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)>8){moved=true;ball.classList.add('dpDrag')}
if(moved)place(e.clientX-drag.dx,e.clientY-drag.dy,false)});
function endDrag(e){if(!drag||e.pointerId!==drag.id)return;drag=null;ball.classList.remove('dpDrag');
if(moved){var r=ball.getBoundingClientRect();var snapX=(r.left+SIZE/2<innerWidth/2)?6:innerWidth-SIZE-6;place(snapX,r.top,true);wake()}}
ball.addEventListener('pointerup',endDrag);ball.addEventListener('pointercancel',endDrag);
ball.addEventListener('click',function(){if(moved){moved=false;return}wake();panel.classList.toggle('dpOpen');
if(panel.classList.contains('dpOpen')){ball.classList.remove('dpIdle');setTimeout(function(){input.focus()},60)}else wake()});
})();
/* DyeBot mascot: cute yarn cone (cone benang) avatar. */
(function(){
var b=document.getElementById('dpChatBall');if(!b)return;
b.title='DyeBot - tap untuk membuka, geser untuk memindah';
b.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><g class="dpBob">'
+'<defs><linearGradient id="dpYarn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf"/><stop offset=".55" stop-color="#0e9db8"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs>'
+'<ellipse cx="50" cy="94" rx="24" ry="4" fill="#0f3b57" opacity=".18"/>'
+'<path d="M22 30 Q50 20 78 30 L70 84 Q50 92 30 84 Z" fill="url(#dpYarn)" stroke="#123c6e" stroke-width="3" stroke-linejoin="round"/>'
+'<path d="M24 40 Q50 31 76 40 M26 51 Q50 42 74 51 M28 62 Q50 53 72 62 M30 73 Q50 65 70 73" fill="none" stroke="#bff3ec" stroke-width="3" stroke-linecap="round" opacity=".75"/>'
+'<path d="M30 34 L68 80 M70 34 L32 80" stroke="#0b5e73" stroke-width="2" opacity=".35"/>'
+'<rect x="38" y="10" width="24" height="15" rx="6" fill="#f5d7a1" stroke="#b7791f" stroke-width="2.5"/>'
+'<ellipse cx="50" cy="11" rx="12" ry="4" fill="#fff3d6" stroke="#b7791f" stroke-width="2"/>'
+'<circle cx="40" cy="52" r="7" fill="#fff"/><circle cx="60" cy="52" r="7" fill="#fff"/>'
+'<circle cx="41" cy="53" r="3.6" fill="#102a43"/><circle cx="61" cy="53" r="3.6" fill="#102a43"/>'
+'<circle cx="42.5" cy="51.5" r="1.3" fill="#fff"/><circle cx="62.5" cy="51.5" r="1.3" fill="#fff"/>'
+'<path d="M44 63 Q50 70 56 63 Q50 66 44 63Z" fill="#7c2d3e" stroke="#102a43" stroke-width="2" stroke-linejoin="round"/>'
+'<circle cx="30" cy="62" r="5" fill="#fda4af" opacity=".95"/><circle cx="70" cy="62" r="5" fill="#fda4af" opacity=".95"/>'
+'<path d="M24 58 Q12 52 10 42" fill="none" stroke="#123c6e" stroke-width="5" stroke-linecap="round"/>'
+'<circle cx="10" cy="40" r="6" fill="#ffe4b5" stroke="#123c6e" stroke-width="2.5"/>'
+'<path d="M76 60 Q86 66 88 74" fill="none" stroke="#123c6e" stroke-width="5" stroke-linecap="round"/>'
+'<circle cx="88" cy="76" r="5.5" fill="#ffe4b5" stroke="#123c6e" stroke-width="2.5"/>'
+'<g><rect x="68" y="6" width="28" height="20" rx="9" fill="#0e9db8" stroke="#fff" stroke-width="2.5"/>'
+'<path d="M76 26 L73 33 L84 26Z" fill="#0e9db8" stroke="#fff" stroke-width="2"/>'
+'<circle cx="77" cy="16" r="2.6" fill="#fff"/><circle cx="83" cy="16" r="2.6" fill="#fde68a"/><circle cx="89" cy="16" r="2.6" fill="#fff"/></g>'
+'</g></svg>';
var p=document.getElementById('dpChatPanel');
if(p)p.setAttribute('aria-label','DyeBot, chatbot pencarian DyePocket');
})();
/* DyeBot alive: exact cone avatar images + expressions. */
(function(){
var ball=document.getElementById('dpChatBall'),panel=document.getElementById('dpChatPanel');
if(!ball||!panel)return;
var base='https://dyeingpgg-stack.github.io/wipyd/';
try{var sc=document.querySelector('script[src*="chat.js"]');
if(sc&&sc.src&&sc.src.indexOf('github.io')>=0)base=sc.src.replace(/chat\.js.*$/,'')}catch(e){}
var IMG={avatar:base+'dyebot-cone-happy.png',happy:base+'dyebot-cone-happy.png',thinking:base+'dyebot-cone-thinking.png',sleepy:base+'dyebot-cone-sleepy.png',found:base+'dyebot-cone-found.png'};
var WAVE=['dyebot-wave-1.png','dyebot-wave-2.png','dyebot-wave-3.png','dyebot-wave-4.png'].map(function(f){return BASE+f});(window.requestIdleCallback||function(f){setTimeout(f,2500)})(function(){WAVE.forEach(function(u){var i=new Image();i.src=u})});var wi=0,wrest=0;setInterval(function(){if(document.hidden)return;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}var im=document.querySelector('#dpChatBall img.dpFace');if(!im)return;var s=im.src||'';if(s.indexOf('cone-happy')<0&&s.indexOf('dyebot-wave-')<0)return;if(wrest>0){wrest--;return}var seq=[0,1,2,3,2,1];im.src=WAVE[seq[wi%6]];wi++;if(wi%6===0)wrest=9},240);Object.keys(IMG).forEach(function(k){var i=new Image();i.src=IMG[k]});
var css='#dpChatBall{width:68px;height:68px}'
+'#dpChatBall img.dpFace{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 7px 8px rgba(2,32,48,.5));transition:opacity .18s ease;pointer-events:none;animation:dpBreathe 5.2s ease-in-out infinite;transform-origin:50% 85%}'
+'@keyframes dpBreathe{0%,100%{transform:translateY(0) rotate(-1.2deg) scale(1)}50%{transform:translateY(-3px) rotate(1.2deg) scale(1.025)}}'
+'#dpChatBall.dpSquash img.dpFace{animation:dpSquash .55s ease}'
+'@keyframes dpSquash{0%{transform:scale(1,1)}35%{transform:scale(1.14,.82) translateY(3px)}65%{transform:scale(.92,1.12) translateY(-6px)}100%{transform:scale(1,1)}}'
+'#dpChatBall.dpThinking img.dpFace{animation:dpWiggle .7s ease-in-out infinite}'
+'@keyframes dpWiggle{0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-2px)}}'
+'#dpChatBall.dpJump img.dpFace{animation:dpJump .8s ease}'
+'@keyframes dpJump{0%{transform:translateY(0) scale(1)}30%{transform:translateY(-16px) scale(1.06,.96) rotate(-3deg)}55%{transform:translateY(0) scale(1.1,.86)}75%{transform:translateY(-7px) scale(.97,1.05)}100%{transform:translateY(0)}}'
+'#dpChatBall.dpSad img.dpFace{animation:dpSad .6s ease}'
+'@keyframes dpSad{0%,100%{transform:rotate(0)}25%{transform:rotate(-5deg) translateY(2px)}75%{transform:rotate(5deg) translateY(2px)}}'
+'#dpChatBall.dpDrag img.dpFace{animation:none;transform:scale(1.1) rotate(var(--dpTilt,0deg))}'
+'.dpHead img.dpHeadFace{width:38px;height:38px;object-fit:contain;border-radius:20px;background:rgba(255,255,255,.9);padding:2px}'
+'@media (prefers-reduced-motion:reduce){#dpChatBall img.dpFace{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
ball.innerHTML='<img class="dpFace" alt="" draggable="false" src="'+IMG.avatar+'">';
var face=ball.querySelector('img.dpFace'),head=panel.querySelector('.dpHead');
if(head){var hi=document.createElement('img');hi.className='dpHeadFace';hi.alt='DyeBot';hi.src=IMG.avatar;head.insertBefore(hi,head.firstChild);
var b=head.querySelector('b');if(b)b.textContent='DyeBot'}
var state='avatar',resetTimer=null,sleepTimer=null;
function setFace(name,holdMs){
  state=name;face.src=IMG[name]||IMG.avatar;
  clearTimeout(resetTimer);
  if(holdMs)resetTimer=setTimeout(function(){setFace(panel.classList.contains('dpOpen')?'happy':'avatar')},holdMs);
}
function anim(cls){ball.classList.remove(cls);void ball.offsetWidth;ball.classList.add(cls);
  setTimeout(function(){ball.classList.remove(cls)},900)}
function scheduleSleep(){clearTimeout(sleepTimer);
  sleepTimer=setTimeout(function(){
    if(!panel.classList.contains('dpOpen')){setFace('sleepy');if(innerWidth<=820)ball.classList.add('dpIdle')}
  },14000)}
function wakeFace(){ball.classList.remove('dpIdle');setFace('happy',2600);scheduleSleep()}
ball.addEventListener('pointerdown',function(){wakeFace();anim('dpSquash')});
ball.addEventListener('mouseenter',wakeFace);
ball.addEventListener('focus',wakeFace);
ball.addEventListener('click',function(){wakeFace();anim('dpSquash')});
var lastX=null;
ball.addEventListener('pointermove',function(e){
  if(ball.classList.contains('dpDrag')){
    if(lastX!=null)ball.style.setProperty('--dpTilt',Math.max(-14,Math.min(14,(e.clientX-lastX)*1.4))+'deg');
    lastX=e.clientX;setFace('happy');
  }});
ball.addEventListener('pointerup',function(){lastX=null;ball.style.setProperty('--dpTilt','0deg');anim('dpSquash');scheduleSleep()});
var form=panel.querySelector('#dpChatForm');
if(form)form.addEventListener('submit',function(){ball.classList.add('dpThinking');setFace('thinking')});
panel.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('.dpChips button')){ball.classList.add('dpThinking');setFace('thinking')}
  scheduleSleep();});
var bodyEl=panel.querySelector('#dpChatBody');
if(bodyEl&&window.MutationObserver){
  new MutationObserver(function(muts){
    muts.forEach(function(m){m.addedNodes.forEach(function(n){
      if(!n.classList||!n.classList.contains('dpBot'))return;
      var t=n.textContent||'';
      if(/Mencari di data/.test(t)){ball.classList.add('dpThinking');setFace('thinking')}
      else if(/^Ditemukan/.test(t.trim())){ball.classList.remove('dpThinking');setFace('found',2200);anim('dpJump');scheduleSleep()}
      else if(/Tidak ditemukan|Maaf/.test(t)){ball.classList.remove('dpThinking');setFace('avatar');anim('dpSad');scheduleSleep()}
    })});
  }).observe(bodyEl,{childList:true});
}
new MutationObserver(function(){
  if(ball.classList.contains('dpIdle')&&state!=='thinking')setFace('sleepy');
}).observe(ball,{attributes:true,attributeFilter:['class']});
setFace('happy',2400);scheduleSleep();
window.__dyebotSetFace=setFace;
})();
