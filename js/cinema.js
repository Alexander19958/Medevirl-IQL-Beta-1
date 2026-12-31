// الرسوم السينمائية: سماء HDR، انعكاس الماء، إضاءة غير مباشرة، ظلال تماس، ضوء حجمي، عمق ميدان، ضبابية حركة، تدرج ألوان
// يُحمَّل قبل gfx4.js حتى يشتغل داخل غلاف الساعة الذهبية. يتعطل مع "الرسوم: خفيفة".
(()=>{
const T=THREE,V3=(x,y,z)=>new T.Vector3(x,y,z);
const gl2=ren.capabilities.isWebGL2;if(!gl2)return;
const mobile=matchMedia('(pointer:coarse)').matches;
S.cine??=true;
const time={value:0},sunW={value:V3(-.6,.5,.4).normalize()},golden={value:1},sunView={value:V3(0,1,0)};

// ================= ضوضاء إجرائية =================
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};
const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x*=2.03;y*=2.01;a*=.5}return s};
let seed=7;const rnd=(a=0,b=1)=>a+(b-a)*((seed=(seed*16807)%2147483647)/2147483647);
const NOISE_GLSL=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm2(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
`;

// ================= سماء HDR إجرائية =================
const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{sunDir:sunW,golden,time,day:{value:1}},
vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform vec3 sunDir;uniform float golden,time,day;varying vec3 d;${NOISE_GLSL}
void main(){vec3 r=normalize(d);float h=max(r.y,0.),s=max(dot(r,sunDir),0.);
vec3 top=mix(vec3(.16,.38,.78),vec3(.14,.22,.50),golden),hor=mix(vec3(.62,.74,.86),vec3(.95,.55,.30),golden);
vec3 c=mix(hor,top,pow(h,.45));
c+=vec3(1.,.55,.22)*pow(s,6.)*(.25+.35*golden);
c+=vec3(1.,.85,.6)*pow(s,180.)*1.6+vec3(14.,10.,6.)*smoothstep(.9994,.9998,s);
if(r.y>0.01){vec2 p=r.xz/(r.y+.12)*1.3+vec2(time*.006,0.);float cl=smoothstep(.46,.82,fbm2(p+fbm2(p*.7)));
float lit=clamp(.5+(cl-smoothstep(.46,.82,fbm2(p+sunDir.xz*.18+fbm2(p*.7))))*1.6,0.,1.);
vec3 cc=mix(mix(vec3(.55,.6,.72),vec3(.42,.28,.40),golden),mix(vec3(1.15,1.15,1.15),vec3(1.5,.82,.45),golden),lit);
c=mix(c,cc,cl*smoothstep(0.,.22,r.y)*.9);}
c=mix(c,hor*.55,smoothstep(0.,-.25,r.y));
gl_FragColor=vec4(c*mix(.12,1.,day),1.);
#include <encodings_fragment>
}`});
const dome=new T.Mesh(new T.SphereGeometry(300,48,24),skyMat);dome.renderOrder=-10;dome.frustumCulled=false;

// خريطة البيئة من السماء (إضاءة غير مباشرة وانعكاسات)
let envRT=null,envKey=null;
const bakeEnv=()=>{const k=golden.value+':'+Math.round(skyMat.uniforms.day.value*4);if(k===envKey)return;envKey=k;
const sc=new T.Scene(),d=new T.Mesh(new T.SphereGeometry(50,32,16),skyMat.clone());d.material.uniforms={sunDir:sunW,golden,time:{value:0},day:{value:skyMat.uniforms.day.value*.55}};sc.add(d);
const g=new T.Mesh(new T.CircleGeometry(48,24),new T.MeshBasicMaterial({color:golden.value?0x3a2c18:0x2e3a1c}));g.rotation.x=-Math.PI/2;g.position.y=-3;sc.add(g);
const pm=new T.PMREMGenerator(ren),old=envRT;envRT=pm.fromScene(sc,0,1,100);pm.dispose();scene.environment=envRT.texture;old&&old.dispose()};

// ================= خامات PBR إجرائية (لون، نتوء، خشونة) =================
const texSet=(n,fn,str,rep)=>{const H=new Float32Array(n*n),mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c},a=mk(),nm=mk(),r=mk();
const A=a.getContext('2d').createImageData(n,n),N=nm.getContext('2d').createImageData(n,n),R=r.getContext('2d').createImageData(n,n);
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const[h,col,rough]=fn(i/n,j/n),k=(j*n+i)*4;H[j*n+i]=h;A.data.set([col[0],col[1],col[2],255],k);const q=rough*255;R.data.set([q,q,q,255],k)}
const at=(i,j)=>H[((j+n)%n)*n+((i+n)%n)];
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=V3((at(i-1,j)-at(i+1,j))*str,(at(i,j+1)-at(i,j-1))*str,1).normalize();N.data.set([v.x*127+128,v.y*127+128,v.z*127+128,255],(j*n+i)*4)}
a.getContext('2d').putImageData(A,0,0);nm.getContext('2d').putImageData(N,0,0);r.getContext('2d').putImageData(R,0,0);
return[a,nm,r].map(c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=8;return t})};
// ضوضاء قابلة للتكرار
const tn=(u,v,f)=>{const x=u*f,y=v*f,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b),h=(p,q)=>hash(((p%f)+f)%f,((q%f)+f)%f);return(h(i,j)*(1-s)+h(i+1,j)*s)*(1-t)+(h(i,j+1)*(1-s)+h(i+1,j+1)*s)*t};
const tf=(u,v,f)=>tn(u,v,f)*.55+tn(u,v,f*2)*.3+tn(u,v,f*4)*.15;
const dirt=texSet(512,(u,v)=>{const a=tf(u,v,6),b=tf(u+.37,v+.11,22),k=.72+b*.42;return[a*.5+b*.5,[235*k+a*20,232*k+a*18,215*k],.9+a*.1]},5,28);

// ================= إسقاط ثلاثي للحجر والقرميد والخشب =================
const triplanar=(m,kind)=>{if(m.userData.tri)return;m.userData.tri=kind;
m.onBeforeCompile=sh=>{
sh.vertexShader='varying vec3 vW;varying vec3 vN;\n'+sh.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
mat4 mm=modelMatrix;
#ifdef USE_INSTANCING
mm=modelMatrix*instanceMatrix;
#endif
vW=(mm*vec4(transformed,1.)).xyz;vN=normalize(mat3(mm)*objectNormal);`);
const pat={
stone:`vec2 q=p*vec2(1.9,3.6);q.x+=step(1.,mod(q.y,2.))*.5;vec2 c=floor(q),f=fract(q);float e=min(min(f.x,1.-f.x)*1.9,min(f.y,1.-f.y));float gap=smoothstep(.0,.11,e+(vn(p*14.)-.5)*.07);float id=h21(c);height=gap*(.75+vn(p*9.)*.35);tint=mix(.55,.82+id*.34,gap)*(.85+fbm2(p*5.)*.3);moss=smoothstep(.55,.75,fbm2(p*1.3))*smoothstep(1.6,.1,vW.y);`,
tile:`vec2 q=p*vec2(5.,6.);q.x+=step(1.,mod(q.y,2.))*.5;vec2 c=floor(q),f=fract(q);float e=length(vec2(f.x-.5,(f.y-.6)*.9));float gap=1.-smoothstep(.38,.55,e);height=f.y*.5+gap*.5;tint=(.68+h21(c)*.5)*(.7+.3*smoothstep(0.,.5,f.y));moss=0.;`,
wood:`vec2 q=vec2(p.x*5.,p.y*.7);vec2 c=floor(q),f=fract(q);float gap=smoothstep(0.,.09,min(f.x,1.-f.x));height=gap*(.7+vn(vec2(p.x*40.,p.y*3.))*.5);tint=mix(.45,.75+h21(vec2(c.x,0.))*.35,gap)*(.8+fbm2(vec2(p.x*30.,p.y*2.))*.4);moss=0.;`}[kind];
sh.fragmentShader='varying vec3 vW;varying vec3 vN;\n'+NOISE_GLSL+sh.fragmentShader
.replace('#include <color_fragment>',`#include <color_fragment>
vec3 an=abs(normalize(vN));vec2 p=an.y>.75?vW.xz:(an.x>an.z?vW.zy:vW.xy);
float height,tint,moss;{${pat}}
diffuseColor.rgb*=tint;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.22,.07),moss*.6);`)
.replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(roughness-height*.22+vn(p*11.)*.18+moss*.1,.2,1.);`)
.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float hx=dFdx(height)*.045,hy=dFdy(height)*.045;vec3 ta=cross(sy,normal),tb=cross(normal,sx);float det=dot(sx,ta);normal=normalize(abs(det)*normal-sign(det)*(hx*ta+hy*tb));}`);
};
m.customProgramCacheKey=()=>'tri-'+kind;m.roughness=.92;m.needsUpdate=true};

// ================= حركة رياح (رؤوس) + نفاذ الضوء =================
const foliage=(m,amp)=>{if(m.userData.wind||m.userData.tri)return;m.userData.wind=1;const prev=m.onBeforeCompile,key=m.customProgramCacheKey?m.customProgramCacheKey():'';
m.onBeforeCompile=(sh,r)=>{prev&&prev.call(m,sh,r);sh.uniforms.cTime=time;sh.uniforms.cSun=sunView;
if(amp)sh.vertexShader='uniform float cTime;\n'+sh.vertexShader.replace('#include <project_vertex>',`{
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;
#else
vec3 ip=modelMatrix[3].xyz;
#endif
float wt=max(transformed.y,0.);float g=sin(cTime*.7+ip.x*.11+ip.z*.09)*.5+.8;transformed.x+=(sin(cTime*1.9+ip.x*.6+ip.z*.4)+.35*sin(cTime*5.3+transformed.z*6.+ip.x))*wt*${amp.toFixed(4)}*g;transformed.z+=cos(cTime*1.4+ip.z*.7)*wt*${(amp*.6).toFixed(4)}*g;}
#include <project_vertex>`);
sh.fragmentShader='uniform vec3 cSun;\n'+sh.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
{vec3 V=normalize(vViewPosition);float back=pow(clamp(dot(-V,cSun),0.,1.),3.);float wrap=clamp((dot(normal,cSun)+.6)/1.6,0.,1.)-clamp(dot(normal,cSun),0.,1.);
reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.78,.35)*(back*.55+wrap*.35);}`)};
m.customProgramCacheKey=()=>key+'wind'+amp;m.needsUpdate=true};

// ================= تضاريس بعيدة بإزاحة ضوضاء =================
{const g=new T.PlaneGeometry(420,420,220,220);g.rotateX(-Math.PI/2);const P=g.attributes.position,C=new Float32Array(P.count*3),c=new T.Color();
for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=Math.hypot(x,z),e=T.MathUtils.smoothstep(r,66,115);
const ridge=1-Math.abs(fbm(x*.022+3,z*.022,5)*2-1),y=e*(Math.pow(ridge,2.6)*30+fbm(x*.07,z*.07)*7-3)-(r<64?3:.8);P.setY(i,y);
const n=fbm(x*.11,z*.11);if(y>19+n*6)c.setRGB(.86,.88,.93);else if(y>11+n*7)c.setRGB(.36+n*.12,.33+n*.1,.30+n*.08);else c.setRGB(.16+n*.14,.25+n*.16,.09+n*.05);C.set([c.r,c.g,c.b],i*3)}
g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
const far=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}));far.userData.cine=1;far.userData.far=1;scene.add(far)}

// ================= توزيع بواسون =================
const poisson=(half,rad,tries=18)=>{const cell=rad/Math.SQRT2,n=Math.ceil(half*2/cell),grid=new Array(n*n),pts=[],act=[];
const put=p=>{pts.push(p);act.push(p);grid[Math.floor((p[1]+half)/cell)*n+Math.floor((p[0]+half)/cell)]=p};put([rnd(-half,half),rnd(-half,half)]);
while(act.length){const k=Math.floor(rnd()*act.length),a=act[k];let ok=false;for(let t=0;t<tries;t++){const an=rnd(0,6.283),d=rad*rnd(1,2),x=a[0]+Math.cos(an)*d,z=a[1]+Math.sin(an)*d;if(Math.abs(x)>=half||Math.abs(z)>=half)continue;
const i=Math.floor((x+half)/cell),j=Math.floor((z+half)/cell);let free=true;for(let v=Math.max(0,j-2);v<=Math.min(n-1,j+2)&&free;v++)for(let u=Math.max(0,i-2);u<=Math.min(n-1,i+2);u++){const q=grid[v*n+u];if(q&&Math.hypot(q[0]-x,q[1]-z)<rad){free=false;break}}
if(free){put([x,z]);ok=true;break}}if(!ok)act.splice(k,1)}return pts};
const blocked=(x,z)=>(x>-27&&x<-17)||(Math.abs(x)<8.5&&z>-17&&z<4.8)||Math.abs(z-5.2)<1.5||Math.abs(z-6.5)<1.3||(x>-13&&x<-6&&z>-3&&z<3)||(x>6&&x<13.5&&z>-3&&z<5);

// ================= نماذج إجرائية: صخور وأزهار وفطر =================
{const rockG=new T.IcosahedronGeometry(1,2),P=rockG.attributes.position;
for(let i=0;i<P.count;i++){const v=V3().fromBufferAttribute(P,i),k=.65+fbm(v.x*1.7+v.z,v.y*1.7-v.z,4)*.75;v.multiplyScalar(k);v.y*=.62;P.setXYZ(i,v.x,v.y,v.z)}rockG.computeVertexNormals();
const inst=(geo,mat,list,sh=true)=>{const im=new T.InstancedMesh(geo,mat,list.length),O=new T.Object3D(),c=new T.Color();list.forEach(([x,y,z,s,col],i)=>{O.position.set(x,y,z);O.rotation.set(0,rnd(0,6.3),0);O.scale.setScalar(s);O.updateMatrix();im.setMatrixAt(i,O.matrix);im.setColorAt(i,c.set(col))});im.castShadow=sh;im.receiveShadow=true;im.userData.cine=1;scene.add(im);return im};
const rocks=[],heads=[],stems=[],caps=[],clumps=[];
for(const[x,z]of poisson(42,1.55)){if(blocked(x,z))continue;const d=fbm(x*.09+11,z*.09+5),k=rnd();
if(k<.055)rocks.push([x,.02,z,rnd(.12,.42),[0x8d877a,0x77736a,0x9a927f][rocks.length%3]]);
else if(d>.55&&k<.75){const col=[0xfff1c4,0xffc233,0xd8506e,0x8f78e0][Math.floor(fbm(x*.05,z*.05+9)*9)%4];for(let j=0;j<6;j++){const px=x+rnd(-.55,.55),pz=z+rnd(-.55,.55),h=rnd(.14,.3);stems.push([px,h/2,pz,h,0x4f7a2a]);heads.push([px,h,pz,rnd(.032,.052),col])}}
else if(d<.4&&k<.5)clumps.push([x,0,z,rnd(.7,1.4),[0x6f8a32,0x87973d,0x9a9448][clumps.length%3]]);
else if(k>.985)caps.push([x,.13,z,rnd(.09,.16),0xb8402a])}
const std=o=>new T.MeshStandardMaterial(Object.assign({color:0xffffff,roughness:.85},o));
const rm=std({flatShading:false});triplanar(rm,'stone');inst(rockG,rm,rocks);
const sg=new T.CylinderGeometry(.008,.012,1,4),fm=std({roughness:.6}),stm=std({});inst(sg,stm,stems,false);foliage(fm,0);
inst(new T.DodecahedronGeometry(1,0),fm,heads,false);
const bl=[];for(let i=0;i<14;i++){const a=i*2.4,r=.02+i*.018,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.24+rnd(0,.22);bl.push(x-.018,0,z,x+.018,0,z,x+Math.cos(a)*.12,h,z+Math.sin(a)*.12)}
const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bl,3));bg.setAttribute('normal',new T.Float32BufferAttribute(bl.map((_,i)=>i%3===1?1:0),3));
const gm=std({side:T.DoubleSide,roughness:.9});foliage(gm,.28);inst(bg,gm,clumps,false);
inst(new T.SphereGeometry(1,8,5,0,6.3,0,1.6),std({roughness:.45}),caps);inst(new T.CylinderGeometry(.35,.45,1.6,6),std({}),caps.map(c=>[c[0],c[1]-.07,c[2],c[3],0xe8dcc0]),false)}

// ================= مشاعل (نماذج إجرائية + مواد متوهجة + جمر) =================
const flames=[],lights=[];
{const iron=new T.MeshStandardMaterial({color:0x2a2622,metalness:.8,roughness:.45}),flameM=new T.ShaderMaterial({uniforms:{time},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:`uniform float time;varying float h;${NOISE_GLSL}
void main(){vec3 p=position;h=clamp(p.y/.62,0.,1.);vec3 o=modelMatrix[3].xyz;float n=vn(vec2(p.y*7.-time*6.+o.x,p.x*9.+o.z));p.xz*=1.+(n-.5)*.9*h;p.x+=sin(time*7.+o.x+p.y*8.)*.07*h;p.y*=1.+(vn(vec2(time*5.,o.x+o.z))-.5)*.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
fragmentShader:'varying float h;void main(){vec3 c=mix(vec3(7.,3.6,.9),vec3(3.,.45,.04),smoothstep(.05,.8,h));gl_FragColor=vec4(c,(1.-h*h)*.9);}'});
const fg=new T.ConeGeometry(.15,.62,9,8,true);fg.translate(0,.31,0);
const spots=[[-2.6,-3.9],[2.6,-3.9],[-6,5.2-1.7],[6,5.2-1.7],[-13,7.9],[13,7.9],[-3.4,7.9],[3.4,7.9]];
spots.forEach(([x,z],i)=>{const g=new T.Group();g.position.set(x,0,z);const add2=(geo,y,m=iron)=>{const o=new T.Mesh(geo,m);o.position.y=y;o.castShadow=true;g.add(o);return o};
add2(new T.CylinderGeometry(.05,.08,1.2,7),.6);add2(new T.CylinderGeometry(.24,.12,.2,9,1),1.28);add2(new T.TorusGeometry(.24,.025,5,14),1.39).rotation.x=Math.PI/2;
add2(new T.CylinderGeometry(.19,.19,.03,9),1.38,new T.MeshStandardMaterial({color:0x200800,emissive:0xff5a12,emissiveIntensity:3}));
const f=add2(fg,1.38,flameM);f.castShadow=false;f.userData.noRefl=0;const f2=add2(fg,1.4,flameM);f2.scale.set(.55,.75,.55);f2.castShadow=false;flames.push(V3(x,1.6,z));scene.add(g);
if(i<(mobile?2:6)){const l=new T.PointLight(0xff8a30,1.5,8,2);l.position.set(x,1.75,z);scene.add(l);lights.push(l)}})}

// ================= جسيمات على كرت الشاشة: جمر ويراعات =================
{const make=(n,org,color,size,kind)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3),s=new Float32Array(n);for(let i=0;i<n;i++){p.set(org(i),i*3);s[i]=rnd()}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('seed',new T.BufferAttribute(s,1));
const m=new T.ShaderMaterial({uniforms:{time,color:{value:new T.Color(color)},size:{value:size}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:`uniform float time,size;attribute float seed;varying float a;void main(){vec3 p=position;${kind?`p+=vec3(sin(time*.5+seed*40.),sin(time*.8+seed*90.)*.5,cos(time*.4+seed*70.))*.9;a=pow(.5+.5*sin(time*2.+seed*60.),3.);`:`float k=fract(time*(.35+seed*.35)+seed);p.y+=k*2.6;p.x+=sin(k*9.+seed*50.)*.28*k+k*.5;p.z+=cos(k*7.+seed*30.)*.25*k;a=(1.-k);`}
vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=size*(.6+seed)/-v.z;gl_Position=projectionMatrix*v;}`,
fragmentShader:'uniform vec3 color;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(color*3.,a*max(0.,1.-d*d));}'});
const o=new T.Points(g,m);o.frustumCulled=false;scene.add(o)};
make(flames.length*26,i=>{const f=flames[i%flames.length];return[f.x+rnd(-.1,.1),f.y,f.z+rnd(-.1,.1)]},0xff7a1e,60,0);
make(160,i=>i%2?[-22+rnd(-5,5),rnd(.3,1.8),rnd(-35,35)]:[rnd(-35,35),rnd(.3,2.2),rnd(-25,32)],0xc8ff6a,55,1)}

// ================= ماء بانعكاس مستوٍ =================
const refl={rt:new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),cam:new T.PerspectiveCamera(),mat:new T.Matrix4(),on:{value:0}};
const waterM=new T.ShaderMaterial({uniforms:{time,sunDir:sunW,golden,tRefl:{value:refl.rt.texture},texM:{value:refl.mat},on:refl.on},
vertexShader:`uniform float time;uniform mat4 texM;varying vec3 w;varying vec4 rc;
void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.z*1.7+time*1.6)*.012+sin(p.x*3.1-time*2.1)*.008;w=p.xyz;rc=texM*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:`uniform float time,golden,on;uniform vec3 sunDir;uniform sampler2D tRefl;varying vec3 w;varying vec4 rc;${NOISE_GLSL}
float H(vec2 p){return vn(p*1.3+vec2(time*.25,time*.6))*.55+vn(p*3.1-vec2(time*.5,-time*.3))*.3+vn(p*7.+time*.8)*.15;}
void main(){float e=.06,h=H(w.xz);vec3 n=normalize(vec3((h-H(w.xz+vec2(e,0.)))*2.2,1.,(h-H(w.xz+vec2(0.,e)))*2.2));
vec3 v=normalize(cameraPosition-w);float F=.04+.96*pow(1.-max(dot(n,v),0.),4.);
vec3 sky=mix(mix(vec3(.55,.72,.92),vec3(.85,.55,.38),golden),vec3(.2,.3,.6),clamp(reflect(-v,n).y,0.,1.));
vec3 r=on>.5?texture2DProj(tRefl,rc+vec4(n.xz*.025*rc.w,0.,0.)).rgb:sky;
vec3 body=mix(vec3(.015,.09,.11),vec3(.05,.2,.2),h);
vec3 c=mix(body,r*vec3(.62,.75,.8),clamp(F+.2,0.,.85));
c+=vec3(3.,2.,1.)*pow(max(dot(reflect(-sunDir,n),v),0.),400.);
gl_FragColor=vec4(c,1.);}`});
const waters=[];

// ================= مسح المشهد وتطبيق المواد =================
const seen=new WeakSet(),hsl={},size=V3();
const scan=()=>{
if(window.pack)for(const[k,kind]of[['wall','stone'],['tbase','stone'],['tmid','stone'],['troof','tile'],['gate','wood'],['fence','wood']])pack.lib[k]&&pack.lib[k].scene.traverse(o=>{o.isMesh&&triplanar(o.material,kind)});
scene.traverse(o=>{if(!o.isMesh||o.userData.cine)return;const m=o.material;if(!m)return;
if(m.isShaderMaterial){if(o!==dome&&!waters.includes(o)&&m.side!==T.BackSide&&(m.uniforms.sky)){o.material=waterM;o.userData.cine=1;waters.push(o)}else if(m.side===T.BackSide&&m.uniforms.top)o.visible=false;return}
if(m.displacementMap){o.visible=false;return}
if(!m.isMeshStandardMaterial||seen.has(o))return;seen.add(o);const c=m.color,p=o.geometry.parameters||{};c.getHSL(hsl);
if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
if(!o.isInstancedMesh&&o.geometry.boundingBox.max.x-o.geometry.boundingBox.min.x>=100){m.metalness=0;m.normalMap=dirt[1];m.roughnessMap=dirt[2];m.normalScale.set(.9,.9);m.roughness=1;m.envMapIntensity=.35;
const prev=m.onBeforeCompile;m.onBeforeCompile=(sh,rr)=>{prev&&prev.call(m,sh,rr);sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=.06;')};m.customProgramCacheKey=()=>'ground';m.needsUpdate=true;return}
if(m.emissive&&m.emissive.getHex()===0x8a5a18){m.emissive.setHex(0xffa03a);m.emissiveIntensity=2.6}
if(o.isInstancedMesh){o.geometry.computeBoundingBox();o.geometry.boundingBox.getSize(size);
if(o.userData.pack){if(!m.userData.tri)foliage(m,.018)}else if(o.count>1500){m.envMapIntensity=.4;foliage(m,0)}else if(hsl.h>.18&&hsl.h<.47)foliage(m,0);return}
if(c.getHex()===0xE21B2D){foliage(m,0);return}
if(o.parent&&plants.includes(o.parent.parent))foliage(m,0)})};
// الماء الأصلي يُكشف بألوانه أيضاً
const isFlatWater=o=>o.geometry.parameters&&o.geometry.parameters.width===5&&o.geometry.parameters.depth===70;

// ================= المعالجة اللاحقة =================
const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass=(fs,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 u;\n'+fs,depthTest:false,depthWrite:false});
const U=()=>({value:null}),M=()=>({value:new T.Matrix4()}),F=v=>({value:v});
const DEPTH=`uniform sampler2D tD;uniform mat4 invP;vec3 vpos(vec2 p){vec2 rs=vec2(textureSize(tD,0));p=(floor(p*rs)+.5)/rs;float d=texture2D(tD,p).x;vec4 q=invP*vec4(vec3(p,d)*2.-1.,1.);return q.xyz/q.w;}`;
const aoP=pass(`${DEPTH}uniform sampler2D tC;uniform mat4 proj;uniform vec2 px;
float h(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}
void main(){vec3 P=vpos(u);if(-P.z>110.){gl_FragColor=vec4(0,0,0,1);return;}
vec3 a=vpos(u+vec2(px.x,0.))-P,b=P-vpos(u-vec2(px.x,0.)),c=vpos(u+vec2(0.,px.y))-P,d=P-vpos(u-vec2(0.,px.y));
vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float R=1.1,ang=h(gl_FragCoord.xy)*6.283,occ=0.;vec3 gi=vec3(0);
vec2 sr=vec2(proj[0][0],proj[1][1])*R*.5/max(-P.z,1.);
for(int i=0;i<16;i++){float k=(float(i)+.5)/16.;ang+=2.39996;vec2 s=u+vec2(cos(ang),sin(ang))*sr*k;vec3 v=vpos(s)-P;float l=length(v);
float w=max(dot(N,v/(l+1e-4))-.16,0.)*(1.-smoothstep(R*.6,R*2.,l));occ+=w;gi+=min(texture2D(tC,s).rgb,vec3(2.))*w;}
gl_FragColor=vec4(gi/16.,clamp(1.-occ/16.*2.4,0.,1.));}`,{tD:U(),tC:U(),invP:M(),proj:M(),px:F(new T.Vector2())});
const volP=pass(`#include <packing>
${DEPTH}uniform sampler2D tS;uniform mat4 camW,shadowM;uniform vec3 camP,sunDir,sunCol;uniform float time,density;
void main(){vec3 P=(camW*vec4(vpos(u),1.)).xyz;vec3 rd=P-camP;float L=min(length(rd),60.);rd=normalize(rd);
float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float acc=0.,st=L/36.;
for(int i=0;i<36;i++){vec3 x=camP+rd*st*(float(i)+j);vec4 s=shadowM*vec4(x,1.);vec3 c=s.xyz/s.w;float lit=1.;
if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.&&c.z<1.)lit=step(c.z-.002,unpackRGBAToDepth(texture2D(tS,c.xy)));
acc+=lit*exp(-max(x.y,0.)*.14)*st;}
float g=.62,mu=dot(rd,sunDir),ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);
gl_FragColor=vec4(sunCol*acc*density*(.22+ph*.5),1.);}`,{tD:U(),invP:M(),tS:U(),camW:M(),shadowM:M(),camP:F(V3(0,0,0)),sunDir:sunW,sunCol:F(new T.Color()),time,density:F(.006)});
const comboP=pass(`${DEPTH}uniform sampler2D tC,tAO,tV;uniform vec2 px;
void main(){vec4 c=texture2D(tC,u);float z=vpos(u).z;vec4 ao=vec4(0);vec3 v=vec3(0);float W=0.;
for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 p=u+(vec2(i,j)+.5)*px*2.;float w=1./(.05+abs(vpos(p).z-z));ao+=texture2D(tAO,p)*w;v+=texture2D(tV,p).rgb*w;W+=w;}
ao/=W;v/=W;float sky=step(150.,-z);
vec3 col=c.rgb*mix(ao.a,1.,max(sky,smoothstep(1.4,3.,dot(c.rgb,vec3(.33)))))+ao.rgb*c.rgb*2.6;
gl_FragColor=vec4(col+v*mix(1.,.3,sky),1.);}`,{tD:U(),invP:M(),tC:U(),tAO:U(),tV:U(),px:F(new T.Vector2())});
const lensP=pass(`${DEPTH}uniform sampler2D tC;uniform vec2 px;uniform float focus,aperture,mbk;uniform mat4 camW,prevVP;
float coc(float z){float d=-z;return clamp((abs(d-focus)-focus*.5)/(focus*2.),0.,1.)*aperture*(d<focus?.5:1.);}
void main(){vec3 P=vpos(u);vec3 c=texture2D(tC,u).rgb;
vec4 q=prevVP*(camW*vec4(P,1.));vec2 vel=(u-(q.xy/q.w*.5+.5))*mbk;float vl=length(vel);if(vl>.025)vel*=.025/vl;
if(vl>.0008){for(int i=1;i<8;i++)c+=texture2D(tC,u-vel*(float(i)/7.-.5)).rgb;c/=8.;}
float r=coc(P.z);if(r>.3){vec3 a=c;float W=1.;for(int i=1;i<28;i++){float k=sqrt(float(i)/28.),an=float(i)*2.39996;vec2 p=u+vec2(cos(an),sin(an))*px*r*k;float w=clamp(coc(vpos(p).z)/r,.05,1.);a+=texture2D(tC,p).rgb*w;W+=w;}c=a/W;}
gl_FragColor=vec4(c,1.);}`,{tD:U(),invP:M(),tC:U(),px:F(new T.Vector2()),focus:F(20),aperture:F(6),mbk:F(0),camW:M(),prevVP:M()});
const brightP=pass('uniform sampler2D tC;uniform float th;void main(){vec3 c=texture2D(tC,u).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*max(l-th,0.)/(l+1e-4),1.);}',{tC:U(),th:F(1.35)});
const blurP=pass('uniform sampler2D tC;uniform vec2 d;void main(){vec3 c=texture2D(tC,u).rgb*.227;c+=(texture2D(tC,u+d*1.385).rgb+texture2D(tC,u-d*1.385).rgb)*.316;c+=(texture2D(tC,u+d*3.231).rgb+texture2D(tC,u-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',{tC:U(),d:F(new T.Vector2())});
const gradeP=pass(`uniform sampler2D tC,b0,b1,b2;uniform float exposure,golden,time;
vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
vec3 aces(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*(c*exposure/.6)),0.,1.);}
void main(){vec3 c=texture2D(tC,u).rgb;c+=texture2D(b0,u).rgb*.22+texture2D(b1,u).rgb*.28+texture2D(b2,u).rgb*.34;
c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));
c+=mix(vec3(-.008,.008,.028),vec3(.035,.012,-.025)*golden,smoothstep(.05,.75,l))*smoothstep(0.,.08,l);
c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14);
c=mix(c,c*c*(3.-2.*c),.1);
c=pow(max(c,0.),vec3(.94));
vec2 d=u-.5;c*=1.-dot(d,d)*.28;
c+=(fract(sin(dot(u*913.+fract(time),vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
gl_FragColor=vec4(c,1.);}`,{tC:U(),b0:U(),b1:U(),b2:U(),exposure:F(1),golden,time});
const fxaaP=pass(`uniform sampler2D tC;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec3 m=texture2D(tC,u).rgb;float nw=L(texture2D(tC,u+vec2(-1,-1)*px).rgb),ne=L(texture2D(tC,u+vec2(1,-1)*px).rgb),sw=L(texture2D(tC,u+vec2(-1,1)*px).rgb),se=L(texture2D(tC,u+vec2(1,1)*px).rgb),lm=L(m);
float mn=min(lm,min(min(nw,ne),min(sw,se))),mx=max(lm,max(max(nw,ne),max(sw,se)));
vec2 dir=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+max((nw+ne+sw+se)*.03,.0078)),-8.,8.)*px;
vec3 a=.5*(texture2D(tC,u-dir/6.).rgb+texture2D(tC,u+dir/6.).rgb),b=a*.5+.25*(texture2D(tC,u-dir*.5).rgb+texture2D(tC,u+dir*.5).rgb);float lb=L(b);
gl_FragColor=vec4(lb<mn||lb>mx?a:b,1.);}`,{tC:U(),px:F(new T.Vector2())});

const rt=(w,h,type=T.HalfFloatType)=>new T.WebGLRenderTarget(w,h,{type,depthBuffer:false});
let R=null,W=0,H=0;const buf=new T.Vector2();
const alloc=()=>{ren.getDrawingBufferSize(buf);if(buf.x===W&&buf.y===H)return;W=buf.x;H=buf.y;if(R)Object.values(R).forEach(t=>t.dispose());
const half=[W>>1||1,H>>1||1];const scn=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType});scn.depthTexture=new T.DepthTexture(W,H,T.UnsignedIntType);
R={scn,ao:rt(...half),vol:rt(...half),combo:rt(W,H),lens:rt(W,H),ldr:rt(W,H,T.UnsignedByteType)};
for(let i=0;i<3;i++){const s=[W>>(i+1)||1,H>>(i+1)||1];R['a'+i]=rt(...s);R['b'+i]=rt(...s)}
refl.rt.setSize(...half)};

// ================= الإطار =================
const r0=ren.render.bind(ren),prevVP=new T.Matrix4(),curVP=new T.Matrix4(),prevPos=V3(0,0,0);let lastReal=0,last=0,scanAt=0,warm=false,slow=0,lite=mobile;
const draw=(m,target)=>{quad.material=m;ren.setRenderTarget(target);r0(qs,qc)};
const mirror=c=>{const H0=.05,m=refl.cam;if(c.position.y<=H0)return false;
const pos=c.position.clone();pos.y=2*H0-pos.y;const dir=V3(0,0,-1).applyQuaternion(c.quaternion);dir.y*=-1;const up=V3(0,1,0).applyQuaternion(c.quaternion);up.y*=-1;
m.position.copy(pos);m.up.copy(up);m.lookAt(pos.clone().add(dir));m.near=c.near;m.far=c.far;m.updateMatrixWorld();m.projectionMatrix.copy(c.projectionMatrix);
refl.mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
const pl=new T.Plane().setFromNormalAndCoplanarPoint(V3(0,1,0),V3(0,H0,0)).applyMatrix4(m.matrixWorldInverse),cp=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=m.projectionMatrix.elements,q=new T.Vector4((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
cp.multiplyScalar(2/cp.dot(q));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;return true};
const fr=new T.Frustum(),box3=new T.Box3();

ren.render=(sc,c)=>{if(sc!==scene)return r0(sc,c);
const on=S.cine&&S.gfx!==2;dome.visible=on;if(!on){scene.environment=null;return r0(sc,c)}
const now=performance.now(),dt=Math.min(.1,(now-last)/1000||.016);last=now;const rt_=window.realNow?realNow():now,rdt=Math.min(.1,(rt_-lastReal)/1000);lastReal=rt_;time.value=now/1000;
// خفّض الجودة تلقائياً على الأجهزة الضعيفة
if(!window.CINE_FIXED&&!lite&&!document.hidden){slow=rdt>.04?slow+rdt:Math.max(0,slow-rdt*2);if(slow>5)lite=true}
alloc();if(!dome.parent)scene.add(dome);dome.position.copy(c.position);if(c.far<700||c.near<.3){c.far=700;c.near=.35;c.updateProjectionMatrix()}
golden.value=S.golden?1:0;skyMat.uniforms.day.value=Math.max(0,Math.min(1,.5+Math.cos(now/1000/240*Math.PI*2)))*.7+.3;
sunW.value.copy(sun.position).sub(sun.target.position).normalize();sunView.value.copy(sunW.value).transformDirection(c.matrixWorldInverse);
if(now>scanAt){scanAt=now+1500;scan();scene.traverse(o=>{if(o.isMesh&&!o.userData.cine&&isFlatWater(o)){o.material=waterM;o.userData.cine=1;waters.push(o)}})}
bakeEnv();
// الضوء غير المباشر يأتي من خريطة السماء، فنقلل الضوء المسطح (غلاف الساعة الذهبية يعيد القيم بعد الرسم)
const hemis=scene.children.filter(o=>o.isHemisphereLight),hk=hemis.map(h=>h.intensity),sk=sun.intensity;hemis.forEach(h=>h.intensity*=.68);sun.intensity*=1.25;
lights.forEach((l,i)=>l.intensity=1.0+Math.sin(now*.013+i*7)*.18+Math.sin(now*.031+i)*.12);
const size=lite?2048:4096;if(sun.shadow.mapSize.x!==size){sun.shadow.mapSize.set(size,size);sun.shadow.map&&sun.shadow.map.dispose();sun.shadow.map=null}
sun.shadow.radius=lite?2.5:4;sun.shadow.bias=-.0002;sun.shadow.normalBias=.07;
const tm=ren.toneMapping,exp=ren.toneMappingExposure;ren.toneMapping=T.NoToneMapping;
if(!warm){warm=true;scene.traverse(o=>{o.material&&(o.material.needsUpdate=true)})}
c.updateMatrixWorld();
// انعكاس مستوٍ للماء فقط عندما يظهر على الشاشة
curVP.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);fr.setFromProjectionMatrix(curVP);
const seeWater=!lite&&waters.some(w=>{box3.setFromObject(w);return fr.intersectsBox(box3)});refl.on.value=0;
if(seeWater&&mirror(c)){const vis=waters.map(w=>w.visible);waters.forEach(w=>w.visible=false);dome.position.copy(refl.cam.position);ren.setRenderTarget(refl.rt);ren.clear();r0(sc,refl.cam);dome.position.copy(c.position);waters.forEach((w,i)=>w.visible=vis[i]);refl.on.value=1;ren.shadowMap.autoUpdate=false}
ren.setRenderTarget(R.scn);ren.clear();r0(sc,c);ren.shadowMap.autoUpdate=true;
const inv=c.projectionMatrixInverse,D=R.scn.depthTexture,color=R.scn.texture;
let u=aoP.uniforms;u.tD.value=D;u.tC.value=color;u.invP.value.copy(inv);u.proj.value.copy(c.projectionMatrix);u.px.value.set(1/W,1/H);draw(aoP,R.ao);
u=volP.uniforms;u.tD.value=D;u.invP.value.copy(inv);u.camW.value.copy(c.matrixWorld);u.camP.value.copy(c.position);u.shadowM.value.copy(sun.shadow.matrix);u.tS.value=sun.shadow.map&&sun.shadow.map.texture;u.sunCol.value.copy(sun.color);u.density.value=(S.golden?.0062:.0034)*skyMat.uniforms.day.value;draw(volP,R.vol);
u=comboP.uniforms;u.tD.value=D;u.invP.value.copy(inv);u.tC.value=color;u.tAO.value=R.ao.texture;u.tV.value=R.vol.texture;u.px.value.set(1/W,1/H);draw(comboP,R.combo);
const focusAt=battle?battle.hero.g.position:(mode||me.visible&&mode?me.position:null);
const fd=focusAt?c.position.distanceTo(focusAt):c.position.distanceTo(window.__focus||V3(c.position.x,0,c.position.z).add(V3(0,0,-1).applyQuaternion(c.quaternion).setY(0).normalize().multiplyScalar(c.position.y/.65)));
u=lensP.uniforms;u.tD.value=D;u.invP.value.copy(inv);u.tC.value=R.combo.texture;u.px.value.set(1/W,1/H);u.focus.value=fd;u.aperture.value=(mode===2?1:mode||battle?2.8:3.2)*H/720;
u.camW.value.copy(c.matrixWorld);u.prevVP.value.copy(prevVP);u.mbk.value=prevPos.distanceTo(c.position)>3?0:Math.min(1,.016/dt)*.75;draw(lensP,R.lens);
prevVP.copy(curVP);prevPos.copy(c.position);
let src=R.lens.texture;for(let i=0;i<3;i++){const a=R['a'+i],b=R['b'+i];if(i===0){brightP.uniforms.tC.value=src;draw(brightP,a)}else{blurP.uniforms.tC.value=src;blurP.uniforms.d.value.set(0,0);draw(blurP,a)}
blurP.uniforms.tC.value=a.texture;blurP.uniforms.d.value.set(1/a.width,0);draw(blurP,b);blurP.uniforms.tC.value=b.texture;blurP.uniforms.d.value.set(0,1/a.height);draw(blurP,a);src=a.texture}
u=gradeP.uniforms;u.tC.value=R.lens.texture;u.b0.value=R.a0.texture;u.b1.value=R.a1.texture;u.b2.value=R.a2.texture;u.exposure.value=S.golden?1.42:1.2;draw(gradeP,R.ldr);
fxaaP.uniforms.tC.value=R.ldr.texture;fxaaP.uniforms.px.value.set(1/W,1/H);draw(fxaaP,null);
ren.toneMapping=tm;ren.toneMappingExposure=exp;ren.domElement.style.filter='';hemis.forEach((h,i)=>h.intensity=hk[i]);sun.intensity=sk};
window.cinema={waters,get lite(){return lite}};

const cb=btn('',()=>{S.cine=!S.cine;label();scanAt=0;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}),label=()=>cb.textContent=S.cine?'🎬 سينمائي':'🎞 عادي';cb.id='cinebtn';label();$('dock')&&$('dock').appendChild(cb);
})();
