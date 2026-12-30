// جنود جدد: رمّاحون وخيّالة ومدرّعون. لكل صنف نقطة قوة
S.units=S.units||{spear:0,cav:0,heavy:0};
const ELITE={spear:{n:'رمّاح',cost:80,p:13,hp:55,c:0x4a3a6a,need:()=>bl('smith')>=1,req:'تحتاج الحدادة',info:'يكسر الخيّالة'},
cav:{n:'خيّال',cost:160,p:22,hp:80,c:0x6a4a1c,need:()=>bl('stable')>=1||S.horse,req:'تحتاج الإسطبل أو حصاناً',info:'سريع ويسحق الرماة'},
heavy:{n:'مدرّع',cost:220,p:26,hp:130,c:0x3a3d44,need:()=>bl('smith')>=2,req:'تحتاج الحدادة مستوى 2',info:'يتحمل ضعف الضرر'}};
function elite(){return S.units?Object.keys(ELITE).reduce((a,k)=>a+S.units[k]*ELITE[k].p,0):0}
{const ui3=ui;ui=()=>{ui3();if(tab!=='army')return;for(const[k,u]of Object.entries(ELITE)){const ok=u.need(),b=btn('',()=>canRecruit(1)&&needGear(k)&&buy(u.cost,()=>S.units[k]++));b.className='card';b.disabled=!ok;b.innerHTML=`<strong>${u.n} (${S.units[k]})</strong><em>${ok?u.cost+' ذهب: '+u.info:u.req}</em>`;$('acts').appendChild(b)}};
const fight2=fight;fight=(a,b)=>{const had=battle;fight2(a,b);const B=battle;if(had||!B||B.def||arena)return;let col=0;for(const[k,u]of Object.entries(ELITE))for(let i=0;i<Math.min(S.units[k],10);i++){
const g=soldier(u.c,false);g.position.set(-9+(col%12)*1.6,0,4.5-Math.floor(col/12)*1.3);col++;const L=g.userData.L,hp=u.hp*(1+.2*(S.tier||0));
if(k==='spear'){const s=new THREE.Group();L.eR.add(s);s.position.set(0,-.28,.05);box(.045,.045,2.1,0x6b4a2c,0,0,.7,s);const t=add(new THREE.ConeGeometry(.07,.28,6),0xd6dade,0,0,1.86,s);t.rotation.x=Math.PI/2}
if(k==='cav'){const h=steed.clone();h.visible=true;h.position.set(0,-.75,0);h.rotation.set(0,0,0);g.add(h);g.position.y=.75}if(k==='heavy')g.scale.setScalar(1.18);
const bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));bar.position.y=2.05;bar.scale.set(.42,.045,1);g.add(bar);B.units.push({g,bar,side:0,bow:false,hp,max:hp,cd:Math.random(),kind:k,mate:true,fast:k==='cav'})}};
const step3=step;step=dt=>{const B=battle;B.units.forEach(u=>u.pc=u.cd);step3(dt);if(battle!==B)return;B.units.forEach(u=>{if(!u.kind||u.hp<=0||!(u.cd>u.pc))return;let best=null,d=3;B.units.forEach(v=>{if(v.side&&v.hp>0){const q=v.g.position.distanceTo(u.g.position);if(q<d){d=q;best=v}}});
if(best)hit(best,u.kind==='spear'?(best.fast?18:3):u.kind==='cav'?(best.bow?16:6):6)})};
const hit3=hit;hit=(u,d)=>hit3(u,u.kind==='heavy'?d*.5:d);
const end2=endBattle;endBattle=won=>{const B=battle;if(!B.def)B.units.forEach(u=>{if(u.kind&&u.hp<=0)S.units[u.kind]=Math.max(0,S.units[u.kind]-1)});end2(won)}}
