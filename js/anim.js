// الحركات: مشي وركض بركب وأكواع، ثلاث ضربات، صد بالدرع، ترنّح وسقوط
{const soldier0=soldier;
soldier=(c,bow)=>{const g=soldier0(c,bow),L=g.userData.L;for(const[leg,knee]of[['lL','kL'],['lR','kR']]){const p=L[leg],k=L[knee]=new THREE.Group();k.position.y=-.34;p.add(k);
const low=p.children.filter(m=>m.isMesh&&m.position.y<-.45);p.children.filter(m=>m.isMesh&&!low.includes(m)).forEach(m=>{m.scale.y=.6;m.position.y=-.18});
const shin=cyl(.072,.062,.3,0x2e2923,0,-.15,0,k);low.forEach(m=>{m.position.y+=.34;k.add(m)})}return g};
{const n=soldier(0x6b5426,false);me.clear();me.userData.L=n.userData.L;while(n.children.length)me.add(n.children[0]);scene.remove(n)}drawArmy();
pose=(g,t,cd,max)=>{const L=g.userData.L;if(!L)return;const U=g.userData,l=U.last||(U.last=g.position.clone()),d=Math.hypot(g.position.x-l.x,g.position.z-l.z);l.copy(g.position);
U.ph=(U.ph||0)+d*3.6;U.m=(U.m||0)+((d>.003?1:0)-(U.m||0))*.25;const s=Math.sin(U.ph),run=d>.06?1.45:1,A=U.m*.65*run;
L.lL.rotation.x=s*A;L.lR.rotation.x=-s*A;if(L.kL){L.kL.rotation.x=Math.max(0,Math.cos(U.ph))*A*1.5;L.kR.rotation.x=Math.max(0,-Math.cos(U.ph))*A*1.5}
if(U.m>.2)g.position.y=Math.abs(Math.cos(U.ph))*.07*U.m;else if(g.position.y<.3)g.position.y=0;
const since=max-cd,idle=Math.sin(t*2+g.id)*.04;let aR=s*A*.7+idle,aL=-s*A*.7+idle,z=0;
if(cd>0&&since<.14){aR=-2.6+since*17;z=-.3}else if(cd>0&&since<.34){aR=-.25}else if(cd>0&&cd<.35){aR=-2.7;z=.25;L.lL.rotation.x-=.25}
if(U.guard>performance.now()){aL=-1.45;z=0}L.aR.rotation.set(aR,0,z);L.aL.rotation.set(aL,0,U.guard>performance.now()?-.55:0)};
// صد الأعداء وترنحهم وسقوطهم
let swinging=false;const swingA=swing;swing=()=>{swinging=true;swingA();swinging=false};
const hitA=hit;hit=(u,d)=>{const B=battle,H=B&&B.hero;
if(B&&u===H&&keys.KeyB){const h=H.g.position;let best=null,bd=1e9;B.units.forEach(v=>{if(v.side&&v.hp>0){const q=v.g.position.distanceTo(h);if(q<bd){bd=q;best=v}}});
const front=best&&((best.g.position.x-h.x)*Math.sin(B.face)+(best.g.position.z-h.z)*Math.cos(B.face))/(bd||1)>-.2;
if(!front){keys.KeyB=false;say('ضربة من الخلف! وجّه درعك للعدو.');hitA(u,d);keys.KeyB=true;u.fl=performance.now();return}}
if(swinging&&u.side&&!u.bow&&!u.fixed&&u.hp>0&&Math.random()<.22){u.g.userData.guard=performance.now()+550;d*=.2;snd('block')}
const before=u.hp;hitA(u,d);if(u.hp<before&&!(u===H&&keys.KeyB))u.fl=performance.now()};
const stepA=step;step=dt=>{const B=battle,h=B.hero.g.position,x=h.x,z=h.z;stepA(dt);if(keys.KeyB&&!steed.visible){h.x=x+(h.x-x)*.45;h.z=z+(h.z-z)*.45}
if(battle!==B)return;const now=performance.now();B.units.forEach(u=>{if(u.fixed)return;if(u.hp<=0){u.die=u.die||now;const k=Math.min(1,(now-u.die)/550);u.g.rotation.x=-Math.PI/2*k*k;u.g.position.y=.15*k}
else if(u!==B.hero&&now-u.fl<220)u.g.rotation.x=-.28*Math.sin((now-u.fl)/220*Math.PI)})};
// البطل
const turn=(b,axis,a)=>{const q=new THREE.Quaternion().setFromAxisAngle(axis,a),p=b.parent.getWorldQuaternion(new THREE.Quaternion());b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p));b.updateMatrixWorld(true)};
const UP=new THREE.Vector3(0,1,0),saved=new Map();let guard=0;const hero0=heroFrame;
const shield=new THREE.Group();cam.add(shield);{const a=cyl(.26,.26,.03,0x5e2620,0,0,0,shield,20);a.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.07,10,8),0x8a8f94,0,0,.03,shield)}shield.visible=false;
heroFrame=dt=>{if(!dt||!knight)return;const B=battle,cd=B?B.hero.cd:0,key=!!keys.KeyB,blocking=key&&!!(B||mode);
for(const[b,q]of saved)b.quaternion.copy(q);saved.clear();keys.KeyB=false;if(B)B.hero.cd=0;hero0(dt);keys.KeyB=key;if(B)B.hero.cd=cd;
guard+=((blocking?1:0)-guard)*Math.min(1,dt*18);shield.visible=mode===2&&guard>.05;shield.position.set(-.34+guard*.18,-.6+guard*.4,-.62);
const yaw=knight.root.rotation.y,fwd=knight.root,bone=k=>{const b=knight.bone(k);if(!saved.has(b))saved.set(b,b.quaternion.clone());return b};
const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw)),pitch=(k,a)=>turn(bone(k),right,a),spin=(k,a)=>turn(bone(k),UP,a);
if(guard>.02){pitch('Spine',.18*guard);pitch('LeftArm',-1.05*guard);spin('LeftArm',-.55*guard);spin('LeftForeArm',-1.25*guard)}
const t=.5-cd;if(B&&cd>0&&t<.45&&!blocking){const w=Math.min(1,t/.12),k=Math.max(0,Math.min(1,(t-.12)/.16)),out=1-Math.max(0,(t-.3)/.15);
if(combo===1){pitch('RightArm',-1.45*out);spin('RightArm',(-1.3*w+2.5*k)*out);spin('Spine',(-.5*w+1*k)*out)}
else if(combo===2){const a=(-2.8*w+2.5*k)*out;pitch('RightArm',a);pitch('LeftArm',a*.8);pitch('Spine',(-.3*w+.8*k)*out)}
else{pitch('RightArm',(-2.7*w+2.3*k)*out);spin('Spine',(-.35*w+.6*k)*out)}}
if(B&&performance.now()-B.hero.fl<220)pitch('Spine',-.3*Math.sin((performance.now()-B.hero.fl)/220*Math.PI))}}
