// النهر والطرق والقرية والمرعى
box(5,.06,70,0x4a86ad,-22,.02,0);box(5,.3,3,0x7a5632,-22,.15,2);
box(36,.04,1.4,0xb59a6a,-7,.03,3.8);box(1.4,.05,26,0xb59a6a,-7,.03,3);
function house(x,z){box(2.2,1.5,1.9,0xd8c49a,x,.75,z);const r=cyl(0,1.9,1.2,0x7d3f2a,x,2.1,z,scene,4);r.rotation.y=Math.PI/4;box(.5,.9,.1,0x2e2016,x,.45,z+1);for(const d of[-1.08,0,1.08]){if(d)for(const e of[-.93,.93])box(.12,1.5,.12,0x3a2a1c,x+d,.75,z+e)}for(const h of[.1,1.45])box(2.26,.12,1.96,0x3a2a1c,x,h,z);box(.3,.9,.3,0x5d574e,x+.6,2.3,z);for(const d of[-.65,.65])box(.3,.35,.05,0x1c1712,x+d,.95,z+.97)}
[[-16,7],[-12,8],[-16,11],[-11,12],[-14,15],[-17,-2]].forEach(h=>house(...h));
cyl(.8,.8,.7,0x8d887c,-12,.35,12);box(2,4,2,0xcfc7b4,-16,2,-6);cyl(0,1.6,2,0x4a5566,-16,5,-6,scene,4);
for(let x=10;x<=19;x+=1.5)for(const z of[-10,-2])box(.15,.8,.15,0x6b4a2c,x,.4,z);
for(let z=-10;z<=-2;z+=1.6)for(const x of[10,19])box(.15,.8,.15,0x6b4a2c,x,.4,z);
const rnd=(a,b)=>a+Math.random()*(b-a),beasts=[],folk=[];
function walker(g,area){g.userData={area,to:null};g.position.set(rnd(area[0],area[1]),0,rnd(area[2],area[3]));scene.add(g);return g}
function animal(k){const a=ANIMALS[k],g=new THREE.Group();box(.6,.5,.9,a.c,0,.55,0,g);box(.35,.35,.35,k==='sheep'?0x33251a:a.c,0,.85,.55,g);for(const x of[-.2,.2])for(const z of[-.3,.3])box(.1,.35,.1,k==='chicken'?0xe0a020:0x33251a,x,.17,z,g);if(k==='chicken')box(.08,.18,.2,0xc0392b,0,1.1,.55,g);g.scale.setScalar(a.s);beasts.push(walker(g,[11,18,-9,-3]))}
function person(c,area){const g=new THREE.Group();box(.45,.7,.3,c,0,.55,0,g);cyl(.13,.15,.26,0xb08062,0,1.07,0,g);cyl(.09,.19,.17,0x4a3a28,0,1.27,0,g);for(const x of[-.11,.11])box(.14,.3,.16,0x302a24,x,.12,0,g);folk.push(walker(g,area))}
for(const k in ANIMALS)for(let i=0;i<Math.min(S.animals[k],8);i++)animal(k);
for(let i=0;i<7;i++)person([0x5a4a3a,0x44505a,0x6a5038][i%3],[-18,-9,3,16]);
const farmer=()=>person(0x4d6b2c,[-5,5,-4,4]);for(let i=0;i<S.farmers;i++)farmer();
const T=new THREE.Vector3(),goal=new THREE.Vector3(),map=$('map'),mx=map.getContext('2d');
map.onclick=e=>{const r=map.getBoundingClientRect();goal.set((e.clientX-r.left)/r.width*48-24,0,(e.clientY-r.top)/r.height*48-24)};
function drawMap(){const P=v=>(v+48)/96*130,R=(c,x,z,w,h)=>{mx.fillStyle=c;mx.fillRect(P(x-w/2),P(z-h/2),w/96*130,h/96*130)};
R('#6f9147',0,0,96,96);R('#4a86ad',-22,0,5,96);R('#b59a6a',-1.5,5.2,37,1.4);R('#a8a293',0,-11,9,5);R('#6b4527',0,0,10,8);R('#c2452f',-9,0,4,3);R('#4a5566',9,0,4,3);R('#d8c49a',-14,10,7,10);R('#c9b37a',14.5,-6,9,8);R('#3b2b33',0,17,11,4);
beasts.concat(folk).forEach(g=>R('#fff',g.position.x,g.position.z,.8,.8));if(battle)battle.units.forEach(u=>u.hp>0&&R(u.side?'#e00':'#5af',u.g.position.x,u.g.position.z,1.2,1.2));
mx.strokeStyle='#ffe14d';mx.lineWidth=2;mx.strokeRect(P(T.x)-10,P(T.z)-10,20,20);mx.fillStyle='#fff';mx.font='10px sans-serif';mx.textAlign='center';[['القلعة',0,-15],['القرية',-14,3],['المرعى',14,-12],['العدو',0,22],['السوق',-9,-3],['الثكنة',9,-3]].forEach(l=>mx.fillText(l[0],P(l[1]),P(l[2])))}
function life(dt,t){beasts.concat(folk).forEach((g,i)=>{const u=g.userData,a=u.area;if(!u.to)u.to=new THREE.Vector3(rnd(a[0],a[1]),0,rnd(a[2],a[3]));const d=u.to.clone().sub(g.position);d.y=0;if(d.length()<.2){if(Math.random()<dt*.5)u.to=null;g.position.y=0;return}d.normalize();g.position.addScaledVector(d,dt*1.3);g.position.y=Math.abs(Math.sin(t*7+i))*.08;g.rotation.y=Math.atan2(d.x,d.z)});T.lerp(goal,Math.min(1,dt*5));drawMap()}
const drops=new Float32Array(2400);for(let i=0;i<2400;i+=3){drops[i]=Math.random()*50-25;drops[i+1]=Math.random()*18;drops[i+2]=Math.random()*50-25}
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(drops,3));const rainy=new THREE.Points(rg,new THREE.PointsMaterial({color:0xaabbd0,size:.09}));scene.add(rainy);rainy.visible=false;
function rain(dt,t){rainy.visible=t%180>130;if(!rainy.visible)return;for(let i=1;i<2400;i+=3){drops[i]-=dt*16;if(drops[i]<0)drops[i]=18}rg.attributes.position.needsUpdate=true;scene.background.multiplyScalar(.75)}
function event(){const e=Math.floor(Math.random()*4);if(e===0){S.gold+=80;say('قافلة تجار مرّت بأرضك ودفعت 80 ذهب.')}else if(e===1){S.sword+=Math.min(2,room());drawArmy();say('متطوعان من القرية انضما لجيشك.')}else if(e===2){for(const k in CROPS)S.price[k]*=2;say('مجاعة بالجوار: أسعار المحاصيل تضاعفت!')}else{S.raid=Math.min(S.raid,30);say('الكشافة: غارة تقترب، استعد!')}}
function counter(){const owned=Object.keys(W.own);if(!owned.length)return;const i=owned.find(k=>+k>(W.lastHit??-1))??owned[0];W.lastHit=+i;W.gar=W.gar||{};if((W.gar[i]||0)>=3){W.gar[i]-=3;say('الحامية صدّت هجوماً على '+TOWNS[i][0]+'.')}else{delete W.own[i];say('خسرت '+TOWNS[i][0]+' لأن حاميتها ضعيفة!')}}
function work(){S.timer.m=(S.timer.m||0)+1;if(S.timer.m>=90){S.timer.m=0;if(bl('camp')){S.sword+=Math.min(bl('camp'),room());drawArmy()}}S.timer.c=(S.timer.c||0)+1;if(S.timer.c>=240){S.timer.c=0;counter()}S.timer.e=(S.timer.e||0)+1;if(S.timer.e>=100&&!battle){S.timer.e=0;event()}S.timer.h=(S.timer.h||0)+1;if(S.timer.h>=30){S.timer.h=0;S.gold+=15*bl('house')}for(const k in ANIMALS){const a=ANIMALS[k],n=S.animals[k];if(!n)continue;S.timer[k]=(S.timer[k]||0)+1;if(S.timer[k]>=a.t){S.timer[k]=0;S.inv[a.good]+=n;if(tab==='market')ui()}}
let left=S.farmers;S.plots.forEach((p,i)=>{if(left&&p.crop&&p.age>=CROPS[p.crop].t){left--;const c=CROPS[p.crop];S.inv[p.crop]++;if(S.gold>=c.seed){S.gold-=c.seed;p.age=0}else p.crop=null;drawPlot(i);if(tab==='market')ui()}})}
