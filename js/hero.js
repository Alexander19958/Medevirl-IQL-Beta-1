// البطل: جسم بشري متحرك (Xbot من Mixamo) عليه درع
let knight=null;
if(window.HERO_GLB){const buf=Uint8Array.from(atob(window.HERO_GLB),c=>c.charCodeAt(0)).buffer;
new THREE.GLTFLoader().parse(buf,'',g=>{const root=g.scene,std=(c,m,r)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,skinning:true});
const PAINT=[['Head',0xa9765a],['Hand',0x2e2016],['ForeArm',0x3b2a1c],['Arm',0x6c7176],['Shoulder',0x6c7176],['Neck',0x6c7176],['Spine',0x5a211c],['Hips',0x24180f],['UpLeg',0x2c2925],['Leg',0x1d140d],['Foot',0x1d140d],['Toe',0x1d140d]];
root.traverse(o=>{if(!o.isSkinnedMesh)return;const g=o.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,col=new Float32Array(si.count*3),c=new THREE.Color();
for(let i=0;i<si.count;i++){let k=0;for(let j=1;j<4;j++)if(sw.array[i*4+j]>sw.array[i*4+k])k=j;const name=o.skeleton.bones[si.array[i*4+k]].name.replace(/mixamorig|Left|Right/g,'');
const p=PAINT.find(p=>p[0]==='Arm'?name==='Arm':p[0]==='Leg'?name==='Leg':name.startsWith(p[0]));c.setHex(p?p[1]:0x2e2016);c.multiplyScalar(.82+((i*7919)%37)/100);col.set([c.r,c.g,c.b],i*3);
if(/Spine|Hips|UpLeg|ForeArm|Shoulder/.test(name)){const P=g.attributes.position,N=g.attributes.normal;g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3()),d=.016*Math.max(s.x,s.y,s.z);P.setXYZ(i,P.getX(i)+N.getX(i)*d,P.getY(i)+N.getY(i)*d,P.getZ(i)+N.getZ(i)*d)}}
g.setAttribute('color',new THREE.BufferAttribute(col,3));o.material=new THREE.MeshStandardMaterial({vertexColors:true,metalness:.25,roughness:.65,skinning:true});o.castShadow=true;o.frustumCulled=false});
scene.add(root);root.updateMatrixWorld(true);
const bone=k=>root.getObjectByName('mixamorig'+k),at=k=>bone(k).getWorldPosition(new THREE.Vector3());
const wear=(k,geo,color,x,y,z,metal=.5)=>{const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,metalness:metal,roughness:.5,side:THREE.DoubleSide}));m.position.set(x,y,z);m.castShadow=true;root.add(m);m.updateMatrixWorld(true);bone(k).attach(m);return m};
const h=at('Head'),chest=at('Spine1'),hips=at('Hips'),rh=at('RightHand'),la=at('LeftForeArm'),side=Math.sign(rh.x)||-1;
wear('Head',new THREE.SphereGeometry(.135,20,10,0,Math.PI*2,0,1.6),0x8a8f94,h.x,h.y+.1,h.z+.01,.7);wear('Head',new THREE.BoxGeometry(.028,.12,.02),0x8a8f94,h.x,h.y+.06,h.z+.135);
const blade=new THREE.BoxGeometry(.045,.012,.85);wear('RightHand',blade,0xd0d4d8,rh.x+side*.07,rh.y,rh.z+.48,.8);
wear('RightHand',new THREE.BoxGeometry(.2,.04,.04),0x3b2c1f,rh.x+side*.07,rh.y,rh.z+.06);
wear('LeftForeArm',new THREE.CylinderGeometry(.27,.27,.04,24),0x5e2620,la.x-side*.12,la.y+.08,la.z,.2);wear('LeftForeArm',new THREE.SphereGeometry(.06,12,8),0x8a8f94,la.x-side*.12,la.y+.11,la.z,.7);
const mixer=new THREE.AnimationMixer(root),act={};for(const k of['idle','walk','run']){act[k]=mixer.clipAction(THREE.AnimationClip.findByName(g.animations,k)).play();act[k].setEffectiveWeight(k==='idle'?1:0)}
knight={root,mixer,act,bone}},e=>console.error(e))}
// تدوير عظمة حول محور الجسم الأيمن
function bend(b,a,yaw){const axis=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw)),q=new THREE.Quaternion().setFromAxisAngle(axis,a),p=b.parent.getWorldQuaternion(new THREE.Quaternion());
b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p))}
const was=new THREE.Vector3();let hprev=0,speed=0;
function heroFrame(dt){if(!knight)return;const B=battle,o=B?B.hero.g:me,{root,mixer,act,bone}=knight;
o.children.forEach(c=>c.visible=false);root.visible=mode!==2&&(!!B||mode===1);
const v=dt?Math.hypot(o.position.x-was.x,o.position.z-was.z)/dt:0;was.copy(o.position);speed+=(Math.min(v,12)-speed)*.2;
const riding=steed.visible,run=riding?0:Math.max(0,Math.min(1,(speed-3)/3)),walk=riding?0:Math.min(1,speed/2)*(1-run);
act.run.setEffectiveWeight(run);act.walk.setEffectiveWeight(walk);act.idle.setEffectiveWeight(Math.max(0,1-run-walk));
root.position.copy(o.position);if(riding)root.position.y-=.12;root.rotation.set(o.rotation.x<-1?-Math.PI/2:0,o.rotation.y,0);
mixer.update(dt);root.updateMatrixWorld(true);const yaw=o.rotation.y;
if(riding)for(const k of['LeftUpLeg','RightUpLeg']){bend(bone(k),-1.25,yaw);bend(bone(k.replace('UpLeg','Leg')),1.2,yaw)}
if(B){const t=.5-B.hero.cd;if(B.hero.cd>0&&t<.35)bend(bone('RightArm'),t<.12?-2.6:-2.6+(t-.12)*9,yaw);else if(keys.KeyB)bend(bone('LeftArm'),-1.2,yaw)}}
(function loop(now){const dt=menu.hidden?Math.min(((now||hprev)-hprev)/1000,.1):0;hprev=now||hprev;heroFrame(dt||0);requestAnimationFrame(loop)})();
