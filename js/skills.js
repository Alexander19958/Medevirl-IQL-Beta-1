S.lv=S.lv||1;S.xp=S.xp||0;S.sp=S.sp??1;S.sk=S.sk||{};S.b=S.b||{};S.gear=S.gear||{w:0,a:0};
const rk=k=>S.sk[k]||0,bl=k=>S.b[k]||0;
const SK={str:['قوة الضربة',3],vit:['الصلابة',3,'str',1],whirl:['⚔ دوامة السيف',1,'str',2],lead:['القيادة',3],rally:['✚ شدّ العزيمة',1,'lead',1],charge:['📯 الهجمة',1,'lead',2],trade:['المساومة',3],farm:['الزراعة',3,'trade',1]};
const TREE=[['القتال',['str','vit','whirl']],['القيادة',['lead','rally','charge']],['الاقتصاد',['trade','farm']]];
const BLD={house:['دور السكن',100,'دخل ذهب',-8,14],smith:['الحدادة',150,'ضرر الجيش',13,4],mill:['الطاحونة',120,'سرعة الزرع',-6,9],stable:['الإسطبل',160,'سرعة الفارس',7,9],chapel:['المشفى',180,'صحة الجيش',-8,-6],tower:['برج الرماة',200,'رماة وقت الغارة',8,-6],market:['السوق الكبير',220,'ربح البيع',-11,-11],camp:['معسكر التدريب',250,'متطوعين',11,-14]};
const built=new THREE.Group();scene.add(built);
function drawBuildings(){built.clear();for(const k in BLD){const n=bl(k),x=BLD[k][3],z=BLD[k][4];if(!n)continue;
if(k==='tower'){cyl(.9,1.1,2+n,0x8f8a7e,x,(2+n)/2,z,built);cyl(0,1.3,1.1,0x5e2620,x,2.55+n,z,built,8)}
else{const h=1+n*.45;box(2.6,h,2.2,k==='chapel'?0xb9b2a2:k==='smith'?0x55504a:0x9c8663,x,h/2,z,built);const r=cyl(0,2.2,1.3,0x4a3326,x,h+.65,z,built,4);r.rotation.y=Math.PI/4;box(.6,1,.1,0x2a1d12,x,.5,z+1.12,built);for(let i=0;i<n;i++)box(.3,.4,.06,0xd9a441,x-.9+i*.9,h-.35,z+1.12,built);
if(k==='mill')for(const a of[.78,-.78]){const m=box(.25,3.4,.08,0xc9bc9c,x,h+.3,z+1.3,built);m.rotation.z=a}
if(k==='chapel')box(.15,.9,.15,0x3a2a1c,x,h+1.6,z,built);if(k==='house'&&n>1)box(1.6,1.1,1.6,0x9c8663,x+2.2,.55,z,built)}}}
drawBuildings();
function gain(x){S.xp+=x;while(S.xp>=S.lv*60){S.xp-=S.lv*60;S.lv++;S.sp++;say('ارتفع مستواك إلى '+S.lv+'، لديك نقطة مهارة جديدة.')}}
const SKILLS={1:['whirl',8],2:['rally',20],3:['charge',18]};
function cast(n){const B=battle,[k,cd]=SKILLS[n];if(!B||!rk(k)||B.cds[n]>0||B.hero.hp<=0)return;B.cds[n]=cd;const h=B.hero.g.position;
B.units.forEach(u=>{if(u.hp<=0)return;if(k==='whirl'&&u.side&&u.g.position.distanceTo(h)<4)hit(u,45+S.gear.w*8);if(k==='rally'&&!u.side)u.hp=Math.min(u.max,u.hp+u.max*.5)});if(k==='charge')B.buff=6;say(SK[k][0])}
function heroTabs(a){const mk=(t,fn,off)=>{const b=btn(t,fn);b.disabled=!!off;return b},line=t=>{const d=document.createElement('div');d.className='row';d.style.width='100%';d.textContent=t;return d};
if(tab==='hero'){a.push(line(`المستوى ${S.lv}، الخبرة ${S.xp} من ${S.lv*60}`));for(const[k,n]of[['w','السيف'],['a','الدرع']]){const c=(S.gear[k]+1)*120;a.push(mk(S.gear[k]<5?`طوّر ${n} ${S.gear[k]}/5 (${c})`:n+' بأقصى مستوى',()=>buy(c,()=>S.gear[k]++),S.gear[k]>=5))}}
if(tab==='hero')a.push(mk(S.horse?'لديك حصان (H للركوب والنزول)':'اشترِ حصاناً (300)',()=>buy(300,()=>{S.horse=true;mounted=true}),S.horse));
if(tab==='hero'){const t=S.tier||0,c=250*(t+1),b=btn(t<3?`رقِّ الجنود إلى ${['محاربين','محترفين','نخبة'][t]} (${c})`:'جنودك نخبة',()=>buy(c,()=>S.tier=t+1));b.disabled=t>=3;a.push(b)}
if(tab==='build')for(const k in BLD){const[n,base,what]=BLD[k],l=bl(k),c=base*(l+1);a.push(mk(l<5?`${l?'طوّر':'ابنِ'} ${n} ${l}/5 (${c}): ${what} + ${20*(l+1)} خشب و${15*(l+1)} حجر`:n+' مكتمل',()=>mats(20*(l+1),15*(l+1),c)&&buy(c,()=>{S.b[k]=l+1;drawBuildings();goal.set(BLD[k][3],0,BLD[k][4])}),l>=5))}
if(tab==='skills'){a.push(line('نقاط المهارة: '+S.sp));for(const[name,list]of TREE){const d=line(name+':');list.forEach((k,i)=>{const[t,max,req,need]=SK[k],locked=req&&rk(req)<need;if(i)d.append('←');d.append(mk(`${t} ${rk(k)}/${max}${locked?' 🔒 تحتاج '+SK[req][0]+' '+need:''}`,()=>{S.sp--;S.sk[k]=rk(k)+1;ui()},locked||!S.sp||rk(k)>=max))});a.push(d)}}}
