// إعادة بناء القلعة والأسوار والجبال، خريطة مصغرة وخريطة حملة جديدتان
{const T=THREE;
// ---- القلعة من قطع الحزم ----
const tall=m=>new T.Box3().setFromObject(m).getSize(new T.Vector3()).y;
const tower=(par,x,z,w,mids)=>{const g=new T.Group();g.position.set(x,0,z);par.add(g);let y=0;for(const k of['tbase',...Array(mids).fill('tmid'),'troof']){const m=pack.model(k,w,g);if(!m)return;const h=tall(m);m.position.y+=y;y+=h*.98}};
const wallRun=(par,x1,z1,x2,z2,h)=>{const len=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(len/1.6)),step=len/n;for(let i=0;i<n;i++){const k=(i+.5)/n,g=new T.Group();g.position.set(x1+(x2-x1)*k,0,z1+(z2-z1)*k);g.rotation.y=-Math.atan2(z2-z1,x2-x1);par.add(g);const m=pack.model('wall',step,g);if(m)m.scale.y*=h}};
const keep=new T.Group();scene.add(keep);let built2='';
const castleBuild=()=>{const sig=(S.castle||1)+':'+S.wall;if(!window.pack||!pack.lib.tbase||!pack.lib.tmid||!pack.lib.troof||sig===built2)return;built2=sig;const lv=S.castle||1;keep.clear();
// إخفاء القلعة القديمة
const p=new T.Vector3();scene.traverse(o=>{if(o.isMesh&&Math.abs(o.scale.x*(o.geometry.parameters&&o.geometry.parameters.width||1)-8)<.01&&Math.abs(o.position.z+12)<.01&&o.parent!==scene)o.parent.visible=false});
tower(keep,0,-13,2.4,1+(lv>3));for(const x of[-2.8,2.8]){tower(keep,x,-12,1.5,1);tower(keep,x,-14,1.3,lv>2?1:0)}
for(const[x,r]of[[-4.8,1.57],[4.8,-1.57]]){const g=new T.Group();g.position.set(x,0,-9.5);g.rotation.y=r;keep.add(g);pack.model(x<0?'home_B':'barracks',2.8,g)}
const well=new T.Group();well.position.set(2.6,0,-8);keep.add(well);pack.model('well',1.3,well)};
const prev=drawWalls;drawWalls=()=>{prev();if(!window.pack||!pack.lib.wall||!pack.lib.tbase||!pack.lib.tmid||!pack.lib.troof)return;walls.children.forEach(o=>{if(!o.userData.mine&&o.name!=='keepwall'&&!(o.type==='Group'&&o.children.some(c=>c.type==='Group')))o.visible=false});const g=new T.Group();g.userData.mine=true;walls.add(g);const h=.8+Math.min(S.wall,6)*.1,hi=S.wall>=4?2:1;
wallRun(g,-7,-15,7,-15,h);wallRun(g,-7,-15,-7,-5.3,h);wallRun(g,7,-15,7,-5.3,h);wallRun(g,-7,-5.3,-2.2,-5.3,h);wallRun(g,2.2,-5.3,7,-5.3,h);
for(const x of[-7,7])for(const z of[-15,-5.3])tower(g,x,z,1.7,hi);for(const x of[-2,2])tower(g,x,-5.3,1.3,hi)};
// ---- جبال وتلال وغيوم ----
const clouds=[];const land=()=>{if(!window.pack||!pack.lib.mountain_A_grass_trees)return false;const p=new T.Vector3(),spots=[];scene.traverse(o=>{const q=o.isMesh&&o.geometry.parameters;if(!q||!(q.radius>=3||q.radiusBottom>=3)||!/Cone|Cylinder/.test(o.geometry.type))return;o.getWorldPosition(p);o.geometry.computeBoundingSphere();const r=o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.z);if(Math.hypot(p.x,p.z)<34)return;o.visible=false;if(!spots.some(s=>Math.hypot(s[0]-p.x,s[1]-p.z)<6))spots.push([p.x,p.z,r])});
spots.forEach(([x,z,r],i)=>{const g=new T.Group();g.position.set(x,-.6,z);g.rotation.y=i*2.1;scene.add(g);pack.model(['mountain_A_grass_trees','mountain_B_grass_trees','mountain_C_grass'][i%3],Math.max(12,r*2.4),g)});
for(let i=0;i<7;i++){const g=new T.Group();g.position.set(-60+i*21,17+i%3*3,-30-(i%4)*11);scene.add(g);pack.model('cloud_big',5+i%3*2,g);g.traverse(o=>{o.castShadow=false});clouds.push(g)}return true};
let landed=false;setInterval(()=>{castleBuild();if(window.pack&&pack.lib.wall&&pack.lib.tbase&&pack.lib.tmid&&pack.lib.troof&&!walls.children.some(o=>o.userData.mine))drawWalls();if(!landed)landed=land();clouds.forEach(c=>{c.position.x+=.12;if(c.position.x>75)c.position.x=-75})},600);
// ---- الخريطة المصغرة ----
const mm=document.createElement('canvas');mm.id='kmap';mm.width=mm.height=300;view.appendChild(mm);const m=mm.getContext('2d'),P=v=>(v+48)/96*300;
const dot=(x,z,c,r)=>{m.fillStyle=c;m.beginPath();m.arc(P(x),P(z),r,0,7);m.fill()},rect=(x,z,w,h,c)=>{m.fillStyle=c;m.fillRect(P(x-w/2),P(z-h/2),w/96*300,h/96*300)};
setInterval(()=>{mm.hidden=!menu.hidden;const lim=window.landLimit?landLimit():18;rect(0,0,96,96,'#566b33');rect(-22,0,5,96,'#2f7fa0');
m.strokeStyle='#ffffff55';m.setLineDash([6,5]);m.strokeRect(P(-lim),P(-lim),lim/48*300,lim/48*300);m.setLineDash([]);rect(0,6.5,80,1.2,'#c9b183');
for(const[x,z,c]of[[15,-14,'#24401f'],[-13,-14,'#d8d5cc'],[17,15,'#9a5a38'],[-13,17,'#b08050']])dot(x,z,c,9);
rect(0,-10.1,14,9.8,'#cfc9ba');rect(0,-12,5,3,'#a8382e');for(const f of S.forts||[])rect(f.x,f.z,f.t==='road'?3:2.4,1.2,f.t==='road'?'#c9b183':'#eee8da');for(const b of S.hamlet||[]){rect(b.x,b.z,2.6,2.6,'#101116');rect(b.x,b.z,1.8,1.8,b.done?'#f0e3c4':'#888')}
if(battle){for(const u of battle.units)if(u.hp>0)dot(u.g.position.x,u.g.position.z,u===battle.hero?'#ffd24a':u.side?'#ff2b2b':'#4aa3ff',u===battle.hero?7:4)}else{dot(me.position.x,me.position.z,'#ffd24a',7);for(const i of(S.plan&&S.plan.s)||[]){const[x,z]=[[0,28],[26,6],[-17,6],[0,-27]][i];dot(x,z,'#E21B2D',10);m.fillStyle='#fff';m.font='bold 16px sans-serif';m.textAlign='center';m.fillText('⚔',P(x),P(z)+6)}}},200);
}
setInterval(()=>{const mm=$('kmap'),r=map.getBoundingClientRect(),v=view.getBoundingClientRect();if(mm&&r.width){for(const[k,x]of[['position','fixed'],['left',r.left+'px'],['top',r.top+'px'],['right','auto'],['bottom','auto'],['width',r.width+'px'],['height',r.height+'px']])mm.style.setProperty(k,x,'important')}const p=$('panel');document.body.style.setProperty('--pb',(p.offsetHeight?innerHeight-p.getBoundingClientRect().top+4:8)+'px');const d=$('dbar');if(d&&innerWidth<700&&!battle)d.style.bottom=(innerHeight-p.getBoundingClientRect().top+66)+'px'},300);
setInterval(()=>{const d=$("dbar");if(d&&menu.hidden&&!world.hidden)d.style.visibility="hidden"},50);
