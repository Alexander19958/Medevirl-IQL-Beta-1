// ساعة اللعبة: إيقاف وتسريع الوقت. لازم يتحمّل قبل كل ملفات اللعبة
(()=>{
const real=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window),every=window.setInterval.bind(window);
let base=real(),rbase=base,speed=1,paused=false,fast=1;
const now=()=>base+(real()-rbase)*speed;
const apply=()=>{const v=now();base=v;rbase=real();speed=paused?0:fast};
performance.now=now;window.realNow=real;window.gameSpeed=1;
window.requestAnimationFrame=cb=>raf(()=>cb(now()));
// مؤقتات الثانية (الذهب، البناء، المنجنيق) تمشي مع ساعة اللعبة
window.setInterval=(fn,ms,...a)=>{if(ms!==1000)return every(fn,ms,...a);let last=now(),acc=0;
return every(()=>{const t=now();acc+=t-last;last=t;for(let i=0;acc>=1000&&i<4;i++){acc-=1000;fn(...a)}},100)};

addEventListener('load',()=>{
const online=()=>window.netOn===true;
const box=document.createElement('div');box.id='timebar';box.dir='ltr';view.appendChild(box);
const mk=(id,title)=>{const b=document.createElement('button');b.id=id;b.title=title;b.setAttribute('aria-label',title);box.appendChild(b);return b};
const pb=mk('tpause','إيقاف الوقت (P)'),fb=mk('tfast','تسريع الوقت (O)'),tag=document.createElement('div');tag.id='pausetag';tag.textContent='⏸ الوقت متوقف';view.appendChild(tag);
const show=()=>{apply();window.gameSpeed=speed;pb.textContent=paused?'▶':'❚❚';pb.classList.toggle('on',paused);fb.textContent='▶▶ ×'+fast;fb.classList.toggle('on',fast>1);tag.hidden=!paused};
pb.onclick=()=>{paused=!paused;show()};
fb.onclick=()=>{fast=fast%3+1;paused=false;show()};
addEventListener('keydown',e=>{if(e.repeat||!menu.hidden||/INPUT|TEXTAREA/.test(e.target.tagName)||online())return;if(e.code==='KeyP')pb.click();if(e.code==='KeyO')fb.click()});
// أثناء الإيقاف لا ضرب ولا مهارات
const press0=press;press=(k,v)=>{if(paused&&v&&/Space|Digit|KeyF/.test(k))return;press0(k,v)};
const swing0=swing;swing=(...a)=>{if(!paused)return swing0(...a)};
every(()=>{const off=!menu.hidden||online();box.hidden=off;if(off&&(paused||fast>1)){paused=false;fast=1;show()}},200);
show()});
})();
