// المرحلة 4: استكشاف الأراضي والسيطرة عليها
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
const L=[ // الاسم، النوع، x، z، حرس لازم، إنتاج كل عامل
['غابة الغزلان','forest',36,-14,3,{wood:5}],['السهول الذهبية','plain',36,18,3,{wheat:4}],['بحيرة الضباب','lake',-36,18,4,{fish:4}],
['ضفاف الطين','river',-36,-14,4,{clay:4,fish:1}],['الأرض الخصبة','fertile',14,38,5,{wheat:4,veg:3}],['جبال الحديد','mountain',10,-40,6,{stone:4,ore:2,coal:1}]];
S.lands??={};const land=i=>S.lands[i]||(S.lands[i]={st:0,lv:1,w:0,g:0,road:false}),held=()=>Object.values(S.lands).filter(l=>l.st===2).length;
window.landLimit=()=>Math.min(36,18+held()*3);
const G=new THREE.Group();scene.add(G);
const draw=()=>{G.clear();L.forEach(([n,t,x,z],i)=>{const l=land(i);if(l.st<2)return;const g=new THREE.Group();g.position.set(x,0,z);G.add(g);
box(.1,3,.1,0x3a2a1c,0,1.5,0,g);box(1.1,.6,.05,0xc8313c,.55,2.7,0,g);cottage(g,2.5,1,0);if(l.lv>1)cottage(g,-2.8,1.5,1.2);if(l.lv>2)cottage(g,0,3.5,3.14);
for(let k=0;k<10;k++){const a=k*.63,px=Math.cos(a)*5,pz=Math.sin(a)*4;if(t==='forest'){cyl(.15,.2,1,0x5a3a22,px,.5,pz,g);cyl(0,.9,2,0x2f6b34,px,2,pz,g)}else if(t==='mountain')cyl(0,1.4,2.5,0x77736a,px,1.2,pz,g);else if(t==='lake'||t==='river')box(2,.06,1.6,0x2f7fb5,px*.6,.04,pz-3,g);else box(1.6,.25,.8,t==='plain'?0xd9b23c:0x4f8a32,px,.12,pz,g)}
if(l.road){const d=Math.hypot(x,z),r=box(1.4,.07,d-10,0xd9c08a,-x/2,.05,-z/2,g);r.rotation.y=Math.atan2(x,z)}})};
const pay=(g,w,s)=>mats(w,s,g)&&(S.gold-=g,true);
const e0=ecoTick;window.ecoTick=()=>{L.forEach(([n,t,x,z,req,out],i)=>{const l=land(i);if(l.st!==2)return;
if(S.food<2){say(`${n}: توقف الإنتاج لنقص الإمدادات (طعام)`);return}S.food-=2;
const m=l.w*(1+.5*(l.lv-1))*(l.road?1.25:1);for(const[k,v]of Object.entries(out)){const o=k==='wheat'?S.inv:k in S.res?S.res:S;o[k]=Math.max(o[k],Math.min(cap(),o[k]+Math.floor(v*m)))}
if(Math.random()<.12){if(l.g>=req){if(Math.random()<.25){l.g--;say(`حرس ${n} صدّوا اللصوص وسقط واحد منهم`)}}else{if(l.w>0){l.w--;S.citizens=Math.max(3,S.citizens-1)}S.gold=Math.max(0,S.gold-40);say(`اللصوص نهبوا ${n}! الحرس أقل من ${req}`)}}});draw();e0()};
const win=el2('div',document.body);win.id='lw';win.hidden=true;const sh=el2('div',win,undefined,'sheet');
const show=()=>{sh.replaceChildren();const act=(p,t,f,off)=>{const x=btn(t,()=>{f();save();draw();hud();show()});x.disabled=!!off||!!battle;p.appendChild(x)};
act(sh,'إغلاق',()=>setTimeout(()=>win.hidden=true));el2('h3',sh,`أراضي المملكة: ${held()} من ${L.length}`);el2('p',sh,`كل منطقة تستهلك 2 طعام يومياً. طعامك ${S.food} | عاطلون ${room()} | سيّافون متاحون ${S.sword}`);
L.forEach(([n,t,x,z,req,out],i)=>{const l=land(i),r=el2('div',sh,undefined,'erow');const yields=Object.keys(out).map(k=>({wood:'خشب',wheat:'قمح',fish:'سمك',clay:'طين',veg:'خضار',stone:'حجر',ore:'خام',coal:'فحم'})[k]).join('، ');
el2('span',r,`${n} (${yields})${l.st===2?` — مستوى ${l.lv} | عمال ${l.w}/${l.lv*4} | حرس ${l.g}/${req}`:''}`);
if(l.st===0)act(r,'استكشف (30 ذهب و10 طعام)',()=>{if(S.gold<30||S.food<10)return say('تحتاج 30 ذهباً و10 طعام');S.gold-=30;S.food-=10;l.st=1});
else if(l.st===1)act(r,`سيطر (${req} سيّافين، ${req*40} ذهب، 30 خشب)`,()=>{if(S.sword<req)return say(`تحتاج ${req} سيّافين`);if(!pay(req*40,30,0))return;S.sword-=req;l.g=req;l.st=2;drawArmy();say(`صارت ${n} تحت رايتك`)});
else{act(r,'+عامل',()=>l.w++,!room()||l.w>=l.lv*4);act(r,'−عامل',()=>l.w--,!l.w);act(r,'+حارس',()=>{S.sword--;l.g++;drawArmy()},!S.sword);act(r,'−حارس',()=>{l.g--;S.sword++;drawArmy()},!l.g);
if(l.lv<3)act(r,`طوّر (${l.lv*60} خشب وحجر)${l.lv===2?' ← مستوطنة +10 سكن':''}`,()=>{if(mats(l.lv*60,l.lv*60))l.lv++});if(!l.road)act(r,'طريق (40 حجر)',()=>{if(mats(0,40))l.road=true})}});win.hidden=false};
const b=btn('🗺 الأراضي',show);b.id='landbtn';$('dock').appendChild(b);draw()}
