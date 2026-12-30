// قائمة المملكة، المواطنون الناقلون، وتحسين الرسوم
{const dock=$('dock'),tg=btn('☰ المملكة',()=>dock.classList.toggle('open'));tg.id='dockbtn';view.appendChild(tg);
dock.addEventListener('click',e=>{if(e.target.closest('button'))dock.classList.remove('open')});
setInterval(()=>{const p=$('panel'),h=p.offsetHeight?innerHeight-p.getBoundingClientRect().top:0;tg.style.bottom=h+8+'px';dock.style.bottom=h+56+'px';tg.style.visibility=menu.hidden?'':'hidden'},200);
const img=document.createElement('img');img.src='assets/logo.webp';img.className='brand';img.alt='فارس المملكة';(menu.querySelector('h1')||menu.firstElementChild).before(img);
// ناقلو الموارد: من البيت إلى العمل، ثم بالحمولة إلى المخزن
const P=new THREE.Group();scene.add(P);let list=[],key='';
const LOAD={lumber:0x7a5230,quarry:0xb5b1a6,miner:0x8a4a30,charcoal:0x222222,fisher:0x6fa8c8,hunter:0x9a3a2a,farm:0xd9b23c,orchard:0x8a2a4a,miller:0xf2eee0,baker:0xc98a4a,clay:0xa0603a};
const man=c=>{const g=new THREE.Group();cyl(.17,.22,.55,c,0,.62,0,g);box(.24,.24,.24,0xc99a74,0,1.05,0,g);cyl(0,.22,.16,0x4a3522,0,1.24,0,g);g.userData.legs=[-.09,.09].map(x=>box(.12,.38,.14,0x2e2620,x,.19,0,g));g.userData.load=box(.36,.28,.3,0x7a5230,0,.95,-.28,g);P.add(g);return g};
const build=()=>{P.clear();list=[];const store=S.hamlet.find(b=>b.done&&b.t==='stockpile')||{x:0,z:-4};for(const b of S.hamlet){for(let i=0;i<Math.min(b.w||0,3)&&list.length<36;i++){const home=S.hamlet.find(h=>(b.fam||[]).includes(h.id))||{x:0,z:-4};list.push({g:man([0x6b5a44,0x4a5a4a,0x7a4a3a][i]),pts:[home,b,store],job:b.job,seg:0,t:i*.33})}}};
let last=performance.now();const tick=now=>{requestAnimationFrame(tick);const dt=Math.min(.1,(now-last)/1000);last=now;P.visible=!battle;if(battle||!menu.hidden)return;
for(const w of list){const a=w.pts[w.seg],b=w.pts[(w.seg+1)%3],d=Math.hypot(b.x-a.x,b.z-a.z)||1;w.t+=dt*1.6/d;if(w.t>=1){w.t=0;w.seg=(w.seg+1)%3}const g=w.g,sw=Math.sin(now/110+w.pts[1].x)*.5;g.position.set(a.x+(b.x-a.x)*w.t,Math.abs(sw)*.06,a.z+(b.z-a.z)*w.t);g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);g.userData.legs[0].rotation.x=sw;g.userData.legs[1].rotation.x=-sw;g.userData.load.visible=w.seg===1;g.userData.load.material.color.setHex(LOAD[w.job]||0x8a6a40)}};requestAnimationFrame(tick);
setInterval(()=>{const k=JSON.stringify(S.hamlet.map(b=>[b.x,b.z,b.w,b.fam]));if(k!==key){key=k;build()}},800);
// الرسوم: ألوان طبيعية، أرض بحبيبات، ظلال أدق، عشب وحصى
const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.fillStyle='#e8e8e8';c.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=170+Math.random()*85|0;c.fillStyle=`rgb(${v},${v},${v-12})`;c.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2)}
const tex=new THREE.CanvasTexture(cv);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(24,24);
const hsl={},done=new WeakSet();const tone=()=>scene.traverse(o=>{if(o.isDirectionalLight&&o.shadow.mapSize.x<2048){o.shadow.mapSize.set(2048,2048);o.shadow.bias=-.0004;if(o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}o.color.setHex(0xffe2b8);o.intensity*=1.25}
if(!o.isMesh||!o.material||!o.material.color)return;const m=o.material;if(!done.has(m)){done.add(m);m.color.getHSL(hsl);m.color.setHSL(hsl.h,hsl.s*.68,hsl.l*.94)}
if(!m.map&&!o.isInstancedMesh){o.geometry.computeBoundingBox();const s=o.geometry.boundingBox.getSize(new THREE.Vector3()).toArray().sort((a,b)=>b-a);if(s[1]>50&&s[2]<2&&m.color.g>m.color.b){m.map=tex;m.needsUpdate=true}}});tone();setInterval(tone,1500);
const scatter=(geo,col,n,h)=>{const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:col,roughness:1}),n),o=new THREE.Object3D();for(let i=0;i<n;i++){let x,z;do{x=Math.random()*70-35;z=Math.random()*70-35}while((x<-17&&x>-27)||(Math.abs(x)<9&&z>-18&&z<12));o.position.set(x,h,z);o.rotation.y=Math.random()*6;o.scale.setScalar(.6+Math.random());o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.receiveShadow=true;scene.add(im)};
if(S.gfx!==0||innerWidth>700){scatter(new THREE.ConeGeometry(.08,.32,4),0x5f7238,1600,.15);scatter(new THREE.DodecahedronGeometry(.13),0x7d7a70,140,.06)}}
setInterval(()=>{const d=$('dbar');if(d&&menu.hidden)d.style.visibility=$('dock').classList.contains('open')?'hidden':''},60);
