// المجسمات الجاهزة، الماء، وإحساس القتال
if(S.gfx!==2&&window.PACK){const T=THREE,loader=new T.GLTFLoader(),lib={};
const load=k=>new Promise(res=>{const d=PACK[k],data=d.startsWith('b:')?Uint8Array.from(atob(d.slice(2)),c=>c.charCodeAt(0)).buffer:d;loader.parse(data,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=!o.isSkinnedMesh}});lib[k]=g;res()},e=>{console.error(k,e);res()})});
// نسخ شخصية بهيكل عظمي مستقل
const clone=src=>{const c=src.clone(true),a=[],b=[];src.traverse(o=>a.push(o));c.traverse(o=>b.push(o));const map=new Map(a.map((o,i)=>[o,b[i]]));a.forEach((o,i)=>{if(o.isSkinnedMesh)b[i].bind(new T.Skeleton(o.skeleton.bones.map(n=>map.get(n)),o.skeleton.boneInverses),o.bindMatrix)});return c};
// نموذج ثابت بحجم مطلوب وقاعدته على الأرض
const model=(k,width,par)=>{if(!lib[k])return null;const m=lib[k].scene.clone(true),box3=new T.Box3().setFromObject(lib[k].scene),s=box3.getSize(new T.Vector3()),f=width/Math.max(s.x,s.z);m.scale.setScalar(f);m.position.y=-box3.min.y*f;par.add(m);return m};
window.pack={model,lib};
const actors=new Set();
const skin=(g,name,weapon,h)=>{if(g.userData.skin||!lib[name])return;const hidden=g.children.filter(c=>!c.isSprite&&!(c.geometry&&c.geometry.type==='RingGeometry')&&c!==g.userData.load);hidden.forEach(c=>c.visible=false);
const m=clone(lib[name].scene),box3=new T.Box3().setFromObject(lib[name].scene);m.scale.setScalar(h/(box3.max.y-box3.min.y)/(g.scale.y||1));g.add(m);
const slot=(n,w)=>{let t=null;m.traverse(o=>{if(!t&&o.name.replace(/[._]/g,'')===n)t=o});if(t&&lib[w])t.add(lib[w].scene.clone(true))};if(weapon){slot('handslotr',weapon);if(weapon==='sword_1handed')slot('handslotl','shield_round')}
const mix=new T.AnimationMixer(m),clips=[...lib.anim1.animations,...lib.anim2.animations],act=n=>{const c=clips.find(c=>c.name===n);return c&&mix.clipAction(c)};
const a={g,mix,act,cur:null,last:g.position.clone(),busy:0,dead:false,speed:0};g.userData.skin=a;actors.add(a);play(a,'Idle_A')};
const play=(a,n,once)=>{if(a.cur===n&&!once)return;const x=a.act(n);if(!x)return;const old=a.cur&&a.act(a.cur);x.reset();x.setLoop(once?T.LoopOnce:T.LoopRepeat);x.clampWhenFinished=!!once;x.play();if(old&&old!==x)old.crossFadeTo(x,.15,false);a.cur=n};
const dress=()=>{if(battle)for(const u of battle.units){if(u===battle.hero||u.fixed||u.dragon!==undefined||u.g.userData.skin||u.hp<=0)continue;skin(u.g,u.side?(u.bow?'Rogue_Hooded':'Barbarian'):(u.bow?'Ranger':'Knight'),u.bow?'bow_withString':'sword_1handed',1.5);if(u.g.userData.skin)u.g.userData.skin.u=u}
guards.forEach((g,i)=>skin(g,i<S.sword?'Knight':'Ranger',i<S.sword?'sword_1handed':'bow_withString',1.35));
scene.traverse(o=>{if(o.userData.load)skin(o,'Rogue',null,1.2)})};
// أشجار الحزمة مكان المخروطية، مع شجيرات وصخور
const nature=()=>{const spots=new Map(),h={},p=new T.Vector3(),trunks=[];scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.material.color)return;const t=o.geometry.type;o.getWorldPosition(p);if(Math.abs(p.y)>6)return;o.material.color.getHSL(h);
if(t==='CylinderGeometry'){trunks.push([o,p.x,p.z]);return}if(o.material.vertexColors&&h.s>.1||(/Cone|Icosa|Dodeca/.test(t)&&h.h>.18&&h.h<.47&&h.s>.15&&p.y>.6)){const k=Math.round(p.x)+','+Math.round(p.z);if(!spots.has(k))spots.set(k,[p.x,p.z]);o.visible=false}});
for(const[o,x,z]of trunks)if(spots.has(Math.round(x)+','+Math.round(z)))o.visible=false;
const inst=(k,list,height)=>{const src=lib[k];if(!src||!list.length)return;src.scene.updateMatrixWorld(true);const b=new T.Box3().setFromObject(src.scene),f=height/(b.max.y-b.min.y),d=new T.Object3D(),mx=new T.Matrix4();src.scene.traverse(o=>{if(!o.isMesh)return;const im=new T.InstancedMesh(o.geometry,o.material,list.length);list.forEach(([x,z,s],i)=>{d.position.set(x,0,z);d.rotation.y=x*7+z*3;d.scale.setScalar(f*(s||.8+Math.abs(Math.sin(x*z))*.5));d.updateMatrix();im.setMatrixAt(i,mx.multiplyMatrices(d.matrix,o.matrixWorld))});im.castShadow=im.receiveShadow=true;im.userData.pack=1;scene.add(im)})};
const all=[...spots.values()];['t1','t2','t3','t4'].forEach((k,n)=>inst(k,all.filter((_,i)=>i%4===n),2.8));
const spread=n=>{const L=[];while(L.length<n){const x=Math.random()*76-38,z=Math.random()*76-38;if((x<-17&&x>-28)||(Math.abs(x)<18&&z>-18&&z<20))continue;L.push([x,z])}return L};inst('bush',spread(90),.7);inst('rock',spread(45),.6)};
Promise.all(Object.keys(PACK).map(load)).then(()=>{for(const k of['t1','t2','t3','t4','bush','rock'])lib[k]&&lib[k].scene.traverse(o=>{if(o.isMesh)o.material.color.setHex(0xaab494)});for(const[k,c]of[['wall',0xb9b3a6],['gate',0x8a6a4a],['tbase',0xb9b3a6],['tmid',0xc4beb0],['troof',0x9a3a34],['fence',0x8a6038]])lib[k]&&lib[k].scene.traverse(o=>{if(o.isMesh){o.material.map=null;o.material.color.setHex(c)}});nature();drawBuildings();if(window.drawForts)drawForts();dress();setInterval(dress,400)});
// ماء: أمواج وانعكاس سماء ولمعان شمس
const U={time:{value:0},sky:{value:new T.Color(0x9fc4e0)}},water=new T.ShaderMaterial({uniforms:U,
vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:`uniform float time;uniform vec3 sky;varying vec3 w;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(12.9,78.2)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(12.9,78.2)))*43758.5),d=fract(sin(dot(i+vec2(1,1),vec2(12.9,78.2)))*43758.5);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float H(vec2 p){return n(p*.9+vec2(0,time*.7))*.6+n(p*2.3-vec2(time*.4,-time*.9))*.3+n(p*5.-vec2(0,time*1.6))*.1;}
void main(){vec2 p=w.xz;float e=.08,h=H(p);vec3 N=normalize(vec3((h-H(p+vec2(e,0)))/e*.22,1.,(h-H(p+vec2(0,e)))/e*.22));vec3 V=normalize(cameraPosition-w);float fr=.08+.92*pow(1.-max(dot(N,V),0.),3.);
vec3 deep=vec3(.02,.17,.27),shallow=vec3(.07,.40,.46);vec3 c=mix(mix(deep,shallow,h),sky*.85,fr);vec3 L=normalize(vec3(-.6,.45,.4));c+=vec3(1.,.82,.55)*pow(max(dot(reflect(-L,N),V),0.),220.)*.7;c+=vec3(.55)*smoothstep(.73,.86,h)*.35;gl_FragColor=vec4(c,1.);}`});
let sea=null;scene.traverse(o=>{const p=o.isMesh&&o.geometry.parameters;if(p&&p.width===5&&p.height===124)sea=o.material});if(sea)scene.traverse(o=>{if(o.isMesh&&o.material===sea)o.material=water});
// أرقام الضرر، وميض، اهتزاز
const hit0=hit;hit=(u,d)=>{const before=u.hp;hit0(u,d);const n=Math.round(before-u.hp);if(n<=0||!battle)return;const a=u.g.userData.skin;if(a&&u.hp>0){a.busy=.35;play(a,'Hit_A',1)}
const q=u.g.position.clone();q.y+=1.8;q.project(cam);if(q.z<1){const t=document.createElement('b');t.className='dmg'+(u.side?'':' own');t.textContent=n;t.style.left=(q.x+1)*50+'%';t.style.top=(1-q.y)*50+'%';view.appendChild(t);setTimeout(()=>t.remove(),700)}
if(u===battle.hero||n>25)battle.shake=Math.max(battle.shake||0,u===battle.hero?.35:.2)};
let last=performance.now();const tick=now=>{requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000)||.016;last=now;U.time.value=now/1000;if(scene.background&&scene.background.isColor)U.sky.value.copy(S.golden?U.sky.value.setHex(0xa8c4dc):scene.background);
for(const a of actors){if(!a.g.parent){actors.delete(a);continue}const d=a.g.position.distanceTo(a.last);a.last.copy(a.g.position);a.speed+=(d/dt-a.speed)*.2;a.busy-=dt;const u=a.u;
if(u&&u.hp<=0){if(!a.dead){a.dead=true;play(a,'Death_A',1)}}else{if(u&&u.cd>(a.cd||0)+.3){a.busy=.6;play(a,'Throw',1)}if(a.busy<=0)play(a,a.speed>2.2?'Running_A':a.speed>.25?'Walking_A':'Idle_A')}if(u)a.cd=u.cd;a.mix.update(dt)}};requestAnimationFrame(tick)}
