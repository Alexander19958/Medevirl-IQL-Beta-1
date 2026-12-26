// رسم خريطة الحملة: تضاريس وطرق ومدن وجيوش
{let land=null,key='';
const LINKS=[[0,1],[1,2],[0,5],[5,3],[3,4],[4,6],[6,1]];
function terrain(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');let n=7;const r=()=>(n=(n*16807)%2147483647)/2147483647;
const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'#c9b47e');g.addColorStop(1,'#7c6440');x.fillStyle=g;x.fillRect(0,0,w,h);
for(let i=0;i<260;i++){x.fillStyle=['rgba(90,110,50,.16)','rgba(120,130,60,.13)','rgba(150,110,60,.1)'][i%3];x.beginPath();x.ellipse(r()*w,r()*h,20+r()*60,10+r()*30,r()*3,0,7);x.fill()}
x.lineCap='round';for(const[cw,col]of[[16,'#d8c89a'],[10,'#4f7f96']]){x.strokeStyle=col;x.lineWidth=cw;x.beginPath();x.moveTo(w*.38,0);x.bezierCurveTo(w*.2,h*.5,w*.72,h*.45,w*.95,h);x.stroke()}
for(let i=0;i<70;i++){const a=r()*w,b=r()*h*.3,s=8+r()*16;x.fillStyle='#8a7454';x.beginPath();x.moveTo(a-s,b+s*.7);x.lineTo(a,b-s*.6);x.lineTo(a+s,b+s*.7);x.fill();x.fillStyle='#5f4d36';x.beginPath();x.moveTo(a,b-s*.6);x.lineTo(a+s,b+s*.7);x.lineTo(a+s*.15,b+s*.7);x.fill()}
for(let i=0;i<420;i++){const a=r()*w,b=r()*h;if(TOWNS.some(t=>Math.hypot(a-t[1]*w,b-t[2]*h)<45))continue;x.fillStyle=i%2?'#4d5c30':'#5d6b36';x.beginPath();x.moveTo(a-4,b+5);x.lineTo(a,b-7);x.lineTo(a+4,b+5);x.fill()}
x.setLineDash([7,6]);x.lineWidth=3;x.strokeStyle='rgba(80,52,28,.75)';for(const[i,j]of LINKS){x.beginPath();x.moveTo(TOWNS[i][1]*w,TOWNS[i][2]*h);x.lineTo(TOWNS[j][1]*w,TOWNS[j][2]*h);x.stroke()}
x.setLineDash([]);x.lineWidth=6;x.strokeStyle='#3a2a1a';x.strokeRect(6,6,w-12,h-12);return c}
function label(t,x,y,col){wx.font='bold 16px Amiri,serif';const m=wx.measureText(t).width+14;wx.fillStyle='rgba(24,17,11,.82)';wx.fillRect(x-m/2,y,m,22);wx.fillStyle=col||'#f0e2b8';wx.textAlign='center';wx.textBaseline='middle';wx.fillText(t,x,y+12)}
const R=(x,y,w,h,c)=>{wx.fillStyle=c;wx.fillRect(x,y,w,h)};
const tri=(x,y,w,h,c)=>{wx.fillStyle=c;wx.beginPath();wx.moveTo(x-w,y);wx.lineTo(x,y-h);wx.lineTo(x+w,y);wx.fill()};
function flag(x,y,c){R(x,y-22,2,22,'#2a1c10');R(x+2,y-22,14,9,c)}
const ws1=worldStep;worldStep=dt=>{ws1(dt);if(world.hidden)return;const w=wc.width,h=wc.height;if(!w||!h)return;
if(key!==w+'x'+h){key=w+'x'+h;land=terrain(w,h)}wx.drawImage(land,0,0);
TOWNS.forEach((t,i)=>{const x=t[1]*w,y=t[2]*h;if(t[4]){const mine=W.own[i];R(x-18,y-10,36,18,'#8d857a');for(const s of[-20,10]){R(x+s,y-22,10,30,'#a39a8d');tri(x+s+5,y-22,8,12,'#5a2018')}R(x-4,y-2,8,10,'#2a1c10');flag(x,y-12,mine?'#2f5f9e':'#9c2a1e')}
else{for(const[a,b]of[[-16,0],[2,-6],[8,6]]){R(x+a-6,y+b-6,13,10,'#e2d3ac');tri(x+a,y+b-6,9,9,i?'#8e3b26':'#2f5f9e')}if(!i)flag(x-2,y-10,'#2f5f9e')}
label(t[0]+(t[4]&&!W.own[i]?' ('+t[4]+')':''),x,y+12)});
W.bands.forEach(b=>{const x=b[0]*w,y=b[1]*h;wx.fillStyle='rgba(120,25,15,.3)';wx.beginPath();wx.arc(x,y,17,0,7);wx.fill();for(const[a,c]of[[-7,3],[5,0],[0,8]]){R(x+a-2,y+c-6,5,10,'#3a1a14');tri(x+a,y+c-6,4,5,'#b9bcc0')}flag(x+9,y+4,'#1d1410');label('عصابة '+b[2],x,y+15,'#ffb4a0')});
const x=W.x*w,y=W.y*h;if(dest){wx.setLineDash([4,6]);wx.strokeStyle='#fff3c8';wx.lineWidth=2;wx.beginPath();wx.moveTo(x,y);wx.lineTo(dest[0]*w,dest[1]*h);wx.stroke();wx.setLineDash([])}
wx.strokeStyle='#ffe08a';wx.lineWidth=2;wx.beginPath();wx.arc(x,y,15+Math.sin(performance.now()/300)*2,0,7);wx.stroke();R(x-8,y-6,16,9,'#4a3022');R(x+5,y-13,6,9,'#4a3022');for(const a of[-7,-2,3,6])R(x+a,y+3,2,7,'#231710');R(x-3,y-15,7,10,'#6e1f18');flag(x-9,y-4,'#2f5f9e')}}
