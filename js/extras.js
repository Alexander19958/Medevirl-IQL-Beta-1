const QUESTS=[['جنّد 5 جنود',()=>S.sword+S.archer>=5,100],['ابنِ الحدادة',()=>bl('smith'),150],['ابلغ المستوى 3',()=>S.lv>=3,200],['احتل حصن الذئاب',()=>W.own[5],400],['احتل قلعة الغراب',()=>W.own[6],1000],['احتل قلعة النسر',()=>typeof CASTLE3!=='undefined'&&W.own[CASTLE3],600],['اهزم ملك الأعداء',()=>S.king,3000]];
S.q=S.q||0;
function quest(){const q=QUESTS[S.q];if(!q||!q[1]())return;S.q++;S.gold+=q[2];snd(880,.4);say(S.q===QUESTS.length?'أصبحت ملك البلاد! أكملت كل المهام.':'إنجاز جديد: '+q[0]+'، مكافأتك '+q[2]+' ذهب.')}
let ac;function snd(f,d=.12,type='triangle'){if(S.mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const DAY=new THREE.Color(0x8f9aa0),NIGHT=new THREE.Color(0x151b2a);
function sky(t){const k=Math.max(0,Math.min(1,.5+Math.cos(t/240*Math.PI*2)));scene.background.copy(NIGHT).lerp(DAY,k);scene.fog.color.copy(scene.background);sun.intensity=.25+.85*k;ren.toneMappingExposure=.6+.3*k}
const menu=$('menu'),DIFF={0.7:'سهل',1:'عادي',1.4:'صعب'};S.diff=S.diff||1;
function menuUI(){$('diff').textContent='الصعوبة: '+DIFF[S.diff];$('mute').textContent=S.mute?'الصوت: مطفأ':'الصوت: يعمل'}
function toggle(){menu.hidden=!menu.hidden;for(const k in keys)keys[k]=false;menuUI()}
$('play').onclick=$('mbtn').onclick=toggle;$('diff').onclick=()=>{S.diff=S.diff===1?1.4:S.diff===1.4?.7:1;menuUI()};$('mute').onclick=()=>{S.mute=!S.mute;menuUI()};
$('exp').onclick=()=>{const c=$('code');c.value=JSON.stringify(S);c.select()};
$('imp').onclick=()=>{try{const v=$('code').value,o=JSON.parse(v);if(!o.plots||v.includes('<'))throw 0;localStorage.setItem(KEY,v);S=null;location.reload()}catch(e){$('code').value='';$('code').placeholder='النص غير صالح، الصق نص الحفظ كاملاً'}};
$('reset').onclick=function(){if(!this.dataset.y){this.dataset.y=1;this.textContent='اضغط مرة أخرى لمسح التقدم';return}try{localStorage.removeItem(KEY)}catch(e){}S=null;location.reload()};
addEventListener('keydown',e=>{if(e.code==='Escape')toggle()});menuUI();
const steed=new THREE.Group();scene.add(steed);steed.visible=false;let mounted=true;
{const c=0x4a3022,d=0x231710;box(.55,.6,1.5,c,0,.95,0,steed);const n=box(.3,.8,.35,c,0,1.4,.75,steed);n.rotation.x=.5;box(.28,.3,.6,c,0,1.7,1.08,steed);box(.08,.55,.5,d,0,1.55,.68,steed);box(.1,.7,.14,d,0,.85,-.82,steed);box(.6,.1,.6,0x5a2a22,0,1.29,0,steed);for(const x of[-.2,.2])for(const z of[-.6,.6]){box(.14,.65,.16,c,x,.35,z,steed);box(.16,.12,.18,d,x,.06,z,steed)}}
function ride(dt){const B=battle,o=B?B.hero.g:me,on=S.horse&&mounted&&(B?B.hero.hp>0:mode>0);steed.visible=!!on;if(!on){if(!B)me.position.y=0;return}
const f=B?B.face:myFace,v=dt&&(keys.KeyW||keys.ArrowUp)?1:0,p=o.position;p.x+=Math.sin(f)*v*dt*3.5;p.z+=Math.cos(f)*v*dt*3.5;p.y=.75+(v?Math.abs(Math.sin(performance.now()/90))*.12:0);steed.position.set(p.x,p.y-.75,p.z);steed.rotation.y=f;o.rotation.y=f;if(!B){goal.set(p.x,0,p.z);return}
if(v)B.units.forEach(u=>{if(u.side&&u.hp>0&&!(u.tr>performance.now())&&Math.hypot(u.g.position.x-p.x,u.g.position.z-p.z)<1.4){u.tr=performance.now()+1000;hit(u,18)}})}
let bowOn=false;
function shoot(){const B=battle,h=B.hero.g.position,fx=Math.sin(B.face),fz=Math.cos(B.face);let best=null,d=20;B.units.forEach(u=>{if(!u.side||u.hp<=0)return;const x=u.g.position.x-h.x,z=u.g.position.z-h.z,l=Math.hypot(x,z);if(l<d&&(x*fx+z*fz)/l>.9){d=l;best=u}});
const m=box(.05,.05,.8,0xd8c9a0,h.x,1.4,h.z);m.rotation.y=B.face;B.arrows.push({m,from:m.position.clone(),to:best?best.g.position.clone().setY(1):new THREE.Vector3(h.x+fx*16,.3,h.z+fz*16),t:0});if(best)hit(best,(22+S.gear.w*5)*(1+.2*rk('str')))}
const fort=new THREE.Group();scene.add(fort);fort.visible=false;
for(const x of[-9,9]){box(14,3.5,1,0x77726a,x,1.75,26,fort);cyl(1.4,1.6,6,0x827d72,x*1.8,3,26,fort);cyl(0,1.9,2,0x4a1c18,x*1.8,7,26,fort,8)}
box(4,2.6,.1,0x0d0b09,0,1.3,26.4,fort);box(4.2,1.2,1,0x77726a,0,3.4,26,fort);for(let x=-15;x<=15;x+=2)box(.9,.6,1,0x827d72,x,4.3,26,fort);
const title=()=>{const k=S.kills||0;return k>=300?'أسطورة':k>=150?'أمير':k>=60?'قائد':k>=20?'فارس':'فلاح'};
let arena=false;const MATES={1:['رولاند الدرع',400,false,160,0x33506b],2:['إيزولد الرامية',400,true,90,0x5a3a52],3:['غاريث السيّاف',500,false,130,0x2f5a4a]};
const birds=[],puffs=[];for(let i=0;i<8;i++){const b=box(.5,.04,.14,0x1c1a18,0,9,0);b.castShadow=false;birds.push(b)}
[[-16,7],[-12,8],[-16,11],[-11,12],[-14,15]].forEach(([x,z])=>{for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),new THREE.MeshBasicMaterial({color:0xb9b6b0,transparent:true,opacity:.35}));scene.add(p);puffs.push({p,x:x+.6,z,o:i/3})}});
function ambient(t){birds.forEach((b,i)=>{const a=t*.25+i*.3;b.position.set(Math.cos(a)*(12+i),9+i%3+Math.sin(t*2+i)*.3,Math.sin(a)*(12+i));b.rotation.y=-a;b.rotation.z=Math.sin(t*8+i)*.35});puffs.forEach(s=>{const k=(t*.25+s.o)%1;s.p.position.set(s.x+k,3+k*2.5,s.z);s.p.scale.setScalar(.6+k*1.6)})}
