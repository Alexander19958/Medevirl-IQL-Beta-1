// الموارد والشتاء والكوارث والدفاعات الحرة وغزوات الجهات
{S.wood??=60;S.stone??=40;S.food??=30;S.forts??=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;p.appendChild(e);return e};
window.mats=(w,s,g=0)=>{if(S.gold<g){say('الذهب لا يكفي');return false}if(S.wood<w||S.stone<s){say(`تحتاج ${w} خشب و${s} حجر`);return false}S.wood-=w;S.stone-=s;return true};
const army=()=>S.sword+S.archer;
// لوحة إدارة المملكة
const win=el2('div',document.body);win.id='kw';win.hidden=true;const sh=el2('div',win,'sheet');
const show=()=>{sh.replaceChildren();el2('h2',sh,'','إدارة المملكة');el2('p',sh,'',`خشب ${S.wood} | حجر ${S.stone} | طعام ${S.food} | استهلاك الشتاء ${need()} يومياً`);
const b=(t,f,off)=>{const x=btn(t,()=>{f();save();hud();ui();show()});x.disabled=!!off;sh.appendChild(x)};
b('اشترِ 20 خشب (30)',()=>{S.gold-=30;S.wood+=20},S.gold<30);b('اشترِ 20 حجر (40)',()=>{S.gold-=40;S.stone+=20},S.gold<40);
b('خزّن المحاصيل والمنتجات طعاماً',()=>{for(const[k,v]of[['wheat',3],['carrot',4],['egg',2],['milk',5]]){S.food+=S.inv[k]*v;S.inv[k]=0}});
b('جنّد 5 سيّافين (200)',()=>{S.gold-=200;S.sword+=5;drawArmy()},S.gold<200);b('جنّد 5 رماة (300)',()=>{S.gold-=300;S.archer+=5;drawArmy()},S.gold<300);
sh.appendChild(btn('🧱 ابنِ سوراً (20 حجر و10 خشب)',()=>place('wall')));sh.appendChild(btn('🏹 ابنِ برجاً (40 حجر و30 خشب)',()=>place('tower')));sh.appendChild(btn('✖ أزل دفاعاً',()=>place('del')));sh.appendChild(btn('إغلاق',()=>win.hidden=true));win.hidden=false};
const kb=btn('🏰 إدارة المملكة',show);kb.id='kbtn';document.body.appendChild(kb);
// البناء الحر
const G=new THREE.Group(),draw=()=>{G.clear();for(const f of S.forts){const g=new THREE.Group();g.position.set(f.x,0,f.z);g.rotation.y=f.r;G.add(g);if(f.t==='wall'){box(3,1.5,.6,0xc9c5ba,0,.75,0,g);for(const x of[-1.1,0,1.1])box(.5,.4,.6,0xc9c5ba,x,1.7,0,g)}else{cyl(.8,.9,3,0xc9c5ba,0,1.5,0,g);cyl(0,1.1,1,0xc8313c,0,4,0,g)}}};
const dw=drawWalls;drawWalls=()=>{dw();walls.add(G)};draw();walls.add(G);
let mode2=null,rot=0;const tool=el2('div',document.body);tool.id='ftool';tool.hidden=true;const tip=el2('span',tool);tool.appendChild(btn('↻ تدوير [R]',()=>rot+=Math.PI/4));tool.appendChild(btn('تم',()=>{mode2=null;tool.hidden=true}));
function place(t){if(battle)return;mode2=t;win.hidden=true;tool.hidden=false;tip.textContent='بمنظور «من فوق» اضغط على الأرض '}
addEventListener('keydown',e=>{if(e.code==='KeyR')rot+=Math.PI/4});
const rc=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);let dn=null;
el.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);el.addEventListener('pointerup',e=>{if(!mode2||battle||mode||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)return;const r=el.getBoundingClientRect(),p=new THREE.Vector3();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);if(!rc.ray.intersectPlane(floor,p)||Math.abs(p.x)>30||Math.abs(p.z)>30)return;
if(mode2==='del'){const i=S.forts.findIndex(f=>Math.hypot(f.x-p.x,f.z-p.z)<2);if(i>=0)S.forts.splice(i,1)}else{if(S.forts.length>=40)return say('وصلت الحد الأقصى للدفاعات');if(!(mode2==='wall'?mats(10,20):mats(30,40)))return;S.forts.push({t:mode2,x:p.x,z:p.z,r:rot})}draw();save()});
// الشتاء والكوارث
const need=()=>2+Math.ceil(army()/5);
const card=el2('div',document.body);card.id='dis';card.hidden=true;let pending=null;
const disaster=(text,label,pay,lose)=>{pending=lose;card.replaceChildren();el2('p',card,'',text);card.appendChild(btn(label,()=>{if(pay()){pending=null;card.hidden=true;hud()}}));card.appendChild(btn('تجاهل',()=>{card.hidden=true;lose();pending=null;hud()}));card.hidden=false;say(text)};
let day=S.day;setInterval(()=>{if(!menu.hidden||battle||S.day===day)return;day=S.day;S.wood+=4+S.farmers;S.stone+=3;
if(season()[0]==='الشتاء'){const n=need();if(S.food>=n)S.food-=n;else{S.food=0;S.sword=Math.max(0,S.sword-2);const k=Object.keys(S.animals).find(k=>S.animals[k]>0);if(k)S.animals[k]--;drawArmy();say('مجاعة الشتاء! خسرت جنوداً ومواشي. خزّن الطعام')}}
else if(season()[0]==='الخريف')say('الشتاء قادم: خزّن الطعام من «إدارة المملكة»');
if(pending){card.hidden=true;pending();pending=null}
if(Math.random()<.08){const built2=Object.keys(S.b).filter(k=>S.b[k]>0);if(Math.random()<.5&&built2.length){const k=built2[Math.floor(Math.random()*built2.length)];disaster(`🔥 حريق في ${BLD[k][0]}!`,'أطفئه (30 خشب)',()=>mats(30,0),()=>{S.b[k]--;drawBuildings()})}
else disaster('☠ وباء ينتشر بين الجنود!','اشترِ الدواء (150)',()=>{if(S.gold<150){say('الذهب لا يكفي');return false}S.gold-=150;return true},()=>{const f=bl('chapel')?.15:.3;losses(f);drawArmy()})}},1000);
// الغزوات: جهات وأنواع مختلفة
const SIDES=[['الجنوب',0,28],['الشرق',26,6],['الغرب',-17,6],['الشمال',0,-27]],TYPES=[['مشاة',0x4a1c18,false,1,false],['رماة',0x2f4a22,true,.8,false],['فرسان',0x5a3a12,false,1.1,true],['مدرّعون',0x23252b,false,2,false]];
let go=null,group=0;const GR=['الكل','السيّافين','الرماة'];
const f0=fight;fight=(a,b)=>{const had=battle;f0(a,b);const B=battle;if(had||!B)return;go=null;if(!a)return;
const foes=B.units.filter(u=>u.side&&!u.fixed),first=Math.floor(Math.random()*4),sides=[SIDES[first]];if(Math.random()<.35)sides.push(SIDES[(first+1+Math.floor(Math.random()*3))%4]);
const types=sides.map(()=>TYPES[Math.floor(Math.random()*4)]);foes.forEach((u,i)=>{const s=i%sides.length,[,c,bow,hp,fast]=types[s],[,x,z]=sides[s];scene.remove(u.g);u.g=soldier(c,bow);u.g.add(u.bar);u.bow=bow;u.fast=fast;u.hp=u.max=u.max*hp;if(hp>1.5)u.g.scale.setScalar(1.2);if(fast){const h=steed.clone();h.visible=true;h.position.set(0,-.75,0);h.rotation.set(0,0,0);u.g.add(h)}const j=Math.floor(i/sides.length),off=(j%8-4)*1.3,d=Math.floor(j/8)*1.4;u.g.position.set(x?x+Math.sign(x)*d:off,fast?.75:0,x?z+off:z+Math.sign(z)*d)});
S.forts.filter(f=>f.t==='tower').forEach(f=>{const g=soldier(0x3c4a30,true),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));bar.position.y=2.05;bar.scale.set(.42,.045,1);g.add(bar);g.position.set(f.x,3.2,f.z);B.units.push({g,bar,side:0,bow:true,hp:60,max:60,cd:Math.random(),tower:true,post:g.position.clone()})});
say('⚠ غزو من '+sides.map((s,i)=>s[0]+' ('+types[i][0]+')').join(' و'))};
const s0=step;step=dt=>{const B=battle,old=B.units.map(u=>u.g.position.clone());s0(dt);if(battle!==B)return;B.units.forEach((u,i)=>{if(u.hp<=0||u.side||u===B.hero)return;if(u.post){u.g.position.copy(u.post);return}if(!go||!old[i]||(go.g&&go.g!==(u.bow?2:1)))return;const p=u.g.position,r=u.bow?9:3;if(B.units.some(v=>v.side&&v.hp>0&&v.g.position.distanceTo(p)<r))return;const tx=go.x+(i%6-3)*.8,tz=go.z+(Math.floor(i/6)%4)*.8,dx=tx-old[i].x,dz=tz-old[i].z,l=Math.hypot(dx,dz),m=Math.min(l,dt*3.5);p.x=old[i].x+(l?dx/l*m:0);p.z=old[i].z+(l?dz/l*m:0)})};
const gb=btn('',()=>{group=(group+1)%3;if(go)go.g=group});gb.id='grpbtn';document.body.appendChild(gb);setInterval(()=>{gb.hidden=!battle;gb.textContent='📍 انقل: '+GR[group]+' (اضغط الخريطة المصغرة)'},300);
const mc=map.onclick;map.onclick=e=>{if(!battle)return mc(e);const r=map.getBoundingClientRect();go={x:(e.clientX-r.left)/r.width*96-48,z:(e.clientY-r.top)/r.height*96-48,g:group};say('أمر: '+GR[group]+' إلى الموقع المحدد')}}
