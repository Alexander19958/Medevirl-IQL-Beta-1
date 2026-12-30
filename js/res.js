// المرحلة 3: الطين والطوب، الغذاء المتنوع، الأقمشة والدروع والخيول
{const R=S.res,J=S.jobs,cap=window.cap,say0=m=>(say(m),false);S.breed??=0;
const put=(k,n)=>{R[k]=Math.max(R[k],Math.min(cap(),R[k]+n))},room2=(k,n)=>R[k]+n<=cap();
const e0=ecoTick;window.ecoTick=()=>{const eff=(S.happy<30?.5:1)*(R.tools>0?1.25:1),w=k=>Math.floor(J[k]*eff),winter=season()[0]==='الشتاء';
put('clay',w('clay')*3);for(let i=0;i<w('brick')&&R.clay>=2&&S.wood>=1&&room2('bricks',2);i++){R.clay-=2;S.wood--;R.bricks+=2}
put('fish',w('fisher')*(winter?1:3));if(!winter){put('veg',w('gardener')*3);put('fruit',w('gardener'))}
for(let i=0;i<w('butcher');i++){const k=['cow','sheep'].find(k=>S.animals[k]>1);if(!k)break;S.animals[k]--;put('meat',k==='cow'?8:4);put('leather',k==='cow'?3:1)}
for(let i=0;i<w('cheese')&&S.inv.milk>=3&&room2('cheese',2);i++){S.inv.milk-=3;R.cheese+=2}
for(let i=0;i<w('weaver')&&S.inv.wool>=2&&room2('cloth',1);i++){S.inv.wool-=2;R.cloth++}
if(bl('smith'))for(let i=0;i<w('armorer')&&R.iron>=1&&R.leather>=1&&room2('armor',1);i++){R.iron--;R.leather--;R.armor++}
if(bl('stable'))for(let i=0;i<w('breeder')&&S.food>=6&&room2('horses',1);i++){S.food-=6;if(++S.breed>=3){S.breed=0;R.horses++}}
// تنوع الغذاء يرفع الرضا، والملابس حاجة دورية
const kinds=['bread','fish','meat','cheese','veg','fruit'].filter(k=>R[k]>0).length;S.happy=Math.min(100,S.happy+Math.max(0,kinds-1));
if(S.day%4===0){const n=Math.ceil(S.citizens/10);if(R.cloth>=n){R.cloth-=n;S.happy=Math.min(100,S.happy+4)}else if(S.citizens>10){S.happy=Math.max(0,S.happy-3);say('المواطنون يحتاجون أقمشة (ربِّ الأغنام وعيّن نسّاجين)')}}
e0()};
// الخيّالة تحتاج حصاناً، والمدرّع يحتاج درعاً
window.needGear=k=>{const g={cav:['horses','حصان'],heavy:['armor','درع']}[k];if(!g)return true;if(S.gold<ELITE[k].cost)return say0('الذهب لا يكفي');if(R[g[0]]<1)return say0('تحتاج '+g[1]+' من اقتصاد المملكة');R[g[0]]--;return true};
const f0=fight;fight=(a,b)=>{const had=battle;f0(a,b);if(had||!battle)return;const L=battle.units.filter(u=>!u.side&&u!==battle.hero);if(!L.length)return;const k=1+.25*Math.min(1,R.armor/L.length);L.forEach(u=>{u.hp*=k;u.max*=k})}}
