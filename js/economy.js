function buy(cost,fn){if(S.gold<cost)return say('الذهب لا يكفي، تحتاج '+cost+'.');S.gold-=cost;snd(520);fn();drawArmy();drawWalls();ui()}
function tapPlot(i){const p=S.plots[i];
if(!p.open)return buy(80,()=>{p.open=true;drawPlot(i);say('اشتريت أرضاً جديدة.')});
if(!p.crop){const c=CROPS[seed];return buy(c.seed,()=>{p.crop=seed;p.age=0;drawPlot(i);say('زرعت '+c.n+'.')})}
const c=CROPS[p.crop];if(p.age<c.t)return say(c.n+' ينضج بعد '+Math.ceil((c.t-p.age)/(typeof grow==='function'?grow():1))+' ثانية.');
S.inv[p.crop]+=1;gain(2);say('حصدت '+c.n+'. بعه في السوق.');p.crop=null;drawPlot(i);ui()}

const TABS={hero:'الفارس',skills:'المهارات',build:'المباني',farm:'المزرعة',village:'القرية',market:'السوق',army:'الثكنة',war:'الحرب'};
function btn(t,fn,on){const b=document.createElement('button');b.textContent=t;b.onclick=fn;if(on)b.className='on';return b}
function hud(){$('top').innerHTML=[['الذهب',S.gold],['اليوم',S.day],['الجنود',S.sword+S.archer],['القوة',power()],['الغارة بعد',Math.ceil(S.raid)+' ث'],['اللقب',title()],['المهمة',QUESTS[S.q]?QUESTS[S.q][0]:'أنت الملك']].map(a=>`<span><small>${a[0]}</small>${a[1]}</span>`).join('')}
function ui(){hud();$('tabs').replaceChildren(...Object.keys(TABS).map(k=>btn(TABS[k],()=>{tab=k;ui()},k===tab)));
const a=[];
if(tab==='farm')for(const k in CROPS)a.push(btn(`بذور ${CROPS[k].n} (${CROPS[k].seed})`,()=>{seed=k;ui()},k===seed));
if(tab==='market')for(const k in GOODS){const b=btn(`بيع ${GOODS[k].n}: ${S.inv[k]} × ${S.price[k]}`,()=>{S.gold+=Math.round(S.inv[k]*S.price[k]*(1+.1*rk('trade')+.1*bl('market')));say('تم البيع.');S.inv[k]=0;ui()});b.disabled=!S.inv[k];a.push(b)}
if(tab==='army')a.push(btn('جنّد سيّافاً (40)',()=>buy(40,()=>S.sword++)),btn('جنّد رامياً (60)',()=>buy(60,()=>S.archer++)),Object.assign(btn(S.wall<6?`قوِّ السور ${S.wall}/6 (${S.wall*100})`:'السور بأقصى مستوى 6/6',()=>{if(S.wall<6)buy(S.wall*100,()=>S.wall++)}),{disabled:S.wall>=6}));
if(tab==='village'){for(const k in ANIMALS){const x=ANIMALS[k],b=btn(`اشترِ ${x.n} (${x.cost}) لديك ${S.animals[k]}`,()=>buy(x.cost,()=>{S.animals[k]++;animal(k);goal.set(14,0,-6)}));b.disabled=S.animals[k]>=8;a.push(b)}const f=btn(`وظّف فلاحاً (120) لديك ${S.farmers}`,()=>buy(120,()=>{S.farmers++;farmer();say('الفلاح يحصد ويعيد الزرع تلقائياً.')}));f.disabled=S.farmers>=4;a.push(f)}
heroTabs(a);
if(tab==='war'&&W.own[5]&&W.own[6]&&!S.king)a.push(btn('👑 المعركة الأخيرة: ملك الأعداء',()=>{fight(false,700);if(battle)battle.done=won=>{if(won){S.king=true;menu.querySelector('h1').textContent='انتصرت! أنت ملك البلاد';toggle()}}}));
if(tab==='war')a.push(btn(`اغزُ المعسكر ${S.level} (قوة العدو ${foe()})`,()=>fight(false)),btn('ابدأ من جديد',function(){if(this.dataset.y){try{localStorage.removeItem(KEY)}catch(e){}S=null;location.reload()}else{this.dataset.y=1;this.textContent='اضغط مرة أخرى للتأكيد'}}));
$('acts').replaceChildren(...a)}

