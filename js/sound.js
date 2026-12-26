// الأصوات: مؤثرات وموسيقى وأجواء مولّدة بالكود
{let ac,fx,mus,noise;S.vol=S.vol??.8;S.music=S.music??.5;
function init(){if(ac)return true;try{ac=new AudioContext();fx=ac.createGain();mus=ac.createGain();fx.connect(ac.destination);mus.connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const w=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();w.buffer=noise;w.loop=true;f.type='lowpass';f.frequency.value=350;g.gain.value=.05;w.connect(f).connect(g).connect(mus);w.start();return true}catch(e){return false}}
function env(node,out,v,d,t,a=.005){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);node.connect(g).connect(out)}
function tone(f,d,v,type='triangle',delay=0,to,out,a){const t=ac.currentTime+delay,o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);env(o,out||fx,v,d,t,a);o.start(t);o.stop(t+d+.05)}
function hiss(f,d,v,q=1,to,delay=0){const t=ac.currentTime+delay,s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);s.connect(b);env(b,fx,v,d,t);s.start(t,Math.random());s.stop(t+d+.05)}
const clang=v=>{for(const f of[1240,1870,2630,3410])tone(f*(.95+Math.random()*.1),.28,v/3,'square');hiss(5000,.08,v)};
const SFX={swing:()=>hiss(500,.22,.5,2,2600),hit:()=>{tone(150,.18,.5,'sine',0,50);hiss(900,.12,.4)},block:()=>clang(.22),parry:()=>{clang(.32);tone(3000,.5,.08,'sine')},
coin:()=>{tone(1320,.09,.18,'square');tone(1760,.25,.18,'square',.07)},quest:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.4,.22,'triangle',i*.11)),
win:()=>[392,523,659,784].forEach((f,i)=>tone(f,.6,.25,'sawtooth',i*.16)),lose:()=>[330,277,220,165].forEach((f,i)=>tone(f,.7,.25,'sawtooth',i*.25)),
horn:()=>[[147,0],[220,.45]].forEach(([f,t])=>{tone(f,1.2,.25,'sawtooth',t,f*1.02,fx,.15);tone(f*1.5,1.2,.1,'sawtooth',t,0,fx,.2)}),step:()=>hiss(220,.09,.25,1.5),hoof:()=>{tone(110,.07,.3,'sine',0,60);hiss(700,.05,.2)}};
const MAP={140:'swing',520:'coin',880:'quest',660:'win',110:'lose',900:'parry',220:'hit'};
snd=name=>{if(S.mute||!init())return;fx.gain.value=S.vol;(SFX[MAP[name]||name]||SFX.coin)()};
const hitS=hit;hit=(u,d)=>{const before=u.hp;hitS(u,d);if(battle&&u.hp<before&&(u===battle.hero||Math.random()<.35))snd(u===battle.hero&&keys.KeyB?'block':Math.random()<.5?'hit':'block')};
const fightS=fight;fight=(a,b)=>{const had=battle;fightS(a,b);if(!had&&battle)snd('horn')};
const SCALE=[220,261.6,293.7,329.6,392,440,523.3];let beat=0,note=3;
setInterval(()=>{if(!ac)return;mus.gain.value=S.mute?0:S.music;if(S.mute||!S.music)return;const war=!!battle;if(beat%8===0){tone(110,3.2,.07,'sawtooth',0,0,mus,.8);tone(164.8,3.2,.05,'triangle',0,0,mus,.8)}
if(Math.random()<.65){note=Math.max(0,Math.min(6,note+Math.floor(Math.random()*3)-1));tone(SCALE[note],.9,.09,'triangle',0,0,mus)}if(war)tone(75,.25,.35,'sine',0,40,mus);if(!war&&Math.random()<.07){const f=2400+Math.random()*900;tone(f,.08,.04,'sine',0,f*1.3,mus);tone(f,.08,.04,'sine',.12,f*1.25,mus)}beat++},420);
let lx=0,lz=0;setInterval(()=>{if(!ac||!menu.hidden||!(battle||mode))return;const p=(battle?battle.hero.g:me).position,d=Math.hypot(p.x-lx,p.z-lz);lx=p.x;lz=p.z;if(d>.5&&d<5)snd(steed.visible?'hoof':'step')},300);
addEventListener('pointerdown',()=>{if(init())ac.resume()});
for(const[k,n]of[['vol','صوت المؤثرات'],['music','صوت الموسيقى']]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=n+' ';i.type='range';i.min=0;i.max=1;i.step=.05;i.value=S[k];i.oninput=()=>{S[k]=+i.value};l.appendChild(i);$('mute').after(l)}}
