// واجهة اللعبة
const ICON={hero:'M12 2l7 3v6c0 5-3 9-7 11-4-2-7-6-7-11V5z',skills:'M12 2l3 7h7l-6 4 2 8-6-5-6 5 2-8-6-4h7z',build:'M3 21V9h3v3h3V9h2V4h2v5h2v3h3V9h3v12h-7v-5h-4v5z',
farm:'M12 22V10m0 4C7 14 5 11 5 8c5 0 7 3 7 6zm0-3c0-5 2-8 7-8 0 5-3 8-7 8z',village:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',market:'M4 9h16l-2-5H6zm1 2h14v10H5zm4 3v4h6v-4z',army:'M5 3l11 11 2-2 2 8-8-2 2-2L3 5V3z',war:'M5 22V2h2v1h12l-3 5 3 5H7v9z'};
const icon=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}" fill="currentColor" stroke="currentColor" stroke-width="1"/></svg>`;
const ui1=ui;ui=()=>{ui1();const keysOf=Object.keys(TABS);let i=0;
$('tabs').querySelectorAll('button').forEach(b=>{const k=keysOf[i++];b.innerHTML=icon(ICON[k])+`<span>${TABS[k]}</span>`});
$('acts').querySelectorAll('button').forEach(b=>{const m=b.textContent.match(/^(.*?)\s*\((\d+)\)(.*)$/);b.classList.add('card');if(m)b.innerHTML=`<strong>${m[1]}${m[3]}</strong><em>${m[2]} ذهب</em>`})};
hud=()=>{const need=S.lv*60;$('top').innerHTML=`<div class="who"><b>${S.lv}</b><div><strong>${title()}</strong><i><u style="width:${Math.min(100,S.xp/need*100)}%"></u></i></div></div>`+
[['الذهب',S.gold],['الجنود',S.sword+S.archer],['القوة',power()],['اليوم',S.day],['الغارة',Math.ceil(S.raid)+' ث']].map(a=>`<div class="res"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('');
const q=QUESTS[S.q];quest2.innerHTML=`<small>المهمة الحالية</small><strong>${q?q[0]:'أنت ملك البلاد'}</strong>${q?`<em>المكافأة ${q[2]} ذهب</em>`:''}`};
const quest2=document.createElement('div');quest2.id='quest';view.appendChild(quest2);
{const t=$('travel'),b=btn('انتقال سريع',()=>t.classList.toggle('open'));b.id='tbtn';t.prepend(b)}
ui();hud();
