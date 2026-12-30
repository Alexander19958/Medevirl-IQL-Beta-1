// إدارة المزرعة: الحقول والمحاصيل والمواسم والري والسماد
S.irr=S.irr||0;S.fert=S.fert||0;
const SEASONS=[['الربيع',1.25,0xffffff],['الصيف',1,0xfff0c8],['الخريف',.85,0xe8b880],['الشتاء',.55,0xdfe8ff]];
const season=()=>SEASONS[Math.floor((S.day-1)/8)%4];
const grow=()=>season()[1]*(1+.2*rk('farm')+.15*bl('mill')+.2*S.irr);
const isRipe=p=>p.crop&&p.age>=CROPS[p.crop].t;
const tp0=tapPlot;tapPlot=i=>{const p=S.plots[i],c=p.crop,r=isRipe(p);tp0(i);if(r&&!p.crop)S.inv[c]+=S.fert;farmUI()};
const work0=work;work=()=>{const before=S.plots.map(p=>isRipe(p)?p.crop:null);work0();before.forEach((c,i)=>{if(c&&!isRipe(S.plots[i]))S.inv[c]+=S.fert})};
const make=(tag,parent,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;parent.appendChild(e);return e};
const fm=make('div',document.body);fm.id='farm';fm.hidden=true;
const box2=make('div',fm,'sheet'),head=make('div',box2,'fhead');make('h2',head,'','إدارة المزرعة');const info=make('span',head);head.appendChild(btn('إغلاق',()=>fm.hidden=true));
const bulk=make('div',box2,'row');
const act=(t,f)=>{const b=btn(t,()=>{f();ui();hud();farmUI()});bulk.appendChild(b);return b};
act('احصد كل الناضج',()=>S.plots.forEach((p,i)=>{if(isRipe(p))tapPlot(i)}));
act('ازرع كل الفارغ',()=>S.plots.forEach((p,i)=>{if(p.open&&!p.crop&&S.gold>=CROPS[seed].seed)tapPlot(i)}));
act('بع كل المحاصيل',()=>{for(const k in CROPS){S.gold+=Math.round(S.inv[k]*S.price[k]*(1+.1*rk('trade')+.1*bl('market')));S.inv[k]=0}say('بعت كل المحاصيل.')});
const irr=act('',()=>{if(S.irr<3)buy(200*(S.irr+1),()=>S.irr++)}),fert=act('',()=>{if(S.fert<2)buy(350*(S.fert+1),()=>S.fert++)});
const grid=make('div',box2,'plots');
const cells=S.plots.map((p,i)=>{const b=btn('',()=>{tapPlot(i);hud()});b.className='plot';grid.appendChild(b);return{b,name:make('strong',b),state:make('span',b),bar:make('u',make('i',b))}});
const table=make('table',box2),tr=make('tr',table);['المحصول','البذرة','سعر البيع','مدة النضج','الربح','المخزن'].forEach(t=>make('th',tr,'',t));
const rows=Object.keys(CROPS).map(k=>{const r=make('tr',table),td=[];const pick=btn(CROPS[k].n,()=>{seed=k;ui();farmUI()});make('td',r).appendChild(pick);for(let i=0;i<5;i++)td.push(make('td',r));return{k,pick,td}});
function farmUI(){if(fm.hidden)return;info.textContent=`الموسم: ${season()[0]} | سرعة النمو ${Math.round(grow()*100)}% | الذهب ${S.gold}`;
irr.textContent=S.irr<3?`طوّر الري ${S.irr}/3 (${200*(S.irr+1)})`:'الري مكتمل';fert.textContent=S.fert<2?`سماد ${S.fert}/2 (${350*(S.fert+1)}): محصول إضافي`:'السماد مكتمل';
cells.forEach((c,i)=>{const p=S.plots[i],k=p.crop&&CROPS[p.crop],done=k?Math.min(1,p.age/k.t):0;c.name.textContent=!p.open?'أرض مغلقة':k?k.n:'حقل فارغ';
c.state.textContent=!p.open?'اشترِ بـ 80':!k?'ازرع '+CROPS[seed].n:done>=1?'جاهز للحصاد':`باقي ${Math.ceil((k.t-p.age)/grow())} ث`;c.bar.style.width=done*100+'%';c.b.classList.toggle('ripe',done>=1)});
rows.forEach(({k,pick,td})=>{const c=CROPS[k];pick.classList.toggle('on',k===seed);[c.seed,S.price[k],Math.ceil(c.t/grow())+' ث',S.price[k]*(1+S.fert)-c.seed,S.inv[k]].forEach((v,i)=>td[i].textContent=v)})}
const fbtn=btn('إدارة المزرعة',()=>{fm.hidden=false;farmUI()});fbtn.id='fbtn';document.body.appendChild(fbtn);
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!battle&&menu.hidden){fm.hidden=!fm.hidden;if(document.exitPointerLock)document.exitPointerLock();farmUI()}});
setInterval(()=>{if(battle)fm.hidden=true;if(!menu.hidden)return;ground.material.color.setHex(season()[2]);farmUI()},1000);
