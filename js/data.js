const CROPS={wheat:{n:'قمح',seed:5,sell:12,t:12,c:0xe0b83a},carrot:{n:'جزر',seed:12,sell:30,t:25,c:0xe0701f},grape:{n:'عنب',seed:30,sell:80,t:50,c:0x6b2f7a},olive:{n:'زيتون',seed:60,sell:170,t:80,c:0x55602a},cotton:{n:'قطن',seed:90,sell:270,t:110,c:0xeeeae0}};
const KEY='kingdom1';
let S={gold:60,day:1,inv:{wheat:0,carrot:0,grape:0},price:{wheat:12,carrot:30,grape:80},sword:0,archer:0,wall:1,level:1,raid:150,plots:Array(12).fill(null).map((_,i)=>({open:i<4,crop:null,age:0}))};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.plots)S=s}catch(e){}
const ANIMALS={chicken:{n:'دجاجة',good:'egg',cost:40,t:20,c:0xf4efe2,s:.45},sheep:{n:'خروف',good:'wool',cost:90,t:35,c:0xe8e4da,s:.85},cow:{n:'بقرة',good:'milk',cost:200,t:50,c:0x7a4a2e,s:1.2}};
const GOODS={...CROPS,egg:{n:'بيض',sell:8},wool:{n:'صوف',sell:25},milk:{n:'حليب',sell:60}};
for(const k in GOODS){S.inv[k]=S.inv[k]||0;S.price[k]=S.price[k]||GOODS[k].sell}
S.animals=S.animals||{chicken:0,sheep:0,cow:0};S.timer=S.timer||{};S.farmers=S.farmers||0;
const $=id=>document.getElementById(id),view=$('view');
let tab='farm',seed='wheat',battle=null;
const say=t=>$('msg').textContent=t;

