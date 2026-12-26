// اللعب أونلاين: اتصال مباشر (WebRTC) برمز غرفة. المضيف هو اللي يحسب المعركة
{let peer=null,conn=null,pal=null,mirror=[],ally=null,duel=false,hp=100,cool=0,isHost=false,last=0;
const panel=document.createElement('div');panel.id='net';panel.hidden=true;
panel.innerHTML='<div><h2>اللعب مع صديق</h2><p id="nst">واحد منكم ينشئ غرفة ويرسل الرمز للثاني.</p><button id="nhost">أنشئ غرفة</button><input id="ncode" dir="ltr" maxlength="6" placeholder="رمز الغرفة" aria-label="رمز الغرفة"><button id="njoin">انضم</button><button id="nduel" disabled>مبارزة بينكم</button><button id="nclose">إغلاق</button></div>';
document.body.appendChild(panel);
const nbtn=btn('أونلاين',()=>panel.hidden=false);nbtn.id='nbtn';document.body.appendChild(nbtn);
const info=t=>{$('nst').textContent=t;say(t)},send=m=>{if(conn&&conn.open)conn.send(m)};
const actor=()=>battle?battle.hero.g:me,facing=()=>battle?battle.face:myFace;
const walking=()=>{if(!mode)setMode()};
function wire(c){conn=c;c.on('open',()=>{panel.hidden=true;menu.hidden=true;walking();$('nduel').disabled=false;pal=soldier(0x7a5a1e,false);pal.position.set(2,0,7);info('صديقك متصل')});
c.on('data',got);c.on('close',()=>{info('انقطع الاتصال بصديقك');if(pal)scene.remove(pal);pal=null;clearMirror();duel=false;conn=null})}
function start(host,code){if(peer)peer.destroy();isHost=host;peer=new Peer(host?'mkq-'+code:undefined,window.PEER_OPTS);
peer.on('error',e=>info(e.type==='peer-unavailable'?'ماكو غرفة بهذا الرمز':'تعذر الاتصال: '+e.type));
if(host){info('رمز الغرفة: '+code+' (أرسله لصديقك)');peer.on('connection',c=>{if(conn)return c.close();wire(c)})}else peer.on('open',()=>{info('جاري الاتصال...');wire(peer.connect('mkq-'+code,{reliable:true}))})}
$('nhost').onclick=()=>start(true,Math.random().toString(36).slice(2,8).padEnd(6,'x'));
$('njoin').onclick=()=>{const c=$('ncode').value.trim().toLowerCase();if(/^[a-z0-9]{6}$/.test(c))start(false,c);else info('الرمز ستة أحرف أو أرقام')};
$('nclose').onclick=()=>panel.hidden=true;
function startDuel(){duel=true;hp=100;panel.hidden=true;walking();me.position.set(isHost?-3:3,0,7);myFace=isHost?Math.PI/2:-Math.PI/2;info('بدأت المبارزة! اضرب بالمسافة أو الماوس، وصد بحرف B')}
$('nduel').onclick=()=>{if(battle)return;send({t:'duel'});startDuel()};
function clearMirror(){mirror.forEach(g=>scene.remove(g));mirror=[]}
function attack(){if(!conn||battle||performance.now()<cool)return;if(!duel&&!mirror.length)return;cool=performance.now()+500;const p=me.position;send({t:duel?'swing':'atk',x:p.x,z:p.z,f:myFace});snd(140,.1,'sawtooth')}
const inFront=(a,f,b)=>{const dx=b.x-a.x,dz=b.z-a.z;return Math.hypot(dx,dz)<2.6&&dx*Math.sin(f)+dz*Math.cos(f)>0};
function got(m){const n=v=>Number.isFinite(v)?v:0;
if(m.t==='pos'&&pal){pal.position.set(n(m.x),0,n(m.z));pal.rotation.y=n(m.f)}
else if(m.t==='duel')startDuel();
else if(m.t==='swing'&&duel){if(inFront({x:n(m.x),z:n(m.z)},n(m.f),me.position)){hp-=keys.KeyB?3:15;snd(220);say('صحتك بالمبارزة: '+Math.max(0,hp));send({t:'hp',v:hp});if(hp<=0){duel=false;send({t:'win'});info('خسرت المبارزة')}}}
else if(m.t==='hp')say('صحة صديقك: '+Math.max(0,n(m.v)));
else if(m.t==='win'){duel=false;info('فزت بالمبارزة!')}
else if(m.t==='atk'&&battle&&ally&&ally.hp>0){const a={x:n(m.x),z:n(m.z)};battle.units.forEach(u=>{if(u.side&&u.hp>0&&inFront(a,n(m.f),u.g.position))hit(u,22)})}
else if(m.t==='bs'&&!isHost&&Array.isArray(m.u)){if(!mirror.length){walking();me.position.set(0,0,8);myFace=0;info('صديقك بمعركة، قاتل وياه!')}
m.u.slice(0,70).forEach((d,i)=>{let g=mirror[i];if(!g)g=mirror[i]=soldier(d[4]?0x4a1c18:0x2c3d55,false);g.position.set(n(d[0]),0,n(d[1]));g.rotation.set(d[3]>0?0:-Math.PI/2,n(d[2]),0)});say('صحتك: '+Math.max(0,Math.ceil(n(m.hp))))}
else if(m.t==='be'&&!isHost){clearMirror();info('انتهت المعركة')}}
let had=false;
setInterval(()=>{if(!conn||!conn.open)return;const p=actor().position;send({t:'pos',x:p.x,z:p.z,f:facing()});
if(!isHost)return;
if(battle){had=true;if(!ally||!battle.units.includes(ally)){const g=soldier(0x7a5a1e,false),bar=new THREE.Sprite(new THREE.SpriteMaterial({color:0x58a05a}));bar.visible=false;g.add(bar);ally={g,bar,side:0,hp:200,max:200,cd:0,fixed:true,mate:true,guest:true};battle.units.push(ally)}
if(pal){pal.visible=false;if(ally.hp>0){ally.g.position.copy(pal.position);ally.g.rotation.y=pal.rotation.y}}
send({t:'bs',hp:ally.hp,u:battle.units.filter(u=>u!==ally).map(u=>[u.g.position.x,u.g.position.z,u.g.rotation.y,u.hp>0?1:0,u.side])})}
else if(had){had=false;ally=null;if(pal)pal.visible=true;send({t:'be'})}},70);
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&menu.hidden)attack()});el.addEventListener('mousedown',e=>{if(e.button===0)attack()});
const sp=document.querySelector('[data-k=Space]');if(sp)sp.addEventListener('pointerdown',attack)}
