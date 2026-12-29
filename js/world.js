const scene=new THREE.Scene();scene.background=new THREE.Color(0x8f9aa0);scene.fog=new THREE.Fog(0x8f9aa0,30,85);
const cam=new THREE.PerspectiveCamera(50,1,.1,200),ren=new THREE.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));view.prepend(ren.domElement);
scene.add(new THREE.HemisphereLight(0xfff4d6,0x3a472c,.6));
const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(10,20,8);scene.add(sun);
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;
sun.position.set(18,22,10);sun.color.set(0xffe2b0);sun.intensity=1.1;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32});sun.shadow.bias=-.0005;
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
function add(geo,c,x,y,z,parent=scene){const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
const cyl=(a,b,h,c,x,y,z,p,s=10)=>add(new THREE.CylinderGeometry(a,b,h,s),c,x,y,z,p);
const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d');cx.fillStyle='#525c36';cx.fillRect(0,0,256,256);
for(let i=0;i<5000;i++){cx.fillStyle=['#434d2b','#606a3e','#6e6244','#4b5631'][i%4];cx.fillRect(Math.random()*256,Math.random()*256,2,3)}
const tex=new THREE.CanvasTexture(cv);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(14,14);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(140,140),new THREE.MeshStandardMaterial({map:tex,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const tuft=new THREE.InstancedMesh(new THREE.ConeGeometry(.03,.14,3),new THREE.MeshStandardMaterial({color:0x636c3c}),2500),dm=new THREE.Object3D();
for(let i=0;i<2500;i++){dm.position.set(Math.random()*56-28,.06,Math.random()*56-28);if(Math.abs(dm.position.x)<6&&Math.abs(dm.position.z)<5)dm.position.z+=10;dm.rotation.y=i;dm.updateMatrix();tuft.setMatrixAt(i,dm.matrix)}scene.add(tuft);
for(let i=0;i<16;i++){const a=i*.393,h=add(new THREE.SphereGeometry(10,9,6),i%2?0x4f6638:0x6b7048,Math.cos(a)*48,-3,Math.sin(a)*48);h.scale.y=.6+(i%3)*.3}
// القلعة
const castle=new THREE.Group();scene.add(castle);
box(6,3,4,0xa8a293,0,1.5,-11,castle);box(1.4,2,.2,0x4a3020,0,1,-8.95,castle);
for(const x of[-3.5,3.5])for(const z of[-13,-9]){cyl(1,1.1,4.5,0xb7b1a2,x,2.25,z,castle);cyl(0,1.4,1.8,0x5e2620,x,5.4,z,castle)}
for(let x=-2.7;x<3;x+=.9)for(const z of[-12.85,-9.15])box(.45,.45,.3,0x8f8a7e,x,3.2,z,castle);box(.1,2,.1,0x33251a,0,4,-11);box(1.2,.7,.05,0x5e2620,.6,4.6,-11);
// السوق والثكنة
for(const x of[-10.5,-7.5])for(const z of[-1,1])box(.15,2,.15,0x5a3b22,x,1,z);
box(3.8,.2,2.8,0x6e3a2e,-9,2.1,0);box(3,.9,1,0x8a5a32,-9,.45,0);
for(let i=0;i<6;i++)add(new THREE.SphereGeometry(.22),[0xe0b83a,0xe0701f,0x6b2f7a][i%3],-10.2+i*.48,1.1,0);
box(3.5,2,3,0x8a6a48,9,1,0);const roof=cyl(0,2.9,1.6,0x4a5566,9,2.8,0,scene,4);roof.rotation.y=Math.PI/4;
// معسكر العدو
for(const x of[-4,0,4])cyl(0,1.5,2,0x3b2b33,x,1,17,scene,6);
for(let i=0;i<60;i++){const a=i*2.4,r=21+(i%7)*1.7,x=Math.cos(a)*r,z=Math.sin(a)*r;cyl(.2,.25,1,0x5a3b22,x,.5,z);cyl(0,1.1,2.4,0x2f5a2c,x,2.1,z,scene,7)}
const walls=new THREE.Group();scene.add(walls);
function drawWalls(){walls.clear();const h=.4+S.wall*.35;for(const x of[-7,7])box(.6,h,10,0x9d9788,x,h/2,-10,walls);box(14.6,h,.6,0x9d9788,0,h/2,-15,walls)}
// الحقول
const soils=[],plants=[];
S.plots.forEach((p,i)=>{const x=(i%4-1.5)*2.6,z=(Math.floor(i/4)-1)*2.6;const s=box(2.3,.2,2.3,0x6b4527,x,.1,z);s.userData.i=i;soils.push(s);const g=new THREE.Group();g.position.set(x,.2,z);scene.add(g);plants.push(g)});
function drawPlot(i){const p=S.plots[i],g=plants[i];soils[i].material.color.set(p.open?0x5a3820:0x4f5a34);g.clear();g.userData.c=p.crop;if(!p.crop)return;
for(let a=0;a<9;a++){const u=new THREE.Group();u.position.set((a%3-1)*.65,0,(Math.floor(a/3)-1)*.65);g.add(u);cyl(.05,.07,.6,0x4f8a32,0,.3,0,u,5);add(new THREE.SphereGeometry(.18,6,5),CROPS[p.crop].c,0,.65,0,u)}}
function soldier(c,bow){const g=new THREE.Group(),steel=0x6e7276,leather=0x3b2c1f,skin=0xb08062;
for(const x of[-.12,.12]){box(.16,.55,.18,0x302a24,x,.33,0,g);box(.18,.14,.28,leather,x,.07,.04,g)}
box(.46,.62,.28,steel,0,.91,0,g);box(.4,.66,.3,c,0,.82,0,g);box(.44,.09,.33,leather,0,.82,0,g);
for(const x of[-.31,.31]){const m=box(.13,.6,.15,steel,x,.9,0,g);m.rotation.z=x*.35}
cyl(.11,.13,.25,skin,0,1.37,0,g);cyl(.03,.17,.22,steel,0,1.57,0,g);box(.035,.16,.03,steel,0,1.42,.13,g);
if(bow){const t=add(new THREE.TorusGeometry(.45,.025,5,14,Math.PI),leather,.4,.9,.12,g);t.rotation.set(0,Math.PI/2,-Math.PI/2);box(.14,.5,.14,leather,.14,1.05,-.22,g)}
else{box(.05,.8,.02,0xaab0b5,.42,1.02,.14,g);box(.22,.04,.05,leather,.42,.64,.14,g);const d=cyl(.3,.3,.06,c,-.42,.9,.12,g,14);d.rotation.x=Math.PI/2;const u=cyl(.07,.07,.09,steel,-.42,.9,.14,g);u.rotation.x=Math.PI/2}
scene.add(g);return g}
let guards=[];
function drawArmy(){guards.forEach(g=>scene.remove(g));guards=[];const n=S.sword+S.archer;for(let i=0;i<Math.min(n,24);i++){const g=soldier(i<S.sword?0x2c3d55:0x3c4a30,i>=S.sword);g.position.set(7.4+(i%6)*.7,0,2.1+Math.floor(i/6)*.65);guards.push(g)}}

const power=()=>S.sword*10+S.archer*14+(typeof elite==='function'?elite():0);
const foe=()=>Math.round(25*Math.pow(1.45,S.level-1));
function losses(f){S.sword=Math.floor(S.sword*(1-f));S.archer=Math.floor(S.archer*(1-f))}
