// مبانٍ وماء صلبة: لا يمر أحد من خلالها، والعبور من الجسور فقط
{const R=.34,BRIDGES=[2,5.2,-24],box3=new THREE.Box3(),size=new THREE.Vector3();let rects=[],circles=[],sig='';
const W2=scene.children.find(o=>o.isGroup&&o.children.some(c=>c.isInstancedMesh));
function add2(o){if(!o.isMesh||o.isInstancedMesh||!o.visible)return;box3.setFromObject(o);box3.getSize(size);
// ما يعترض الجسم فقط: يبدأ قرب الأرض ويعلو فوق الركبة
if(box3.min.y<1&&box3.max.y>.65&&size.x<15&&size.z<15)rects.push([box3.min.x,box3.max.x,box3.min.z,box3.max.z])}
function build(){rects=[];circles=[[-14,24,5]];scene.updateMatrixWorld(true);for(const g of[W2,walls,built])g.traverse(add2);
const M=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(),trunk=W2.children.filter(c=>c.isInstancedMesh);
trunk.forEach((m,n)=>{if(n!==0&&n!==3)return;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);M.decompose(p,q,s);circles.push([p.x,p.z,n===0?s.x+.08:s.x*.8])}})}
function solid(p){const x0=p.x,z0=p.z;
// النهر: يُعبر من الجسور فقط
if(p.x>-24.6-R&&p.x<-19.4+R){const b=BRIDGES.find(b=>Math.abs(p.z-b)<.9);if(b!==undefined&&p.x>-24.6&&p.x<-19.4)p.z=Math.max(b-.55,Math.min(b+.55,p.z));else if(b===undefined&&Math.abs(p.z)<62)p.x=p.x<-22?-24.6-R:-19.4+R}
// البحر
const d=Math.hypot(p.x,p.z),a=Math.atan2(-p.z,p.x),shore=64+5*Math.sin(a*3+1)+3*Math.sin(a*7)-1.5;if(d>shore){p.x*=shore/d;p.z*=shore/d}
for(const[cx,cz,cr]of circles){const dx=p.x-cx,dz=p.z-cz,m=cr+R;if(Math.abs(dx)<m&&Math.abs(dz)<m){const l=Math.hypot(dx,dz)||.01;if(l<m){p.x=cx+dx/l*m;p.z=cz+dz/l*m}}}
for(const[a0,a1,b0,b1]of rects){if(p.x<=a0-R||p.x>=a1+R||p.z<=b0-R||p.z>=b1+R)continue;const l=p.x-(a0-R),r=a1+R-p.x,t=p.z-(b0-R),u=b1+R-p.z,k=Math.min(l,r,t,u);if(k===l)p.x=a0-R;else if(k===r)p.x=a1+R;else if(k===t)p.z=b0-R;else p.z=b1+R}
return Math.hypot(p.x-x0,p.z-z0)>.001}
const walk5=walk;walk=dt=>{walk5(dt);solid(me.position)};
// الجنود يلتفون حول العائق بدلاً من الالتصاق به
const step5=step;step=dt=>{const B=battle;if(!B)return;step5(dt);if(battle!==B)return;for(const u of B.units){if(u.hp<=0||u.fixed)continue;const p=u.g.position;if(solid(p)&&u!==B.hero){const side=u.g.id%2?1:-1,f=u.g.rotation.y;p.x+=Math.cos(f)*side*dt*2.6;p.z-=Math.sin(f)*side*dt*2.6;solid(p)}}};
const ride5=ride;ride=dt=>{ride5(dt);if(steed.visible)solid(battle?battle.hero.g.position:me.position)};
const travel5=travel;travel=(x,z)=>{travel5(x,z);if(mode&&!battle)solid(me.position)};
const life5=life;life=(dt,t)=>{life5(dt,t);for(const g of folk.concat(beasts))if(solid(g.position))g.userData.to=null};
(function loop(){const s=S.wall+JSON.stringify([S.b,(S.forts||[]).map(f=>[f.x,f.z,f.r,f.done,f.hp>0]),S.gateOpen,(S.hamlet||[]).map(b=>[b.t,b.x,b.z])]);if(s!==sig){sig=s;build()}if(!battle&&!mode)solid(me.position);requestAnimationFrame(loop)})();
window.PHYS={solid,count:()=>[rects.length,circles.length]}}
