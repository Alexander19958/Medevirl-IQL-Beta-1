// الموارد والشتاء والكوارث والدفاعات الحرة وغزوات الجهات
{S.wood??=60;S.stone??=40;S.food??=30;S.forts??=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;p.appendChild(e);return e};
window.mats=(w,s,g=0)=>{if(S.gold<g){say('الذهب لا يكفي');return false}if(S.wood<w||S.stone<s){say(`تحتاج ${w} خشب و${s} حجر`);return false}S.wood-=w;S.stone-=s;return true};
const army=()=>S.sword+S.archer;
window.pop=()=>3+bl('house')*15;
window.room=()=>Math.max(0,pop()-army()-Object.values(S.units||{}).reduce((a,b)=>a+b,0)-Object.values(W.gar||{}).reduce((a,g)=>a+g.s+g.a,0)-Object.values(S.eg||{}).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0));
window.canRecruit=n=>room()>=n||(say('لا يوجد مواطنون كافون: ابنِ دور السكن'),false);
// لوحة إدارة المملكة
const win=el2('div',document.body);win.id='kw';win.hidden=true;const sh=el2('div',win,'sheet');
const show=()=>{sh.replaceChildren();el2('h2',sh,'','إدارة المملكة');el2('p',sh,'',`المواطنون المتاحون ${room()} من ${pop()} | خشب ${S.wood} | حجر ${S.stone} | طعام ${S.food} | السعة ${cap()}`);
const b=(t,f,off)=>{const x=btn(t,()=>{f();save();hud();ui();show()});x.disabled=!!off;sh.appendChild(x)};
b('اشترِ 20 خشب (30)',()=>{S.gold-=30;S.wood+=20},S.gold<30||S.wood>=cap());b('اشترِ 20 حجر (40)',()=>{S.gold-=40;S.stone+=20},S.gold<40||S.stone>=cap());
b('خزّن المحاصيل والمنتجات طعاماً',()=>{for(const[k,v]of[['wheat',3],['carrot',4],['egg',2],['milk',5]]){S.food+=S.inv[k]*v;S.inv[k]=0}});
b('جنّد 5 سيّافين (200)',()=>{if(!canRecruit(5))return;S.gold-=200;S.sword+=5;drawArmy()},S.gold<200);b('جنّد 5 رماة (300)',()=>{if(!canRecruit(5))return;S.gold-=300;S.archer+=5;drawArmy()},S.gold<300);
sh.appendChild(btn('🧱 ابنِ سوراً (20 حجر و10 خشب)',()=>place('wall')));sh.appendChild(btn('🪵 ابنِ سياجاً (20 خشب)',()=>place('pal')));sh.appendChild(btn('🚪 ابنِ بوابة (20 خشب و20 حجر)',()=>place('gate')));sh.appendChild(btn('🏹 ابنِ برجاً (40 حجر و30 خشب)',()=>place('tower')));sh.appendChild(btn('🛤 ابنِ طريقاً (5 حجر)',()=>place('road')));sh.appendChild(btn('✖ أزل دفاعاً',()=>place('del')));sh.appendChild(btn('إغلاق',()=>win.hidden=true));win.hidden=false};
const kb=btn('🏰 إدارة المملكة',show);kb.id='kbtn';document.body.appendChild(kb);
// البناء الحر
const SPEC={wall:[10,20,300,10],pal:[20,0,150,6],gate:[20,20,250,14],tower:[30,40,350,20],road:[0,5,1,0]};
for(const f of S.forts){const p=SPEC[f.t];f.max??=p[2];f.hp??=p[2];f.need??=p[3];f.prog??=p[3];f.done??=true}
const G=new THREE.Group(),draw=()=>{G.clear();for(const f of S.forts){const g=new THREE.Group();g.position.set(f.x,0,f.z);g.rotation.y=f.r;G.add(g);
if(f.t==='road'){box(3,.08,1.4,0xd9c08a,0,.06,0,g);continue}if(f.done&&f.hp<=0){for(const x of[-.9,0,.8])box(.6,.3,.6,0x8a867c,x,.15,0,g);continue}
if(!f.done)g.scale.y=.2+.8*f.prog/f.need;if(window.pack&&pack.lib.wall){if(f.t==='tower'){let y=0;for(const k of['tbase','tmid','troof']){const m=pack.model(k,1.7,g);m.position.y+=y;y+=new THREE.Box3().setFromObject(pack.lib[k].scene).getSize(new THREE.Vector3()).y*m.scale.y}continue}if(f.t==='wall'){for(const x of[-.75,.75]){const m=pack.model('wall',1.5,g);m.position.x=x}continue}if(f.t==='pal'){pack.model('fence',3,g);continue}if(f.t==='gate'&&!S.gateOpen){pack.model('gate',3,g).rotation.y=Math.PI/2;continue}}const c=f.hp<f.max*.5&&f.done?0x8a7a6a:0xc9c5ba;
if(f.t==='wall'){box(3,1.5,.6,c,0,.75,0,g);for(const x of[-1.1,0,1.1])box(.5,.4,.6,c,x,1.7,0,g)}else if(f.t==='pal'){for(let x=-1.3;x<=1.3;x+=.43)box(.32,1.4,.32,0x7a5230,x,.7,0,g)}else if(f.t==='gate'){for(const x of[-1.4,1.4])box(.6,2.4,.8,c,x,1.2,0,g);box(3.4,.4,.8,c,0,2.6,0,g);if(!S.gateOpen)box(2.2,2,.25,0x5a3a22,0,1,0,g)}else{cyl(.8,.9,3,c,0,1.5,0,g);cyl(0,1.1,1,0xc8313c,0,4,0,g)}}};
window.drawForts=draw;
const dw=drawWalls;drawWalls=()=>{dw();walls.add(G)};draw();walls.add(G);
let mode2=null,rot=0;const tool=el2('div',document.body);tool.id='ftool';tool.hidden=true;const tip=el2('span',tool);tool.appendChild(btn('↻ تدوير [R]',()=>rot+=Math.PI/4));tool.appendChild(btn('تم',()=>{mode2=null;tool.hidden=true}));
function place(t){if(battle)return;mode2=t;win.hidden=true;tool.hidden=false;tip.textContent='بمنظور «من فوق» اضغط على الأرض '}
addEventListener('keydown',e=>{if(e.code==='KeyR')rot+=Math.PI/4});
const rc=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);let dn=null;
el.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);el.addEventListener('pointerup',e=>{if(!mode2||battle||mode||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)return;const r=el.getBoundingClientRect(),p=new THREE.Vector3();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);if(!rc.ray.intersectPlane(floor,p)||Math.abs(p.x)>landLimit()||Math.abs(p.z)>landLimit())return mode2&&say('خارج حدود مملكتك: سيطر على أراضٍ جديدة');
if(mode2==='del'){const i=S.forts.findIndex(f=>Math.hypot(f.x-p.x,f.z-p.z)<2);if(i>=0)S.forts.splice(i,1)}else{if(S.forts.length>=120)return say('وصلت الحد الأقصى للدفاعات');if(!(mats(SPEC[mode2][0],SPEC[mode2][1])))return;{const q=SPEC[mode2];S.forts.push({t:mode2,x:p.x,z:p.z,r:rot,hp:q[2],max:q[2],need:q[3],prog:0,done:!q[3]})}}draw();save()});
// الشتاء والكوارث
const need=()=>2+Math.ceil(army()/5);
const card=el2('div',document.body);card.id='dis';card.hidden=true;let pending=null;
const disaster=(text,label,pay,lose)=>{pending=lose;card.replaceChildren();el2('p',card,'',text);card.appendChild(btn(label,()=>{if(pay()){pending=null;card.hidden=true;hud()}}));card.appendChild(btn('تجاهل',()=>{card.hidden=true;lose();pending=null;hud()}));card.hidden=false;say(text)};
let day=S.day;setInterval(()=>{if(!menu.hidden||battle||S.day===day)return;day=S.day;
if(season()[0]==='الخريف')say('الشتاء قادم: خزّن الطعام');
if(pending){card.hidden=true;pending();pending=null}
if(Math.random()<.08){const built2=Object.keys(S.b).filter(k=>S.b[k]>0);if(Math.random()<.5&&built2.length){const k=built2[Math.floor(Math.random()*built2.length)];disaster(`🔥 حريق في ${BLD[k][0]}!`,'أطفئه (30 خشب)',()=>mats(30,0),()=>{S.b[k]--;drawBuildings()})}
else disaster('☠ وباء ينتشر بين الجنود!','اشترِ الدواء (150)',()=>{if(S.gold<150){say('الذهب لا يكفي');return false}S.gold-=150;return true},()=>{const f=bl('chapel')?.15:.3;losses(f);drawArmy()})}},1000);
// الغزوات: جهات وأنواع مختلفة
const SIDES=[['الجنوب',0,28],['الشرق',26,6],['الغرب',-17,6],['الشمال',0,-27]],TYPES=[['مشاة',0x4a1c18,false,1,false],['رماة',0x2f4a22,true,.8,false],['فرسان',0x5a3a12,false,1.1,true],['مدرّعون',0x23252b,false,2,false]];
S.posts??={};let group=0,deploy=false;const GR=['الكل','السيّافين','الرماة'];
const pick=n=>Math.floor(Math.random()*n),plan=()=>{const a=pick(4),s=[a];if(Math.random()<.35)s.push((a+1+pick(3))%4);const r=Math.random(),k=S.day>20&&r<.04?3:r<.3?1:r<.5?2:0;S.plan={s,k,t:s.map(()=>pick(4))}};if(!S.plan)plan();
const f0=fight;fight=(a,b)=>{const had=battle;f0(a,b);const B=battle;if(had||!B||!a)return;
const P=S.plan,sides=P.s.map(i=>SIDES[i]),types=P.t.map(i=>TYPES[i]),foes=B.units.filter(u=>u.side&&!u.fixed);
foes.forEach((u,i)=>{const s=i%sides.length,[,c,bow,hp,fast]=types[s],[,x,z]=sides[s];scene.remove(u.g);u.g=soldier(c,bow);u.g.add(u.bar);u.bow=bow;u.fast=fast;u.hp=u.max=u.max*hp;if(hp>1.5)u.g.scale.setScalar(1.2);if(fast){const h=steed.clone();h.visible=true;h.position.set(0,-.75,0);h.rotation.set(0,0,0);u.g.add(h)}const j=Math.floor(i/sides.length),off=(j%8-4)*1.3,d=Math.floor(j/8)*1.4;u.g.position.set(x?x+Math.sign(x)*d:off,fast?.75:0,x?z+off:z+Math.sign(z)*d)});
B.units.forEach((u,i)=>{const q=!u.side&&u!==B.hero&&!u.tower&&S.posts[u.bow?2:1];if(q)u.g.position.set(q.x+(i%6-3)*.8,0,q.z+(i%4)*.8)});
S.forts.filter(f=>f.t==='tower'&&f.done&&f.hp>0).forEach(f=>{const g=soldier(0x3c4a30,true),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));bar.position.y=2.05;bar.scale.set(.42,.045,1);g.add(bar);g.position.set(f.x,3.2,f.z);B.units.push({g,bar,side:0,bow:true,hp:60,max:60,cd:Math.random(),tower:true,post:g.position.clone()})});
say('⚠ غزو من '+sides.map((s,i)=>s[0]+' ('+types[i][0]+')').join(' و'));plan();save()};
const s0=step;step=dt=>{const B=battle,old=B.units.map(u=>u.g.position.clone());s0(dt);if(battle!==B)return;B.units.forEach((u,i)=>{if(u.hp<=0||u.side||u===B.hero)return;if(u.post){u.g.position.copy(u.post);return}const go=S.posts[u.bow?2:1];if(!go||!old[i])return;const p=u.g.position,r=u.bow?9:3;if(B.units.some(v=>v.side&&v.hp>0&&v.g.position.distanceTo(p)<r))return;const dx=go.x+(i%6-3)*.8-old[i].x,dz=go.z+(i%4)*.8-old[i].z,l=Math.hypot(dx,dz),m=Math.min(l,dt*3.5);p.x=old[i].x+(l?dx/l*m:0);p.z=old[i].z+(l?dz/l*m:0)})};
// نشر الجنود قبل الغارة وأثناءها
const flags=new THREE.Group();scene.add(flags);
const place2=()=>{flags.clear();for(const k of[1,2]){const q=S.posts[k];if(!q)continue;box(.08,2.4,.08,0x3a2a1c,q.x,1.2,q.z,flags);box(.9,.5,.05,k===1?0x2c5fd0:0x2f9e4f,q.x+.45,2.1,q.z,flags)}
guards.forEach((g,i)=>{const q=S.posts[i<S.sword?1:2];if(q)g.position.set(q.x+(i%6-3)*.7,0,q.z+(i%4)*.7)})};
const da=drawArmy;drawArmy=()=>{da();place2()};place2();
const order2=(x,z)=>{for(const k of group?[group]:[1,2])S.posts[k]={x,z};drawArmy();save();say('أمر: '+GR[group]+' إلى الموقع المحدد')};
const mc=map.onclick;map.onclick=e=>{if(!battle&&!deploy)return mc(e);const r=map.getBoundingClientRect();order2((e.clientX-r.left)/r.width*96-48,(e.clientY-r.top)/r.height*96-48)};
el.addEventListener('pointerup',e=>{if(!deploy||battle||mode||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)return;const r=el.getBoundingClientRect(),p=new THREE.Vector3();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);if(rc.ray.intersectPlane(floor,p))order2(p.x,p.z)});
const bar=el2('div',view);bar.id='dbar';const gb=btn('',()=>{group=(group+1)%3}),db=btn('',()=>{deploy=!deploy;mode2=null;tool.hidden=true});db.id='depbtn';gb.id='grpbtn';bar.append(db,gb);
// أيقونة مكان الهجوم والعدّ التنازلي
const raidBox=el2('div',view);raidBox.id='raidbox';const marks=[0,1].map(()=>{const d=el2('div',raidBox,'raidmark');d.innerHTML='<b>⚔</b><span><small></small><strong></strong></span><em></em>';return d});
setInterval(()=>{db.textContent=deploy?'✔ إنهاء النشر':'🛡 انشر الجنود';db.hidden=!!battle;gb.textContent='📍 المجموعة: '+GR[group];gb.hidden=!battle&&!deploy;
marks.forEach((d,i)=>{const s=S.plan.s[i];d.hidden=!!battle||!world.hidden||s===undefined;if(d.hidden)return;const left=Math.max(0,Math.ceil(S.raid)),[,small,strong,time]=[0,d.querySelector('small'),d.querySelector('strong'),d.querySelector('em')];small.textContent=`${['غارة','غارة لصوص','غارة فايكنغ','🐉 تنين وغارة'][S.plan.k||0]} من ${SIDES[s][0]}`;strong.textContent=TYPES[S.plan.t[i]][0];time.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;d.classList.toggle('soon',left<=20)})},200);
// القائمتان الجانبيتان: كل زر بمكانه بلا تداخل
const dock=el2('div',view);dock.id='dock';for(const id of['vbtn','wbtn','mbtn','fbtn','ubtn','sbtn','logbtn','kbtn','nbtn']){const x=$(id);if(x)dock.appendChild(x)}
const side=el2('div',view);side.id='rside';for(const x of[$('quest'),$('guide')])if(x)side.appendChild(x);
const folkShow=()=>folk.forEach((g,i)=>g.visible=i<pop());folkShow();setInterval(folkShow,1000);
menu.appendChild(el2('p',menu,'','الإصدار 6.0.0'))}
// القوائم تبقى فوق اللوحة السفلية مهما كان ارتفاعها
setInterval(()=>{const d=$('dock'),p=$('panel');if(!d||!p)return;const h=p.offsetHeight?innerHeight-p.getBoundingClientRect().top:0;$('dbar').style.bottom=h+8+'px';d.style.bottom=h+58+'px';const free=innerHeight-h-270,n=d.querySelectorAll('button:not([hidden])').length,c=Math.min(5,Math.max(2,Math.ceil(n/Math.max(1,Math.floor(free/40)))));d.style.gridTemplateColumns=`repeat(${c},${c>3?100:126}px)`},250);
setInterval(()=>{if(!battle)return;const t=$('ftool');if(t)t.hidden=true;$('dbar').style.bottom='72px'},100);
setInterval(()=>{if(!battle&&innerWidth<700&&$('dock'))$('dbar').style.bottom=innerHeight-$('dock').getBoundingClientRect().top+6+'px'},250);
setInterval(()=>{const off=!menu.hidden;for(const e of[$('dbar'),$('dock'),$('rside'),...document.querySelectorAll('.raidmark')])if(e)e.style.visibility=off?"hidden":e.id==="dbar"&&$("dock").classList.contains("open")?"hidden":""},100);
