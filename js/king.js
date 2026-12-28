// ملك الأعداء: هو قائد المعركة الأخيرة فقط، وموته هو اللي يحسم العرش
{const castles=()=>TOWNS.map((t,i)=>i).filter(i=>TOWNS[i][4]),ready=()=>castles().every(i=>W.own[i]),save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// حفظ قديم: قائمة المهام كانت 6، فلا تنعطى مكافأة الملك مرتين
if(!S.qv){if(S.king&&S.q>=5)S.q=S.q>=6?QUESTS.length:QUESTS.length-1;S.qv=2}
window.KING={ready,start(){if(S.king||battle||!ready())return;world.hidden=true;fight(false,700);if(!battle)return;const k=battle.units.find(u=>u.boss);battle.king=k;
const m=new THREE.MeshStandardMaterial({color:0xe8b923,metalness:.7,roughness:.35}),crown=new THREE.Group();crown.position.y=1.72;const b=new THREE.Mesh(new THREE.CylinderGeometry(.17,.15,.1,10,1,true),m);crown.add(b);for(let j=0;j<5;j++){const c=new THREE.Mesh(new THREE.ConeGeometry(.04,.14,5),m);c.position.set(Math.cos(j*1.256)*.16,.11,Math.sin(j*1.256)*.16);crown.add(c)}k.g.add(crown);say('ملك الأعداء بالميدان! اقتله حتى تاخذ العرش')}};
const step0=step;step=dt=>{const B=battle;step0(dt);if(battle===B&&B.king&&B.king.hp<=0){B.units.forEach(u=>{if(u.side)u.hp=0});endBattle(true)}};
const end0=endBattle;endBattle=won=>{const B=battle,slain=!!(B.king&&B.king.hp<=0)&&!S.king;if(slain)S.king=true;end0(slain||won);if(!slain)return;if(S.q===QUESTS.length-1)quest();save();hud();menu.querySelector('h1').textContent='انتصرت! أنت ملك البلاد';if(menu.hidden)toggle()}}
