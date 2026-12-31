// البلدة: وضع حر قرب الموارد، عوائل، وظائف تلقائية حسب الأولوية
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},el2=(t,p,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;p.appendChild(e);return e};
// النوع: [الاسم، خشب، حجر، ذهب، عمال، وظيفة، لون، قرب ماذا، تأثير، أسرّة]
const T={hovel:['كوخ',10,0,0,0,0,0xa9845a,0,0,5],cottage:['بيت',24,9,0,0,0,0xe8dcc0,0,0,12],manor:['دار كبيرة',50,35,25,0,0,0xd8d0c0,0,0,25],
forester:['الحطّاب',10,8,0,4,'lumber',0x5a3a22,'forest'],quarry:['المحجر',15,0,0,4,'quarry',0x9a968c,'rock'],mine:['منجم الحديد',20,10,0,4,'miner',0x6b4a3a,'iron'],charcoal:['صانع الفحم',15,0,0,3,'charcoal',0x333333],
fisher:['كوخ الصيد البحري',15,0,0,2,'fisher',0x2f6f9f,'water'],hunter:['كوخ الصيّاد',15,0,0,2,'hunter',0x6b5a2a,'game'],farm:['مزرعة قمح',8,0,0,4,'farm',0xd9b23c],orchard:['بستان',10,0,0,3,'orchard',0x4f8a32],
mill:['الطاحونة',20,10,0,2,'miller',0xcfc8b8,0,'mill'],bakery:['المخبز',20,10,0,2,'baker',0xb06a3a,0,'bakery'],smith:['الحدّاد',20,20,0,3,'smith',0x444a55,0,'smith'],
clay:['حفرة الطين',10,0,0,3,'clay',0xa0603a,'water'],kiln:['فرن الطوب',15,10,0,2,'brick',0x8a3a2a],butcher:['القصّاب',15,0,0,1,'butcher',0x8a2a2a],dairy:['معمل الجبن',15,0,0,2,'cheese',0xe8d88a],weaver:['النسّاج',15,0,0,2,'weaver',0x6a4a8a],armory:['صانع الدروع',20,20,0,2,'armorer',0x555f6a,0,'smith'],stud:['مربط الخيل',30,10,0,2,'breeder',0x7a5230,0,'stable'],
stockpile:['المخزن',15,0,0,0,0,0x8a6a40,0,'store'],well:['البئر',0,10,0,0,0,0x7a8a9a],church:['الكنيسة',30,30,20,0,0,0xeeeeee,0,'chapel'],tavern:['الحانة',25,10,10,0,0,0x9a5a2a],market:['السوق',25,15,0,0,0,0xc8313c,0,'market']};
const NODES={forest:['الغابة',15,-14],rock:['الصخور البيضاء',-13,-14],iron:['عرق الحديد',17,15],game:['مرتع الغزلان',-13,17],water:['النهر',-20,4]};
S.hamlet??=[];S.prio??=['farm','forester','quarry','fisher','hunter','mill','bakery'];S.bOld??={...S.b};S.sync??={};
S.jobs.charcoal??=0;S.jobs.hunter??=0;S.jobs.farm??=0;S.jobs.orchard??=0;
window.townBeds=()=>S.hamlet.reduce((a,b)=>a+(b.done?T[b.t][9]||0:0),0);
const near=(k,x,z)=>k==='water'?x<-14:Math.hypot(x-NODES[k][1],z-NODES[k][2])<8;
const roadOk=(x,z)=>Math.hypot(x,z+10)<16||S.forts.some(f=>f.t==='road'&&Math.hypot(f.x-x,f.z-z)<6);
// رسم الموارد الطبيعية
const N=new THREE.Group();scene.add(N);
for(const[k,[n,x,z]]of Object.entries(NODES)){if(k==='water')continue;for(let i=0;i<7;i++){const a=i*.9,px=x+Math.cos(a)*(2+i%3),pz=z+Math.sin(a)*(2+i%2);if(k==='forest'){cyl(.15,.2,1,0x5a3a22,px,.5,pz,N);cyl(0,.9,2,0x2f6b34,px,2,pz,N)}else if(k==='game'){box(.3,.4,.7,0xa06a3a,px,.6,pz,N);box(.2,.35,.2,0xa06a3a,px,.95,pz+.35,N)}else cyl(0,.8,1.1,k==='rock'?0xe6e4dc:0x8a4a30,px,.55,pz,N)}}
const mk=(b,par)=>{const d=T[b.t],g=new THREE.Group();g.position.set(b.x,0,b.z);par.add(g);if(!b.done)g.scale.y=.25+.7*b.prog/b.need;
if(d[9]){const s={hovel:.7,cottage:1,manor:1.4}[b.t];g.scale.x=g.scale.z=s;cottage(g,0,0,0)}else if(b.t==='farm'){for(let i=-2;i<=2;i++){box(2.6,.1,.3,0x6b4a2c,0,.05,i*.5,g);box(2.6,.35,.15,d[6],0,.2,i*.5,g)}}else if(b.t==='orchard'){for(const x of[-.8,.8])for(const z of[-.8,.8]){cyl(.1,.12,.7,0x5a3a22,x,.35,z,g);cyl(.1,.6,.9,d[6],x,1.1,z,g)}}else if(b.t==='well'){cyl(.6,.6,.6,d[6],0,.3,0,g);box(.08,1.4,.08,0x3a2a1c,.55,.7,0,g);box(1.3,.1,.5,0x8a3a2a,0,1.45,0,g)}else if(window.house&&b.t!=='stockpile')house(g,d[6],b.t);else{box(2,1.2,1.6,d[6],0,.6,0,g);cyl(0,1.5,.9,b.t==='church'?0xc8313c:0x5a3a22,0,1.65,0,g);if(b.t==='church'){box(.1,.9,.1,0xffd24a,0,2.5,0,g);box(.5,.1,.1,0xffd24a,0,2.7,0,g)}else box(.5,.5,.5,d[6],1.4,.25,.6,g)}return g};
drawBuildings=()=>{built.clear();for(const b of S.hamlet)mk(b,built)};
// المباني تحرّك أنظمة اللعبة: التأثيرات، العمال، الهدم عند الحريق أو الغارة
const NAMES=['آل ميلر','آل سميث','آل كوبر','آل فيشر','آل وود','آل ستون','آل بيكر','آل كارتر','آل ثاتشر','آل هنتر','آل فارمر','آل ماسون'];
const families=()=>[0,1,2].map(i=>({id:'keep'+i,n:2,name:NAMES[i]+' (القلعة)'})).concat(S.hamlet.filter(b=>b.done&&T[b.t][9]).map((b,i)=>(b.id??=Math.random().toString(36).slice(2),{id:b.id,n:{hovel:2,cottage:4,manor:6}[b.t],name:NAMES[(i+3)%NAMES.length]+' '+(i+1)})));
const sync=()=>{for(const k of Object.keys(BLD)){if(S.sync[k]!==undefined&&bl(k)<S.sync[k]){const i=S.hamlet.findIndex(b=>T[b.t][8]===k);if(i>=0)S.hamlet.splice(i,1);else if(S.bOld[k])S.bOld[k]--;drawBuildings()}const v=Math.min(5,(S.bOld[k]||0)+S.hamlet.filter(b=>b.done&&T[b.t][8]===k).length);S.b[k]=S.sync[k]=v}
let idle=S.citizens-S.farmers-S.sword-S.archer-Object.values(S.units).reduce((a,b)=>a+b,0)-Object.values(S.lands||{}).reduce((a,l)=>a+l.w+l.g,0)-(S.caravans||[]).reduce((a,v)=>a+v.esc,0)-Object.values(W.gar||{}).reduce((a,g)=>a+g.s+g.a,0)-Object.values(S.eg||{}).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0);
for(const k in S.jobs)S.jobs[k]=0;const fams=families();for(const b of S.hamlet){const d=T[b.t];b.w=0;b.id??=Math.random().toString(36).slice(2);b.job=d[5];b.fam=(b.fam||[]).filter(id=>fams.some(f=>f.id===id));if(!d[4]||!b.done||b.closed)continue;const n=b.fam.reduce((a,id)=>a+fams.find(f=>f.id===id).n,0);b.w=Math.max(0,Math.min(d[4],n,idle));idle-=b.w;S.jobs[d[5]]+=b.w}
S.jobs.builder=Math.max(0,idle)};
let sec=0;setInterval(()=>{if(!menu.hidden||battle)return;const b=S.hamlet.find(b=>!b.done&&!b.closed);if(b){b.prog+=1+S.jobs.builder*.5;if(b.prog>=b.need){b.done=true;say(`اكتمل ${T[b.t][0]}`)}drawBuildings()}sync();if(b||++sec%10===0)save()},1000);
const e0=ecoTick;window.ecoTick=()=>{sync();const J=S.jobs,put=(o,k,n)=>{o[k]=Math.max(o[k],Math.min(cap(),o[k]+n))},winter=season()[0]==='الشتاء';
if(!winter){put(S.inv,'wheat',J.farm*3);put(S.res,'fruit',J.orchard*2)}put(S.res,'meat',J.hunter*2);const c=Math.min(J.charcoal,S.wood);S.wood-=c;put(S.res,'coal',c*2);
const has=t=>S.hamlet.some(b=>b.done&&b.t===t);let h=(has('well')?1:0)+(has('tavern')?2:0)+(has('church')?2:0);if(S.hamlet.some(a=>a.t==='charcoal'&&S.hamlet.some(b=>T[b.t][9]&&Math.hypot(a.x-b.x,a.z-b.z)<5)))h-=3;S.happy=Math.max(0,Math.min(100,S.happy+h));e0()};
// وضع المباني
let mode3=null,dn=null;const tool=el2('div',document.body);tool.id='ttool';tool.hidden=true;const tip=el2('span',tool);tool.appendChild(btn('تم',()=>{mode3=null;tool.hidden=true}));
const why=(t,x,z)=>{const d=T[t];if(Math.abs(x)>landLimit()||Math.abs(z)>landLimit())return'خارج حدود مملكتك';if(d[7]&&!near(d[7],x,z))return`يجب أن يُبنى قرب ${NODES[d[7]][0]}`;if(d[9]&&!roadOk(x,z))return'البيت يحتاج طريقاً قريباً أو أن يكون قرب القلعة';if(S.hamlet.some(b=>Math.hypot(b.x-x,b.z-z)<2.8)||(Math.abs(x)<8&&z<-3&&z>-17))return'المكان مشغول';return''};
window.placeTown=(t,x,z)=>{const d=T[t],m=why(t,x,z);if(m){say(m);return false}if(!mats(d[1],d[2],d[3]))return false;S.gold-=d[3];S.hamlet.push({t,x,z,prog:0,need:8+(d[1]+d[2])/3,done:false,w:0});drawBuildings();save();hud();return true};
const rc=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);
el.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);el.addEventListener('pointerup',e=>{if(!mode3||battle||mode||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)return;const r=el.getBoundingClientRect(),p=new THREE.Vector3();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);if(rc.ray.intersectPlane(floor,p))ghost(p.x,p.z)});
const gh=new THREE.Group();scene.add(gh);let at=null;const bar=el2('div',document.body);bar.id='ghostbar';bar.hidden=true;const note=el2('span',bar),stop=()=>{gh.clear();bar.hidden=true;at=null};
const ok=btn('✔ تأكيد البناء',()=>{if(at&&placeTown(mode3,at.x,at.z)){stop();mode3=null;tool.hidden=true}});ok.className='confirm';bar.append(ok,btn('✖ إلغاء',()=>{stop();mode3=null;tool.hidden=true}));
const ghost=(x,z)=>{gh.clear();at={x,z};const m=why(mode3,x,z),g=mk({t:mode3,x,z,done:true},gh);g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.45;o.material.depthWrite=false;o.material.color.setHex(m?0xE21B2D:0x6fd08a);o.castShadow=false}});note.textContent=m||T[mode3][0];ok.disabled=!!m;bar.hidden=false};
window.ghostAt=ghost;setInterval(()=>{if(!mode3||battle)stop()},200);
const win=el2('div',document.body);win.id='tw';win.hidden=true;const sh=el2('div',win,undefined,'sheet');
const show=()=>{sync();sh.replaceChildren();const act=(p,t,f,off)=>{const x=btn(t,()=>{f();save()});x.disabled=!!off;p.appendChild(x)};
act(sh,'إغلاق',()=>setTimeout(()=>win.hidden=true));el2('h3',sh,`البلدة: سكان ${S.citizens} | بنّاؤون (العاطلون) ${S.jobs.builder}`);
const grid=el2('div',sh,undefined,'erow');for(const[k,d]of Object.entries(T))act(grid,`${d[0]} (${d[1]} خشب${d[2]?' '+d[2]+' حجر':''}${d[3]?' '+d[3]+' ذهب':''})`,()=>{mode3=k;win.hidden=true;tool.hidden=false;tip.textContent=`${d[0]}: اضغط على الأرض${d[7]?' قرب '+NODES[d[7]][0]:''} `});
el2('h3',sh,'مبانيك (عيّن العوائل بنفسك)');S.hamlet.forEach(b=>{const d=T[b.t],r=el2('div',sh,undefined,'erow');el2('span',r,`${d[0]}: ${!b.done?'قيد البناء '+Math.floor(b.prog/b.need*100)+'%':d[4]?`عمال ${b.w}/${d[4]}`:d[9]?`عائلة، ${d[9]} أسرّة`:'يعمل'}`);
if(d[4]){act(r,b.closed?'افتح':'أغلق',()=>{b.closed=!b.closed;show()});if(b.done){const all=families(),busy=new Set(S.hamlet.flatMap(x=>x.fam||[]));for(const id of b.fam||[]){const f=all.find(f=>f.id===id);if(f)act(r,`✕ ${f.name} (${f.n})`,()=>{b.fam=b.fam.filter(x=>x!==id);show()})}const free=all.find(f=>!busy.has(f.id));act(r,free?`+ عيّن ${free.name} (${free.n})`:'لا توجد عائلة متفرغة',()=>{b.fam=[...(b.fam||[]),free.id];show()},!free||b.w>=d[4])}}
const up={hovel:'cottage',cottage:'manor'}[b.t];if(up&&b.done){const u=T[up];act(r,`طوّر إلى ${u[0]} (${u[1]-d[1]} خشب ${u[2]-d[2]} حجر${u[3]?' '+u[3]+' ذهب':''})`,()=>{if(mats(u[1]-d[1],u[2]-d[2],u[3])){S.gold-=u[3];Object.assign(b,{t:up,done:false,prog:0,need:20});drawBuildings();hud();show()}})}
act(r,'اهدم',()=>{S.hamlet.splice(S.hamlet.indexOf(b),1);S.sync={};sync();drawBuildings();show()})});win.hidden=false};
window.townMenu=show;const tb=btn('🏘 البلدة',show);tb.id='townbtn';$('dock').appendChild(tb);drawBuildings();sync()}
