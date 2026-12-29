// توسيع العالم: غابة أبعد وأراضٍ جديدة
{const M=new THREE.Matrix4(),v=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
scene.children.filter(m=>m.isInstancedMesh).forEach(m=>{for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);M.decompose(v,q,s);if(s.x&&Math.hypot(v.x,v.z)>16){v.x*=1.4;v.z*=1.4;M.compose(v,q,s);m.setMatrixAt(i,M)}}m.instanceMatrix.needsUpdate=true});
scene.children.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.radiusBottom===.25&&m.geometry.parameters.height===1).forEach(m=>{m.position.x*=1.4;m.position.z*=1.4});
const land=new THREE.Group();scene.add(land);window.LAND=land;
const hut=(x,z)=>{box(2,1.4,1.7,0xd8c49a,x,.7,z,land);const r=cyl(0,1.75,1.1,0x7d3f2a,x,1.95,z,land,4);r.rotation.y=Math.PI/4;box(.45,.85,.08,0x3a2a1c,x,.43,z+.88,land)};
[[20,6],[23,8],[20,10],[-17,-18],[-14,-20],[-18,-22]].forEach(p=>hut(...p));
for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=18+i*1.6,z=-20+j*1.6;box(1.4,.12,1.4,0x5a3820,x,.06,z,land);box(.9,.3,.9,j%2?0xc9a640:0x6b8a32,x,.25,z,land)}
for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=14+i*2.2,z=17+j*2.2;cyl(.12,.15,.8,0x5a3b22,x,.4,z,land,6);add(new THREE.IcosahedronGeometry(.75,1),0x55702e,x,1.3,z,land);add(new THREE.SphereGeometry(.13,6,5),0xb02a22,x+.6,1.2,z+.2,land)}
const lake=add(new THREE.CircleGeometry(5,28),0x4a7a96,-14,.05,23,land);lake.rotation.x=-Math.PI/2;box(1,.2,4,0x7a5632,-12,.15,20,land);
box(14,.04,1.2,0xa08a62,24,.03,5.2,land);dress(land)}
scene.fog.near=60;scene.fog.far=150;
