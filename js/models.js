// شخصيات ومواشي بأسلوب اللعبة: أشكال منحوتة بوجوه وملابس بدل المكعبات
{const M={},mat=(c,met=0)=>M[c+'/'+met]||(M[c+'/'+met]=new THREE.MeshStandardMaterial({color:c,roughness:met?.42:.85,metalness:met,flatShading:true}));
const G={ball:new THREE.IcosahedronGeometry(1,1),tube:new THREE.CylinderGeometry(1,1,1,9),taper:new THREE.CylinderGeometry(.72,1,1,9),cone:new THREE.ConeGeometry(1,1,10),box:new THREE.BoxGeometry(1,1,1),dome:new THREE.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2)};
const put=(p,geo,c,x,y,z,sx,sy=sx,sz=sx,met=0)=>{const m=new THREE.Mesh(G[geo],mat(c,met));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=Math.max(sx,sy,sz)>.09;p.add(m);return m};
const lathe=(p,c,pts,y,met=0,depth=.72)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r,h])=>new THREE.Vector2(r,h)),10),mat(c,met));m.position.y=y;m.scale.z=depth;m.castShadow=m.receiveShadow=true;p.add(m);return m};
const SKIN=[0xb98563,0xa06c4a,0xc99572,0x8d5c3d],HAIR=[0x1d140d,0x3a2616,0x5a3b1e,0x777068];let seed=0;const pick=a=>a[(seed+=3)%a.length];
function human(o){const g=new THREE.Group(),L={},skin=pick(SKIN),hair=pick(HAIR);
const pivot=(par,x,y,key)=>{const p=L[key]=new THREE.Group();p.position.set(x,y,0);par.add(p);return p};
for(const[s,x]of[['L',-.11],['R',.11]]){const leg=pivot(g,x,.74,'l'+s);put(leg,'taper',o.legs,0,-.17,0,.095,.36,.095).rotation.x=Math.PI;const k=pivot(leg,0,-.34,'k'+s);put(k,'taper',o.legs,0,-.15,0,.075,.32,.075).rotation.x=Math.PI;put(k,'tube',o.boots,0,-.29,0,.072,.2,.072);put(k,'ball',o.boots,0,-.39,.05,.078,.06,.13)}
lathe(g,o.tunic,[[0,0],[.23,.0],[.19,.16],[.165,.26],[.22,.48],[.23,.56],[.12,.66],[0,.67]],.66);
put(g,'tube',0x2e1c10,0,.9,0,.185,.07,.14);put(g,'box',0xc9a45c,0,.9,.14,.06,.055,.02,.7);
for(const[s,x]of[['L',-.27],['R',.27]]){const a=pivot(g,x,1.21,'a'+s);put(a,'ball',o.shoulder||o.tunic,0,0,0,o.armor?.115:.085,o.armor?.09:.085,o.armor?.11:.085,o.armor?.6:0);put(a,'taper',o.sleeve,0,-.14,0,.068,.27,.068).rotation.x=Math.PI;put(a,'taper',o.glove||o.sleeve,0,-.37,0,.058,.24,.058,o.armor?.4:0).rotation.x=Math.PI;put(a,'ball',o.glove?o.glove:skin,0,-.52,0,.058,.065,.058)}
put(g,'tube',skin,0,1.35,0,.055,.08,.055);put(g,'ball',skin,0,1.47,0,.115,.135,.12);
for(const x of[-.042,.042]){put(g,'ball',0xf0ece4,x,1.49,.108,.02,.014,.01);put(g,'ball',0x1b120c,x,1.49,.118,.009)}put(g,'ball',skin,0,1.455,.122,.022,.035,.026);
if(o.beard)put(g,'ball',hair,0,1.39,.07,.085,.07,.06);put(g,'ball',hair,0,1.51,-.025,.12,.115,.118);g.userData.L=L;return g}
function equip(g,c,bow,shield){const L=g.userData.L;if(bow){const t=new THREE.Mesh(new THREE.TorusGeometry(.45,.022,5,18,Math.PI),mat(0x4a2f18));t.position.set(0,-.52,.06);t.rotation.set(0,Math.PI/2,-Math.PI/2);L.aL.add(t);put(L.aL,'tube',0xd8d0c0,0,-.52,.06,.004,.9,.004).rotation.x=Math.PI/2;put(g,'tube',0x3a2616,-.08,1.05,-.2,.07,.5,.07).rotation.z=.5;return}
const w=new THREE.Group();w.position.set(0,-.52,.06);L.aR.add(w);put(w,'box',0xd6dade,0,0,.48,.045,.014,.74,.8);put(w,'cone',0xd6dade,0,0,.91,.022,.13,.007,.8).rotation.x=Math.PI/2;put(w,'box',0xc9a45c,0,0,.1,.22,.035,.04,.7);put(w,'tube',0x2e1c10,0,0,.02,.022,.14,.022).rotation.x=Math.PI/2;
if(!shield)return;const s=new THREE.Group();s.position.set(-.07,-.38,.12);L.aL.add(s);const sh=new THREE.Shape();sh.moveTo(-.24,.28);sh.lineTo(.24,.28);sh.quadraticCurveTo(.25,-.12,0,-.36);sh.quadraticCurveTo(-.25,-.12,-.24,.28);
const body=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelSize:.02,bevelThickness:.012,bevelSegments:1}),mat(c,.2));body.castShadow=true;s.add(body);put(s,'ball',0xc8ccd0,0,.03,.06,.06,.06,.035,.8);put(s,'box',0xc8ccd0,0,.03,.052,.035,.5,.01,.7)}
function hero3d(){const g=human({legs:0x22242a,boots:0x111216,tunic:0x1b1c22,sleeve:0x33363f,glove:0x15161a,shoulder:0xaab0b8,armor:true});const L=g.userData.L,red=0xc4141f,steel=0xaab0b8;
lathe(g,steel,[[0,.3],[.19,.3],[.235,.48],[.235,.57],[.13,.66],[0,.67]],.665,.7,.8);lathe(g,red,[[.235,0],[.2,.14],[.185,.22]],.68,0,.8);
put(g,'tube',steel,0,1.45,0,.145,.2,.15,.75);put(g,'dome',steel,0,1.55,0,.145,.11,.15,.75);put(g,'box',0x0b0b0e,0,1.49,.148,.2,.028,.02);put(g,'box',steel,0,1.43,.152,.03,.15,.02,.75);
for(let i=0;i<7;i++)put(g,'ball',red,0,1.67+Math.sin(i*.5)*.07-i*.018,.02-i*.062,.045,.075-i*.004,.07);
const cape=new THREE.PlaneGeometry(.52,.95,4,5),P=cape.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),k=(.475-y)/.95;P.setX(i,P.getX(i)*(1+k*.45));P.setZ(i,-k*k*.22+Math.sin(P.getX(i)*18)*.025*k)}cape.computeVertexNormals();
const c=new THREE.Mesh(cape,new THREE.MeshStandardMaterial({color:red,side:THREE.DoubleSide,roughness:.9}));c.position.set(0,.8,-.2);c.castShadow=true;g.add(c);put(g,'ball',0xc4141f,0,1.23,.17,.038,.038,.025,.5);
for(const k of[L.kL,L.kR]){put(k,'ball',steel,0,0,.045,.07,.08,.055,.7);put(k,'taper',0x6d737c,0,-.16,.012,.085,.27,.085,.6).rotation.x=Math.PI}equip(g,red,false,true);return g}
soldier=(c,bow)=>{let g;if(c===0x6b5426)g=hero3d();else{const enemy=c===0x4a1c18;g=human({legs:0x2c2925,boots:0x1d140d,tunic:c,sleeve:0x6c7176,glove:0x2e2016,shoulder:0x8a8f96,armor:true,beard:(seed%2)===0});
put(g,'dome',enemy?0x3b3d42:0x9aa0a8,0,1.52,0,.138,.14,.142,.7);put(g,'tube',enemy?0x2a2b30:0x70767e,0,1.525,0,.148,.03,.152,.6);put(g,'box',0x70767e,0,1.475,.135,.026,.1,.02,.6);if(enemy)put(g,'cone',0x2a2b30,0,1.71,0,.035,.14,.035,.6);equip(g,c,bow,!bow)}scene.add(g);return g};
const old=(g,fresh)=>{g.clear();g.userData.L=fresh.userData.L;while(fresh.children.length)g.add(fresh.children[0])};
{const k=soldier(0x6b5426,false);old(me,k);scene.remove(k)}drawArmy();
// القرويون والفلاحون
function villager(g,c){const farmer=c===0x4d6b2c,n=human({legs:pick([0x4a3a28,0x2f3038,0x55452f]),boots:0x2a1c10,tunic:c,sleeve:farmer?0xcbb98f:c,beard:seed%3===0});
if(farmer){put(n,'tube',0xcfa95a,0,1.565,0,.23,.02,.23);put(n,'dome',0xcfa95a,0,1.565,0,.13,.1,.13);const t=new THREE.Group();t.position.set(0,-.52,.05);n.userData.L.aR.add(t);put(t,'tube',0x6b4a2c,0,.25,0,.02,1.2,.02);for(const x of[-.08,0,.08])put(t,'box',0x8a8f96,x,.93,0,.018,.18,.018,.6);put(t,'box',0x8a8f96,0,.84,0,.19,.025,.025,.6)}
else if(seed%2){lathe(n,c,[[.27,0],[.2,.28],[.17,.34]],.42);put(n,'dome',pick([0xd8cbb0,0x7a2f2a,0x3f5566]),0,1.49,-.01,.14,.14,.145)}else put(n,'dome',0x4a3322,0,1.54,0,.135,.09,.14);old(g,n)}
folk.forEach((g,i)=>{const c=g.children[0].material.color.getHex();villager(g,c);g.scale.setScalar(.95+(i%3)*.04)});
person=(c,area)=>{const g=new THREE.Group();villager(g,c);folk.push(walker(g,area))};
// المواشي
function beast(g,kind){g.clear();const legs=[],leg=(x,z,y,r,h,c,hoof)=>{const p=new THREE.Group();p.position.set(x,y,z);g.add(p);put(p,'taper',c,0,-h/2,0,r,h,r).rotation.x=Math.PI;put(p,'ball',hoof,0,-h,0,r*.95,r*.7,r*1.1);legs.push(p)};
const eyes=(y,z,dx,r)=>{for(const x of[-dx,dx])put(g,'ball',0x0e0a07,x,y,z,r)};
if(kind==='cow'){const c=0x7a4a2e,w=0xe9e2d4;put(g,'ball',c,0,.66,0,.3,.29,.54);put(g,'ball',w,.19,.72,-.1,.13,.16,.22);put(g,'ball',w,-.2,.62,.18,.12,.15,.17);put(g,'ball',0xd99a8c,0,.42,-.2,.13,.09,.14);
put(g,'taper',c,0,.83,.47,.15,.3,.15).rotation.x=.9;put(g,'ball',c,0,.94,.66,.15,.16,.2);put(g,'ball',0xd9a58f,0,.87,.83,.11,.09,.08);eyes(.99,.79,.095,.022);
for(const s of[-1,1]){put(g,'cone',0xe8dcc0,s*.13,1.1,.62,.028,.16,.028).rotation.z=-s*.7;put(g,'ball',c,s*.19,.99,.6,.09,.035,.05);put(g,'ball',0x2a1a10,s*.03,.87,.905,.016)}
put(g,'tube',c,0,.6,-.55,.022,.45,.022).rotation.x=.25;put(g,'ball',0x2a1a10,0,.37,-.61,.045,.08,.045);for(const x of[-.18,.18])for(const z of[-.32,.32])leg(x,z,.5,.07,.46,c,0x231710)}
else if(kind==='sheep'){const w=0xe8e3d6,d=0x3a2c22;put(g,'ball',w,0,.56,0,.28,.26,.4);for(let i=0;i<22;i++){const a=i*2.4,y=1-(i/11);put(g,'ball',i%3?w:0xf4f0e6,Math.cos(a)*Math.sqrt(1-y*y*.8)*.23,.58+y*.19,Math.sin(a)*.3,.11)}
put(g,'ball',d,0,.68,.45,.105,.12,.15);put(g,'ball',w,0,.8,.41,.1,.08,.1);eyes(.71,.57,.065,.018);for(const s of[-1,1])put(g,'ball',d,s*.14,.71,.41,.08,.03,.045);for(const x of[-.14,.14])for(const z of[-.22,.22])leg(x,z,.36,.045,.34,d,0x140e09)}
else{const w=0xf4efe2,o=0xe0a020;put(g,'ball',w,0,.42,0,.19,.2,.26);put(g,'taper',w,0,.6,.16,.085,.2,.085).rotation.x=.25;put(g,'ball',w,0,.72,.2,.095);put(g,'cone',o,0,.71,.32,.035,.1,.035).rotation.x=Math.PI/2;eyes(.745,.275,.055,.015);
for(let i=0;i<3;i++)put(g,'ball',0xc0392b,0,.825-Math.abs(i-1)*.015,.15+i*.045,.022,.04,.03);put(g,'ball',0xc0392b,0,.66,.28,.022,.04,.02);for(const s of[-1,1])put(g,'ball',0xe0d8c6,s*.17,.44,-.02,.05,.11,.18);put(g,'cone',w,0,.58,-.25,.09,.24,.05).rotation.x=-.8;for(const x of[-.07,.07])leg(x,.02,.24,.022,.22,o,o)}g.userData.legs=legs}
const kindOf=g=>g.scale.x<.6?'chicken':g.scale.x<1?'sheep':'cow';beasts.forEach(g=>{const k=kindOf(g);beast(g,k)});
const animal0=animal;animal=k=>{animal0(k);beast(beasts[beasts.length-1],k)};
// حركة الأرجل
const tick=()=>{const t=performance.now()/1000;folk.forEach(g=>pose(g,t,0,1));beasts.forEach(g=>{const l=g.userData.last||(g.userData.last=g.position.clone()),m=Math.hypot(g.position.x-l.x,g.position.z-l.z)>.003;l.copy(g.position);(g.userData.legs||[]).forEach((p,i)=>p.rotation.x=m?Math.sin(t*8+(i===1||i===2?Math.PI:0))*.45:0)});requestAnimationFrame(tick)};requestAnimationFrame(tick);
// صد البطل، وسقوط القتلى والخيل
const step0=step;step=dt=>{const B=battle;if(keys.KeyB)B.hero.g.userData.guard=performance.now()+90;step0(dt);if(battle!==B)return;
B.units.forEach(u=>{if(u.hp>0||u.fixed||u.down)return;u.down=true;const h=u.g.children.find(c=>c.getObjectByName&&c.getObjectByName('horse'));
if(h){u.g.remove(h);h.position.set(u.g.position.x+.8,.35,u.g.position.z);h.rotation.set(0,u.g.rotation.y,Math.PI/2);scene.add(h);(B.corpses||(B.corpses=[])).push(h)}
u.g.rotation.z=(Math.random()-.5)*.5})};
const end0=endBattle;endBattle=won=>{const B=battle;(B.corpses||[]).forEach(h=>scene.remove(h));end0(won)}}
