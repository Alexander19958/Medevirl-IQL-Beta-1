// حاميات القلاع، القوافل الموسمية، ثقل القتال، التقدّم للعرش، مؤشر أوامر الجيش
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},int=v=>Math.max(0,Math.floor(+v||0));
W.gar=W.gar||{};for(const i in W.gar){const g=W.gar[i];W.gar[i]=typeof g==='number'?{s:int(g),a:0}:{s:int(g&&g.s),a:int(g&&g.a)}}
const gar=i=>W.gar[i]||(W.gar[i]={s:0,a:0}),hpM=()=>(1+.2*(S.tier||0))*(1+.15*rk('lead')+.1*bl('chapel')),dmgM=()=>(1+.2*(S.tier||0))*(1+.15*bl('smith'));
const defPower=g=>Math.round((g.s*10+g.a*14)*(hpM()+dmgM())/2)+S.wall*15,attack=i=>Math.round(TOWNS[i][4]*.6*S.diff);
// قتال تلقائي جندي مقابل جندي بنفس أرقام المعركة ثلاثية الأبعاد
function duel(D,E){const hit=(from,to)=>{const live=to.filter(u=>u.hp>0);if(!live.length)return;const front=live.filter(u=>!u.a),pool=front.length?front:live;pool[Math.floor(Math.random()*pool.length)].hp-=from.d*(.8+Math.random()*.4)};
D.filter(u=>u.a).forEach(u=>hit(u,E));E.filter(u=>u.a).forEach(u=>hit(u,D));for(let r=0;r<400&&D.some(u=>u.hp>0)&&E.some(u=>u.hp>0);r++){D.forEach(u=>u.hp>0&&hit(u,E));E.forEach(u=>u.hp>0&&hit(u,D))}}
const troops=(s,a,hm,dm,cut)=>{const L=[];for(let k=0;k<s;k++)L.push({hp:Math.max(10,45*hm-cut),d:11*dm,a:false});for(let k=0;k<a;k++)L.push({hp:Math.max(10,28*hm-cut),d:8*dm,a:true});return L};
const left=L=>({s:L.filter(u=>!u.t&&!u.a&&u.hp>0).length,a:L.filter(u=>!u.t&&u.a&&u.hp>0).length}),wallsHold=p=>S.wall*15*(.85+Math.random()*.3)>=p;
const boost=g=>{const i=Object.keys(W.gar).find(k=>W.gar[k]===g);return(S.cmd&&S.cmd[i]!==undefined?1.2:1)*(S.story&&S.story.c.mercy?1.1:1)};
S.eg=S.eg||{};const idx=g=>Object.keys(W.gar).find(k=>W.gar[k]===g),eg=i=>S.eg[i]||(S.eg[i]={}),en=i=>Object.values(S.eg[i]||{}).reduce((a,b)=>a+b,0);
const ed=g=>Object.entries(S.eg[idx(g)]||{}).flatMap(([k,n])=>Array.from({length:n},()=>({k,t:1,a:false,hp:ELITE[k].hp*hpM()*boost(g),d:ELITE[k].p*.8*dmgM()*boost(g)})));
const cnt=L=>L.reduce((o,u)=>(u.k&&u.hp>0&&(o[u.k]=(o[u.k]||0)+1),o),{});
const tw=()=>troops(0,bl('tower')*2,hpM(),dmgM(),0).map(u=>(u.t=1,u));
const army2=g=>{const k=boost(g);return troops(g.s,g.a,hpM()*k,dmgM()*k,0).concat(tw(),ed(g))};
function sim(g,pow){if(!(g.s+g.a)&&!bl('tower')&&!en(idx(g)))return{won:wallsHold(pow),s:0,a:0};const D=army2(g),E=[];
for(let k=0;k<Math.max(3,Math.min(30,Math.round(pow/12)));k++)E.push({hp:Math.max(10,28+S.level*3-S.wall*2),d:(7+S.level*.5)*S.diff*.8});duel(D,E);return{won:!E.some(u=>u.hp>0)||(!(g.s+g.a)&&wallsHold(pow)),...left(D),e:cnt(D)}}
// لاعب ضد لاعب: نفس القواعد، وجيش المهاجم الحقيقي بدل الأعداء
function versus(g,x){if(!(g.s+g.a)&&!bl('tower')&&!en(idx(g))){const won=wallsHold((x.s*10+x.a*14+Object.entries(x.e||{}).reduce((t,[k,n])=>t+ELITE[k].p*n,0))*(x.hm+x.dm)/2);return{ee:x.e,won,s:0,a:0,es:x.s,ea:x.a}}
const D=army2(g),E=troops(x.s,x.a,x.hm,x.dm,S.wall*2).concat(Object.entries(x.e||{}).flatMap(([k,n])=>Array.from({length:n},()=>({k,t:1,a:false,hp:Math.max(10,ELITE[k].hp*x.hm-S.wall*2),d:ELITE[k].p*.8*x.dm}))));duel(D,E);const e=left(E);S.eg[idx(g)]=cnt(D);return{won:!E.some(u=>u.hp>0)||D.some(u=>u.hp>0),...left(D),es:e.s,ea:e.a,ee:cnt(E)}}
const chance=(g,p)=>{let w=0;for(let k=0;k<40;k++)w+=sim(g,p).won;return Math.round(w/40*100)},need=p=>{for(let n=1;n<=60;n++)if(chance({s:n,a:0},p)>=80)return n;return 60};
// إيداع واسترجاع
function move(i,key,n){const k=key==='s'?'sword':'archer';if(!W.own[i]||S.pending==i||battle)return 0;const g=gar(i);n=Math.trunc(n);n=n>0?Math.min(n,int(S[k])):-Math.min(-n,g[key]);if(!n)return 0;S[k]-=n;g[key]+=n;drawArmy();save();return n}
window.GAR={move,gar,defPower,sim,versus,attack,hpM,dmgM};
let qty=3;
window.garrisonUI=(i,head)=>{const el2=$('town'),box4=document.createElement('div');box4.id='gar';const line=t=>{const d=document.createElement('div');d.textContent=t;box4.appendChild(d);return d};
if(W.own[i]){const g=gar(i),p=attack(i),c=chance(g,p);head.textContent+=' (تحت حكمك)';line(`${g.s+g.a?`الحامية: ${g.s} سيّافين، ${g.a} رماة`:'بلا حامية: تعتمد على الأسوار فقط'} | الأسوار ${S.wall}/6 | القوة الدفاعية ${g.s+g.a?defPower(g):S.wall*15}`);
line(`التهديد ${p} | فرصة الصمود ${c}% | الجاهزية: ${c>=80?'جاهزة':c>=40?'متوسطة':'ضعيفة'} | يُنصح بـ ${need(p)} سيّافين`).style.color=c>=80?'#6fd07a':c>=40?'#e8c35a':'#ff6b78';line(`جيشك المتاح: ${S.sword} سيّافين، ${S.archer} رماة`);
const row=line(''),inp=document.createElement('input');inp.type='number';inp.min=1;inp.value=qty;inp.id='gqty';inp.setAttribute('aria-label','العدد');inp.style.width='64px';inp.onchange=()=>qty=Math.max(1,int(inp.value));row.appendChild(inp);
for(const[t,k,dir,off]of[['إيداع سيّافين','s',1,!S.sword],['إيداع رماة','a',1,!S.archer],['استرجاع سيّافين','s',-1,!g.s],['استرجاع رماة','a',-1,!g.a]]){const b=btn(t,()=>{move(i,k,dir*Math.max(1,int(inp.value)));townUI();hud()});b.disabled=off||S.pending==i;row.appendChild(b)}
const all=btn('استرجاع الكل',()=>{move(i,'s',-g.s);move(i,'a',-g.a);townUI();hud()});all.disabled=!(g.s+g.a)||S.pending==i;row.appendChild(all)}
else line(`حامية العدو بقوة ${TOWNS[i][4]} | قوة جيشك ${power()} | ${power()>=TOWNS[i][4]?'جيشك جاهز':'يُنصح بقوة '+TOWNS[i][4]+' على الأقل'}`);if(W.own[i]){for(const[k,u]of Object.entries(ELITE)){const d=document.createElement('div'),have=eg(i)[k]||0;d.textContent=`${u.n}: بالحامية ${have} | معك ${S.units[k]} `;for(const[t,dir,off]of[['إيداع',1,!S.units[k]],['استرجاع',-1,!have]]){const b=btn(t,()=>{S.units[k]-=dir;eg(i)[k]=have+dir;save();townUI();hud()});b.disabled=off||S.pending==i||!!battle;d.appendChild(b)}box4.appendChild(d)}}if(W.own[i]){S.cmd=S.cmd||{};for(const id of S.mates||[]){const on=S.cmd[i]===id,b=btn((on?'✓ قائد القلعة: ':'عيّن قائداً: ')+MATES[id][0]+' (دفاع +20%)',()=>{for(const k in S.cmd)if(S.cmd[k]===id)delete S.cmd[k];if(!on)S.cmd[i]=id;save();townUI()});box4.appendChild(b)}}el2.appendChild(box4)};
const town1=townUI;townUI=()=>{town1();if(at>=0&&TOWNS[at]&&TOWNS[at][4])garrisonUI(at,$('town').firstChild)};
// الهجوم على قلعة: قُد الدفاع أو دع الحامية تقاتل
const card=(id)=>{const d=document.createElement('div');d.id=id;d.hidden=true;document.body.appendChild(d);return d},alarm=card('alarm'),van=card('caravan');
const fill=(c,text,opts)=>{c.replaceChildren();const p=document.createElement('p');p.textContent=text;c.appendChild(p);opts.forEach(([t,f,off])=>{const b=btn(t,f);b.disabled=!!off;c.appendChild(b)});c.hidden=false};
function finish(i,won,left){if(S.pending!=i&&S.leading!=i)return;delete S.leading;S.timer.c=0;const g=gar(i),lost=[g.s-left.s,g.a-left.a];g.s=left.s;g.a=left.a;delete S.pending;
if(won)say(`صمدت ${TOWNS[i][0]}! الخسائر ${lost[0]} سيّافين و${lost[1]} رماة`);else{S.sword+=g.s;S.archer+=g.a;for(const k in S.eg[i]||{})S.units[k]+=S.eg[i][k];delete S.eg[i];delete W.gar[i];delete W.own[i];if(S.cmd)delete S.cmd[i];drawArmy();say(`سقطت ${TOWNS[i][0]}! الخسائر ${lost[0]+lost[1]}${g.s+g.a?'، وانسحب الباقي لجيشك':''}`)}save();hud()}
function auto(i){if(S.pending!=i)return;const r=sim(gar(i),attack(i));if(r.e)S.eg[i]=r.e;finish(i,r.won,r)}
function lead(i){if(S.pending!=i||battle)return;const g=gar(i);if(!(g.s+g.a)&&!en(i))return;world.hidden=true;S.leading=+i;save();defend={i,s:g.s,a:g.a};fight(false,attack(i));const d=defend;defend=null;if(!battle)return;
const n=bow=>battle.units.filter(u=>!u.side&&u!==battle.hero&&!u.tower&&!!u.bow===bow).length;for(const[k,c]of Object.entries(S.eg[i]||{}))for(let j=0;j<c;j++){const u=ELITE[k],m=soldier(u.c,false),hp=u.hp*hpM(),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));m.position.set(-8+Math.random()*16,0,4);bar.position.y=2.05;bar.scale.set(.42,.045,1);m.add(bar);battle.units.push({g:m,bar,side:0,bow:false,hp,max:hp,cd:Math.random(),eg:k,tower:true})}battle.cap={s:n(false),a:n(true)};battle.res={s:d.s-n(false),a:d.a-n(true)};battle.wave=0;battle.units.filter(u=>u.side&&!u.fixed).forEach(u=>u.hp=u.max=Math.max(10,u.hp-S.wall*2));if(S.cmd&&S.cmd[i]!==undefined)battle.units.filter(u=>!u.side&&u!==battle.hero).forEach(u=>u.hp=u.max=u.max*1.2)}
function reinforce(B){const now=performance.now();if(!B.res||now<B.wave)return;for(const[k,bow]of[['s',false],['a',true]]){if(!B.res[k]||B.units.filter(u=>!u.side&&u!==B.hero&&!u.tower&&!!u.bow===bow&&u.hp>0).length>=B.cap[k])continue;B.res[k]--;B.wave=now+250;
const g=soldier(bow?0x3c4a30:0x2c3d55,bow);g.position.set(-8+Math.random()*16,0,3+Math.random()*2);const hp=(bow?28:45)*hpM(),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));bar.position.y=2.05;bar.scale.set(.42,.045,1);g.add(bar);
const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.54,20),new THREE.MeshBasicMaterial({color:0xE21B2D,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;g.add(ring);B.units.push({g,bar,ring,side:0,bow,hp,max:hp,cd:Math.random()})}}
window.GAR.auto=auto;window.GAR.lead=lead;
counter=()=>{if(S.pending!==undefined||S.leading!==undefined)return;const owned=Object.keys(W.own).filter(k=>TOWNS[k]&&TOWNS[k][4]);if(!owned.length)return;
const i=owned.find(k=>+k>(W.lastHit??-1))??owned[0];W.lastHit=+i;S.pending=+i;snd('horn');save()};
let ownSig=Object.keys(W.own).join();setInterval(()=>{const s=Object.keys(W.own).join();if(s!==ownSig){ownSig=s;S.timer.c=0}},400);
setInterval(()=>{const i=S.pending;if(i!==undefined&&!W.own[i]){delete S.pending;return}if(i===undefined||battle||!menu.hidden){alarm.hidden=true;return}if(!alarm.hidden)return;const g=gar(i),empty=!(g.s+g.a)&&!en(i);
fill(alarm,`هجوم على ${TOWNS[i][0]}! العدو ${attack(i)} | ${empty?'بلا حامية، الأسوار فقط':`الحامية ${g.s} سيّافين و${g.a} رماة`}`,[['قُد الدفاع بنفسك',()=>{alarm.hidden=true;lead(i)},empty],[empty?'دع الأسوار تدافع':'دع الحامية تقاتل',()=>{alarm.hidden=true;auto(i)}]])},500);
window.GAR.finish=finish;
// قافلة مع كل موسم، وتأثير خفيف على سعر المحاصيل
const FX={'الربيع':.95,'الصيف':1,'الخريف':.9,'الشتاء':1.15};let day=S.day,seas=season()[0],vt=0;
function raidVan(rob){van.hidden=true;if(!power())return say('تحتاج جنوداً');fight(false,rob?110:80);if(!battle)return;battle.home=true;battle.done=won=>{if(!won)return;S.gold+=rob?300:150;S.inv.cloth+=rob?4:1;const f=Math.floor(Math.random()*3);S.rel[f]=Math.max(-100,Math.min(100,S.rel[f]+(rob?-20:8)));say(rob?`نهبت القافلة، وغضبت ${REALMS[f][0]}`:`حميت القافلة، وشكرتك ${REALMS[f][0]}`)}}
function caravan(){vt=40;fill(van,'قافلة تجار تعبر أرضك',[['احمها',()=>raidVan(false),!power()],['انهبها',()=>raidVan(true),!power()],['تجاهل',()=>van.hidden=true]])}
window.GAR.caravan=caravan;
setInterval(()=>{if(!menu.hidden)return;if(vt&&!--vt)van.hidden=true;if(battle)van.hidden=true;if(S.day===day)return;day=S.day;const n=season()[0];for(const k in CROPS)S.price[k]=Math.max(1,Math.round(S.price[k]*FX[n]));if(n!==seas){seas=n;say(`حلّ ${n}${FX[n]>1?': المحاصيل أغلى':FX[n]<1?': المحاصيل أرخص':''}`);if(!battle&&S.pending===undefined)caravan()}},1000);
// ثقل الصد، السهام، ومؤشر الأمر
const hud2=document.createElement('div');hud2.id='chud';hud2.hidden=true;hud2.innerHTML='<b></b><span></span>';document.body.appendChild(hud2);const flash=card('flash');flash.hidden=false;
let broken=0;const release=()=>{for(const k in keys)keys[k]=false};addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
const hit1=hit;hit=(u,d)=>{const B=battle,me2=B&&u===B.hero&&keys.KeyB,had=me2?u.hp:0;hit1(u,d);if(!me2)return;stam=Math.max(0,stam-(u.hp<had?14:8));snd('parry');B.shake=.3;flash.style.opacity=.45;setTimeout(()=>flash.style.opacity=0,90);
const p=u.g.position,x=p.x+Math.sin(B.face)*.6,z=p.z+Math.cos(B.face)*.6;for(let k=0;k<7;k++){const m=box(.07,.07,.07,0xffd56a,x,1.35,z);B.arrows.push({m,from:m.position.clone(),to:m.position.clone().add(new THREE.Vector3(Math.random()-.5,Math.random()*.8,Math.random()-.5)),t:0})}};
const shoot1=shoot;shoot=()=>{const B=battle;if(B.ammo<=0){bowOn=false;say('خلصت السهام، رجعت للسيف');return}B.ammo--;const was=B.units.map(u=>u.hp);shoot1();B.shake=.1;B.units.forEach((u,i)=>{if(u.side&&!u.fixed&&u.hp<was[i]){const h=B.hero.g.position,p=u.g.position,l=Math.hypot(p.x-h.x,p.z-h.z)||1;p.x+=(p.x-h.x)/l*.5;p.z+=(p.z-h.z)/l*.5;u.cd=Math.max(u.cd,.6);u.g.userData.hurt=performance.now();snd('hit')}})};
const fight1=fight;fight=(a,b)=>{const had=battle;fight1(a,b);if(had||!battle)return;van.hidden=alarm.hidden=true;battle.ammo=24;battle.units.filter(u=>!u.side&&u!==battle.hero).forEach(u=>{const r=new THREE.Mesh(new THREE.RingGeometry(.42,.54,20),new THREE.MeshBasicMaterial({color:0xE21B2D,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.06;u.g.add(r);u.ring=r})};
const ORD=[['⚔ هجوم','#E21B2D'],['➜ اتباع','#3d8bff'],['■ ثبات','#e8c35a']];
const step2=step;step=dt=>{const B=battle,now=performance.now();if(keys.KeyB&&(stam<6||now<broken)){keys.KeyB=false;if(now>broken){broken=now+1500;say('انكسر صدك! استرد أنفاسك')}}reinforce(B);step2(dt);if(battle!==B)return;
const[t,c]=ORD[+follow];hud2.firstChild.textContent=t;hud2.firstChild.style.background=c;B.units.forEach(u=>{if(u.ring){u.ring.material.color.set(c);u.ring.visible=u.hp>0}});
hud2.lastChild.textContent=bowOn?`🏹 ${B.ammo} سهم${B.hero.cd>0?' ⏳':''}`:'🗡 السيف';if(B.res&&B.res.s+B.res.a)hud2.lastChild.textContent+=` | احتياط ${B.res.s+B.res.a}`};
setInterval(()=>hud2.hidden=!battle,200);
// التقدّم نحو العرش
const goal2=document.createElement('div');goal2.id='throne';const castles=()=>TOWNS.map((t,i)=>i).filter(i=>TOWNS[i][4]);
const progress=()=>{const c=castles(),n=c.filter(i=>W.own[i]).length+(S.king?1:0);return{n,total:c.length+1,pct:S.king?100:Math.round(n/(c.length+1)*100),list:c.map(i=>(W.own[i]?'✓ ':'✗ ')+TOWNS[i][0]).join(' | ')+' | '+(S.king?'✓':'✗')+' ملك الأعداء'}};
const hud1=hud;hud=()=>{hud1();const p=progress(),d=document.createElement('div');d.className='res';d.innerHTML='<small>العرش</small><strong></strong>';d.lastChild.textContent=p.pct+'%';d.title=p.list;$('top').appendChild(d)};
if(S.leading!==undefined){S.pending=S.leading;delete S.leading;auto(S.pending)}
$('mapwrap').appendChild(goal2);setInterval(()=>{const p=progress();goal2.textContent=`طريق العرش ${p.pct}% — ${p.list}`},700);hud()}
