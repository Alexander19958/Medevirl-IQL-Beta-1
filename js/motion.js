// حركة القتال: أكواع وخصر، ضربات بمراحل، صد حقيقي، وظهور البطل بمنظور من فوق
{const soldier1=soldier;
soldier=(c,bow)=>{const g=soldier1(c,bow),L=g.userData.L;
for(const s of['L','R']){const a=L['a'+s],e=L['e'+s]=new THREE.Group();e.position.y=-.26;const low=a.children.filter(m=>m.position.y<-.26);a.add(e);low.forEach(m=>{m.position.y+=.26;e.add(m)})}
L.shield=L.eL.children.find(m=>m.isGroup);const T=L.T=new THREE.Group();T.position.y=.88;g.children.filter(m=>m!==L.lL&&m!==L.lR).forEach(m=>{m.position.y-=.88;T.add(m)});g.add(T);g.userData.armed=true;return g};
{const n=soldier(0x6b5426,false);me.clear();Object.assign(me.userData,n.userData);while(n.children.length)me.add(n.children[0]);scene.remove(n)}drawArmy();
// الوضعية: [ذراع يمين x,z, كوع, ذراع يسار x,z, كوع, ميلان الخصر, لفّة الخصر, تقدّم]
const STANCE=[-.25,.12,-1,-.35,-.1,-1,.06,0,0];
const SWINGS=[[[-2.75,.35,-1.35,-.7,-.4,-1,-.18,.55,0],[-.75,-.1,-.1,-.2,-.35,-1.2,.38,-.5,1],[.2,-.15,-.45,-.1,-.35,-1.2,.3,-.6,.8]],
[[-1.35,1.45,-.9,-.6,-.3,-1.1,0,.95,0],[-1.5,-.35,-.08,-.3,-.7,-.8,.15,-.55,1],[-1.2,-.85,-.5,-.2,-.7,-.8,.15,-.85,.7]],
[[-3,.25,-.9,-2.75,-.25,-1,-.38,.15,0],[-.8,0,-.12,-.8,0,-.35,.6,-.1,1],[-.25,0,-.3,-.35,-.05,-.5,.55,-.1,.9]]];
const BLOCK=[.25,.35,-1.25,-1.2,.62,-1.2,.2,.3,0],HURT=[-.1,.5,-.7,-.1,-.5,-.7,-.35,.2,0],DRAW=[-1.45,-.15,-2.2,-1.55,-.05,-.05,0,.6,0];
const mix=(a,b,k)=>{k=Math.max(0,Math.min(1,k));k=k*k*(3-2*k);return a.map((v,i)=>v+(b[i]-v)*k)};
const swingAt=(t,n,end)=>{const[w,s,f]=SWINGS[n];return t<.1?mix(STANCE,w,t/.1):t<.19?mix(w,s,(t-.1)/.09):t<.3?mix(s,f,(t-.19)/.11):mix(f,STANCE,(t-.3)/(end-.3))};
const trailMat=new THREE.MeshBasicMaterial({color:0xfff1c8,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
const pose0=pose;pose=(g,t,cd,max)=>{const U=g.userData,L=U.L;if(!L)return;if(!L.T)return pose0(g,t,cd,max);const now=performance.now(),l=U.last||(U.last=g.position.clone()),d=Math.hypot(g.position.x-l.x,g.position.z-l.z);l.copy(g.position);
const dt=Math.min(.1,(now-(U.at||now))/1000);U.at=now;U.ph=(U.ph||0)+d*3.6;U.m=(U.m||0)+((d>.003?1:0)-(U.m||0))*.25;const s=Math.sin(U.ph),A=U.m*(d>.06?.95:.65),since=max-cd,hero=max===.5;
const armed=U.armed&&(battle||g===me),bow=U.bow||(hero&&bowOn);let p=armed?STANCE.slice():[s*A*.8,.08,-.2,-s*A*.8,-.08,-.2,U.m*.08,s*A*.15,0],direct=false;
if(armed){p[0]+=s*A*.25;p[3]-=s*A*.2;p[7]+=s*A*.12;p[6]+=U.m*.1}
const guard=U.guard>now||(g===me&&keys.KeyB);
if(guard)p=BLOCK;else if(now-U.hurt<230)p=HURT;
else if(armed&&hero&&cd>0){p=bow?mix(DRAW,STANCE,(since-.25)/.25):swingAt(since,combo,max);direct=true}
else if(armed&&cd>0){if(bow&&cd<.8){p=DRAW}else if(since<.45){const k=g.id%2;p=since<.08?mix(SWINGS[k][0],SWINGS[k][1],since/.08):since<.2?mix(SWINGS[k][1],SWINGS[k][2],(since-.08)/.12):mix(SWINGS[k][2],STANCE,(since-.2)/.25);direct=true}else if(cd<.35&&!bow){p=mix(STANCE,SWINGS[g.id%2][0],(.35-cd)/.25);direct=true}}
const c=U.cur||(U.cur=p.slice()),k=direct?1:1-Math.exp(-dt*(guard?26:14));for(let i=0;i<9;i++)c[i]+=(p[i]-c[i])*k;
L.aR.rotation.set(c[0],0,c[1]);L.eR.rotation.x=c[2];L.aL.rotation.set(c[3],0,c[4]);L.eL.rotation.x=c[5];L.T.rotation.set(c[6]+Math.abs(s)*A*.04,c[7],0);L.T.position.y=.88+Math.sin(t*2+g.id)*.006;
if(L.shield){if(guard)L.shield.rotation.set(-(c[3]+c[5]+c[6]),-c[7],-c[4]);else L.shield.rotation.set(-(c[3]+c[5])*.45,0,0)}
const lunge=c[8],crouch=guard?1:0;L.lL.rotation.x=s*A-lunge*.55-crouch*.4;L.lR.rotation.x=-s*A+lunge*.4+crouch*.25;L.kL.rotation.x=Math.max(0,Math.cos(U.ph))*A*1.5+lunge*.45+crouch*.6;L.kR.rotation.x=Math.max(0,-Math.cos(U.ph))*A*1.5+crouch*.35;
g.position.y=Math.abs(Math.cos(U.ph))*.06*U.m-(crouch*.07+lunge*.04);
if(hero&&armed){if(!U.trail){const m=U.trail=new THREE.Mesh(new THREE.RingGeometry(.55,1.15,24,1,0,2.6),trailMat.clone());g.add(m)}const on=cd>0&&!bow&&since>.1&&since<.3,T=U.trail;T.material.opacity=on?.5*(1-(since-.1)/.2):0;T.visible=on;
if(on){T.position.set(0,1.15,.1);if(combo===1)T.rotation.set(-Math.PI/2,0,-2.8+since*3);else T.rotation.set(0,-Math.PI/2,-.5-since*2)}}};
const step1=step;step=dt=>{const B=battle;B.units.forEach(u=>{if(u.bow)u.g.userData.bow=true;u.was=u.hp});step1(dt);if(battle!==B)return;B.units.forEach(u=>{if(u.hp<u.was&&u.hp>0&&!u.fixed&&!(u===B.hero&&keys.KeyB))u.g.userData.hurt=performance.now()});
if(steed.visible){const L=B.hero.g.userData.L;L.lL.rotation.x=L.lR.rotation.x=-1.25;L.kL.rotation.x=L.kR.rotation.x=1.25;B.hero.g.position.y=.75}};
// منظور من عين الفارس: سيف وترس
const shield=new THREE.Group();cam.add(shield);{const a=cyl(.24,.24,.03,0x8e1b22,0,0,0,shield,20);a.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.06,10,8),0xc8ccd0,0,0,.03,shield)}shield.visible=false;
let gk=0;const look1=look;look=()=>{look1();const B=battle,first=mode===2,block=first&&!!keys.KeyB;gk+=((block?1:0)-gk)*.3;shield.visible=first&&gk>.05;shield.position.set(-.3+gk*.2,-.62+gk*.45,-.62);
if(first&&B){const t=.5-B.hero.cd,q=B.hero.cd>0?swingAt(t,combo,.5):STANCE;arm.rotation.set(-.35+(q[0]+.25)*.55,q[7]*.6,.25+q[1]*.8-.1);arm.position.set(.32+q[7]*.2-gk*.1,-.32-gk*.12,-.6-q[8]*.15)}};
// من فوق: البطل ظاهر ويمشي للمكان اللي تضغطه
const ring=new THREE.Mesh(new THREE.RingGeometry(.55,.72,28),new THREE.MeshBasicMaterial({color:0xE21B2D,side:THREE.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;scene.add(ring);
let target=null,down=null,last=performance.now();const rc=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);
el.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);el.addEventListener('pointerup',e=>{if(battle||mode||e.button||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const r=el.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);
if(rc.intersectObjects(soils)[0])return;const p=new THREE.Vector3();if(rc.ray.intersectPlane(floor,p))target=new THREE.Vector3(Math.max(-30,Math.min(30,p.x)),0,Math.max(-30,Math.min(30,p.z)))});
(function loop(now){const dt=menu.hidden?Math.min(((now||last)-last)/1000,.1):0;last=now||last;const up=!battle&&!mode;ring.visible=up;me.scale.setScalar(up?1.5:1);
if(up){if(target&&dt){const dx=target.x-me.position.x,dz=target.z-me.position.z,d=Math.hypot(dx,dz);if(d<.15)target=null;else{const v=Math.min(d,dt*6);me.position.x+=dx/d*v;me.position.z+=dz/d*v;me.rotation.y=myFace=Math.atan2(dx,dz)}}pose(me,now/1000||0,0,1);ring.position.set(me.position.x,.08,me.position.z)}else{target=null;if(!battle&&mode)me.position.y=steed.visible?.75:me.position.y}
requestAnimationFrame(loop)})()}
