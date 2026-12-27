// دليل اللاعب الجديد، جودة الرسوم، وليل أوضح
{const crops=()=>Object.keys(CROPS).reduce((a,k)=>a+(S.inv[k]||0),0),army=()=>S.sword+S.archer;
const STEPS=[
['ازرع حقلك الأول','اضغط على حقل بني بالمزرعة.',()=>0,()=>S.plots.some(p=>p.crop)],
['احصد المحصول','انتظر لحد ما ينضج واضغط على الحقل.',crops,b=>crops()>b],
['بع محصولك','افتح تبويب "السوق" وبع.',crops,b=>crops()<b],
['جنّد جندياً','من تبويب "الثكنة".',army,b=>army()>b],
['شوف مملكتك من قريب','اضغط زر المنظور أو حرف V.',()=>0,()=>mode>0],
['افتح خريطة الحملة','اسحب للتحريك وكبّر بعجلة الماوس.',()=>0,()=>!world.hidden],
['اربح معركة','من تبويب "الحرب" اغزُ المعسكر. جنّد كم جندي أولاً.',()=>S.kills||0,b=>(S.kills||0)>b]];
S.tut??=(S.lv>1||S.day>3)?STEPS.length:0;
const card=document.createElement('div');card.id='guide';card.hidden=true;card.innerHTML='<small></small><strong></strong><p></p>';
card.appendChild(btn('تخطي الدليل',()=>{S.tut=STEPS.length;card.hidden=true}));document.body.appendChild(card);
let step=-1,base=0;setInterval(()=>{if(S.tut>=STEPS.length||!menu.hidden||battle||!world.hidden&&S.tut!==5){card.hidden=true;return}
const s=STEPS[S.tut];if(step!==S.tut){step=S.tut;base=s[2]()}
if(s[3](base)){S.tut++;S.gold+=20;snd('quest');say(S.tut>=STEPS.length?'أكملت الدليل! صرت جاهز.':'أحسنت! +20 ذهب');return}
card.hidden=false;card.children[0].textContent=`الدليل ${S.tut+1} من ${STEPS.length}`;card.children[1].textContent=s[0];card.children[2].textContent=s[1]},500);
// جودة الرسوم
const Q=['عالية','متوسطة','خفيفة'];S.gfx??=0;
const grass=scene.children.filter(m=>m.isInstancedMesh&&m.count>=2000);
function apply(){const q=S.gfx;ren.setPixelRatio(q===2?.75:q===1?1:Math.min(devicePixelRatio,2));ren.setSize(view.clientWidth,view.clientHeight);
ren.shadowMap.enabled=q<2;const size=q===0?2048:1024;if(sun.shadow.mapSize.x!==size){sun.shadow.mapSize.set(size,size);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});grass.forEach(g=>g.visible=q<2);qb.textContent='الرسوم: '+Q[q]}
const qb=btn('',()=>{S.gfx=(S.gfx+1)%3;apply()});$('mute').after(qb);
$('mute').after(btn('أعد الدليل',()=>{S.tut=0;step=-1;say('رجع الدليل من البداية.')}));apply();
NIGHT.setHex(0x2c3858);const sky0=sky;sky=t=>{sky0(t);sun.intensity=Math.max(sun.intensity,.65);ren.toneMappingExposure=Math.max(ren.toneMappingExposure,.8)}}
