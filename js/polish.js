// الشخصيات: أشكال مدورة وأطراف متحركة
soldier=function(c,bow){const g=new THREE.Group(),steel=0x777b7f,leather=0x3b2a1c,skin=0xa87458,L={};
const pivot=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p};
for(const[k,x]of[['lL',-.12],['lR',.12]]){const p=L[k]=pivot(x,.72);cyl(.085,.065,.6,0x2e2923,0,-.3,0,p);cyl(.075,.09,.22,leather,0,-.6,0,p);box(.14,.08,.24,leather,0,-.69,.05,p)}
cyl(.2,.17,.6,steel,0,1.02,0,g,12);cyl(.21,.25,.55,c,0,.9,0,g,12);cyl(.215,.215,.07,leather,0,.86,0,g,12);
for(const x of[-.24,.24])add(new THREE.SphereGeometry(.075,10,8),steel,x,1.28,0,g);
for(const[k,x]of[['aL',-.29],['aR',.29]]){const p=L[k]=pivot(x,1.27);cyl(.065,.05,.5,steel,0,-.25,0,p);add(new THREE.SphereGeometry(.055,8,6),skin,0,-.53,0,p)}
add(new THREE.SphereGeometry(.115,14,12),skin,0,1.48,0,g);add(new THREE.SphereGeometry(.132,14,8,0,6.29,0,1.5),steel,0,1.51,0,g);box(.03,.13,.03,steel,0,1.47,.14,g);
if(bow){const t=add(new THREE.TorusGeometry(.45,.022,6,18,Math.PI),leather,0,-.52,.1,L.aL);t.rotation.set(0,Math.PI/2,-Math.PI/2)}
else{box(.045,.85,.015,0xc2c6ca,0,-.53,.5,L.aR).rotation.x=Math.PI/2;box(.2,.04,.05,leather,0,-.53,.09,L.aR);const d=cyl(.28,.28,.05,c,-.04,-.35,.12,L.aL,18);d.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.07,8,6),steel,-.04,-.35,.16,L.aL)}
g.userData.L=L;scene.add(g);return g};
{const n=soldier(0x6b5426,false);me.clear();me.userData.L=n.userData.L;while(n.children.length)me.add(n.children[0]);scene.remove(n)}drawArmy();
function pose(g,t,cd,max){const L=g.userData.L;if(!L)return;const l=g.userData.last||(g.userData.last=g.position.clone()),m=Math.hypot(g.position.x-l.x,g.position.z-l.z)>.004;l.copy(g.position);
const s=m?Math.sin(t*9+g.id)*.6:0;L.lL.rotation.x=s;L.lR.rotation.x=-s;L.aL.rotation.x=-s*.5;const a=max-cd;
L.aR.rotation.x=cd>0&&a<.3?-2.2+a*8:cd>0&&cd<.35?-2.4:s*.5}

// التحكم: ماوس حر، مشي جانبي، ركض، لياقة
const locked=()=>document.pointerLockElement===el;let pitch=0,stam=100,blockAt=0,combo=0,lastSwing=0;
el.addEventListener('contextmenu',e=>e.preventDefault());
el.addEventListener('mousedown',e=>{if(!(battle||mode))return;if(!locked()){if(el.requestPointerLock)el.requestPointerLock();return}if(e.button===0&&battle)swing();if(e.button===2){keys.KeyB=true;blockAt=performance.now()}});
addEventListener('mouseup',e=>{if(e.button===2)keys.KeyB=false});
addEventListener('mousemove',e=>{if(!locked())return;const d=e.movementX*.0025;if(battle)battle.face-=d;else myFace-=d;pitch=Math.max(-.5,Math.min(.4,pitch-e.movementY*.002))});
addEventListener('keydown',e=>{if(e.code==='KeyB'&&!e.repeat)blockAt=performance.now()});
const up0=el.onpointerup,move0=el.onpointermove;
el.onpointerup=e=>{if(locked())pts.delete(e.pointerId);else up0(e)};el.onpointermove=e=>{if(!locked())move0(e)};
function free(run,obj,face,dt){const a=keys.KeyA,d=keys.KeyD,lk=locked();if(lk)keys.KeyA=keys.KeyD=false;run(dt);if(lk){keys.KeyA=a;keys.KeyD=d}
const fw=keys.KeyW||keys.ArrowUp,side=lk?(a?1:0)-(d?1:0):0,sprint=(keys.ShiftLeft||keys.ShiftRight)&&fw&&stam>1&&!keys.KeyB,f=face(),p=obj.position;
p.x+=(Math.cos(f)*side*3.8+(sprint?Math.sin(f)*4:0))*dt;p.z+=(-Math.sin(f)*side*3.8+(sprint?Math.cos(f)*4:0))*dt;
stam=Math.max(0,Math.min(100,stam+dt*(sprint?-22:keys.KeyB?-8:18)))}
const step0=step,walk0=walk,swing0=swing,hit0=hit,look0=look;
walk=dt=>{free(walk0,me,()=>myFace,dt);pose(me,performance.now()/1000,0,1)};
step=dt=>{const B=battle;free(step0,B.hero.g,()=>B.face,dt);if(battle!==B)return;const t=performance.now()/1000;
B.units.forEach(u=>{if(u.hp<=0||u.fixed)return;u.g.rotation.x=0;pose(u.g,t,u.cd,u===B.hero?.5:u.bow?1.8:1)})};
swing=()=>{const B=battle;if(!B||B.hero.cd>0||keys.KeyB)return;if(stam<12)return say('تعبت، انتظر لحظة.');stam-=12;const now=performance.now();combo=now-lastSwing<900?(combo+1)%3:0;lastSwing=now;
const before=B.units.map(u=>u.hp);swing0();const h=B.hero.g.position;B.units.forEach((u,i)=>{if(u.side&&!u.fixed&&u.hp<before[i]){const p=u.g.position,dx=p.x-h.x,dz=p.z-h.z,l=Math.hypot(dx,dz)||1,k=combo===2?.9:.3;if(combo===2&&u.hp>0)hit(u,18);p.x+=dx/l*k;p.z+=dz/l*k;u.cd=Math.max(u.cd,combo===2?1:.55)}})};
hit=(u,d)=>{const B=battle;if(B&&u===B.hero&&keys.KeyB&&performance.now()-blockAt<300){say('صدّ مثالي!');snd(900,.15);B.units.forEach(v=>{if(v.side&&!v.fixed&&v.g.position.distanceTo(u.g.position)<2)v.cd=1.6});return}hit0(u,d)};
look=()=>{look0();cam.rotateX(pitch)};

// الرسوم: خامات حجر وخشب وقش، وسماء متدرجة
function texture(draw){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ddd';x.fillRect(0,0,128,128);
for(let i=0;i<2500;i++){x.fillStyle=`rgba(0,0,0,${Math.random()*.18})`;x.fillRect(Math.random()*128,Math.random()*128,3,3)}draw(x);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const stone=texture(x=>{x.fillStyle='#555';for(let r=0;r<8;r++){x.fillRect(0,r*16,128,2);for(let k=0;k<5;k++)x.fillRect(k*32+(r%2)*16,r*16,2,16)}});
const wood=texture(x=>{for(let i=0;i<128;i+=16){x.fillStyle='#4a4a4a';x.fillRect(i,0,2,128);x.fillStyle='rgba(0,0,0,.2)';for(let k=3;k<14;k+=4)x.fillRect(i+k,0,1,128)}});
const thatch=texture(x=>{x.strokeStyle='rgba(0,0,0,.35)';for(let i=0;i<500;i++){const a=Math.random()*128,b=Math.random()*128;x.beginPath();x.moveTo(a,b);x.lineTo(a+2,b+12);x.stroke()}});
const SKIN=[[stone,[0xa8a293,0xb7b1a2,0x9d9788,0x8f8a7e,0x8d887c,0xcfc7b4,0x77726a,0x827d72,0x5d574e]],[wood,[0x5a3b22,0x4a3020,0x8a5a32,0x6b4a2c,0x3a2a1c,0x4a3220,0x2e2016,0x7a5632]],[thatch,[0x7d3f2a,0x4a3326,0x5e2620,0xd8c49a,0x9c8663,0x8a6a48]]];
function dress(o){o.traverse(m=>{if(!m.isMesh||!m.material.color||m.material.map)return;const s=SKIN.find(s=>s[1].includes(m.material.color.getHex()));if(s){m.material.map=s[0];m.material.needsUpdate=true}})}
dress(scene);const db0=drawBuildings,dw0=drawWalls;drawBuildings=()=>{db0();dress(built)};drawWalls=()=>{dw0();dress(walls)};
const dome=new THREE.Mesh(new THREE.SphereGeometry(150,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{h:{value:scene.background}},
vertexShader:'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 h;varying float y;void main(){gl_FragColor=vec4(mix(h,h*vec3(.35,.45,.7),smoothstep(0.,.55,y)),1.);}'}));scene.add(dome);
{const d=document.createElement('div');d.id='bars';d.innerHTML='<i></i><i></i><b>+</b>';view.appendChild(d);const[hp,st]=d.querySelectorAll('i');
setInterval(()=>{d.hidden=!battle;if(battle){hp.style.width=Math.max(0,battle.hero.hp/battle.hero.max*220)+'px';st.style.width=stam*2.2+'px'}},100)}
$('menu').querySelector('p:last-of-type').textContent='اضغط على المشهد لتفعيل الماوس. زر أيسر: ضرب (الضربة الثالثة أقوى). زر أيمن: صد، ووقّته قبل ضربة العدو لصد مثالي. WASD: حركة. Shift: ركض. Q: سيف أو قوس. F: أوامر الجيش. 1-3: المهارات. H: الحصان. V: المنظور. Esc: تحرير الماوس.';
