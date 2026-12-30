// رسوم Three.js: سماء متدرجة، خامات، ماء متحرك، دخان
if(S.gfx!==2){
const sky=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color(0x4f86c6)},low:{value:new THREE.Color(0xcfdde6)}},
vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 top,low;varying float h;void main(){gl_FragColor=vec4(mix(low,top,clamp(h*2.2,0.,1.)),1.);}'});
const dome=new THREE.Mesh(new THREE.SphereGeometry(180,24,12),sky);scene.add(dome);if(cam.far<400){cam.far=400;cam.updateProjectionMatrix()}

const make=(draw,rx,ry)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);draw(x);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t},g=v=>`rgb(${v},${v},${v})`;
const stone=make(x=>{for(let r=0;r<8;r++)for(let i=-1;i<5;i++){x.fillStyle=g(185+Math.random()*70|0);x.fillRect(i*32+(r%2)*16+1,r*16+1,30,14)}},1,1);
const wood=make(x=>{for(let i=0;i<8;i++){x.fillStyle=g(170+Math.random()*80|0);x.fillRect(i*16+1,0,14,128);x.fillStyle=g(140);for(let j=0;j<6;j++)x.fillRect(i*16+3+Math.random()*9,Math.random()*128,1,18)}},1,1);
const tile=make(x=>{for(let r=0;r<10;r++)for(let i=-1;i<9;i++){x.fillStyle=g(160+Math.random()*90|0);x.beginPath();x.arc(i*16+(r%2)*8+8,r*13,8,0,Math.PI);x.fill()}},3,2);
const wave=make(x=>{x.strokeStyle='#cfe0ea';x.lineWidth=2;for(let i=0;i<40;i++){const px=Math.random()*128,py=Math.random()*128;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+8,py-5,px+16,py);x.stroke()}},4,16);
const seen=new WeakSet(),h={},v=new THREE.Vector3();
const dress=()=>scene.traverse(o=>{if(o.isDirectionalLight){const c=o.shadow.camera;if(c.right!==34){c.left=c.bottom=-34;c.right=c.top=34;c.updateProjectionMatrix()}return}
const m=o.isMesh&&o.material;if(!m||!m.isMeshStandardMaterial||seen.has(m))return;seen.add(m);o.geometry.computeBoundingBox();const s=o.geometry.boundingBox.getSize(v),big=Math.max(s.x,s.y,s.z);m.color.getHSL(h);
if(h.h>.48&&h.h<.66&&h.s>.3&&s.y<.5&&big>1.5){m.map=wave;m.roughness=.12;m.metalness=.15}
else if(big>=1&&big<50&&!m.map&&!o.isInstancedMesh){const type=o.geometry.type;if(type==='ConeGeometry'&&(h.h<.05||h.h>.93))m.map=tile;else if(h.s<.18&&h.l>.3)m.map=stone;else if(h.h>.04&&h.h<.12&&h.l<.45)m.map=wood;else return}else return;m.needsUpdate=true});
dress();setInterval(dress,1500);
const puff=new THREE.MeshBasicMaterial({color:0xd8d8d8,transparent:true,opacity:.3,depthWrite:false}),geo=new THREE.SphereGeometry(.18,6,5),smoke=new THREE.Group();scene.add(smoke);
const anim=t=>{requestAnimationFrame(anim);dome.position.copy(cam.position);if(scene.background&&scene.background.isColor){sky.uniforms.low.value.copy(scene.background);sky.uniforms.top.value.copy(scene.background).multiply(sky.uniforms.top.value.clone().setRGB(.55,.72,.95))}
wave.offset.y=t*.00006;const homes=(S.hamlet||[]).filter(b=>b.done&&/hovel|cottage|manor/.test(b.t)).slice(0,12),need=homes.length*3;while(smoke.children.length<need)smoke.add(new THREE.Mesh(geo,puff));
smoke.children.forEach((p,i)=>{const b=homes[i/3|0];p.visible=!!b&&!battle;if(!b)return;const k=(t*.00025+i/3)%1;p.position.set(b.x+k*.8,2.2+k*2.4,b.z);p.scale.setScalar(.6+k*1.8)})};requestAnimationFrame(anim)}
