// هوية اللعبة والاستوديو
{const img=(src,alt,id)=>{const i=document.createElement('img');i.src=src;i.alt=alt;if(id)i.id=id;return i};
menu.prepend(img('assets/icon.png','فارس المملكة','logo'));menu.querySelector('h1').textContent='';
menu.appendChild(img('assets/studio-dark.webp','المزاريگ أستوديو ألعاب','credit'));
const s=document.createElement('div');s.id='splash';const p=document.createElement('p');p.textContent='من القلعة تبدأ المغامرة';s.append(img('assets/studio-dark.webp','المزاريگ أستوديو ألعاب'),p);document.body.appendChild(s);
const done=()=>{s.classList.add('out');setTimeout(()=>s.remove(),700)};s.onclick=done;setTimeout(done,2800)}
