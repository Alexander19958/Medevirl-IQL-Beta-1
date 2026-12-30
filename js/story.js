// قصة "التاج المكسور": تحقيق وألغاز وتجارة وقرارات ومعارك
{const C=['الفصل الأول: الختم الأسود','الفصل الثاني: زهرة الليل','الفصل الثالث: الرسالة الممزقة','الفصل الرابع: العيون والآذان','الفصل الخامس: قلعة الغراب','الفصل السادس: المرآة','الفصل السابع: الملك المقنّع','الفصل الثامن: الظل'];
const army=()=>S.sword+S.archer+S.units.spear+S.units.cav+S.units.heavy;
const Q=[
[0,'talk',null,'استمع إلى الرسول الجريح',['رسول جريح|لم يمت أبوك الملك بالحمّى، فلا تصدّقهم.','رسول جريح|خذ هذا الختم المكسور، واسأل عنه الأب غابرييل في أفالون.','أنت|غرابٌ أسود على الختم... لمن هذا الشعار؟']],
[0,'talk',1,'قابل الأب غابرييل في أفالون',['الأب غابرييل|إنه ختم «أخوية الغراب»، وقد ظننا أنها انقرضت منذ عشرين عاماً.','الأب غابرييل|في ليلة الملك الأخيرة دخل غرفته ثلاثة: الطبيب، واللورد سيباستيان، ورجل مقنّع.','الأب غابرييل|لن أقول المزيد والمدينة جائعة.']],
[0,'bring',1,'أطعم أهل أفالون',['الأب غابرييل|باركك الله. لقد فرّ الطبيب إلى قرية ميلبروك.'],['wheat',12]],
[0,'talk',12,'ابحث عن الطبيب في ميلبروك',['أرملة|الطبيب؟ وجدناه ميتاً قبل ثلاث ليالٍ.','أرملة|كانت في يده وردة سوداء يابسة، وعلى الجدار كُتب: «مَن سقى الملك».']],
[1,'riddle',8,'اسأل العشّابة إليانور في روزفيل',['إليانور|أعرف هذه الوردة، لكني لا أساعد إلا من يُعمل عقله.','إليانور|زهرة الليل سمّ بطيء لا يظهر أثره إلا بعد شهر. فالذي سمّم أباك كان قريباً منه كل يوم.'],['ما الشيء الذي كلما أخذت منه كبر؟',['الحفرة','الظل','الدَّين'],0]],
[1,'bring',8,'أعدّ الدواء لأهل روزفيل',['إليانور|ظهر السم في آبار القرى. هناك من يجرّبه قبل الضربة الكبرى.'],['olive',8]],
[1,'fight',9,'اقبض على مهرّبي السم قرب آشفورد',['مهرّب|لا تقتلني! نحمل الصناديق إلى حصن الذئاب، والأوامر تأتينا بختم ملكي!'],110],
[1,'choice',null,'قرّر مصير المهرّب',['أنت|ماذا أفعل به؟'],[['اعفُ عنه ليكون عيناً لك','mercy',1],['ألقِه في السجن','mercy',0]]],
[2,'build',null,'قوِّ مملكتك: ابنِ الحدادة وجنّد عشرة',['الأب غابرييل|لا يُفتح حصن الذئاب بفارس وحده. استعدّ.'],[()=>bl('smith')>=1&&army()>=10,'الحدادة من «المباني»، وعشرة جنود من «الثكنة»']],
[2,'own',5,'احتلّ حصن الذئاب',['أنت|في خزانة الحصن نصف رسالة: «... فإذا مات الأب، يُتَّهم الابن الأصغر...»','أنت|الابن الأصغر؟ لم يكن لي إلا أخ واحد، أدريان، وقد مات في الحريق صغيراً.'],5],
[2,'talk',3,'اسأل عن الحريق في نورثغيت',['مربية عجوز|لم يحترق أدريان. رأيت رجلاً يُخرجه من النار.','مربية عجوز|كان في إصبعه خاتم المستشار. خفتُ فصمتُّ عشرين عاماً.']],
[2,'bring',3,'قدّم هدية ليُفتح لك أرشيف نورثغيت',['أمين الأرشيف|في سجلات ذلك العام: اشترى سيباستيان صمت ثلاثة حراس، ثم اختفوا.'],['cloth',4]],
[3,'talk',11,'قابل الجاسوسة في آيرنهولد',['إليانور|نعم، إنها أنا. كنت أعمل للمستشار، وأريد الآن أن أعمل لك.','إليانور|يريدني أن أنقل إليه أخبارك. أتثق بي؟']],
[3,'choice',11,'إليانور: أتثق بها أم تسلّمها؟',['إليانور|القرار قرارك.'],[['ثق بها','trust',1],['سلّمها للحرس','trust',0]]],
[3,'days',null,'انتظر خبراً ثلاثة أيام',['حمامة زاجلة|«النصف الثاني في قلعة الغراب. واحذر: في جيشك من يقبض ذهب سيباستيان.»'],3],
[3,'riddle',10,'اكشف الخائن في معسكر غرينفيلد',['أنت|انكشف أمرك أيها الطباخ!','الطباخ|لا تعرف من عدوك الحقيقي. الذي تحاربه ضحيةٌ مثلك.'],['قال الحارس: «الطباخ بريء». وقال الطباخ: «السائس هو الخائن». وقال السائس: «الطباخ يكذب». واحد منهم فقط صادق. من الخائن؟',['الحارس','الطباخ','السائس'],1]],
[4,'build',null,'نوّع جيشك: خمسة رمّاحين وثلاثة خيّالة',['قائد عجوز|لا يصدّ فرسانَ الغراب إلا الرماح.'],[()=>S.units.spear>=5&&S.units.cav>=3,'من تبويب «الثكنة»']],
[4,'fight',2,'فكّ الحصار عن ميناء ويستمير',['بحّار|انكسر الحصار! في السفينة صندوق باسم المستشار: ذهبٌ وقناع.'],300],
[4,'own',6,'احتلّ قلعة الغراب',['أنت|النصف الثاني: «... ونربّيه على كره أخيه، ونُلبسه القناع، ونسمّيه ملك الأعداء.»','أنت|ملك الأعداء هو أدريان!'],6],
[5,'talk',7,'اطلب المشورة في سانت إلدر',['ناسك|السيف يقتل الأخ، ولا يقتل الكذبة.','ناسك|تحتاج إلى دليل يراه بعينه: مرآة أمكما. حملتها قافلة إلى قرية فوكسهول.']],
[5,'bring',20,'استرجع المرآة من التاجر',['تاجر|نُقش خلف المرآة: «ولداي، نصفان لتاج واحد».'],['gems',2]],
[5,'riddle',7,'افتح سر المرآة',['أنت|انفتح الإطار، وفي داخله وصية الملك: التاج للأخوين معاً.'],['لي أسنان ولا أعضّ، وأفتح المغلق وأنا صامت. من أنا؟',['المشط','المفتاح','المنشار'],1]],
[5,'own',30,'احتلّ قلعة النسر، آخر الطريق إلى الملك',['حارس مستسلم|الملك المقنّع لا ينام، ويهتف باسم أخٍ لا يذكر وجهه.'],30],
[6,'build',null,'استعدّ للمواجهة: المستوى الثامن وثلاثة مدرّعين',['الأب غابرييل|ادخل عليه بجيش يجعله يقف ويسمع.'],[()=>S.lv>=8&&S.units.heavy>=3,'المستوى من القتال والحصاد والقصة']],
[6,'king',null,'واجه الملك المقنّع (تبويب «الحرب»)',['أدريان|هذه المرآة... إني أسمع صوت أمي.','أدريان|أخبرني سيباستيان أنك أنت من أحرقني.','صوت من الظلام|يا للأسف. كان ينبغي أن يقتل أحدكما الآخر.']],
[6,'choice',null,'أخوك جاثٍ أمامك',['أدريان|دمي بين يديك. فما أنت فاعل؟'],[['سامحه وضمّه إليك','brother',1],['انفِه من المملكة','brother',0]]],
[7,'days',null,'تعقّب أثر سيباستيان',['إليانور|جمع سيباستيان آخر رجاله عند ستونبريدج، وينوي تسميم النهر.'],2],
[7,'fight',4,'المعركة الأخيرة ضد الظل في ستونبريدج',['سيباستيان|خدمت ثلاثة ملوك ولم يذكر أحد اسمي. ستذكرونه الآن.'],750]];
S.story=S.story||{i:0,log:[],c:{}};const T=S.story,save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},cur=()=>Q[T.i],active=()=>T.i<Q.length;
const make=(tag,p,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;p.appendChild(e);return e};
const modal=make('div',document.body,undefined,'smodal');modal.hidden=true;const sheet=make('div',modal,undefined,'sheet');
function dialog(title,lines,end){let k=0;const show=()=>{sheet.replaceChildren();make('small',sheet,title);const[who,text]=lines[k].split('|');make('h3',sheet,who);make('p',sheet,text);sheet.appendChild(btn(k<lines.length-1?'التالي':'تم',()=>{if(++k<lines.length)show();else{modal.hidden=true;end&&end()}}))};modal.hidden=false;if(document.exitPointerLock)document.exitPointerLock();show()}
function ask(title,q,opts){sheet.replaceChildren();make('small',sheet,title);make('p',sheet,q);opts.forEach(([t,f])=>sheet.appendChild(btn(t,f)));sheet.appendChild(btn('لاحقاً',()=>modal.hidden=true));modal.hidden=false}
function finish(){const s=cur();T.log.push(s[3]);T.i++;T.day=undefined;const reward=100+s[0]*60;S.gold+=reward;gain(60+s[0]*20);say(`تقدمت بالقصة: +${reward} ذهب`);save();hud();ui();
if(!active())dialog('الخاتمة',[`الراوي|مات سيباستيان، وانكشفت «أخوية الغراب».`,T.c.brother?'الراوي|جلس الأخوان على عرش واحد، وصارت المملكة مضرب المثل في الرحمة.':'الراوي|حكمتَ وحدك، وفي كل ليلة تنظر في مرآة أمك وتسأل عن أخٍ في المنفى.',T.c.trust?'الراوي|صارت إليانور حارسة أسرار المملكة.':'الراوي|وبقيت رسالة من سجن إليانور بلا جواب: «كان لي اسم آخر...»',T.c.mercy?'الراوي|وصار المهرّب الذي عفوت عنه أوفى عيونك.':'الراوي|ودُفنت بعض أسرار الأخوية مع المهرّب في سجنه.'])}
const here=s=>s[2]===null||(!world.hidden&&at===s[2])||(s[2]===0&&at===0);
function ready(s){const[,kind,,,,x]=s;if(kind==='bring')return(S.inv[x[0]]||0)>=x[1];if(kind==='build')return x[0]();if(kind==='own')return!!W.own[x];if(kind==='days'){T.day??=S.day;return S.day-T.day>=x}if(kind==='king')return!!S.king;return true}
function sAct(){const s=cur();if(!s||battle)return;const[ch,kind,,goal3,lines,x]=s,title=C[ch];if(!here(s)||!ready(s))return journal();jm.hidden=true;
if(kind==='riddle')ask(title,x[0],x[1].map((o,i)=>[o,()=>{if(i===x[2])dialog(title,lines,finish);else{S.gold=Math.max(0,S.gold-40);modal.hidden=true;say('إجابة خاطئة، خسرت 40 ذهباً. فكّر ثم عُد.');hud()}}]));
else if(kind==='choice')ask(title,lines[0].split('|')[1],x.map(([t,k,v])=>[t,()=>{T.c[k]=v;modal.hidden=true;finish()}]));
else if(kind==='fight'){if(!power())return say('تحتاج إلى جيش لخوض هذه المعركة');world.hidden=true;fight(false,x);if(!battle)return;battle.home=true;battle.done=won=>{if(won)dialog(title,lines,finish);else say('هُزمت. قوِّ جيشك ثم عُد.')}}
else dialog(title,lines,()=>{if(kind==='bring')S.inv[x[0]]-=x[1];finish()})}
// دفتر القصة
const jm=make('div',document.body,undefined,'smodal');jm.hidden=true;const js=make('div',jm,undefined,'sheet');
const need=s=>s[1]==='bring'?`المطلوب: ${GOODS[s[5][0]].n} ${S.inv[s[5][0]]||0}/${s[5][1]}`:s[1]==='build'?s[5][1]:s[1]==='days'?`باقي ${Math.max(0,s[5]-(S.day-(T.day??S.day)))} يوم`:s[1]==='king'?'تحتاج إلى القلاع الثلاث، ثم واجه الملك':'';
function journal(){js.replaceChildren();make('h2',js,'التاج المكسور');const s=cur();
if(!s)make('p',js,'انتهت القصة. المملكة إلك.');else{make('small',js,`${C[s[0]]} | ${T.i}/${Q.length}`);make('h3',js,s[3]);if(s[2]!==null)make('p',js,'المكان: '+TOWNS[s[2]][0]);if(need(s))make('p',js,need(s));
const go=here(s)&&ready(s);if(go)js.appendChild(btn(s[1]==='fight'?'ابدأ المعركة':s[1]==='bring'?'سلّم':'تابع',sAct));
if(s[2]!==null&&!here(s))js.appendChild(btn('سافر إلى '+TOWNS[s[2]][0],()=>{jm.hidden=true;$('wbtn').click();dest=[TOWNS[s[2]][1],TOWNS[s[2]][2]];at=-1;townUI()}))}
if(T.log.length){make('h3',js,'ما اكتشفته');T.log.slice(-6).reverse().forEach(t=>make('p',js,'✓ '+t,'done'))}make('h3',js,'أهداف المملكة');QUESTS.forEach(([n,,r],i)=>make('p',js,`${i<S.q?'✓':'○'} ${n}${r?' ('+r+' ذهب)':''}`,i<S.q?'done':undefined));js.appendChild(btn('إغلاق',()=>jm.hidden=true));jm.hidden=false;if(document.exitPointerLock)document.exitPointerLock()}
const sb=btn('📜 القصة',journal);sb.id='sbtn';document.body.appendChild(sb);
const town2=townUI;townUI=()=>{town2();const s=cur();if(s&&s[2]!==null&&at===s[2]){const b=btn('📜 '+s[3],()=>ready(s)?sAct():journal());b.className='storygo';$('town').prepend(b)}};
const hud4=hud;hud=()=>{hud4();const s=cur();if(!s)return;const q=$('quest');q.replaceChildren();make('small',q,C[s[0]]);make('strong',q,s[3]);make('em',q,s[2]!==null?'في '+TOWNS[s[2]][0]:need(s)||'افتح "القصة"')};
window.STORY={active,act:sAct,journal,get i(){return T.i},total:Q.length,kingStep:Q.findIndex(q=>q[1]==='king'),
mark(x,c,w,h){const s=cur();if(!s||s[2]===null)return;const t=TOWNS[s[2]],X=w/2+(t[1]*2400-c.x)*c.z,Y=h/2+(t[2]*1500-c.y)*c.z-34-Math.sin(performance.now()/250)*5;x.fillStyle='#ffd24a';x.beginPath();x.arc(X,Y,13,0,7);x.fill();x.fillStyle='#101116';x.font='bold 18px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('!',X,Y+1)}};
setInterval(()=>{if(battle||!menu.hidden){return}const s=cur();if(!s)return;if(s[1]==='days')T.day??=S.day;hud();if(T.i===0&&!T.seen&&modal.hidden&&!$('splash')){T.seen=1;sAct()}},900)}
// المعركة الأخيرة ضد الملك تنفتح من القصة
{const r0=KING.ready;KING.ready=()=>r0()&&STORY.i>=STORY.kingStep}
