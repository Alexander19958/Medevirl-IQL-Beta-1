const world=$('world'),wc=$('wc'),wx=wc.getContext('2d');
S.world=S.world||{x:.5,y:.8,own:{},bands:[[.3,.45,70],[.7,.55,120],[.45,.25,200]]};const W=S.world;
const TOWNS=[['قلعتك',.5,.8,{}],['بغداد',.72,.7,{wheat:1.5,wool:.7,grape:1.3}],['البصرة',.88,.9,{wheat:.7,carrot:1.6,milk:1.3}],['الموصل',.3,.2,{grape:.6,wool:1.6,egg:1.4}],['أربيل',.55,.12,{milk:.7,grape:1.7,carrot:.7}],['حصن الذئاب',.14,.55,{},150],['قلعة الغراب',.82,.22,{},320]];
let dest=null,at=-1,safe=0,pay=0;
function townUI(){const el=$('town'),a=[];const t=TOWNS[at],mk=(x,f,off)=>{const b=btn(x,()=>{f();townUI();hud()});b.disabled=!!off;a.push(b)};
const head=document.createElement('div');head.textContent=`الذهب ${S.gold}، الجنود ${S.sword+S.archer}. `+(t?'أنت في '+t[0]:'اضغط على الخريطة للسفر.');a.push(head);
if(t&&t[4]){if(W.own[at]){const i=at;W.gar=W.gar||{};head.textContent+=` (تحت حكمك، الحامية ${W.gar[i]||0})`;mk('اترك 3 سيّافين حامية',()=>{S.sword-=3;W.gar[i]=(W.gar[i]||0)+3;drawArmy()},S.sword<3)}else mk(`حاصر ${t[0]} (قوة ${t[4]})`,()=>{const i=at;campFight(t[4],won=>{if(won)W.own[i]=true})},!power())}
else if(at>0){for(const k in GOODS){const price=Math.round(GOODS[k].sell*(t[3][k]||1)),cost=Math.ceil(price*1.15);mk(`اشترِ ${GOODS[k].n} ${cost}`,()=>{S.gold-=cost;S.inv[k]++},S.gold<cost);mk(`بع ${GOODS[k].n} ${price} (${S.inv[k]})`,()=>{S.gold+=Math.round(price*(1+.1*rk('trade')));S.inv[k]--},!S.inv[k])}
const J=S.job;if(!J){const ks=Object.keys(GOODS),k=ks[(at+S.day)%ks.length],n=3+(S.day%4),pay=Math.round(GOODS[k].sell*n*2);mk(`اقبل طلبية: ${n} ${GOODS[k].n} إلى ${TOWNS[at%4+1][0]} مقابل ${pay}`,()=>S.job={to:at%4+1,k,n,pay})}else if(J.to===at)mk(`سلّم ${J.n} ${GOODS[J.k].n} واستلم ${J.pay}`,()=>{S.inv[J.k]-=J.n;S.gold+=J.pay;S.job=null;gain(30)},S.inv[J.k]<J.n);else mk(`الغِ طلبية ${TOWNS[J.to][0]}: ${J.n} ${GOODS[J.k].n}`,()=>S.job=null);
mk('جنّد سيّافاً (40)',()=>{S.gold-=40;S.sword++;drawArmy()},S.gold<40);mk('جنّد رامياً (60)',()=>{S.gold-=60;S.archer++;drawArmy()},S.gold<60)}
if(at>0&&at<5){S.mates=S.mates||[];const m=MATES[at];if(m&&!S.mates.includes(at))mk(`ضمّ ${m[0]} (${m[1]})`,()=>{S.gold-=m[1];S.mates.push(at)},S.gold<m[1]);
mk('🏆 ادخل البطولة (50)',()=>{S.gold-=50;arena=true;campFight(60+(S.wins||0)*15,won=>{if(won){S.wins=(S.wins||0)+1;const p=120+S.wins*40;S.gold+=p;say('بطل الميدان! جائزتك '+p+' ذهب.')}});arena=false},S.gold<50)}
mk('العودة إلى أرضي',()=>{world.hidden=true});el.replaceChildren(...a)}
function campFight(pow,done){world.hidden=true;fight(false,pow);if(battle)battle.done=done}
$('wbtn').onclick=()=>{world.hidden=false;dest=null;townUI()};
wc.onclick=e=>{const r=wc.getBoundingClientRect();dest=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];at=-1;townUI()};
function worldStep(dt){const w=wc.clientWidth,h=wc.clientHeight;if(wc.width!==w||wc.height!==h){wc.width=w;wc.height=h}safe-=dt;
if(dest){const dx=dest[0]-W.x,dy=dest[1]-W.y,l=Math.hypot(dx,dy),v=dt*.14*(1+.15*bl('stable'));
if(l<=v){W.x=dest[0];W.y=dest[1];dest=null;at=TOWNS.findIndex(t=>Math.hypot(t[1]-W.x,t[2]-W.y)<.03);townUI()}else{W.x+=dx/l*v;W.y+=dy/l*v}
W.bands.forEach(b=>{const bx=W.x-b[0],by=W.y-b[1],d=Math.hypot(bx,by)||1,m=dt*(d<.22?.07:.02);b[0]+=(d<.22?bx/d:Math.sin(performance.now()/3000+b[2]))*m;b[1]+=(d<.22?by/d:Math.cos(performance.now()/4000+b[2]))*m;b[0]=Math.max(.05,Math.min(.95,b[0]));b[1]=Math.max(.05,Math.min(.95,b[1]))});
const i=W.bands.findIndex(b=>Math.hypot(W.x-b[0],W.y-b[1])<.035);if(i>=0&&safe<=0){safe=6;dest=null;const b=W.bands[i];if(!power())say('عصابة اعترضتك ولا جنود معك.'),$('town').firstChild.textContent='عصابة اعترضتك، جنّد جنوداً.';else{campFight(b[2],won=>{if(won)W.bands[i]=[Math.random()*.8+.1,.1+Math.random()*.4,Math.round(b[2]*1.3)]});return}}}
wx.fillStyle='#5f5a3c';wx.fillRect(0,0,w,h);wx.strokeStyle='#3f6478';wx.lineWidth=9;wx.beginPath();wx.moveTo(w*.35,0);wx.bezierCurveTo(w*.2,h*.5,w*.75,h*.5,w*.9,h);wx.stroke();
wx.fillStyle='#4b4a34';for(let i=0;i<40;i++){const x=(i*137%97)/97*w,y=(i*61%89)/89*h;wx.beginPath();wx.moveTo(x-12,y+8);wx.lineTo(x,y-10);wx.lineTo(x+12,y+8);wx.fill()}
wx.font='17px Amiri,serif';wx.textAlign='center';const dot=(x,y,c,r,t)=>{wx.fillStyle=c;wx.fillRect(x*w-r,y*h-r,r*2,r*2);wx.fillStyle='#f0e6cc';wx.fillText(t,x*w,y*h-r-5)};
TOWNS.forEach((t,i)=>dot(t[1],t[2],t[4]?(W.own[i]?'#2c4a6e':'#6e241c'):'#c2a86a',t[4]?10:8,t[0]));W.bands.forEach(b=>dot(b[0],b[1],'#b3261e',5,'عصابة '+b[2]));dot(W.x,W.y,'#4f8fe0',7,'أنت')}
function tribute(dt){pay+=dt;if(pay>=30){pay=0;S.gold+=40*Object.keys(W.own).length}}
