// رسوم محسّنة: أرض متنوعة، عشب يتحرك، ماء، جبال، شمس وقمر، ظلال أدق
{const rnd=(a,b)=>a+Math.random()*(b-a);
const canvasTex=(size,draw,rep)=>{const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,ren.capabilities&&ren.capabilities.getMaxAnisotropy?ren.capabilities.getMaxAnisotropy():4);if(rep)t.repeat.set(rep,rep);return t};
// الأرض
const grassTex=canvasTex(512,(x,n)=>{x.fillStyle='#6d7c3c';x.fillRect(0,0,n,n);for(let i=0;i<14000;i++){x.strokeStyle=['#66763a','#8f9c55','#a39a5c','#5c6c34','#96a35e'][i%5];const a=Math.random()*n,b=Math.random()*n;x.lineWidth=1.4;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd(-3,3),b-rnd(3,9));x.stroke()}},18);
const pg=new THREE.PlaneGeometry(140,140,90,90),P=pg.attributes.position,col=new Float32Array(P.count*3),noise=(x,y)=>Math.sin(x*.13+1.7)*Math.cos(y*.17)+Math.sin((x+y)*.071)+.6*Math.sin(x*.41-y*.33);
const tones=[new THREE.Color(0xffffff),new THREE.Color(0xc9b98c),new THREE.Color(0xa9c18a)],tc=new THREE.Color();
for(let i=0;i<P.count;i++){const k=noise(P.getX(i),P.getY(i))/2.6;tc.copy(tones[0]).lerp(tones[k>0?1:2],Math.min(1,Math.abs(k)*1.3));col.set([tc.r,tc.g,tc.b],i*3)}
pg.setAttribute('color',new THREE.BufferAttribute(col,3));ground.geometry=pg;ground.material.map=grassTex;ground.material.vertexColors=true;ground.material.needsUpdate=true;
// الطرق والحقول
const cobble=canvasTex(256,(x,n)=>{x.fillStyle='#b8a57c';x.fillRect(0,0,n,n);for(let i=0;i<260;i++){x.fillStyle=['#cdbd96','#a8946c','#d8caa4','#9a865f'][i%4];x.beginPath();x.ellipse(Math.random()*n,Math.random()*n,rnd(5,14),rnd(4,10),rnd(0,3),0,7);x.fill()}});
scene.children.filter(m=>m.isMesh&&m.material.color&&m.material.color.getHex()===0xa08a62).forEach(m=>{const p=m.geometry.parameters,t=cobble.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,p.width/3),Math.max(1,p.depth/3));m.material=new THREE.MeshStandardMaterial({map:t,roughness:1});m.receiveShadow=true});
const furrow=canvasTex(128,(x,n)=>{x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<n;i+=16){x.fillStyle='#8a8a8a';x.fillRect(0,i,n,6);x.fillStyle='#e8e8e8';x.fillRect(0,i+6,n,3)}for(let i=0;i<900;i++){x.fillStyle=`rgba(0,0,0,${rnd(.05,.25)})`;x.fillRect(Math.random()*n,Math.random()*n,3,3)}});
soils.forEach(m=>{m.material.map=furrow;m.material.needsUpdate=true});
// عشب يتمايل مع الريح
scene.remove(tuft);const wind={value:0},blade=new THREE.BufferGeometry(),V=[],N=[];for(let i=0;i<5;i++){const a=i*1.26,cx=Math.cos(a)*.08,cz=Math.sin(a)*.08,w=.022,h=rnd(.16,.3),lx=Math.cos(a)*.07,lz=Math.sin(a)*.07;V.push(cx-w,0,cz,cx+w,0,cz,cx+lx,h,cz+lz);N.push(0,1,0,0,1,0,0,1,0)}
blade.setAttribute('position',new THREE.Float32BufferAttribute(V,3));blade.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
const gm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,side:THREE.DoubleSide});gm.onBeforeCompile=s=>{s.uniforms.wind=wind;s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*.6+instanceMatrix[3].z*.4;transformed.x+=sin(wind*1.8+ph)*position.y*.35;transformed.z+=cos(wind*1.3+ph)*position.y*.2;')};
const blocked=(x,z)=>(x>-7.6&&x<7.6&&z>-16&&z<4.6)||Math.abs(z-5.2)<1.1||(x>-25&&x<-19)||Math.hypot(x+14,z-23)<5.5||(x>7&&x<12.5&&z>-2&&z<4.5);
const N2=9000,grass=new THREE.InstancedMesh(blade,gm,N2),O=new THREE.Object3D(),gc=[0x5f7a2a,0x738c38,0x848434,0x506c28];let placed=0;
while(placed<N2){const far=placed>N2*.65,x=rnd(far?-40:-24,far?40:26),z=rnd(far?-40:-22,far?40:28);if(blocked(x,z))continue;O.position.set(x,0,z);O.rotation.y=rnd(0,6.3);O.scale.setScalar(rnd(.6,1.35));O.updateMatrix();grass.setMatrixAt(placed,O.matrix);grass.setColorAt(placed,tc.set(gc[placed%4]));placed++}
grass.receiveShadow=true;scene.add(grass);
// الماء
const sky2={value:scene.background},water=new THREE.ShaderMaterial({uniforms:{t:wind,sky:sky2},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:'uniform float t;uniform vec3 sky;varying vec3 w;void main(){float a=sin(w.x*2.3+t*1.7)+sin(w.z*1.6-t*1.2)+sin((w.x+w.z)*3.7+t*2.3);vec3 v=normalize(cameraPosition-w);float f=pow(1.-clamp(v.y,0.,1.),2.);vec3 c=mix(vec3(.07,.22,.28),vec3(.13,.36,.40),.5+a*.17);c=mix(c,sky,.25+f*.55);c+=vec3(.55)*smoothstep(2.1,2.9,a)*(sky.g+.2);gl_FragColor=vec4(c,1.);}'});
scene.children.filter(m=>m.isMesh&&m.material.color&&(m.material.color.getHex()===0x4a86ad)).forEach(m=>{m.material=water;m.position.y=.04;m.receiveShadow=false});
scene.traverse(m=>{if(m.isMesh&&m.material.color&&m.material.color.getHex()===0x4a7a96)m.material=water});
for(const x of[-24.7,-19.3])box(.6,.14,90,0x8d8060,x,.04,0);
for(let i=0;i<110;i++){const z=rnd(-40,40),x=i%2?rnd(-19.5,-18.9):rnd(-25.2,-24.6);const r=add(new THREE.DodecahedronGeometry(rnd(.1,.3),0),0x80796a,x,.08,z);r.scale.y=.6}
// جبال بعيدة بقمم ثلجية
scene.children.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.radius===10).forEach(m=>m.visible=false);
const rockM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true});
for(let i=0;i<26;i++){const a=i/26*6.283+rnd(-.08,.08),R=rnd(62,74),h=rnd(11,24),g=new THREE.ConeGeometry(rnd(12,19),h,11,6).toNonIndexed(),p=g.attributes.position,c=new Float32Array(p.count*3),seen={};
for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j),id=[x,y,z].map(v=>v.toFixed(1)).join();const d=seen[id]||(seen[id]=y>h*.49?[0,0,0]:[rnd(-1.6,1.6),rnd(-.9,.9),rnd(-1.6,1.6)]);p.setXYZ(j,x+d[0],y+d[1],z+d[2]);const u=(y+h/2)/h;tc.set(u>.72?0xe9edf0:u>.45?0x767a78:0x56663c);c.set([tc.r,tc.g,tc.b],j*3)}
g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();const m=new THREE.Mesh(g,rockM);m.position.set(Math.cos(a)*R,h/2-2,Math.sin(a)*R);scene.add(m)}
// الشمس والقمر والإضاءة
const glow=(inner,outer)=>{const t=canvasTex(128,x=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,inner);g.addColorStop(.22,inner);g.addColorStop(.3,outer);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));scene.add(s);return s};
const sunS=glow('rgba(255,246,214,1)','rgba(255,214,130,.45)'),moon=glow('rgba(226,234,255,1)','rgba(150,170,230,.2)');sunS.scale.set(34,34,1);moon.scale.set(16,16,1);sunS.position.set(-60,48,-105);moon.position.set(70,52,-95);
scene.children.filter(o=>o.isHemisphereLight).forEach(h=>{h.color.set(0xcfe0ff);h.groundColor.set(0x6a5a38);h.intensity=.55});
scene.add(sun.target);sun.shadow.camera.left=sun.shadow.camera.bottom=-28;sun.shadow.camera.right=sun.shadow.camera.top=28;sun.shadow.camera.updateProjectionMatrix();sun.shadow.radius=3;sun.shadow.normalBias=.04;sun.color.set(0xffdfae);
const sky1=sky;sky=t=>{sky1(t);const day=Math.max(0,Math.min(1,(sun.intensity-.65)*2.2));sunS.material.opacity=day;moon.material.opacity=1-day;sun.intensity*=.95};
let quality=-1;(function loop(now){wind.value=(now||0)/1000;const f=battle?battle.hero.g.position:goal;sun.target.position.set(f.x,0,f.z);sun.position.set(f.x+17,24,f.z+11);
if(S.gfx!==quality){quality=S.gfx;grass.count=quality===2?0:quality===1?4000:N2;ren.domElement.style.filter=quality===2?'':'saturate(1.12) contrast(1.05)'}
grass.material.color.copy(ground.material.color);requestAnimationFrame(loop)})()}
