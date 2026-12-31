// جولة الجودة: أشجار وعشب وأرض ومبانٍ بتفاصيل أغنى
{const hi=S.gfx!==2,T=THREE;
const rnd=(x,y,z)=>{const s=Math.sin(x*12.9+y*78.2+z*37.7)*43758.5;return s-Math.floor(s)-.5};
// دمج أشكال مع تشويه طبيعي وتدرج لوني من الأسفل للأعلى
const merge=(parts,jit,low,high)=>{const P=[],C=[];for(const[g,x,y,z]of parts){const n=g.index?g.toNonIndexed():g,a=n.attributes.position;for(let i=0;i<a.count;i++){const px=a.getX(i),py=a.getY(i),pz=a.getZ(i);P.push(px+x+rnd(px,py,pz)*jit,py+y+rnd(py,pz,px)*jit*.6,pz+z+rnd(pz,px,py)*jit)}}
let mn=1e9,mx=-1e9;for(let i=1;i<P.length;i+=3){mn=Math.min(mn,P[i]);mx=Math.max(mx,P[i])}for(let i=1;i<P.length;i+=3){const k=low+(high-low)*(P[i]-mn)/(mx-mn||1)+rnd(P[i-1],P[i],P[i+1])*.12;C.push(k,k,k)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();return g};
const cache={},pine=(r,h)=>cache['p'+r+h]??=merge([0,1,2,3].map(i=>[new T.ConeGeometry(r*(1.15-i*.2),h*.42,11,2),0,-h*.3+i*h*.21,0]),r*.28,.5,1.02),
leafy=r=>cache['l'+r]??=merge([[0,0,0,1],[.7,-.15,.2,.65],[-.65,0,-.2,.7],[.1,.6,-.1,.68],[-.1,-.1,.7,.6]].map(([x,y,z,s])=>[new T.IcosahedronGeometry(r*s,1),x*r,y*r,z*r]),r*.22,.5,1.0);
const seen=new WeakSet(),h={};const trees=()=>scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||seen.has(o)||!o.material.color)return;seen.add(o);const p=o.geometry.parameters;if(!p)return;o.material.color.getHSL(h);if(h.h<.18||h.h>.47||h.s<.15)return;
const type=o.geometry.type;let g;if(type==='ConeGeometry'&&p.height>=.8&&p.radius<2)g=pine(p.radius,p.height);else if(/Icosa|Dodeca/.test(type)&&p.radius>=.4&&p.radius<2)g=leafy(p.radius);else return;o.geometry=g;o.material=o.material.clone();o.material.vertexColors=true;o.material.flatShading=true;o.material.map=o.material.normalMap=null;o.material.roughness=1;o.material.needsUpdate=true});
if(hi){trees();setInterval(trees,2000)}
// عشب بشفرات متمايلة وأزهار
const time={value:0},blades=[];for(let i=0;i<9;i++){const a=i*2.4,r=.02+i*.022,x=Math.cos(a)*r,z=Math.sin(a)*r,hh=.22+(i%4)*.06;blades.push(x-.025,0,z,x+.025,0,z,x+Math.cos(a)*.07,hh,z+Math.sin(a)*.07)}
const tuft=new T.BufferGeometry();tuft.setAttribute('position',new T.Float32BufferAttribute(blades,3));tuft.computeVertexNormals();const na=tuft.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,0,1,0);
const gm=new T.MeshStandardMaterial({color:0x7d9a46,side:T.DoubleSide,roughness:1});gm.onBeforeCompile=s=>{s.uniforms.time=time;s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(time*1.8+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*position.y*.22;')};
scene.children.forEach(o=>{if(o.isInstancedMesh&&o.geometry.type==='ConeGeometry'){o.geometry=tuft;o.material=gm}});
const scatter=(geo,m,n,y)=>{const im=new T.InstancedMesh(geo,m,n),d=new T.Object3D();for(let i=0;i<n;i++){let x,z;do{x=Math.random()*80-40;z=Math.random()*80-40}while((x<-17&&x>-27)||(Math.abs(x)<9&&z>-18&&z<12)||Math.abs(z-6.5)<1.2);d.position.set(x,y,z);d.rotation.y=Math.random()*6;d.scale.setScalar(.6+Math.random()*.8);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.receiveShadow=true;scene.add(im)};
if(hi){scatter(tuft,gm,2600,0);for(const c of[0xf2e9c8,0xe7b83a,0xb0506a])scatter(new T.OctahedronGeometry(.055),new T.MeshStandardMaterial({color:c,roughness:.7}),110,.16)}
// أرض ببقع طبيعية بدل اللون الواحد
const cv=document.createElement('canvas');cv.width=cv.height=1024;const c=cv.getContext('2d');c.fillStyle='#e4e4d8';c.fillRect(0,0,1024,1024);
for(let i=0;i<700;i++){const x=Math.random()*1024,y=Math.random()*1024,r=20+Math.random()*90,col=['255,255,225','170,190,150','215,190,140'][i%3];for(const dx of[-1024,0,1024])for(const dy of[-1024,0,1024]){const gr=c.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);gr.addColorStop(0,`rgba(${col},.35)`);gr.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gr;c.fillRect(x+dx-r,y+dy-r,2*r,2*r)}}
for(let i=0;i<30000;i++){c.fillStyle=Math.random()<.5?'rgba(60,80,30,.18)':'rgba(255,250,200,.22)';c.fillRect(Math.random()*1024,Math.random()*1024,2,3)}
const gt=new T.CanvasTexture(cv);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(9,9);gt.anisotropy=8;
setTimeout(()=>scene.traverse(o=>{if(o.isMesh&&o.material.vertexColors&&(o.geometry.computeBoundingBox(),o.geometry.boundingBox.getSize(new T.Vector3()).x>200)){o.material.map=gt;o.material.normalMap=null;o.material.needsUpdate=true}}),2500);
// مباني البلدة: أساس حجري، جدران بأخشاب ظاهرة، سقف جملوني، نوافذ مضيئة ومدخنة
const roof=(w,d,ht,col,y,p)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(0,ht);s.lineTo(w/2,0);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,col,0,y,0,p)};
window.house=(g,col,type)=>{const church=type==='church',W=church?1.7:2.1,D=church?2.3:1.6,beam=0x3f2a1a;
box(W+.15,.3,D+.15,0x8d877b,0,.15,0,g);box(W,1.1,D,0xdccfae,0,.85,0,g);
for(const x of[-W/2,0,W/2])for(const z of[-D/2,D/2])box(.1,1.15,.1,beam,x,.85,z,g);for(const z of[-D/2,D/2]){box(W+.1,.09,.09,beam,0,1.4,z,g);for(const s of[-1,1]){const b=box(.07,1.05,.06,beam,s*W/4,.85,z,g);b.rotation.z=s*.55}}
roof(W+.45,D+.3,.95,col,1.4,g);box(.42,.7,.06,0x4a2c18,0,.65,D/2+.02,g);
for(const x of[-W*.32,W*.32]){const w=box(.3,.3,.05,0xffd98a,x,.95,D/2+.03,g);w.material.emissive.setHex(0x8a5a18);box(.36,.05,.08,beam,x,.77,D/2+.03,g)}
box(.26,.85,.26,0x80766a,W*.28,2,-D*.2,g);
if(church){box(.8,2.6,.8,0xd8d0c0,0,1.3,-D/2,g);const t=cyl(0,.65,1.1,col,0,3.15,-D/2,g);t.rotation.y=.79;box(.08,.55,.08,0xffd24a,0,3.95,-D/2,g);box(.3,.08,.08,0xffd24a,0,4,-D/2,g)}else{for(const[x,z]of[[1.35,.5],[1.35,0]])cyl(.2,.2,.45,0x7a5230,x,.22,z,g);box(.4,.35,.4,0x9a7a48,-1.35,.18,.55,g)}};
drawBuildings();
const clock=t=>{requestAnimationFrame(clock);time.value=t/1000};requestAnimationFrame(clock);
// تظليل الحواف
const v=document.createElement('div');v.id='vignette';view.appendChild(v)}
