// عالم واحد أونلاين: أول لاعب يصير هو السيرفر، وإذا طلع ياخذ مكانه غيره
{const WORLD='mkq-world-v1',SLOTS=[[0,-31],[30,-18],[-33,-14],[31,14],[-33,19],[15,32],[-15,32]];
let peer=null,hostConn=null,isHost=false,on=false,myId='',pvp=false,hp=100,lastRaid=0,cool=0,retry=0,heard=0;const clients=new Map(),others=new Map(),known=new Map();
const num=(v,a,b)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):a,clean=s=>String(s||'لاعب').replace(/[<>&]/g,'').slice(0,14);
const panel=document.createElement('div');panel.id='net';panel.hidden=true;panel.innerHTML='<div><h2>العالم الأونلاين</h2><p id="nst">أنت غير متصل.</p><input id="nname" maxlength="14" placeholder="اسمك" aria-label="اسمك"><button id="njoin">ادخل العالم</button><button id="npvp"></button><div id="nlist"></div><button id="nclose">إغلاق</button></div>';document.body.appendChild(panel);
const nbtn=btn('العالم أونلاين',()=>{panel.hidden=false;list()});nbtn.id='nbtn';document.body.appendChild(nbtn);
S.name=S.name||'';$('nname').value=S.name;const info=t=>{$('nst').textContent=t},label=()=>$('npvp').textContent=pvp?'القتال بين اللاعبين: مفعّل':'القتال بين اللاعبين: مطفأ';label();
const snap=()=>Object.keys(W.own||{}).filter(i=>TOWNS[i]&&TOWNS[i][4]).map(i=>[+i,(W.gar&&W.gar[i]||{}).s||0,(W.gar&&W.gar[i]||{}).a||0]);
const rev=()=>{const s=JSON.stringify(snap());if(s!==S.garSig){S.garSig=s;S.garRev=(S.garRev||0)+1}return S.garRev};
const cleanGar=a=>(Array.isArray(a)?a:[]).filter(e=>Array.isArray(e)&&TOWNS[e[0]]&&TOWNS[e[0]][4]).slice(0,3).map(e=>[+e[0],Math.floor(num(e[1],0,999)),Math.floor(num(e[2],0,999))]);
const newer=(old,d)=>{if(old&&d&&d.rev<old.rev){d.gar=old.gar;d.rev=old.rev}return d};
const garText=d=>d.gar&&d.gar.length?'الحاميات: '+d.gar.map(([i,s,a])=>`${TOWNS[i][0]} ${s+a?s+' سيّاف و'+a+' رامي':'أسوار فقط'}`).join('، '):'بلا قلاع';
const mine=()=>{const p=(battle?battle.hero.g:me).position;return{n:clean(S.name),x:p.x,z:p.z,f:battle?battle.face:myFace,w:S.wall,p:power(),l:S.lv,cx:W.x,cy:W.y,gar:snap(),rev:rev()}};
const valid=d=>d&&{n:clean(d.n),x:num(d.x,-40,40),z:num(d.z,-40,40),f:num(d.f,-1e6,1e6),w:num(d.w,1,6),p:num(d.p,0,5000),l:num(d.l,1,999),cx:num(d.cx,0,1),cy:num(d.cy,0,1),gar:cleanGar(d.gar),rev:Math.floor(num(d.rev,0,1e12))};
function nameTag(t){const c=document.createElement('canvas');c.width=256;c.height=48;const x=c.getContext('2d');x.fillStyle='rgba(20,14,10,.8)';x.fillRect(0,0,256,48);x.fillStyle='#ffe2a0';x.font='bold 26px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,25);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(4,.75,1);return s}
function castleFor(name){const g=new THREE.Group();scene.add(g);box(5,2.6,3.4,0xa8a293,0,1.3,0,g);box(1.1,1.7,.2,0x4a3020,0,.85,1.75,g);for(const x of[-2.8,2.8])for(const z of[-1.8,1.8]){cyl(.8,.9,3.8,0xb7b1a2,x,1.9,z,g);cyl(0,1.15,1.4,0x2c4a6e,x,4.5,z,g)}const t=nameTag('قلعة '+name);t.position.y=6.4;g.add(t);dress(g);return g}
function freeSlot(){const used=new Set([...others.values()].map(o=>o.slot));return SLOTS.findIndex((_,i)=>!used.has(i))}
function update(entries){const seen=new Set();for(const e of entries){if(e.id===myId)continue;const d=valid(e.d);if(!d)continue;seen.add(e.id);let o=others.get(e.id);
if(!o){const slot=freeSlot();if(slot<0)continue;const c=castleFor(d.n),[x,z]=SLOTS[slot];c.position.set(x,0,z);const g=soldier(0x2c4a6e,false),t=nameTag(d.n);t.position.y=2.4;t.scale.set(2,.38,1);g.add(t);o={slot,c,g};others.set(e.id,o);say(d.n+' دخل العالم')}o.d=newer(o.d,d);o.g.position.set(d.x,0,d.z);o.g.rotation.y=d.f}
for(const[id,o]of others)if(!seen.has(id)){scene.remove(o.c);scene.remove(o.g);others.delete(id);say(o.d.n+' غادر العالم')}}
function send(to,m){if(!on)return;if(isHost){const c=clients.get(to);if(c&&c.conn.open)c.conn.send({t:'msg',from:myId,m})}else if(hostConn&&hostConn.open)hostConn.send({t:'to',to,m})}
function got(from,m){const o=others.get(from);if(!o||!m)return;
if(m.k==='raid'){if(Date.now()-lastRaid<120000)return;lastRaid=Date.now();const v=Math.min(500,Math.floor(S.gold*.1));S.gold-=v;say(o.d.n+' غزا قلعتك ونهب '+v+' ذهب');snd('horn');send(from,{k:'loot',v})}
else if(m.k==='loot'){const v=num(m.v,0,500);S.gold+=v;say('غنيمتك من قلعة '+o.d.n+': '+v+' ذهب')}
else if(m.k==='hit'&&pvp&&!battle&&Math.hypot(o.d.x-me.position.x,o.d.z-me.position.z)<3.2){hp-=keys.KeyB?3:15;snd(keys.KeyB?'block':'hit');say('صحتك: '+Math.max(0,hp));if(hp<=0){hp=100;travel(0,6);send(from,{k:'ko'});say('هزمك '+o.d.n)}}
else if(m.k==='gift'){const v=num(m.v,0,100);S.gold+=v;say('وصلتك هدية '+v+' ذهب من '+o.d.n)}
else if((m.k==='craid'||m.k==='cres')&&window.CASTLEWAR)CASTLEWAR.got(from,m,o);
else if(m.k==='ko')say('هزمت '+o.d.n+'!')}
function drop(){on=false;isHost=false;clients.clear();hostConn=null;update([]);if(peer){peer.destroy();peer=null}}
function rejoin(){drop();info('جاري إعادة الاتصال...');clearTimeout(retry);retry=setTimeout(join,800+Math.random()*2500)}
function ready(){on=true;heard=Date.now();info('متصل بالعالم');if(!mode&&!battle)setMode();panel.hidden=true;menu.hidden=true;say('دخلت العالم الأونلاين')}
function join(){drop();info('جاري الاتصال...');peer=new Peer(WORLD,window.PEER_OPTS);
peer.on('open',()=>{isHost=true;myId=WORLD;ready()});
peer.on('connection',c=>{if(clients.size>=7){c.on('open',()=>c.close());return}c.on('open',()=>clients.set(c.peer,{conn:c}));
c.on('data',m=>{const e=clients.get(c.peer);if(!e||!m)return;if(m.t==='me'){e.d=newer(e.d,valid(m.d));e.at=Date.now()}else if(m.t==='to'){if(m.to===myId)got(c.peer,m.m);else{const t=clients.get(m.to);if(t&&t.conn.open)t.conn.send({t:'msg',from:c.peer,m:m.m})}}});c.on('close',()=>clients.delete(c.peer))});
peer.on('error',e=>{if(e.type==='unavailable-id')connect();else if(!on){info('تعذر الاتصال: '+e.type)}})}
function connect(){peer.destroy();peer=new Peer(undefined,window.PEER_OPTS);
peer.on('open',id=>{myId=id;hostConn=peer.connect(WORLD,{reliable:true});hostConn.on('open',ready);hostConn.on('data',m=>{heard=Date.now();if(m&&m.t==='all'&&Array.isArray(m.list))update(m.list);else if(m&&m.t==='msg')got(m.from,m.m)});hostConn.on('close',rejoin)});
peer.on('error',e=>{if(e.type==='peer-unavailable')rejoin()})}
setInterval(()=>{if(!on)return;if(!isHost&&Date.now()-heard>16000)return rejoin();if(isHost){for(const[id,c]of clients)if(c.at&&Date.now()-c.at>15000){c.conn.close();clients.delete(id)}
const all=[{id:myId,d:mine()},...[...clients].filter(([,c])=>c.d).map(([id,c])=>({id,d:c.d}))];for(const c of clients.values())if(c.conn.open)c.conn.send({t:'all',list:all});update(all)}else if(hostConn&&hostConn.open)hostConn.send({t:'me',d:mine()})},150);
function raid(id){const o=others.get(id);if(!o||battle)return;if(!power())return info('جنّد جنوداً قبل الغزو');panel.hidden=true;fight(false,Math.max(30,Math.round(o.d.p*.6)+o.d.w*10));if(battle)battle.done=won=>{if(won)send(id,{k:'raid'})}}
function list(){const el2=$('nlist');el2.replaceChildren();for(const[id,o]of others){const d=document.createElement('p');d.textContent=`${o.d.n} | المستوى ${o.d.l} | القوة ${o.d.p} | ${garText(o.d)}`;el2.append(d,btn('زيارة قلعته',()=>{panel.hidden=true;if(!mode)setMode();travel(SLOTS[o.slot][0],SLOTS[o.slot][1]+4)}),btn('اغزُ قلعته',()=>raid(id)));if(window.CASTLEWAR)CASTLEWAR.buttons(el2,id,o)}if(on&&!others.size)el2.textContent='ماكو لاعبين غيرك حالياً.'}
window.NET={garText,others,raid,send,slots:SLOTS,on:()=>on};
$('njoin').onclick=()=>{S.name=clean($('nname').value);join()};$('npvp').onclick=()=>{pvp=!pvp;label()};$('nclose').onclick=()=>panel.hidden=true;
function attack(){if(!on||!pvp||battle||!mode||performance.now()<cool)return;cool=performance.now()+500;snd('swing');for(const[id,o]of others){const dx=o.d.x-me.position.x,dz=o.d.z-me.position.z;if(Math.hypot(dx,dz)<2.6&&dx*Math.sin(myFace)+dz*Math.cos(myFace)>0)send(id,{k:'hit'})}}
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&menu.hidden)attack()});el.addEventListener('mousedown',e=>{if(e.button===0)attack()});
// إبعاد الأشجار عن أماكن قلاع اللاعبين
const M=new THREE.Matrix4(),v=new THREE.Vector3(),zero=new THREE.Matrix4().makeScale(0,0,0);scene.children.filter(m=>m.isInstancedMesh).forEach(m=>{for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);v.setFromMatrixPosition(M);if(SLOTS.some(([x,z])=>Math.hypot(v.x-x,v.z-z)<5))m.setMatrixAt(i,zero)}m.instanceMatrix.needsUpdate=true})}
