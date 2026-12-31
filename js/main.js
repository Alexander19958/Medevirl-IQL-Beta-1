let mode=0,myFace=Math.PI;const NAMES=['من فوق','خلف الفارس','من عين الفارس'];
const me=soldier(0x6b5426,false);me.position.set(0,0,6);me.visible=false;
const arm=new THREE.Group();scene.add(cam);cam.add(arm);arm.position.set(.32,-.32,-.6);box(.05,.7,.02,0xaab0b5,0,.34,0,arm);box(.24,.045,.06,0x3b2c1f,0,0,0,arm);box(.05,.18,.05,0x3b2c1f,0,-.1,0,arm);box(.1,.1,.3,0x6e7276,.03,-.16,.14,arm);arm.rotation.set(-.35,0,.25);
function pad(){$('pad').hidden=!(battle||mode);me.visible=!battle&&mode===1}
function setMode(){mode=(mode+1)%3;if(battle&&!mode)mode=1;$('vbtn').textContent='المنظور: '+NAMES[mode];pad()}
$('vbtn').onclick=setMode;
new ResizeObserver(()=>view.style.setProperty('--ph',($('panel').offsetHeight+10)+'px')).observe($('panel'));
function walk(dt){myFace+=((keys.KeyA||keys.ArrowLeft?1:0)-(keys.KeyD||keys.ArrowRight?1:0))*dt*2.4;const v=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?.6:0),p=me.position;p.x=Math.max(-58,Math.min(58,p.x+Math.sin(myFace)*v*dt*4.5*(1+.15*bl('stable'))));p.z=Math.max(-58,Math.min(58,p.z+Math.cos(myFace)*v*dt*4.5*(1+.15*bl('stable'))));me.rotation.y=myFace;goal.set(p.x,0,p.z)}
function look(){const B=battle,o=B?B.hero.g:me,h=o.position,f=B?B.face:myFace,first=mode===2;arm.visible=first;if(B){o.visible=!first;me.visible=false;arm.rotation.x=B.hero.cd>.25?-1.4:-.35}else me.visible=mode===1;
if(first){cam.position.set(h.x+Math.sin(f)*.15,h.y+(B?1.85:1.55),h.z+Math.cos(f)*.15);cam.lookAt(h.x+Math.sin(f)*6,1.3,h.z+Math.cos(f)*6)}else{cam.position.set(h.x-Math.sin(f)*5.5,3.3,h.z-Math.cos(f)*5.5);cam.lookAt(h.x+Math.sin(f)*3,1.2,h.z+Math.cos(f)*3)}}
function press(k,v){keys[k]=v;if(v&&k==='KeyQ'){bowOn=!bowOn;say(bowOn?'سلاحك: القوس':'سلاحك: السيف')}if(v&&k==='KeyH')mounted=!mounted;if(v&&k==='KeyV')setMode();if(v&&battle){if(k==='Space')swing();if(k==='KeyF')order();if(k.startsWith('Digit')&&SKILLS[k[5]])cast(k[5])}}
addEventListener('keydown',e=>{if(!menu.hidden)return;if(e.code==='KeyV'&&!e.repeat)setMode();else if(battle||mode){e.preventDefault();if(!e.repeat)press(e.code,true)}});addEventListener('keyup',e=>press(e.code,false));
document.querySelectorAll('#pad button').forEach(b=>{b.onpointerdown=()=>press(b.dataset.k,true);b.onpointerup=b.onpointerleave=b.onpointercancel=()=>press(b.dataset.k,false)});
S.plots.forEach((_,i)=>drawPlot(i));drawArmy();drawWalls();ui();
let last=performance.now(),tick=0;
ren.setAnimationLoop(now=>{const dt=menu.hidden?Math.min((now-last)/1000,Math.min(.2,.1*(window.gameSpeed||1))):0;last=now;if(!S)return;
S.plots.forEach((p,i)=>{if(!p.crop)return;p.age+=dt*(typeof grow==='function'?grow():1);const k=Math.min(1,p.age/CROPS[p.crop].t);plants[i].children.forEach(u=>u.scale.setScalar(.25+.75*k));soils[i].material.color.set(k<1?0x6b4527:0xb58a3c)});
tribute(dt);if(!world.hidden&&!battle)worldStep(dt);
if(battle)step(dt);
else if(world.hidden){if(mode)walk(dt);S.raid-=dt;if(S.raid<=0){S.raid=150/S.diff;fight(true)}}
life(dt,now/1000);sky(now/1000);rain(dt,now/1000);ambient(now/1000);tick+=dt;if(tick>1){tick=0;work();quest();hud();
if((S.clock=(S.clock||0)+1)>=30){S.clock=0;S.day++;for(const k in GOODS)S.price[k]=Math.round(GOODS[k].sell*(.7+Math.random()*.7));if(tab==='market')ui()}
try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
cam.position.set(T.x+Math.sin(ang)*dist,dist*.65,T.z+Math.cos(ang)*dist);cam.lookAt(T);ride(dt);if(battle||mode)look();else{arm.visible=false;me.visible=true}if(battle&&battle.shake>0&&dt){battle.shake-=dt;cam.position.x+=(Math.random()-.5)*.15;cam.position.y+=(Math.random()-.5)*.15}ren.render(scene,cam)});
