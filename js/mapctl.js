// كاميرا خريطة الحملة: سحب وتكبير وخريطة مصغرة
{const WW=2400,WH=1500,sc=$('wscroll'),wrap=document.createElement('div');wrap.id='mapwrap';sc.before(wrap);
wrap.innerHTML='<canvas id="vc" aria-label="خريطة الحملة: اسحب للتحريك، اضغط للسفر"></canvas><canvas id="mm" width="224" height="140" aria-label="خريطة مصغرة"></canvas><div id="zoom"><button data-z="in" title="تكبير">+</button><button data-z="out" title="تصغير">−</button><button data-z="me" title="مكاني">◎</button><button data-z="all" title="كل الخريطة">⛶</button></div><div id="tip" hidden></div>';
const vc=$('vc'),vx=vc.getContext('2d'),mm=$('mm'),mx2=mm.getContext('2d'),tip=$('tip');
const cam2={x:W.x*WW,y:W.y*WH,z:1},tg={x:W.x*WW,y:W.y*WH,z:1};let follow=true,drag=null,moved=0,pinch=0,hover=null,last=performance.now();const pts=new Map(),held={};
const minZ=()=>Math.min(vc.clientWidth/WW,vc.clientHeight/WH)||.3,cz=z=>Math.max(minZ(),Math.min(2.2,z));
function bound(c){const hw=vc.clientWidth/2/c.z,hh=vc.clientHeight/2/c.z;c.x=hw*2>=WW?WW/2:Math.max(hw,Math.min(WW-hw,c.x));c.y=hh*2>=WH?WH/2:Math.max(hh,Math.min(WH-hh,c.y))}
const local=e=>{const r=vc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},toWorld=([px,py],c=cam2)=>[c.x+(px-vc.clientWidth/2)/c.z,c.y+(py-vc.clientHeight/2)/c.z];
function zoomAt(f,p){const at0=p||[vc.clientWidth/2,vc.clientHeight/2],w=toWorld(at0,tg);tg.z=cz(tg.z*f);tg.x=w[0]-(at0[0]-vc.clientWidth/2)/tg.z;tg.y=w[1]-(at0[1]-vc.clientHeight/2)/tg.z;bound(tg)}
vc.addEventListener('wheel',e=>{e.preventDefault();follow=false;zoomAt(Math.exp(-e.deltaY*.0015),local(e))},{passive:false});
vc.onpointerdown=e=>{vc.setPointerCapture(e.pointerId);pts.set(e.pointerId,local(e));drag=local(e);moved=pts.size>1?99:0;pinch=0};
vc.onpointermove=e=>{const p=local(e);if(!pts.has(e.pointerId)){hover=p;return}pts.set(e.pointerId,p);
if(pts.size>1){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){follow=false;zoomAt(d/pinch,[(a[0]+b[0])/2,(a[1]+b[1])/2])}pinch=d;return}
const dx=p[0]-drag[0],dy=p[1]-drag[1];drag=p;moved+=Math.hypot(dx,dy);if(moved>5){follow=false;hover=null;vc.style.cursor='grabbing';cam2.x=tg.x-=dx/cam2.z;cam2.y=tg.y-=dy/cam2.z;bound(tg);bound(cam2)}};
const release=e=>{pts.delete(e.pointerId);pinch=0;vc.style.cursor=''};
vc.onpointerup=e=>{const click=pts.has(e.pointerId)&&moved<=5&&e.button===0;release(e);if(!click)return;const[x,y]=toWorld(local(e)),r=wc.getBoundingClientRect();follow=true;wc.onclick({clientX:r.left+x/WW*r.width,clientY:r.top+y/WH*r.height})};
vc.onpointercancel=release;vc.onpointerleave=()=>hover=null;
let mdown=false;const miniGo=e=>{const r=mm.getBoundingClientRect();follow=false;tg.x=(e.clientX-r.left)/r.width*WW;tg.y=(e.clientY-r.top)/r.height*WH;bound(tg)};
mm.onpointerdown=e=>{mdown=true;mm.setPointerCapture(e.pointerId);miniGo(e)};mm.onpointermove=e=>{if(mdown)miniGo(e)};mm.onpointerup=mm.onpointercancel=()=>mdown=false;
wrap.querySelectorAll('#zoom button').forEach(b=>b.onclick=()=>{const k=b.dataset.z;if(k==='in'){zoomAt(1.35)}else if(k==='out'){follow=false;zoomAt(1/1.35)}else if(k==='me'){follow=true;tg.z=cz(1.1)}else{follow=false;tg.z=minZ();tg.x=WW/2;tg.y=WH/2}});
addEventListener('keydown',e=>{if(world.hidden||!menu.hidden)return;if(/^(Key[WASD]|Arrow)/.test(e.code)){held[e.code]=true;e.preventDefault()}if(e.key==='+'||e.key==='=')zoomAt(1.25);if(e.key==='-')zoomAt(.8);if(e.code==='Space'){e.preventDefault();follow=true}if(e.code==='Escape')world.hidden=true});
addEventListener('keyup',e=>held[e.code]=false);$('wbtn').addEventListener('click',()=>{follow=true;cam2.x=tg.x=W.x*WW;cam2.y=tg.y=W.y*WH});
function tooltip(){let t=null;if(hover&&!drag_()){const[x,y]=toWorld(hover),i=TOWNS.findIndex(t=>Math.hypot(t[1]*WW-x,t[2]*WH-y)<40);if(i>=0)t=i}
tip.hidden=t===null;vc.style.cursor=pts.size?'grabbing':t===null?'':'pointer';if(t===null)return;const d=TOWNS[t],f=d[6];
tip.textContent=[d[0],f===undefined?'':REALMS[f][0]+' | العلاقة '+S.rel[f],d[4]?'قلعة، قوتها '+d[4]:'',`المسافة ${Math.round(Math.hypot(d[1]-W.x,d[2]-W.y)*100)}`].filter(Boolean).join('\n');
tip.style.left=Math.min(hover[0]+16,vc.clientWidth-190)+'px';tip.style.top=Math.min(hover[1]+16,vc.clientHeight-100)+'px'}
const drag_=()=>pts.size>0&&moved>5;
function draw(){const now=performance.now(),dt=Math.min((now-last)/1000,.1);last=now;const w=vc.clientWidth,h=vc.clientHeight;if(!w||!h)return;const dpr=Math.min(devicePixelRatio,2);if(vc.width!==Math.round(w*dpr)||vc.height!==Math.round(h*dpr)){vc.width=Math.round(w*dpr);vc.height=Math.round(h*dpr)}
const kx=(held.KeyD||held.ArrowRight?1:0)-(held.KeyA||held.ArrowLeft?1:0),ky=(held.KeyS||held.ArrowDown?1:0)-(held.KeyW||held.ArrowUp?1:0);if(kx||ky){follow=false;tg.x+=kx*700*dt/tg.z;tg.y+=ky*700*dt/tg.z}
if(follow&&dest){tg.x=W.x*WW;tg.y=W.y*WH}tg.z=cz(tg.z);bound(tg);const k=Math.min(1,dt*12);cam2.x+=(tg.x-cam2.x)*k;cam2.y+=(tg.y-cam2.y)*k;cam2.z+=(tg.z-cam2.z)*k;
vx.setTransform(dpr,0,0,dpr,0,0);vx.fillStyle='#101116';vx.fillRect(0,0,w,h);vx.drawImage(wc,w/2-cam2.x*cam2.z,h/2-cam2.y*cam2.z,WW*cam2.z,WH*cam2.z);if(window.STORY)STORY.mark(vx,cam2,w,h);
mx2.drawImage(wc,0,0,mm.width,mm.height);const s=mm.width/WW,dot=(x,y,r,c)=>{mx2.fillStyle=c;mx2.beginPath();mx2.arc(x*mm.width,y*mm.height,r,0,7);mx2.fill()};
TOWNS.forEach(t=>{if(t[5]===undefined)dot(t[1],t[2],3.5,t[6]===undefined?'#fff':REALMS[t[6]][1])});dot(W.x,W.y,4.5,'#ffe08a');
mx2.strokeStyle='#fff';mx2.lineWidth=2;mx2.strokeRect((cam2.x-w/2/cam2.z)*s,(cam2.y-h/2/cam2.z)*s,w/cam2.z*s,h/cam2.z*s);tooltip()}
const ws3=worldStep;worldStep=dt=>{ws3(dt);if(!world.hidden)draw()}}
