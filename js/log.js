// سجل الأحداث: ماذا حدث؟
{const L=[],s0=say;say=t=>{s0(t);L.unshift('يوم '+S.day+': '+t);L.length=Math.min(L.length,30)};
const b=btn('🔔 ماذا حدث؟',()=>alert(L.join('\n')||'لا توجد أحداث بعد'));b.style.cssText='position:fixed;left:8px;top:50%;z-index:20';document.body.appendChild(b)}
