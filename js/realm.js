// خريطة أكبر وممالك وعلاقات وقلاع اللاعبين
{const sc=document.createElement('div');sc.id='wscroll';wc.before(sc);sc.appendChild(wc);
S.rel=S.rel||[0,0,0];S.liege??=null;W.armies=W.armies||[[.7,.55,180,0],[.3,.72,220,1],[.4,.18,260,2]];
const PLAYER_POS=[[.56,.55],[.16,.32],[.68,.27],[.33,.9],[.93,.62],[.07,.12],[.73,.76],[.24,.45]];
const clampR=v=>Math.max(-100,Math.min(100,v)),hostile=f=>S.rel[f]<=-30;
const players=()=>window.NET&&NET.on()?[...NET.others].map(([id,o])=>({id,o,pos:PLAYER_POS[o.slot%PLAYER_POS.length]})):[];
let sel=null,follow=true,lastAt=-1,day=S.day,safe=0;
const line=(el2,t)=>{const d=document.createElement('div');d.textContent=t;el2.appendChild(d)},mk=(el2,t,f,off)=>{const b=btn(t,()=>{f();townUI();hud()});b.disabled=!!off;el2.appendChild(b)};
const town0=townUI;townUI=()=>{town0();const el2=$('town');
if(sel){const p=players().find(p=>p.id===sel);if(p){const box3=document.createElement('div');line(box3,`قلعة ${p.o.d.n} | المستوى ${p.o.d.l} | القوة ${p.o.d.p}`);line(box3,NET.garText(p.o.d));CASTLEWAR.buttons(box3,p.id,p.o);mk(box3,'أرسل هدية 100 ذهب',()=>{S.gold-=100;NET.send(p.id,{k:'gift',v:100});say('وصلت هديتك إلى '+p.o.d.n)},S.gold<100);mk(box3,'اغزُ القلعة',()=>{world.hidden=true;NET.raid(p.id)},!power());mk(box3,'زيارة القلعة',()=>{world.hidden=true;if(!mode)setMode();const[x,z]=NET.slots[p.o.slot];travel(x,z+4)});el2.prepend(box3)}}
const t=TOWNS[at];if(!t||t[6]===undefined)return;const f=t[6],info=document.createElement('div');line(info,`${t[5]!==undefined?'تابعة لمدينة '+TOWNS[t[5]][0]+' | ':''}${REALMS[f][0]} | العلاقة ${S.rel[f]}${S.liege===f?' | أنت من فرسانها':''}`);
if(hostile(f)){[...el2.children].forEach(c=>{if(!/العودة/.test(c.textContent))c.remove()});line(info,'هذي مملكة معادية وما تتاجر وياك.');mk(info,'ادفع جزية 300 للصلح',()=>{S.gold-=300;S.rel[f]=0},S.gold<300)}
else{mk(info,'هدية للحاكم 200 (+10)',()=>{S.gold-=200;S.rel[f]=clampR(S.rel[f]+10)},S.gold<200);if(S.liege!==f)mk(info,'انضم إلى المملكة (علاقة 30)',()=>{S.liege=f;say('صرت من فرسان '+REALMS[f][0])},S.rel[f]<30)}
if(t[5]!==undefined)mk(info,'انهب القرية',()=>{campFight(60,won=>{if(!won)return;S.rel[f]=clampR(S.rel[f]-35);if(S.liege===f)S.liege=null;S.gold+=150;S.inv.wheat+=8;say('نهبت القرية، وغضبت '+REALMS[f][0])})},!power());el2.prepend(info)};
const click0=wc.onclick;wc.onclick=e=>{click0(e);follow=true;sel=null;const r=wc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;const p=players().find(p=>Math.hypot(p.pos[0]-x,p.pos[1]-y)<.035);if(p){sel=p.id;dest=[p.pos[0],p.pos[1]];townUI()}};
sc.addEventListener('wheel',()=>follow=false);sc.addEventListener('touchstart',()=>follow=false);$('wbtn').addEventListener('click',()=>follow=true);
const ws2=worldStep;worldStep=dt=>{ws2(dt*.55);if(world.hidden)return;const w=wc.width,h=wc.height;if(!w)return;safe-=dt;
if(follow){sc.scrollLeft=W.x*w-sc.clientWidth/2;sc.scrollTop=W.y*h-sc.clientHeight/2}
for(const t of TOWNS){if(t[6]===undefined)continue;const c=REALMS[t[6]][1];wx.globalAlpha=t[5]===undefined?.17:.1;wx.fillStyle=c;wx.beginPath();wx.arc(t[1]*w,t[2]*h,t[5]===undefined?w*.055:w*.028,0,7);wx.fill();wx.globalAlpha=1;wx.fillStyle=c;wx.fillRect(t[1]*w-14,t[2]*h+36,28,5);
if(t[5]!==undefined){const p=TOWNS[t[5]];wx.strokeStyle=c;wx.setLineDash([3,5]);wx.beginPath();wx.moveTo(t[1]*w,t[2]*h);wx.lineTo(p[1]*w,p[2]*h);wx.stroke();wx.setLineDash([])}}
const tag=(t,x,y,c)=>{wx.font='bold 15px Kufi,serif';const m=wx.measureText(t).width+12;wx.fillStyle='rgba(16,17,22,.85)';wx.fillRect(x-m/2,y,m,22);wx.fillStyle=c;wx.textAlign='center';wx.textBaseline='middle';wx.fillText(t,x,y+12)};
W.armies.forEach((a,i)=>{const[x,y,pow,f]=a,dx=W.x-x,dy=W.y-y,d=Math.hypot(dx,dy)||1,chase=hostile(f)&&d<.18;if(dest){a[0]+=chase?dx/d*dt*.045:Math.sin(performance.now()/5000+i*2)*dt*.012;a[1]+=chase?dy/d*dt*.045:Math.cos(performance.now()/6000+i*2)*dt*.012;a[0]=Math.max(.05,Math.min(.95,a[0]));a[1]=Math.max(.06,Math.min(.94,a[1]))}
wx.fillStyle=REALMS[f][1];wx.fillRect(a[0]*w-2,a[1]*h-22,3,26);wx.fillRect(a[0]*w,a[1]*h-22,18,12);tag(`جيش ${REALMS[f][0]} ${pow}`,a[0]*w,a[1]*h+6,'#fff');
if(chase&&d<.025&&safe<=0&&power()){safe=10;dest=null;campFight(pow,won=>{if(won){S.rel[f]=clampR(S.rel[f]-10);if(S.liege!==null&&S.liege!==f){S.rel[S.liege]=clampR(S.rel[S.liege]+10);S.gold+=200}W.armies[i]=[Math.random()*.8+.1,Math.random()*.8+.1,Math.round(pow*1.15),f]}})}});
for(const p of players()){const[x,y]=p.pos,X=x*w,Y=y*h;wx.fillStyle='#E21B2D';wx.fillRect(X-16,Y-8,32,18);for(const s of[-20,10])wx.fillRect(X+s,Y-22,10,32);wx.fillStyle='#fff';wx.fillRect(X-4,Y,8,10);tag('قلعة '+p.o.d.n,X,Y+14,'#ffd0d4');if(p.o.d.cx!==undefined){wx.fillStyle='#fff';wx.beginPath();wx.arc(p.o.d.cx*w,p.o.d.cy*h,7,0,7);wx.fill();tag(p.o.d.n,p.o.d.cx*w,p.o.d.cy*h-32,'#fff')}}
if(at!==lastAt){lastAt=at;const t=TOWNS[at];if(t&&t[6]!==undefined&&!hostile(t[6]))S.rel[t[6]]=clampR(S.rel[t[6]]+1)}};
setInterval(()=>{if(!menu.hidden||S.day===day)return;day=S.day;if(S.liege!==null)S.gold+=60;
if(Math.random()<.12){const c=MAIN[Math.floor(Math.random()*MAIN.length)],f=Math.floor(Math.random()*3),old=TOWNS[c][6];if(f!==old){TOWNS.forEach((t,i)=>{if(i===c||t[5]===c)t[6]=f});say(`${REALMS[f][0]} احتلت مدينة ${TOWNS[c][0]} من ${REALMS[old][0]}`)}}},1000)}
