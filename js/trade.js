// المرحلة 5: القوافل والتهديدات
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
S.caravans??=[];const G={wood:['الخشب',3],stone:['الحجر',4],cloth:['الأقمشة',12],cheese:['الجبن',9],tools:['الأدوات',40],iron:['الحديد',16],horses:['الخيول',60],armor:['الدروع',45]};
const CITY=[['أفالون',2,['cloth','cheese']],['ميناء ويستمير',3,['wood','tools']],['نورثغيت',4,['stone','iron']]],store=k=>k in S.res?S.res:S;
window.sendCaravan=(c,k,buying,esc)=>{const[n,days,want]=CITY[c],price=Math.round(G[k][1]*(buying?1:want.includes(k)?2:1.2))*10;
if(S.caravans.length>=3)return say('لديك 3 قوافل في الطريق');if(S.sword<esc)return say('لا يوجد سيّافون كافون للحراسة');
if(buying){if(S.gold<price)return say('الذهب لا يكفي');S.gold-=price}else{if(store(k)[k]<10)return say(`تحتاج 10 من ${G[k][0]}`);store(k)[k]-=10}
S.sword-=esc;S.caravans.push({c,k,buying,esc,price,days});drawArmy();say(`انطلقت قافلة إلى ${n}`)};
const e0=ecoTick;window.ecoTick=()=>{for(const v of[...S.caravans]){const n=CITY[v.c][0];
if(Math.random()<.1/(1+v.esc)){S.caravans.splice(S.caravans.indexOf(v),1);S.sword+=Math.max(0,v.esc-1);say(`سُرقت قافلة ${n}!`);continue}
if(--v.days>0)continue;S.caravans.splice(S.caravans.indexOf(v),1);S.sword+=v.esc;if(v.buying){const o=store(v.k);o[v.k]=Math.max(o[v.k],Math.min(cap(),o[v.k]+10));say(`وصلت قافلة ${n} ومعها 10 ${G[v.k][0]}`)}else{S.gold+=v.price;say(`عادت قافلة ${n} بـ${v.price} ذهب`)}drawArmy()}e0()};
let esc=2;const win=el2('div',document.body);win.id='cw';win.hidden=true;const sh=el2('div',win,undefined,'sheet');
const show=()=>{sh.replaceChildren();const act=(p,t,f,off)=>{const x=btn(t,()=>{f();save();hud();show()});x.disabled=!!off||!!battle;p.appendChild(x)};
act(sh,'إغلاق',()=>setTimeout(()=>win.hidden=true));el2('h3',sh,'القوافل التجارية');el2('p',sh,'كل قافلة تحمل 10 وحدات. الحرس يقلل خطر السرقة.');act(sh,`الحرس لكل قافلة: ${esc}`,()=>esc=(esc+1)%5);
for(const v of S.caravans)el2('p',sh,`🐎 ${v.buying?'استيراد':'تصدير'} ${G[v.k][0]} — ${CITY[v.c][0]} (باقي ${v.days} يوم)`);
CITY.forEach(([n,days,want],c)=>{el2('h3',sh,`${n} — ${days} أيام، تطلب: ${want.map(k=>G[k][0]).join(' و')}`);const r=el2('div',sh,undefined,'erow');for(const k in G){act(r,`صدّر ${G[k][0]} (+${Math.round(G[k][1]*(want.includes(k)?2:1.2))*10})`,()=>sendCaravan(c,k,false,esc),store(k)[k]<10);if(c===2&&(k==='horses'||k==='armor'||k==='iron'))act(r,`استورد ${G[k][0]} (${G[k][1]*10})`,()=>sendCaravan(c,k,true,esc),S.gold<G[k][1]*10)}});win.hidden=false};
const b=btn('🐎 القوافل',show);b.id='carbtn';$('dock').appendChild(b);
// التهديدات: لصوص، فايكنغ، تنين
const f0=fight;fight=(a,b)=>{const had=battle,k=S.plan.k||0;f0(a,b);const B=battle;if(had||!B||!a)return;B.threat=k;const foes=B.units.filter(u=>u.side&&!u.fixed);
if(k===1)foes.forEach(u=>{u.hp=u.max=u.max*.7});if(k===2)foes.forEach(u=>{u.hp=u.max=u.max*1.4;u.d*=1.3;const h=box(.5,.18,.5,0xd9d4c0,0,1.95,0,u.g)});
if(k===3){const g=soldier(0x8a1c10,false),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0xd94a2a}));g.children.forEach(c=>c.visible=false);const D=0x8a1c10,N=0x5e1009;
box(.8,.6,1.5,D,0,.9,0,g);box(.35,.35,.8,D,0,1.3,.9,g);box(.5,.4,.6,D,0,1.55,1.4,g);box(.4,.12,.35,N,0,1.33,1.6,g);
for(const x of[-1,1]){box(.1,.28,.1,0xe8dcc0,x*.17,1.85,1.25,g);box(.1,.1,.05,0xffd21a,x*.15,1.62,1.71,g);const w=box(1.6,.07,.9,N,x*1.15,1.45,-.1,g);w.rotation.z=x*.4;for(const z of[-.5,.5])box(.22,.7,.22,N,x*.32,.35,z,g)}
for(let i=0;i<4;i++)box(.45-i*.09,.35-i*.06,.45,D,0,.9-i*.12,-.9-i*.4,g);g.scale.setScalar(3);g.position.set(0,0,24);bar.position.y=2.1;bar.scale.set(.6,.04,1);g.add(bar);B.units.push({g,bar,side:1,bow:false,hp:700,max:700,cd:1,d:25,dragon:4});say('🐉 تنين يهاجم المملكة!')}};
const s0=step;step=dt=>{const B=battle;s0(dt);if(battle!==B)return;const d=B.units.find(u=>u.dragon!==undefined&&u.hp>0);if(!d||(d.dragon-=dt)>0)return;d.dragon=4;const p=d.g.position;
B.units.filter(v=>!v.side&&v.hp>0&&v.g.position.distanceTo(p)<7).forEach(v=>hit(v,12));let n=0;for(const f of S.forts)if(f.t!=='road'&&f.done&&f.hp>0&&Math.hypot(f.x-p.x,f.z-p.z)<9){f.hp=Math.max(0,f.hp-60);n++}if(n)drawForts();for(let i=0;i<8;i++){const m=box(.35,.35,.35,0xff8a1a,p.x,3,p.z);B.arrows.push({m,from:new THREE.Vector3(p.x,3,p.z),to:new THREE.Vector3(p.x+Math.random()*8-4,.3,p.z-3-Math.random()*4),t:0})}};
const e1=endBattle;endBattle=won=>{const B=battle;e1(won);if(!B||!B.raid)return;const k=B.threat;if(!won){if(k===1){S.gold=Math.floor(S.gold*.8);say('اللصوص سرقوا 20% من ذهبك')}if(k===2){S.food=Math.floor(S.food*.5);S.res.fish=Math.floor(S.res.fish*.5);say('الفايكنغ نهبوا مخازن الطعام')}}else if(k===3){S.gold+=500;say('قتلت التنين! غنمت 500 ذهب')}save();hud()}}
