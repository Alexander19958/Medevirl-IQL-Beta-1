// العالم الجديد: جزيرة غربية بأسلوب منخفض المضلعات بألوان الهوية
{const names=['قلعتك','أفالون','ميناء ويستمير','نورثغيت','ستونبريدج','حصن الذئاب','قلعة الغراب','سانت إلدر','روزفيل','آشفورد','غرينفيلد','آيرنهولد'];names.forEach((n,i)=>TOWNS[i][0]=n);
['ميلبروك','أوكهيرست','سيبروك','كليفتون','فروستديل','باينوود','هايغارث','ريفرتون','مارشوود','كينغزفورد','ويلوديل','هازلمير','فوكسهول','برامبل','إلموود','لارككروس','كولريدج','ديبويل'].forEach((n,i)=>TOWNS[12+i][0]='قرية '+n);REALMS[1][0]='دوقية الجنوب';
const rnd=(a,b)=>a+Math.random()*(b-a),keep2=new Set([ground,...soils]);
scene.children.forEach(o=>{if((o.isMesh&&!keep2.has(o)&&!(o.material&&o.material.uniforms&&o.material.uniforms.h)&&!(o.geometry.type==='RingGeometry'))||o===castle||o===window.LAND||o===window.KEEP)o.visible=false});
const W2=new THREE.Group();scene.add(W2);const M={},mat=c=>M[c]||(M[c]=new THREE.MeshStandardMaterial({color:c,roughness:.95,flatShading:true}));
const G={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,10),cone:new THREE.ConeGeometry(1,1,10),pyr:new THREE.ConeGeometry(1,1,4),ball:new THREE.IcosahedronGeometry(1,0),prism:new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-.5,0),new THREE.Vector2(0,1),new THREE.Vector2(.5,0)]),{depth:1,bevelEnabled:false}).translate(0,0,-.5)};
const put=(p,g,c,x,y,z,sx,sy,sz,ry=0)=>{const m=new THREE.Mesh(G[g],mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;p.add(m);return m};
const RED=0xc8313c,SLATE=0x4a5568,PLASTER=0xf1e6cc,WOOD=0x6b4a32,STONE=0xc9c5ba,DARK=0x2b2420,GLASS=0x39475c;
// بيت أوروبي: جدران بيضاء بعوارض خشبية وسقف هرمي حاد
function cottage(p,x,z,ry,s=1,roof=RED){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);p.add(g);put(g,'box',STONE,0,.15,0,2.3,.3,1.9);put(g,'box',PLASTER,0,.95,0,2.1,1.3,1.7);
for(const a of[-1.06,-.35,.35,1.06])put(g,'box',WOOD,a,.95,.86,.09,1.3,.05);for(const y of[.34,1.02,1.6])put(g,'box',WOOD,0,y,.86,2.2,.09,.06);put(g,'prism',PLASTER,0,1.6,0,2.1,1.05,1.68);put(g,'prism',roof,-0,1.66,0,2.5,1.2,1.62).scale.z=2.02;put(g,'prism',PLASTER,0,1.62,0,2.02,.98,2.06);
put(g,'box',STONE,.62,2.4,-.4,.3,1,.3);put(g,'box',DARK,-.05,.65,.89,.42,.72,.05);for(const a of[-.7,.68]){put(g,'box',0xffd98a,a,1.3,.88,.3,.32,.04);put(g,'box',WOOD,a,1.3,.91,.04,.34,.02)}return g}
function tower(p,x,z,r,h,roof=RED){put(p,'cyl',STONE,x,h/2,z,r,h,r);put(p,'cyl',0xb4afa3,x,h+.12,z,r*1.18,.3,r*1.18);put(p,'cone',roof,x,h+1.05+r*.3,z,r*1.4,1.7+r*.6,r*1.4);put(p,'box',DARK,x,h*.68,z+r,.18,.45,.06);put(p,'cyl',0xb4afa3,x,.2,z,r*1.15,.4,r*1.15)}
const flagM=new THREE.MeshStandardMaterial({color:RED,side:THREE.DoubleSide}),flags=[];function flag(p,x,y,z){put(p,'cyl',DARK,x,y+.5,z,.04,1.1,.04);const f=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45,6,1),flagM);f.position.set(x+.46,y+.82,z);p.add(f);flags.push(f)}
// القلعة
const keepG=new THREE.Group();W2.add(keepG);let lvl=0;function drawKeep(){lvl=S.castle||1;keepG.clear();const g=keepG,gold=lvl>=5?0xd9ab3c:RED;
put(g,'box',0xa9a498,0,.25,-12,8,.5,5.4);put(g,'box',STONE,0,2.6,-12.4,4.2,4.4,3.4);for(let x=-1.9;x<2;x+=.63)for(const z of[-14,-10.8])put(g,'box',STONE,x,5,z,.36,.44,.34);put(g,'prism',SLATE,0,4.8,-12.4,3.4,1.9,2.6);
for(const x of[-2.2,2.2])for(const z of[-14.1,-10.7])tower(g,x,z,.62,5.4,gold);tower(g,0,-13.6,.95,6.8+lvl*.35,gold);flag(g,0,9.6+lvl*.35,-13.6);
for(const x of[-3.6,3.6]){put(g,'box',PLASTER,x,1.4,-11.6,1.9,1.8,3.2);put(g,'prism',SLATE,x,2.3,-11.6,2.3,1.2,3.5)}
put(g,'box',DARK,0,1.35,-10.66,1.1,1.8,.08);put(g,'cyl',DARK,0,2.25,-10.68,.55,.08,.55).rotation.x=Math.PI/2;for(const x of[-1.35,1.35]){put(g,'box',RED,x,3,-10.66,.62,1.6,.06);put(g,'box',0xffffff,x,3.3,-10.61,.3,.18,.03);put(g,'box',0xffffff,x,3.05,-10.61,.1,.4,.03)}
for(let x=-1.6;x<2;x+=1.06)put(g,'box',GLASS,x,4.2,-10.67,.26,.55,.04);for(let k=0;k<4;k++)put(g,'box',STONE,0,.42-k*.1,-9.3+k*.3,2.2,.1,.32)}
// السور: ارتفاعه حسب مستوى التطوير، مع بوابة أمامية
drawWalls=()=>{walls.clear();const L=Math.min(S.wall,6),h=.7+L*.3,seg=(x,z,w,d)=>{put(walls,'box',STONE,x,h/2,z,w,h,d);put(walls,'box',0xb4afa3,x,.15,z,w+.15,.3,d+.15);const along=w>d,len=along?w:d;for(let a=-len/2+.35;a<len/2;a+=.8)put(walls,'box',STONE,x+(along?a:0),h+.2,z+(along?0:a),.38,.4,.38)};
seg(-7,-10.1,.6,9.8);seg(7,-10.1,.6,9.8);seg(0,-15,14,.6);seg(-4.6,-5.3,4.8,.6);seg(4.6,-5.3,4.8,.6);for(const x of[-7,7])for(const z of[-15,-5.3])tower(walls,x,z,.75,h+1.2,L>=4?RED:SLATE);
for(const x of[-1.9,1.9])tower(walls,x,-5.3,.55,h+1.3);put(walls,'box',STONE,0,h+.35,-5.3,2.8,.5,.7);flag(walls,-1.9,h+3.2,-5.3)};
// مباني التطوير
drawBuildings=()=>{built.clear();for(const k in BLD){const n=bl(k),x=BLD[k][3],z=BLD[k][4];if(!n)continue;
if(k==='tower'){tower(built,x,z,.85,2.4+n*.5,SLATE);flag(built,x,4.6+n*.5,z);continue}const g=cottage(built,x,z,0,.95+n*.07,k==='chapel'||k==='smith'?SLATE:RED);
if(k==='mill'){const hub=new THREE.Group();hub.position.set(0,2,1.15);g.add(hub);for(let a=0;a<4;a++){const arm2=new THREE.Group();arm2.rotation.z=a*Math.PI/2;hub.add(arm2);put(arm2,'box',WOOD,0,1,0,.08,2,.06);put(arm2,'box',0xf5efe0,.25,1.2,0,.42,1.4,.03)}g.userData.hub=hub}
if(k==='chapel'){tower(g,-1.3,-.3,.42,3,SLATE);put(g,'box',0xf5efe0,-1.3,5.6,-.3,.08,.6,.08);put(g,'box',0xf5efe0,-1.3,5.7,-.3,.34,.08,.08)}
if(k==='smith'){put(g,'box',DARK,1.35,.4,.5,.5,.5,.4);put(g,'ball',0xff7a20,1.35,.75,.5,.16,.16,.16)}
if(k==='market'||k==='stable')for(let i=0;i<n;i++)put(g,'cyl',WOOD,-1.4,.25,-.6+i*.45,.2,.5,.2)}};
// القرية: ساحة وبيوت وكنيسة وبئر وسوق
[[-16,7,0],[-12,8.2,.15],[-16.4,11,1.57],[-11,12,-1.5],[-14,15,3.14],[-17,-2,1.57],[-17.5,15,.6],[-10.8,15.5,-.5]].forEach(([x,z,r],i)=>cottage(W2,x,z,r,1,i%3===2?SLATE:RED));
cottage(W2,-16,-6.5,0,1.35,SLATE);tower(W2,-17.8,-6.5,.8,5,SLATE);put(W2,'box',0xf5efe0,-17.8,8.5,-6.5,.1,.9,.1);put(W2,'box',0xf5efe0,-17.8,8.65,-6.5,.5,.1,.1);
put(W2,'cyl',0x8d887c,-13.8,.35,10,.75,.7,.75);put(W2,'cyl',0x3f8fc0,-13.8,.72,10,.55,.05,.55);for(const a of[-.62,.62])put(W2,'box',WOOD,-13.8+a,1.2,10,.1,1.6,.1);put(W2,'prism',RED,-13.8,1.9,10,1.6,.6,1.1);
function stall(x,z,c){put(W2,'box',WOOD,x,.5,z,1.7,.7,.9);for(const a of[-.8,.8])for(const b of[-.45,.45])put(W2,'box',WOOD,x+a,1.1,z+b,.08,2,.08);for(let i=0;i<5;i++)put(W2,'box',i%2?0xf5efe0:c,x-.72+i*.36,2.12,z,.36,.1,1.2);for(let i=0;i<6;i++)put(W2,'ball',[0xe8b83a,0xd9542f,0x7a9a3a][i%3],x-.6+i*.24,.98,z,.13,.13,.13)}
stall(-9.8,-.6,RED);stall(-9.8,1.6,0x2f6db5);cottage(W2,9.6,0,-1.57,1.2,SLATE);flag(W2,9.6,3.3,0);
for(const[x,z]of[[20,6],[23.5,8.5],[20,11],[-17,-19],[-13,-21],[-18,-23],[-8,-19.5],[27,2],[29,-5],[-32,8],[-33,15],[-30,22]])cottage(W2,x,z,rnd(0,6.3),rnd(.85,1.05),Math.random()<.7?RED:SLATE);
// المعسكر المعادي
for(const x of[-4,0,4]){put(W2,'prism',0x8a3038,x,0,19.5,2.6,1.8,2.2);put(W2,'box',DARK,x,.55,20.62,.6,1.1,.04);flag(W2,x,1.7,19.5)}const fl=put(W2,'cone',0xff8a1f,2,.45,17,.25,.8,.25);for(let i=0;i<6;i++)put(W2,'ball',0x77726a,2+Math.cos(i)*.4,.08,17+Math.sin(i)*.4,.12,.1,.12);
// سياج وقش وبراميل وعربات
for(let x=10;x<=19;x+=1.5)for(const z of[-10,-2]){put(W2,'box',WOOD,x,.35,z,.14,.7,.14);if(x<19)put(W2,'box',0x9a7448,x+.75,.5,z,1.5,.08,.06)}for(const x of[10,19])for(let z=-10;z<-2;z+=1.6){put(W2,'box',WOOD,x,.35,z,.14,.7,.14);put(W2,'box',0x9a7448,x,.5,z+.8,.06,.08,1.6)}
for(let i=0;i<14;i++){const x=rnd(8,13),z=rnd(12,15);put(W2,'cyl',0xdcb44a,x,.35,z,.4,.6,.4).rotation.z=Math.PI/2}
for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=18+i*1.7,z=-21+j*1.7;put(W2,'box',0x8a5a32,x,.06,z,1.5,.1,1.5);for(let k=0;k<4;k++)put(W2,'cone',j%2?0xe6c24a:0x74a83a,x-.45+(k%2)*.9,.35,z-.45+(k>1)*.9,.18,.55,.18)}
// الأرض: جزيرة بشاطئ رملي
const tc=new THREE.Color(),pg=new THREE.PlaneGeometry(220,220,110,110).toNonIndexed(),P=pg.attributes.position,col=new Float32Array(P.count*3),shore=a=>64+5*Math.sin(a*3+1)+3*Math.sin(a*7);
for(let i=0;i<P.count;i+=3){let cx=0,cy=0;for(let j=0;j<3;j++){const x=P.getX(i+j),y=P.getY(i+j),d=Math.hypot(x,y)-shore(Math.atan2(y,x));P.setZ(i+j,d>2?-Math.min(2.5,(d-2)*.45):0);cx+=x/3;cy+=y/3}const d=Math.hypot(cx,cy)-shore(Math.atan2(cy,cx)),n=Math.sin(cx*.11)*Math.cos(cy*.13)+Math.sin((cx-cy)*.07);
tc.set(d>-2.5?0xe8d49a:n>.7?0x93c24c:n<-.7?0x6ea33c:0x82b544);tc.offsetHSL(0,0,rnd(-.012,.012));for(let j=0;j<3;j++)col.set([tc.r,tc.g,tc.b],(i+j)*3)}
pg.setAttribute('color',new THREE.BufferAttribute(col,3));pg.computeVertexNormals();ground.geometry=pg;ground.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true});ground.receiveShadow=true;
const wave={value:0},sea=new THREE.ShaderMaterial({uniforms:{t:wave,sky:{value:scene.background}},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'uniform float t;uniform vec3 sky;varying vec3 w;void main(){float a=sin(w.x*.9+t*1.4)+sin(w.z*1.1-t)+sin((w.x+w.z)*.5+t*.8);vec3 c=mix(vec3(.10,.42,.62),vec3(.20,.62,.74),step(.6,a));c=mix(c,vec3(.85,.95,1.),step(2.55,a));float light=clamp(sky.g*1.25,.3,1.);gl_FragColor=vec4(mix(c*light,sky,smoothstep(90.,200.,length(w.xz))),1.);}'});
const plane=(w,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),sea);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);W2.add(m);return m};plane(600,600,0,-.7,0);plane(5,124,-22,.03,0);const lake=new THREE.Mesh(new THREE.CircleGeometry(5,9),sea);lake.rotation.x=-Math.PI/2;lake.position.set(-14,.04,24);W2.add(lake);
for(const x of[-24.7,-19.3])put(W2,'box',0xe8d49a,x,.04,0,.7,.1,122);for(const z of[2,5.2,-24]){put(W2,'box',WOOD,-22,.2,z,6,.18,1.8);for(const b of[-.85,.85])put(W2,'box',0x8a6540,-22,.6,z+b,6,.1,.1)}
// الطرق
for(const[x,z,w,d]of ROADS)put(W2,'box',0xd9c08a,x,.03,z,w,.06,d);put(W2,'box',0xd9c08a,23,.03,5.2,14,.05,1.2);
// الغابات والصخور
const busy=(x,z)=>(x>-20&&x<31&&z>-24&&z<27)||(x>-26&&x<-18)||(x<-27&&x>-36&&z>4&&z<26)||[[0,-31],[30,-18],[-33,-14],[31,14],[-33,19],[15,32],[-15,32]].some(([a,b])=>Math.hypot(x-a,z-b)<6);
const inst=(geo,c,list)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true}),list.length),O=new THREE.Object3D();list.forEach(([x,y,z,sx,sy],i)=>{O.position.set(x,y,z);O.scale.set(sx,sy,sx);O.rotation.y=rnd(0,6);O.updateMatrix();m.setMatrixAt(i,O.matrix);tc.set(c).offsetHSL(rnd(-.02,.02),0,rnd(-.04,.05));m.setColorAt(i,tc)});m.castShadow=m.receiveShadow=true;W2.add(m)};
const trunk=[],pine=[],oak=[],rock=[];const centers=Array.from({length:55},()=>{const a=rnd(0,6.3),r=rnd(22,58);return[Math.cos(a)*r,Math.sin(a)*r,Math.random()<.55]});
for(const[cx,cz,isPine]of centers)for(let i=0;i<14;i++){const x=cx+rnd(-5,5),z=cz+rnd(-5,5),s=rnd(.75,1.3);if(busy(x,z)||Math.hypot(x,z)>59)continue;trunk.push([x,.45*s,z,.16*s,.9*s]);if(isPine){pine.push([x,1.35*s,z,.85*s,1.3*s],[x,2.05*s,z,.65*s,1.1*s],[x,2.65*s,z,.42*s,.9*s])}else oak.push([x,1.55*s,z,.95*s,.85*s],[x+.45*s,1.25*s,z,.55*s,.5*s])}
for(let i=0;i<120;i++){const x=rnd(-55,55),z=rnd(-55,55);if(!busy(x,z)&&Math.hypot(x,z)<60)rock.push([x,.15,z,rnd(.2,.7),rnd(.2,.5)])}
inst(G.cyl,WOOD,trunk);inst(G.cone,0x3f7f3a,pine);inst(G.ball,0x5fa83c,oak);inst(G.ball,0xa9a9a0,rock);
for(let i=0;i<14;i++){const a=rnd(3.3,6.1),r=rnd(48,58),x=Math.cos(a)*r,z=Math.sin(a)*r,h=rnd(5,11);put(W2,'cone',0x8d9096,x,h/2-.3,z,h*.65,h,h*.65);put(W2,'cone',0xf4f7fa,x,h*.85-.3,z,h*.2,h*.31,h*.2)}
// الإضاءة والسماء والكاميرا
ren.toneMapping=THREE.NoToneMapping;DAY.setHex(0x9fd4f5);NIGHT.setHex(0x25365e);scene.fog.near=95;scene.fog.far=240;cam.far=500;cam.updateProjectionMatrix();
const hemi=scene.children.filter(o=>o.isHemisphereLight);hemi.forEach(h=>{h.color.set(0xeaf4ff);h.groundColor.set(0x8a9a5a)});
const sky5=sky;sky=t=>{sky5(t);const d=Math.max(0,Math.min(1,.5+Math.cos(t/240*Math.PI*2)));sun.intensity=.12+.42*d;ren.domElement.style.filter="";sun.color.set(0xfff0d0);hemi.forEach(h=>h.intensity=.3+.24*d)};
drawKeep();drawWalls();drawBuildings();
(function loop(now){const t=(now||0)/1000;wave.value=t;if((S.castle||1)!==lvl)drawKeep();fl.scale.y=.7+Math.sin(t*11)*.15;flags.forEach((f,i)=>f.rotation.y=Math.sin(t*2+i)*.25);built.children.forEach(g=>{if(g.userData.hub)g.userData.hub.rotation.z=t});requestAnimationFrame(loop)})()}
