// المرحلة 1: السكان والوظائف وسلاسل الإنتاج والمخازن والضرائب
{Object.assign(BLD,{store:['المخزن',140,'سعة التخزين',13,12],bakery:['المخبز',130,'إنتاج الخبز',-6,17]});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
const R=S.res=Object.assign({clay:0,bricks:0,fish:0,meat:0,cheese:0,veg:0,fruit:0,leather:0,cloth:0,armor:0,horses:0,ore:0,coal:0,iron:0,flour:0,bread:0,tools:0,weapons:0},S.res);
const J=S.jobs=Object.assign({clay:0,brick:0,fisher:0,gardener:0,butcher:0,cheese:0,weaver:0,armorer:0,breeder:0,lumber:0,quarry:0,miner:0,miller:0,baker:0,smith:0},S.jobs);
const JOBS={clay:'عمال الطين (+3 طين)',brick:'صنّاع الطوب (2 طين+خشب ← 2 طوب)',fisher:'صيادو سمك (+3، وبالشتاء +1)',gardener:'بستانيون (+3 خضار و1 فاكهة، لا شتاءً)',butcher:'قصّابون (بقرة/خروف ← لحم وجلود)',cheese:'صنّاع الجبن (3 حليب ← 2 جبن)',weaver:'نسّاجون (2 صوف ← قماش)',armorer:'صنّاع الدروع (حديد+جلد ← درع)',breeder:'مربّو الخيول (طعام ← حصان)',lumber:'حطّابون (+4 خشب)',quarry:'حجّارون (+3 حجر)',miner:'عمال منجم (+2 خام و1 فحم)',miller:'طحّانون (3 قمح ← 3 دقيق)',baker:'خبّازون (2 دقيق ← 4 خبز)',smith:'حدادون (خام+فحم ← حديد ← أدوات وسلاح)',builder:'بنّاؤون (يسرّعون البناء)'};
const NEED={armorer:'smith',breeder:'stable',miller:'mill',baker:'bakery',smith:'smith'};
const cap=window.cap=()=>100+bl('store')*150,sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
const lands=()=>Object.values(S.lands||{}),beds=()=>3+bl('house')*15+lands().filter(l=>l.lv>2).length*10,soldiers=()=>(S.caravans||[]).reduce((a,v)=>a+v.esc,0)+lands().reduce((a,l)=>a+l.w+l.g,0)+S.sword+S.archer+sum(S.units)+Object.values(W.gar||{}).reduce((a,g)=>a+g.s+g.a,0)+Object.values(S.eg||{}).reduce((a,o)=>a+sum(o),0);
S.citizens??=Math.max(3,Math.min(beds(),soldiers()+S.farmers));S.happy??=70;S.tax??=1;S.ecoDay??=S.day;
window.pop=()=>S.citizens;window.room=()=>Math.max(0,S.citizens-soldiers()-S.farmers-sum(J));
const add=(o,k,n)=>{const have=o[k];o[k]=Math.max(have,Math.min(cap(),have+n))};
const trim=()=>{let over=soldiers()+S.farmers+sum(J)-S.citizens;for(const k in J)while(over>0&&J[k]>0){J[k]--;over--}};trim();
window.ecoTick=()=>{const rep=[],eff=(S.happy<30?.5:1)*(R.tools>0?1.25:1),w=k=>Math.floor(J[k]*eff);
// إذا مات أو تجنّد الناس أكثر من الموجود يترك العمال وظائفهم
trim();
add(S,'wood',3+w('lumber')*4);add(S,'stone',2+w('quarry')*3);add(R,'ore',w('miner')*2);add(R,'coal',w('miner'));
if(bl('mill')){const n=Math.min(w('miller')*3,S.inv.wheat,cap()-R.flour);S.inv.wheat-=n;R.flour+=n}
if(bl('bakery')){const n=Math.min(w('baker'),Math.floor(R.flour/2),Math.floor((cap()-R.bread)/4));R.flour-=n*2;R.bread+=n*4}
if(bl('smith')){for(let i=0;i<w('smith');i++){if(R.ore>=2&&R.coal>=1&&R.iron<cap()){R.ore-=2;R.coal--;R.iron++}if(R.iron>=2){const k=R.tools<=R.weapons?'tools':'weapons';if(R[k]<cap()){R.iron-=2;R[k]++}}}}
if(R.tools>0&&S.day%3===0)R.tools--;
const winter=season()[0]==='الشتاء',need=Math.ceil(S.citizens/(winter?3:5));let n=need;for(const[o,k]of[[R,'bread'],[R,'fish'],[R,'meat'],[R,'cheese'],[R,'veg'],[R,'fruit'],[S,'food']]){const t=Math.min(o[k],n);o[k]-=t;n-=t}
let d=[4,0,-7][S.tax]+(bl('chapel')?1:0)+(R.bread>0?2:0)+(S.citizens>beds()?-5:0);
if(n){d-=12;rep.push('مجاعة! خزّن الطعام أو شغّل المخبز');S.citizens=Math.max(3,S.citizens-1);if(winter&&S.sword>0){S.sword--;drawArmy()}}else d+=2;
S.happy=Math.max(0,Math.min(100,S.happy+d));
if(!n&&S.happy>50&&S.citizens<beds()){const c=Math.min(3,beds()-S.citizens);S.citizens+=c;rep.push('وصل '+c+' مواطنين جدد')}
else if(S.happy<20&&S.citizens>3){S.citizens--;rep.push('مواطن هجر المملكة لسوء المعيشة')}
trim();S.gold+=S.citizens*S.tax;if(rep.length)say(rep.join(' — '));save();hud()};
setInterval(()=>{if(S.day===S.ecoDay||battle||!menu.hidden)return;S.ecoDay=S.day;ecoTick()},500);
// الأسلحة المصنّعة تقوّي الجنود
const f0=fight;fight=(a,b)=>{const had=battle;f0(a,b);if(had||!battle)return;const L=battle.units.filter(u=>!u.side&&u!==battle.hero);if(!L.length)return;const k=1+.25*Math.min(1,R.weapons/L.length);L.forEach(u=>u.d&&(u.d*=k))};
const db=drawBuildings;drawBuildings=()=>{db();if(bl('store'))cottage(built,13,12,1.57);if(bl('bakery'))cottage(built,-6,17,0)};drawBuildings();
// لوحة الاقتصاد
const PRICE={clay:2,bricks:5,fish:3,meat:6,cheese:7,veg:3,fruit:4,leather:8,cloth:9,armor:45,horses:60,ore:4,coal:5,iron:12,flour:3,bread:4,tools:30,weapons:40};S.mkt??={};
const NAMES={clay:'الطين',bricks:'الطوب',fish:'الأسماك',meat:'اللحوم',cheese:'الجبن',veg:'الخضروات',fruit:'الفواكه',leather:'الجلود',cloth:'الأقمشة',armor:'الدروع',horses:'الخيول',ore:'خام الحديد',coal:'الفحم',iron:'الحديد',flour:'الدقيق',bread:'الخبز',tools:'الأدوات',weapons:'الأسلحة'};
const win=el2('div',document.body);win.id='ew';win.hidden=true;const sh=el2('div',win,undefined,'sheet');
const show=()=>{sh.replaceChildren();const act=(p,t,f,off)=>{const x=btn(t,()=>{f();save();hud();ui();show()});x.disabled=!!off;p.appendChild(x)};
act(sh,'إغلاق',()=>setTimeout(()=>win.hidden=true));
el2('h3',sh,'السكان');el2('p',sh,`المواطنون ${S.citizens} من ${beds()} | عاطلون ${room()} | مزارعون ${S.farmers} | جنود ${soldiers()} | الرضا ${S.happy}%`);
el2('h3',sh,`المخازن (السعة ${cap()} لكل مورد)`);el2('p',sh,`خشب ${S.wood} | حجر ${S.stone} | طعام ${S.food} | قمح ${S.inv.wheat} | ذهب ${S.gold}`);
for(const k in PRICE){const r=el2('div',sh,undefined,'erow'),p=Math.max(1,Math.round(PRICE[k]*(S.mkt[k]??1)));el2('span',r,`${NAMES[k]}: ${R[k]}${R[k]>=cap()?' (ممتلئ)':''}`);
act(r,`بع 5 (+${p*3})`,()=>{R[k]-=5;S.gold+=p*3;S.mkt[k]=Math.max(.4,(S.mkt[k]??1)*.9)},R[k]<5);act(r,`اشترِ 5 (${p*5})`,()=>{S.gold-=p*5;R[k]+=5;S.mkt[k]=Math.min(2.5,(S.mkt[k]??1)*1.1)},S.gold<p*5||R[k]+5>cap())}
el2('h3',sh,'الوظائف');for(const k in JOBS){const r=el2('div',sh,undefined,'erow'),lock=NEED[k]&&!bl(NEED[k]);el2('span',r,`${JOBS[k]}: ${J[k]}${lock?' — تحتاج '+BLD[NEED[k]][0]:''}`);act(r,'+',()=>J[k]++,lock||!room());act(r,'−',()=>J[k]--,!J[k])}
el2('h3',sh,'الضرائب (دخل يومي لكل مواطن)');const r=el2('div',sh,undefined,'erow');['بلا ضريبة','معتدلة','مرتفعة'].forEach((t,i)=>act(r,(S.tax===i?'✓ ':'')+t,()=>S.tax=i));
el2('p',sh,`الدخل اليومي ${S.citizens*S.tax} ذهب | استهلاك الطعام ${Math.ceil(S.citizens/(season()[0]==='الشتاء'?3:5))}`);win.hidden=false};
const b=btn('📊 اقتصاد المملكة',show);b.id='ecobtn';$('dock').appendChild(b)}
