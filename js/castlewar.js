// غزو قلاع اللاعبين: المدافع يحسم المعركة بحاميته الحالية، وجنود المهاجم محجوزين لحد ما ترجع النتيجة
{const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},n=(v,a,b)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):a,int=(v,b)=>Math.floor(n(v,0,b));
let timer=0;
const pack=(e,max)=>Object.fromEntries(Object.keys(ELITE).map(k=>[k,int(e&&e[k],max&&max[k]!==undefined?max[k]:100)])),sum=e=>Object.values(e||{}).reduce((a,b)=>a+b,0),give=(e,half)=>{for(const k in e||{})S.units[k]+=half?Math.floor(e[k]/2):e[k]};
function settle(s,a,gold,text,e){const o=S.raidOut;if(!o)return;clearTimeout(timer);delete S.raidOut;S.sword+=s;S.archer+=a;give(e===undefined?o.e:e);S.gold+=gold;drawArmy();save();hud();ui();say(text)}
const refund=text=>{if(S.raidOut)settle(S.raidOut.s,S.raidOut.a,0,text)};
function attack(to,castle){if(S.raidOut||battle)return say('عندك غزوة أو معركة جارية');const s=Math.min(S.sword,300),a=Math.min(S.archer,300);const e=pack(S.units);if(!(s+a+sum(e)))return say('ماكو جنود للغزو');
const op=Date.now().toString(36)+Math.random().toString(36).slice(2,8);S.sword-=s;S.archer-=a;for(const k in e)S.units[k]-=e[k];S.raidOut={op,to,castle,s,a,e};save();drawArmy();hud();NET.send(to,{k:'craid',op,castle,s,a,e,hm:GAR.hpM(),dm:GAR.dmgM()});timer=setTimeout(()=>refund('ما وصل رد، رجع جيشك'),12000);say('جيشك بالطريق...')}
function onRaid(from,m,o){const reply=r=>NET.send(from,{k:'cres',op:String(m.op),...r}),i=int(m.castle,999),op=String(m.op).slice(0,24);
S.raidSeen=S.raidSeen||[];S.raidCool=S.raidCool||{};const key=from+':'+op;if(S.raidSeen.includes(key))return;
if(!TOWNS[i]||!TOWNS[i][4]||!W.own[i])return reply({ok:false,why:'القلعة مو تابعة إله'});
if(S.pending==i||S.leading==i||(battle&&(battle.def||battle.king)))return reply({ok:false,why:'القلعة بمعركة حالياً'});
if(Date.now()-(S.raidCool[i]||0)<120000)return reply({ok:false,why:'القلعة انغزت قبل قليل'});
const s=int(m.s,300),a=int(m.a,300);const e=pack(m.e);if(!(s+a+sum(e)))return reply({ok:false,why:'ماكو جيش مهاجم'});
S.raidSeen=[...S.raidSeen.slice(-30),key];S.raidCool[i]=Date.now();
const g=GAR.gar(i),before=[g.s,g.a],r=GAR.versus(g,{s,a,e,hm:n(m.hm,1,3),dm:n(m.dm,1,3)}),name=TOWNS[i][0];g.s=r.s;g.a=r.a;let loot=0;
if(!r.won){loot=Math.min(500,Math.floor(Math.max(0,S.gold)*.1));S.gold-=loot;delete W.own[i];delete W.gar[i];if(S.eg)delete S.eg[i];say(`${o.d.n} احتل ${name} ونهب ${loot} ذهب`)}else say(`${name} صدّت غزو ${o.d.n}، خسرت ${before[0]-r.s+before[1]-r.a} جندي`);
snd('horn');save();hud();reply({ok:true,taken:!r.won,loot,es:r.es,ea:r.ea,ee:r.ee})}
function result(from,m){const o=S.raidOut;if(!o||m.op!==o.op||from!==o.to)return;if(!m.ok)return refund(String(m.why||'انرفض الغزو').slice(0,40));
const ee=pack(m.ee,o.e),s=int(m.es,o.s),a=int(m.ea,o.a),gold=m.taken?int(m.loot,500):0;if(m.taken){W.own[o.castle]=true;delete W.gar[o.castle]}settle(s,a,gold,`${m.taken?'احتليت القلعة! غنيمتك '+gold+' ذهب':'انصد غزوك'}، خسرت ${o.s-s+o.a-a+sum(o.e)-sum(ee)} جندي`,ee)}
window.CASTLEWAR={attack,got(from,m,o){if(m.k==='craid')onRaid(from,m,o);else result(from,m)},
buttons(box2,id,o){for(const[i]of o.d.gar||[]){const b=btn(`اغزُ ${TOWNS[i][0]} بكل جيشك (${S.sword+S.archer+sum(S.units)})`,()=>attack(id,i));b.disabled=!!S.raidOut||!(S.sword+S.archer+sum(S.units));box2.appendChild(b)}}};
// حفظ قديم فيه غزوة ما خلصت: ترجع الجنود مرة وحدة
if(S.raidOut){const o=S.raidOut;delete S.raidOut;S.sword+=Math.floor(o.s/2);S.archer+=Math.floor(o.a/2);give(o.e,true);save();drawArmy();say('انقطعت الغزوة، ورجع نصف الجيش فقط')}}
