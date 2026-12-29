// إصلاح السور والمباني المتداخلة، وتحسين القلعة والمعسكر
{BLD.chapel[3]=-10.2;BLD.tower[3]=9.2;BLD.tower[4]=-11.5;drawBuildings();
if(S.wall>6){let back=0;for(let l=6;l<S.wall;l++)back+=l*100;S.gold+=back;S.wall=6;say('صار أقصى مستوى للسور 6، ورجع لك '+back+' ذهب.')}
const dwc=drawWalls;drawWalls=()=>{const w=S.wall;S.wall=Math.min(w,6);dwc();const h=.4+S.wall*.35;S.wall=w;
for(const x of[-7,7])for(let z=-14.6;z<=-5.2;z+=.85)box(.65,.35,.42,0x8f8a7e,x,h+.17,z,walls);
for(let x=-6.2;x<=6.3;x+=.85)box(.42,.35,.65,0x8f8a7e,x,h+.17,-15,walls);dress(walls)};drawWalls();
const keep=new THREE.Group();scene.add(keep);window.KEEP=keep;
box(3,2.8,2.6,0xb7b1a2,0,4.4,-12,keep);const r=cyl(0,2.5,1.8,0x5e2620,0,6.7,-12,keep,4);r.rotation.y=Math.PI/4;
for(const x of[-.8,.8])box(.3,.55,.05,0x1c1712,x,4.6,-10.68,keep);
for(const x of[-2,2]){box(.75,1.5,.04,0x6e1f18,x,2,-8.96,keep);box(.14,.9,.05,0xc9a45c,x,2.1,-8.93,keep);box(.5,.14,.05,0xc9a45c,x,2.25,-8.92,keep)}
for(const x of[-1,1]){box(.08,.5,.08,0x3a2a1c,x,1.5,-8.9,keep);const f=add(new THREE.ConeGeometry(.12,.3,6),0xffa030,x,1.9,-8.88,keep);f.material=new THREE.MeshBasicMaterial({color:0xffa030})}
box(2,.16,1.4,0x7a7468,0,.08,-8.3,keep);dress(keep);
// خيم بشكل منشوري بدل المخاريط
const shape=new THREE.Shape([new THREE.Vector2(-1.3,0),new THREE.Vector2(0,1.8),new THREE.Vector2(1.3,0)]),tg=new THREE.ExtrudeGeometry(shape,{depth:2.4,bevelEnabled:false});
scene.children.filter(m=>m.isMesh&&m.geometry.parameters&&m.geometry.parameters.height===2&&m.geometry.parameters.radiusBottom===1.5).forEach(m=>{m.visible=false;const x=m.position.x,z=19.5-1.2;
add(tg,0x6b5a48,x,0,z);const d=add(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-.45,0),new THREE.Vector2(0,1.1),new THREE.Vector2(.45,0)])),0x1a120c,x,.01,z-.01);d.rotation.y=Math.PI;
box(.08,2.2,.08,0x3a2a1c,x,1.1,z);box(.5,.3,.03,0x6e1f18,x+.27,2.05,z)})}
