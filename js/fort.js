// المرحلة 2: وقت البناء والعمال، وتضرر الأسوار وإصلاحها، والبوابات
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
S.queue??=[];S.gateOpen??=true;S.jobs.builder??=0;
window.startBuild=(k,c,l)=>{if(S.queue.some(q=>q.k===k))return say('هذا المبنى قيد البناء بالفعل');if(S.gold<c)return say('الذهب لا يكفي');const br=l>=2?5*l:0;if(S.res.bricks<br)return say(`تحتاج ${br} طوب`);mats(20*(l+1),15*(l+1),c)&&buy(c,()=>{S.res.bricks-=br;S.queue.push({k,done:0,need:15+10*l,paused:false});say(`بدأ بناء ${BLD[k][0]}`)})};
let sec=0;setInterval(()=>{if(!menu.hidden||battle)return;const speed=1+S.jobs.builder;let changed=false;
const q=S.queue.find(q=>!q.paused);if(q){q.done+=speed;if(q.done>=q.need){S.queue.splice(S.queue.indexOf(q),1);S.b[q.k]=bl(q.k)+1;drawBuildings();say(`اكتمل ${BLD[q.k][0]}`);hud();ui()}}
let f=S.forts.find(f=>!f.done&&!f.paused);if(f){f.prog+=speed;if(f.prog>=f.need){f.done=true;f.hp=f.max}changed=true}
f=S.forts.find(f=>f.fix);if(f){f.hp=Math.min(f.max,f.hp+20*speed);if(f.hp>=f.max)f.fix=false;changed=true}
if(changed)drawForts();if(changed||q||++sec%10===0)save()},1000);
// الأعداء يهاجمون التحصينات القريبة إذا لم يشغلهم جندي
const s0=step;step=dt=>{const B=battle;s0(dt);if(battle!==B||!B.raid)return;let fell=false;for(const u of B.units){if(!u.side||u.hp<=0||u.fixed)continue;const p=u.g.position;
const f=S.forts.find(f=>f.t!=='road'&&f.done&&f.hp>0&&Math.hypot(f.x-p.x,f.z-p.z)<2);if(!f||B.units.some(v=>!v.side&&v.hp>0&&v.g.position.distanceTo(p)<2))continue;
f.hp-=(u.d||5)*dt;f.fix=false;if(f.hp<=0){f.hp=0;fell=true;say('سقط جزء من تحصيناتك!')}}if(fell)drawForts()};
// خسارة الغارة: ينهب العدو الموارد ويخرّب مبنى
const e0=endBattle;endBattle=won=>{const B=battle;e0(won);drawForts();if(!B||!B.raid||won){save();return}
S.wood=Math.floor(S.wood*.7);S.stone=Math.floor(S.stone*.7);S.food=Math.floor(S.food*.7);const k=Object.keys(S.b).filter(k=>S.b[k]>0);let t='نهب العدو 30% من الخشب والحجر والطعام';if(k.length){const x=k[Math.floor(Math.random()*k.length)];S.b[x]--;drawBuildings();t+=` وخرّب ${BLD[x][0]}`}say(t);save();hud()};
// لوحة الورشة
const win=el2('div',document.body);win.id='bw';win.hidden=true;const sh=el2('div',win,undefined,'sheet');
const names={wall:'سور حجري',pal:'سياج خشبي',gate:'بوابة',tower:'برج'};
const show=()=>{sh.replaceChildren();const act=(p,t,f,off)=>{const x=btn(t,()=>{f();save();hud();show()});x.disabled=!!off;p.appendChild(x)};act(sh,'إغلاق',()=>setTimeout(()=>win.hidden=true));
el2('h3',sh,`البناء الجاري (السرعة ×${1+S.jobs.builder}، عيّن بنّائين من الاقتصاد)`);
const items=[...S.queue.map(q=>[BLD[q.k][0],q,q.done/q.need]),...S.forts.filter(f=>!f.done).map(f=>[names[f.t],f,f.prog/f.need])];
if(!items.length)el2('p',sh,'لا يوجد بناء جارٍ');for(const[n,o,p]of items){const r=el2('div',sh,undefined,'erow');el2('span',r,`${n}: ${Math.min(99,Math.floor(p*100))}%${o.paused?' (متوقف)':''}`);act(r,o.paused?'استكمل':'أوقف',()=>o.paused=!o.paused)}
const hurt=S.forts.filter(f=>f.done&&f.hp<f.max&&!f.fix),cost=Math.ceil(hurt.reduce((a,f)=>a+(f.max-f.hp),0)/20),mat=hurt.some(f=>f.t==='pal'||f.t==='gate');
el2('h3',sh,'الإصلاح');el2('p',sh,`أجزاء متضررة: ${hurt.length}`);act(sh,`أصلح الكل (${cost} حجر${mat?` و${cost} خشب`:''})`,()=>{if(mats(mat?cost:0,cost))hurt.forEach(f=>f.fix=true)},!hurt.length||!!battle);
el2('h3',sh,'البوابات');act(sh,S.gateOpen?'البوابات مفتوحة — أغلقها':'البوابات مغلقة — افتحها',()=>{S.gateOpen=!S.gateOpen;drawForts()});win.hidden=false};
const b=btn('🏗 الورشة',show);b.id='shopbtn';$('dock').appendChild(b)}
