// دعم الهاتف: شريط تنقل سفلي، عصا تحكم، وأزرار قتال
(()=>{
const q=matchMedia('(pointer:coarse)'),check=()=>document.body.classList.toggle('touch',q.matches||navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<600);
q.addEventListener&&q.addEventListener('change',check);addEventListener('resize',check);check();
const B=document.body,el=(tag,id,par,html)=>{const e=document.createElement(tag);if(id)e.id=id;if(html)e.innerHTML=html;par.appendChild(e);return e};

// شريط التنقل
const nav=el('div','mnav',view),navBtn=(id,ic,t,fn)=>{const b=el('button',id,nav,`<b>${ic}</b><span>${t}</span>`);b.onclick=fn;return b};
const toggle=c=>{const on=!B.classList.contains(c);['open-panel','open-dock','open-quest'].forEach(x=>B.classList.remove(x));if(on)B.classList.add(c)};
const walkB=navBtn('nwalk','🚶','تجوّل',()=>{['open-panel','open-dock','open-quest'].forEach(x=>B.classList.remove(x));mode=mode?0:1;$('vbtn').textContent='المنظور: '+NAMES[mode];pad();sync()});
navBtn('nbuild','⚒','البناء',()=>toggle('open-panel'));
navBtn('ncmd','📜','الأوامر',()=>toggle('open-dock'));
navBtn('nquest','🎯','المهمة',()=>toggle('open-quest'));
navBtn('nfull','⛶','ملء الشاشة',()=>{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen&&d.documentElement.requestFullscreen().catch(()=>{})});
if(!document.documentElement.requestFullscreen)$('nfull').remove();
$('dock')&&$('dock').addEventListener('click',()=>B.classList.remove('open-dock'));

// أزرار اللعب
const touch=el('div','touch',view),stick=el('div','stick',touch),knob=el('i','',stick),acts=el('div','tacts',touch);
const held=new Set(),set=(k,v)=>{if(v===held.has(k))return;v?held.add(k):held.delete(k);press(k,v)};
const releaseAll=()=>{[...held].forEach(k=>set(k,false));knob.style.transform='';sid=null};
let sid=null;
const move=e=>{const r=stick.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
knob.style.transform=`translate(${x*R*.62}px,${y*R*.62}px)`;set('KeyA',x<-.38);set('KeyD',x>.38);set('KeyW',y<-.28);set('KeyS',y>.45)};
stick.onpointerdown=e=>{e.preventDefault();sid=e.pointerId;stick.setPointerCapture(sid);move(e)};
stick.onpointermove=e=>{if(e.pointerId===sid)move(e)};
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId!==sid)return;sid=null;knob.style.transform='';['KeyA','KeyD','KeyW','KeyS'].forEach(k=>set(k,false))};
const act=(id,code,ic,t,par=acts)=>{const b=el('button',id,par,`<b>${ic}</b>${t}`);const up=()=>{b.classList.remove('down');set(code,false)};
b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('down');set(code,true);navigator.vibrate&&navigator.vibrate(12)};
b.onpointerup=b.onpointercancel=b.onlostpointercapture=up;b.oncontextmenu=e=>e.preventDefault();return b};
act('tatk','Space','⚔','اضرب');act('tblk','KeyB','🛡','صد');act('tbow','KeyQ','🏹','سيف/قوس');act('tord','KeyF','📯','أمر');act('thorse','KeyH','🐎','الحصان');
const skills=el('div','tskills',acts),sk=[1,2,3].map(n=>act('tsk'+n,'Digit'+n,'✦','',skills));

const sync=()=>{const walking=!!mode&&!battle,over=!menu.hidden||!world.hidden||!!battle&&!menu.hidden;
B.classList.toggle('walking',walking);B.classList.toggle('overlay',over);
walkB.innerHTML=walking?'<b>🗺</b><span>من فوق</span>':'<b>🚶</b><span>تجوّل</span>';
if((!walking&&!battle||over)&&(held.size||sid!==null))releaseAll();
sk.forEach((b,i)=>{const src=document.querySelector(`#pad [data-k=Digit${i+1}]`);b.hidden=!src||src.hidden;if(src&&!b.hidden){const t=src.textContent.trim();if(b.dataset.t!==t){b.dataset.t=t;b.textContent=t}}})};
setInterval(sync,200);sync();
addEventListener('blur',releaseAll);document.addEventListener('visibilitychange',()=>document.hidden&&releaseAll());
// تعليمات القائمة تناسب اللمس
if(B.classList.contains('touch')){const p=menu.querySelectorAll('p')[1];if(p)p.textContent='زر "تجوّل" يشغّل عصا الحركة. اسحب الشاشة لتدوير الكاميرا، وقرّب بإصبعين. بالمعركة تظهر أزرار الضرب والصد والأوامر.'}
})();
