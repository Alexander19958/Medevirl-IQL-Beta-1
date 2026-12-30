const keys={};let follow=false,defend=null;
function fight(raid,pow){if(battle)return;const units=[],arrows=[];
function unit(side,bow,x,z,hp,c){const g=soldier(c,bow);g.position.set(x,0,z);if(!side)hp*=(1+.2*(S.tier||0))*(1+.15*rk('lead')+.1*bl('chapel'));const u={g,side,bow,hp,max:hp,cd:Math.random()};const bar=new THREE.Sprite(new THREE.SpriteMaterial({color:side?0xc0392b:0x58a05a}));bar.position.y=2.05;bar.scale.set(.42,.045,1);g.add(bar);u.bar=bar;units.push(u);return u}
const ns=arena?0:Math.min(defend?defend.s:S.sword,defend&&S.gfx!==2?30:14),na=arena?0:Math.min(defend?defend.a:S.archer,defend&&S.gfx!==2?20:10),ne=arena?3:Math.max(3,Math.min(30,Math.round((pow||foe())*(raid?.8:1)/12)));
for(let i=0;i<ns;i++)unit(0,false,-7+i,8,45,0x2c3d55);for(let i=0;i<na;i++)unit(0,true,-5+i,6.5,28,0x3c4a30);
for(let i=0;i<ne;i++)unit(1,i%4===3,-9+(i%10)*2,19+Math.floor(i/10)*1.5,Math.max(15,28+S.level*3-(raid?S.wall*3:0)),0x4a1c18);
units.filter(u=>u.side).forEach((u,i)=>{if(i%5===2){const m=steed.clone();m.visible=true;m.position.set(0,-.75,0);m.rotation.set(0,0,0);u.g.add(m);u.g.position.y=.75;u.fast=true}else if(i%5===0){u.hp=u.max=u.hp*1.8;u.g.scale.setScalar(1.15)}});
fort.visible=pow>=150&&!defend;if(pow>=150&&!defend){const k=unit(1,false,0,22,pow*2,0x6b5426);k.boss=true;k.g.scale.setScalar(1.6);const g=new THREE.Group();g.position.set(0,0,25.6);scene.add(g);box(3.9,2.6,.3,0x4a3220,0,1.3,0,g);for(const y of[.6,1.9])box(3.95,.15,.36,0x2b2b2e,0,y,0,g);const bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0xd9a441}));bar.position.y=3;bar.scale.set(.7,.15,1);g.add(bar);units.push({g,bar,side:1,hp:pow*3,max:pow*3,cd:0,fixed:true})}
const hero=unit(0,false,0,7,200+S.wall*10,0x6b5426);hero.g.scale.setScalar(1.25);
guards.forEach(g=>g.visible=false);follow=false;hero.hp=hero.max=200+S.wall*10+40*rk('vit')+20*S.gear.a;if(raid||defend)for(let i=0;i<bl('tower')*2;i++)unit(0,true,6+i*.8,6,30,0x3c4a30).tower=true;if(!arena&&!defend)(S.mates||[]).filter(id=>!Object.values(S.cmd||{}).includes(id)).forEach((id,i)=>{const m=MATES[id],u=unit(0,m[2],-3+i*3,7.5,m[3],m[4]);u.mate=true;u.g.scale.setScalar(1.15)});
battle={def:defend,pow,units,arrows,hero,raid,ns,na,face:0,cds:{},buff:0};if(!mode)setMode();pad();document.body.classList.add('battle');
say('WASD أو الأسهم للحركة، المسافة للضرب، F لأمر الجيش.')}
function hit(u,d){if(!u.side)d*=S.diff;if(battle){const B=battle,p=u.g.position;if(u===B.hero){if(keys.KeyB)d*=.25;B.shake=.2}const m=box(.12,.12,.12,keys.KeyB&&u===B.hero?0xdddddd:0xc97a35,p.x,1.2,p.z);B.arrows.push({m,from:m.position.clone(),to:m.position.clone().setY(1.9),t:0})}if(battle&&u===battle.hero)d*=1-S.gear.a*.08;u.hp-=d;if(u.hp<=0){u.g.rotation.x=-Math.PI/2;u.g.position.y=.15}}
function swing(){const B=battle;if(!B||B.hero.cd>0)return;B.hero.cd=.5;snd(140,.1,'sawtooth');if(bowOn){B.hero.cd=1.1;shoot();return}const h=B.hero.g.position;
B.units.forEach(u=>{if(!u.side||u.hp<=0)return;const dx=u.g.position.x-h.x,dz=u.g.position.z-h.z;if(Math.hypot(dx,dz)<2.4&&dx*Math.sin(B.face)+dz*Math.cos(B.face)>0)hit(u,24*(1+.2*rk('str'))+S.gear.w*6)})}
function order(){follow=(follow+1)%3;say(['الجيش: اهجموا!','الجيش: خلفي!','الجيش: اثبتوا مكانكم!'][follow])}
function step(dt){const B=battle,H=B.hero,h=H.g.position,alive=B.units.filter(u=>u.hp>0);
B.face+=((keys.KeyA||keys.ArrowLeft?1:0)-(keys.KeyD||keys.ArrowRight?1:0))*dt*2.6;
const mv=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?.6:0);h.x=Math.max(-18,Math.min(18,h.x+Math.sin(B.face)*mv*dt*5*(1+.15*bl('stable'))));h.z=Math.max(2,Math.min(24,h.z+Math.cos(B.face)*mv*dt*5*(1+.15*bl('stable'))));h.y=mv?Math.abs(Math.sin(performance.now()/80))*.15:0;
H.g.rotation.y=B.face;H.cd-=dt;B.buff-=dt;for(const n in SKILLS){B.cds[n]-=dt;const[k]=SKILLS[n],e=document.querySelector(`[data-k=Digit${n}]`);if(e){e.hidden=!rk(k);e.textContent=SK[k][0]+(B.cds[n]>0?' '+Math.ceil(B.cds[n]):' ['+n+']')}}H.g.rotation.x=H.cd>.25?.45:0;
alive.forEach(u=>{if(u===H||u.fixed||u.hp<=0)return;u.cd-=dt;const p=u.g.position;let best=null,d=1e9;alive.forEach(v=>{if(v.side!==u.side&&v.hp>0){const q=p.distanceTo(v.g.position);if(q<d){d=q;best=v}}});if(!best)return;
const range=u.bow?9:1.3,back=follow===1&&!u.side&&p.distanceTo(h)>3,t=back?h:best.g.position,dx=t.x-p.x,dz=t.z-p.z,l=Math.hypot(dx,dz)||1;u.g.rotation.y=Math.atan2(dx,dz);
if(follow===2&&!u.side&&d>range){u.g.rotation.x=0}else if(back||d>range){p.x+=dx/l*dt*(u.fast?4.2:2.4);p.z+=dz/l*dt*(u.fast?4.2:2.4);u.g.rotation.x=0}else if(u.cd<=0){u.cd=u.bow?1.8:1;hit(best,(u.bow?8:u.side?7+S.level*.5:11)*(u.side?1:(1+.2*(S.tier||0))*(1+.15*bl('smith'))*(B.buff>0?1.5:1)));u.g.rotation.x=.4;
if(u.bow){const m=box(.05,.05,.7,0x33251a,p.x,1,p.z);m.rotation.y=u.g.rotation.y;B.arrows.push({m,to:best.g.position.clone().setY(.8),t:0,from:m.position.clone()})}}else if(u.cd<.7)u.g.rotation.x=0});
B.arrows=B.arrows.filter(r=>{r.t+=dt*4;r.m.position.lerpVectors(r.from,r.to,Math.min(1,r.t));if(r.t<1)return true;scene.remove(r.m);return false});
B.units.forEach(u=>{u.bar.visible=u.hp>0&&u!==H;u.bar.scale.x=.42*Math.max(0,u.hp/u.max)});const foes=B.units.filter(u=>u.side&&u.hp>0).length;$('top').textContent=`صحتك ${Math.max(0,Math.ceil(H.hp))} | جنودك ${B.units.filter(u=>!u.side&&u.hp>0&&u!==H).length} | الأعداء ${foes}`;
if(!foes)endBattle(true);else if(H.hp<=0)endBattle(false)}
function endBattle(won){const B=battle;if(B.def){const d=B.def,dead=bow=>B.units.filter(u=>!u.side&&u!==B.hero&&!u.tower&&!!u.bow===bow&&u.hp<=0).length;B.home=true;GAR.finish(d.i,won,{s:d.s-dead(false),a:d.a-dead(true)})}else{S.sword-=B.units.filter(u=>!u.side&&!u.bow&&u.hp<=0&&u!==B.hero&&!u.mate).length;S.archer-=B.units.filter(u=>!u.side&&u.bow&&!u.tower&&!u.mate&&u.hp<=0).length;}const xp=B.units.filter(u=>u.side&&u.hp<=0).length*10+(won?30:0);S.kills=(S.kills||0)+(xp-(won?30:0))/10;
B.units.forEach(u=>scene.remove(u.g));B.arrows.forEach(r=>scene.remove(r.m));battle=null;fort.visible=false;snd(won?660:110,.6);pad();document.body.classList.remove('battle');for(const k in keys)keys[k]=false;
if(won){const prize=Math.round((B.pow||foe())*(B.raid?1.5:3));S.gold+=prize;if(!B.raid&&!B.pow)S.level++;say('انتصرت! الغنيمة '+prize+' ذهب.')}else{const lost=B.raid?Math.floor(S.gold*.3):0;S.gold-=lost;say('سقط فارسك وانسحب الجيش'+(lost?'، ونُهب '+lost+' ذهب.':'.'))}
gain(xp);drawArmy();ui();if(B.done){B.done(won);world.hidden=!!B.home;dest=null;townUI()}}

