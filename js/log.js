// سجل الأحداث: ماذا حدث؟
{S.log=S.log||[];const s0=say;say=t=>{s0(t);S.log.unshift([S.day,t]);S.log.length=Math.min(S.log.length,40)};
const el2=(tag,p,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;p.appendChild(e);return e};
const w=el2('div',document.body);w.id='logw';w.hidden=true;const sh=el2('div',w,'sheet');
const show=()=>{sh.replaceChildren();const h=el2('div',sh,'fhead');el2('h2',h,'','ماذا حدث؟');h.appendChild(btn('مسح',()=>{S.log=[];show()}));h.appendChild(btn('إغلاق',()=>w.hidden=true));
if(!S.log.length)el2('p',sh,'','لا توجد أحداث بعد.');for(const[d,t]of S.log){const r=el2('div',sh,'logrow');el2('b',r,'','يوم '+d);el2('span',r,'',t)}w.hidden=false;if(document.exitPointerLock)document.exitPointerLock()};
w.onclick=e=>{if(e.target===w)w.hidden=true};const b=btn('🔔 ماذا حدث؟',show);b.id='logbtn';document.body.appendChild(b)}
// المنجنيق: لضرب بوابة الحصن أثناء الحصار
{let ready=0;const gate=()=>battle&&battle.units.find(u=>u.fixed&&u.hp>0);
const fire=()=>{const g=gate();if(!g||!menu.hidden||performance.now()<ready)return;ready=performance.now()+8000;const p=g.g.position,m=box(.8,.8,.8,0x6b665e,p.x,1,p.z);battle.arrows.push({m,from:new THREE.Vector3(p.x,14,p.z-12),to:new THREE.Vector3(p.x,1,p.z),t:0});hit(g,g.max*.12);battle.units.forEach(u=>{if(u.side&&!u.fixed&&u.hp>0&&u.g.position.distanceTo(p)<5)hit(u,30)});battle.shake=.4;snd('hit')};
const b=btn('',fire);b.id='catbtn';b.hidden=true;document.body.appendChild(b);addEventListener('keydown',e=>{if(e.code==='KeyC'&&!e.repeat)fire()});
setInterval(()=>{b.hidden=!gate();const s=Math.ceil((ready-performance.now())/1000);b.textContent=s>0?'☄ المنجنيق '+s:'☄ المنجنيق [C]';b.disabled=s>0},200)}
