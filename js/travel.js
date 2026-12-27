// مودل الحصان (mirada, ro.me)
const mixers=[];
{const buf=Uint8Array.from(atob(window.HORSE_GLB),c=>c.charCodeAt(0)).buffer;
new THREE.GLTFLoader().parse(buf,'',g=>{const src=g.scene.getObjectByProperty('isMesh',true),m=new THREE.Mesh(src.geometry,new THREE.MeshStandardMaterial({color:src.geometry.attributes.color?0x6e625c:0x6b4730,vertexColors:!!src.geometry.attributes.color,flatShading:true,roughness:.85,morphTargets:true}));
m.updateMorphTargets();const s=new THREE.Box3().setFromBufferAttribute(src.geometry.attributes.position),k=2.1/(s.max.y-s.min.y);m.scale.setScalar(k);m.position.y=-s.min.y*k;m.castShadow=true;m.name='horse';
steed.clear();steed.add(m);const mx=new THREE.AnimationMixer(m),act=mx.clipAction(g.animations[0]);act.setDuration(1).play();mixers.push(mx)},e=>console.error(e))}

// التنقل السريع
const PLACES={'القلعة':[0,-6],'المزرعة':[0,6],'القرية':[-13,6],'المرعى':[14,-1],'السوق':[-9,3],'الثكنة':[9,3]};
function travel(x,z){goal.set(x,0,z);if(mode&&!battle){me.position.set(x,0,z);myFace=Math.atan2(-x,-z-2)}}
{const d=document.createElement('div');d.id='travel';for(const[n,p]of Object.entries(PLACES))d.appendChild(btn(n,()=>travel(p[0],p[1])));
const big=btn('تكبير الخريطة',()=>map.classList.toggle('big'));d.appendChild(big);view.appendChild(d)}
map.onclick=e=>{const r=map.getBoundingClientRect();travel((e.clientX-r.left)/r.width*64-32,(e.clientY-r.top)/r.height*64-32)};
addEventListener('keydown',e=>{if(!menu.hidden||battle)return;if(e.code==='KeyM')map.classList.toggle('big');if(!mode&&/^(Key[WASD]|Arrow)/.test(e.code)){e.preventDefault();keys[e.code]=true}});
// منظور من فوق: WASD تحرك الكاميرا. وأثناء المشي سرعة أعلى
const walk1=walk;walk=dt=>{const x=me.position.x,z=me.position.z;walk1(dt);me.position.x+=(me.position.x-x)*.6;me.position.z+=(me.position.z-z)*.6};
let prev=performance.now();const at0=new THREE.Vector3();
(function tick(now){const dt=Math.min(((now||prev)-prev)/1000,.1);prev=now||prev;
if(menu.hidden){if(!mode&&!battle&&world.hidden){const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),c=Math.cos(ang),n=Math.sin(ang);
goal.x=Math.max(-32,Math.min(32,goal.x+(s*c-f*n)*dt*16));goal.z=Math.max(-32,Math.min(32,goal.z+(-s*n-f*c)*dt*16))}
const moving=at0.distanceTo(steed.position)>.01;at0.copy(steed.position);mixers.forEach(m=>m.update(moving?dt:0))}
requestAnimationFrame(tick)})();
// خريطة الحملة: سفر أسرع، والضغط قرب مدينة يقصدها مباشرة
const ws0=worldStep;worldStep=dt=>ws0(dt*1.8);
const wc0=wc.onclick;wc.onclick=e=>{wc0(e);const t=TOWNS.find(t=>Math.hypot(t[1]-dest[0],t[2]-dest[1])<.035);if(t)dest=[t[1],t[2]]};
