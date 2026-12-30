// الترقيات واقتصاد المدن وغنائم المعارك
{const LOOT={tools:['أدوات',45],iron:['حديد',35],weapons:['سلاح قديم',90],cloth:['قماش',60],gems:['جواهر',260]};
for(const[k,[n,sell]]of Object.entries(LOOT)){GOODS[k]={n,sell};S.inv[k]=S.inv[k]||0;S.price[k]=S.price[k]||sell}
const SPEC={1:{gems:1.4,cloth:1.2},2:{iron:1.5,tools:.75},3:{iron:.65,cloth:1.45},4:{weapons:1.45,gems:.8}};for(const i in SPEC)Object.assign(TOWNS[i][3],SPEC[i]);
S.castle=S.castle||1;S.farmLv=S.farmLv||1;S.town=S.town||{};S.eco=S.eco||{};S.prev=S.prev||{};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=v=>Math.max(.5,Math.min(1.8,v));
for(const t of CITIES){S.eco[t]=S.eco[t]||{};for(const k in GOODS)S.eco[t][k]=S.eco[t][k]||rnd(.8,1.2)}
const price=(t,k,m)=>Math.max(1,Math.round(GOODS[k].sell*(TOWNS[t][3][k]||1)*(m??S.eco[t][k])));
const buyP=(t,k)=>Math.ceil(price(t,k)*1.12*(1-.05*(S.town[t]||0))),sellP=(t,k)=>Math.min(buyP(t,k)-1,Math.round(price(t,k)*(1+.05*(S.town[t]||0))*(1+.1*rk('trade'))));
const trend=(t,k)=>{const o=S.prev[t]&&S.prev[t][k];return!o||Math.abs(S.eco[t][k]-o)<.02?'–':S.eco[t][k]>o?'▲':'▼'};
let day=S.day;function newDay(){for(const t of CITIES){S.prev[t]={...S.eco[t]};for(const k in GOODS)S.eco[t][k]=clamp(S.eco[t][k]+rnd(-.16,.16)+(1-S.eco[t][k])*.1)}
if(Math.random()<.2){const t=CITIES[Math.floor(Math.random()*CITIES.length)],ks=Object.keys(GOODS),k=ks[Math.floor(Math.random()*ks.length)],up=Math.random()<.5;S.eco[t][k]=up?1.75:.55;say(`أخبار السوق: ${up?'ارتفع':'انهار'} سعر ${GOODS[k].n} في ${TOWNS[t][0]}`)}}
const make=(tag,parent,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;parent.appendChild(e);return e};
const cell=(tr,v)=>{const td=make('td',tr);if(typeof v==='object'||typeof v==='function')td.appendChild(v);else{td.textContent=v;if(/▲/.test(v))td.style.color='#6fd07a';if(/▼/.test(v))td.style.color='#ff6b78'}};
// سوق المدينة
const town0=townUI;townUI=()=>{town0();if(!CITIES.includes(at))return;const el2=$('town');[...el2.querySelectorAll('button')].filter(b=>/^(اشترِ |بع )/.test(b.textContent)).forEach(b=>b.remove());
const t=at,tb=make('table',el2);const head=make('tr',tb);['البضاعة','عندك','شراء','بيع','الاتجاه',''].forEach(x=>make('th',head,x));
for(const k in GOODS){const tr=make('tr',tb),b=btn('اشترِ',()=>{S.gold-=buyP(t,k);S.inv[k]++;S.eco[t][k]=clamp(S.eco[t][k]*1.04);townUI();hud()}),s=btn('بع الكل',()=>{while(S.inv[k]>0){S.gold+=sellP(t,k);S.inv[k]--;S.eco[t][k]=clamp(S.eco[t][k]*.985)}snd('coin');townUI();hud()});b.disabled=S.gold<buyP(t,k);s.disabled=!S.inv[k];const d=document.createElement('span');d.append(b,s);
[GOODS[k].n,S.inv[k],buyP(t,k),sellP(t,k),trend(t,k),d].forEach(v=>cell(tr,v))}};
// شاشة الترقيات والأسعار
const fm=make('div',document.body,undefined,'');fm.id='emp';fm.hidden=true;const sheet=make('div',fm,undefined,'sheet');
function render(){if(fm.hidden)return;sheet.replaceChildren();const head=make('div',sheet,undefined,'fhead');make('h2',head,'المملكة والتجارة');make('span',head,'الذهب '+S.gold);head.appendChild(btn('إغلاق',()=>fm.hidden=true));
const up=(title,desc,lv,max,cost,fn)=>{const r=make('div',sheet,undefined,'up'),i=make('div',r);make('strong',i,`${title} ${lv}/${max}`);make('small',i,desc+(title==='الفلاحين'?'':` | ${40*Math.max(1,lv)} خشب و${60*Math.max(1,lv)} حجر`));const b=btn(lv<max?`رقّي (${cost})`:'أقصى مستوى',()=>{if(title!=='الفلاحين'&&!mats(40*Math.max(1,lv),60*Math.max(1,lv),cost))return;buy(cost,fn);render()});b.disabled=lv>=max||S.gold<cost;r.appendChild(b)};
up('القلعة','أبراج جديدة، دخل 20 ذهب وصحة 60 لكل مستوى',S.castle,5,600*S.castle,()=>{S.castle++;drawCastle()});
up('الفلاحين','يحصدون أسرع ومحصول أكثر',S.farmLv,5,250*S.farmLv,()=>S.farmLv++);
for(const t of MAIN){const l=S.town[t]||0;up('مدينة '+TOWNS[t][0],'أسعار أحسن إلك وضريبة 25 ذهب لكل مستوى',l,3,800*(l+1),()=>S.town[t]=l+1)}
make('h2',sheet,'أسعار البيع في المدن');const tb=make('table',sheet),h=make('tr',tb);make('th',h,'البضاعة');for(const t of MAIN)make('th',h,TOWNS[t][0]);
for(const k in GOODS){const tr=make('tr',tb),best=Math.max(...MAIN.map(t=>sellP(t,k)));cell(tr,GOODS[k].n);for(const t of MAIN){cell(tr,`${sellP(t,k)} ${trend(t,k)}`);if(sellP(t,k)===best)tr.lastChild.style.fontWeight='900'}}}
const ub=btn('الترقيات والأسعار',()=>{fm.hidden=false;render()});ub.id='ubtn';document.body.appendChild(ub);
// شكل القلعة حسب المستوى
const extra=new THREE.Group();scene.add(extra);
function drawCastle(){extra.clear();const L=S.castle;const tower=(x,z,h)=>{cyl(.75,.85,h,0xb7b1a2,x,h/2,z,extra);cyl(0,1.05,1.3,L>=5?0xc9a45c:0x8e1b22,x,h+.65,z,extra,10)};
if(L>=2)for(const x of[-7,7])tower(x,-15,3.2+L*.3);if(L>=3)for(const x of[-7,7])tower(x,-5.2,2.6+L*.25);if(L>=4)tower(0,-14.6,7.5);
for(let i=0;i<L;i++){box(.45,.9,.06,0xE21B2D,-1.6+i*.8,4.9,-10.66,extra)}dress(extra)}
drawCastle();
const fight0=fight;fight=(a,b)=>{const had=battle;fight0(a,b);if(!had&&battle){const h=battle.hero;h.hp=h.max=h.max+60*(S.castle-1)}};
const work1=work;work=()=>{work1();let extraN=S.farmers*(S.farmLv-1);S.plots.forEach(p=>{if(extraN>0&&p.crop&&p.age>=CROPS[p.crop].t){extraN--;const c=CROPS[p.crop];S.inv[p.crop]+=1+Math.floor(S.farmLv/2);if(S.gold>=c.seed){S.gold-=c.seed;p.age=0}else{p.crop=null;drawPlot(S.plots.indexOf(p))}}})};
let sec=0;setInterval(()=>{if(!menu.hidden)return;if(S.day!==day){day=S.day;newDay();render()}if(++sec>=30){sec=0;S.gold+=20*(S.castle-1)+25*Object.values(S.town).reduce((a,b)=>a+b,0)}},1000);
// غنائم المعارك
const loot=make('div',document.body);loot.id='loot';loot.hidden=true;
const end0=endBattle;endBattle=won=>{const B=battle,diff=B.pow||foe();end0(won);if(!won)return;const got={wheat:Math.ceil(diff/25)};const add=(k,n)=>{if(n>0)got[k]=(got[k]||0)+n};
add('tools',Math.floor(diff/60+Math.random()*1.5));add('iron',Math.floor(diff/80+Math.random()*2));add('cloth',Math.floor(diff/110+Math.random()));add('weapons',Math.floor(diff/150+Math.random()*.8));add('gems',diff>=150?Math.floor(diff/250+Math.random()):0);
for(const k in got)S.inv[k]+=got[k];loot.replaceChildren();const s=make('div',loot,undefined,'sheet');make('h2',s,'غنائم المعركة');for(const k in got)make('p',s,`${GOODS[k].n} × ${got[k]}`);make('small',s,'تكدر تبيعها بالسوق أو بالمدن');
s.appendChild(btn('بيع الغنائم هسه',()=>{for(const k in got){const n=Math.min(got[k],S.inv[k]);S.gold+=Math.round(n*S.price[k]*(1+.1*rk('trade')));S.inv[k]-=n}snd('coin');loot.hidden=true;hud();ui()}));s.appendChild(btn('احتفظ بيها',()=>loot.hidden=true));loot.hidden=false;if(document.exitPointerLock)document.exitPointerLock();ui()}}
