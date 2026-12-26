// الطبيعة: أشجار وصخور وزهور وغيوم ونار المعسكر
{const rand=(a,b)=>a+Math.random()*(b-a),O=new THREE.Object3D();
const rough=(geo,k)=>{const P=geo.attributes.position,seen={};for(let i=0;i<P.count;i++){const id=[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(2)).join();const s=seen[id]||(seen[id]=1+rand(-k,k));P.setXYZ(i,P.getX(i)*s,P.getY(i)*s,P.getZ(i)*s)}geo.computeVertexNormals();return geo};
const many=(geo,color,list,flat=true)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color,roughness:1,flatShading:flat}),list.length);list.forEach(([x,y,z,sx,sy,sz],i)=>{O.position.set(x,y,z);O.scale.set(sx,sy??sx,sz??sx);O.rotation.set(0,rand(0,6.3),0);O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.castShadow=m.receiveShadow=true;scene.add(m);return m};
const old=scene.children.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.height===2.4&&m.geometry.parameters.radiusBottom===1.1);
const pine=[[],[]],oak=[[],[]];old.forEach((m,i)=>{const{x,z}=m.position,s=rand(.85,1.35);m.visible=false;
if(i%3){for(let k=0;k<5;k++)pine[i%2].push([x+rand(-.08,.08),1.2+k*.55*s,z+rand(-.08,.08),(1.25-k*.21)*s,.95*s,(1.25-k*.21)*s])}
else for(let k=0;k<6;k++)oak[k%2].push([x+rand(-.7,.7)*s,rand(1.8,3)*s,z+rand(-.7,.7)*s,rand(.55,.95)*s])});
const cone=()=>rough(new THREE.ConeGeometry(1,1,11,3),.22),leaf=()=>rough(new THREE.IcosahedronGeometry(1,1),.28);
many(cone(),0x26401f,pine[0]);many(cone(),0x324a22,pine[1]);many(leaf(),0x3f5a26,oak[0]);many(leaf(),0x556b2c,oak[1]);
const spot=()=>{let x,z;do{x=rand(-19,22);z=rand(-19,22)}while((Math.abs(x)<8&&z>-17&&z<20)||(x<-10&&z>3)||Math.abs(z-5.2)<1.5||Math.abs(x+7)<1.5);return[x,z]};
many(rough(new THREE.DodecahedronGeometry(1,0),.3),0x77746c,Array.from({length:70},()=>{const[x,z]=spot(),s=rand(.1,.45);return[x,s*.3,z,s,s*.6,s]}));
for(const c of[0xd9c36a,0xb9566a,0xd8d5c8])many(new THREE.IcosahedronGeometry(.07,0),c,Array.from({length:120},()=>{const[x,z]=spot();return[x,.1,z,rand(.6,1.2)]}));
const clouds=new THREE.Group();scene.add(clouds);const cm=new THREE.MeshBasicMaterial({color:0xd7dbdd,transparent:true,opacity:.5,fog:false,depthWrite:false}),cg=rough(new THREE.IcosahedronGeometry(1,2),.15);
for(let i=0;i<12;i++){const a=i*.55,cx=Math.cos(a)*rand(40,75),cz=Math.sin(a)*rand(40,75);for(let k=0;k<6;k++){const m=new THREE.Mesh(cg,cm);m.position.set(cx+k*2.2-6,rand(20,22),cz+rand(-2,2));m.scale.set(rand(2,4),rand(.8,1.5),rand(2,3));clouds.add(m)}}
const fire=new THREE.PointLight(0xff8a2a,1.4,9);fire.position.set(2,.8,17);scene.add(fire);
const flames=[0,1,2].map(i=>{const m=add(new THREE.ConeGeometry(.22-i*.05,.7-i*.1,7),[0xc43c10,0xf07818,0xffc23a][i],2,.35+i*.04,17);m.material=new THREE.MeshBasicMaterial({color:m.material.color});m.castShadow=false;return m});
for(let i=0;i<5;i++){const l=cyl(.08,.08,.8,0x2a1a0e,2,.1,17);l.rotation.set(0,i*1.26,1.45)}
setInterval(()=>{if(!menu.hidden)return;fire.intensity=rand(1,1.8);flames.forEach(f=>f.scale.y=rand(.75,1.25));clouds.rotation.y+=.0012},80)}
