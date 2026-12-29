// قصة "التاج المكسور": تحقيق وألغاز وتجارة وقرارات ومعارك
{const C=['الفصل 1: الختم الأسود','الفصل 2: زهرة الليل','الفصل 3: رسالة ممزقة','الفصل 4: العين والأذن','الفصل 5: قلعة الغراب','الفصل 6: المرآة','الفصل 7: الملك المقنّع','الفصل 8: الظل'];
const army=()=>S.sword+S.archer+S.units.spear+S.units.cav+S.units.heavy;
// [فصل، نوع، مدينة، الهدف، الحوار، إضافة]
const Q=[
[0,'talk',null,'اسمع الرسول الجريح',['رسول جريح|أبوك الملك ما مات بالحمّى... لا تصدّقهم.','رسول جريح|خذ هذا الختم المكسور، واسأل الكاتب جابر في بغداد.','أنت|غراب أسود على الختم. ختم منو هذا؟']],
[0,'talk',1,'قابل الكاتب جابر في بغداد',['جابر|هذا ختم "أخوية الغراب". المفروض انتهت من عشرين سنة.','جابر|آخر ليلة للملك، ثلاثة دخلوا غرفته: الطبيب، والوزير سنان، وشخص مقنّع.','جابر|ما أحچي أكثر وأنا جوعان. المدينة كلها جوعانة.'],],
[0,'bring',1,'أطعم أهل بغداد',['جابر|الله يرحم والديك. الطبيب هرب لقرية المدائن.'],['wheat',12]],
[0,'talk',12,'ابحث عن الطبيب في المدائن',['أرملة|الطبيب؟ لگيناه ميت قبل ثلاث ليالي.','أرملة|كان بإيده وردة سوداء يابسة، وكاتب على الحايط: "من سقى الملك".']],
[1,'riddle',8,'اسأل العطّارة ليلى في كربلاء',['ليلى|أعرف هالوردة. بس ما أساعد إلا اللي يفكر.','ليلى|زهرة الليل سمّ بطيء، ما يبين إلا بعد شهر. يعني اللي سمّ أبوك كان يمه كل يوم.'],['شي كل ما أخذت منه كبر، وكل ما زدت عليه صغر. شنو هو؟',['الحفرة','الظل','الدين'],0]],
[1,'bring',8,'جهّز دواءً لأهل كربلاء',['ليلى|السم نفسه بدا يظهر بآبار القرى. أحد يجرّب قبل الضربة الجاية.'],['olive',8]],
[1,'fight',9,'اقبض على مهرّبي السم قرب الأنبار',['مهرّب|لا تقتلني! نوصّل الصناديق لحصن الذئاب... والأمر يجي بختم ملكي!'],110],
[1,'choice',null,'قرر مصير المهرّب',['أنت|شسوي بيه؟'],[['اعفُ عنه ليصير عينك','mercy',1],['اسجنه','mercy',0]]],
[2,'build',null,'قوِّ مملكتك: حدادة و10 جنود',['جابر|حصن الذئاب ما ينفتح بفارس وحده. جهّز نفسك.'],[()=>bl('smith')>=1&&army()>=10,'الحدادة من "المباني"، و10 جنود من "الثكنة"']],
[2,'own',5,'احتل حصن الذئاب',['أنت|بخزانة الحصن نص رسالة: "...فإذا مات الأب، يُتَّهم الابن الأصغر..."','أنت|الابن الأصغر؟ أنا ما عندي غير أخ واحد: مازن، ومات بالحريق وهو صغير.'],5],
[2,'talk',3,'اسأل عن الحريق في الموصل',['مربّية عجوز|مازن ما احترك. شفت رجل يطلعه من النار.','مربّية عجوز|الرجل كان لابس خاتم الوزارة. خفت وسكتت عشرين سنة.']],
[2,'bring',3,'هدية لتفتح أرشيف الموصل',['أمين الأرشيف|بسجلات ذاك العام: سنان اشترى صمت ثلاثة حرّاس، وبعدها اختفوا.'],['cloth',4]],
[3,'talk',11,'قابل الجاسوس في كركوك',['ليلى|إي، أني هنا. كنت أشتغل للوزير... وهسه أريد أشتغل إلك.','ليلى|يريدني أنقل إله أخبارك. تثق بيّه؟']],
[3,'choice',11,'ليلى: تثق بها أم تسلمها؟',['ليلى|القرار قرارك.'],[['ثق بها','trust',1],['سلّمها للحرس','trust',0]]],
[3,'days',null,'انتظر خبراً ثلاثة أيام',['حمامة زاجلة|"الرسالة الثانية بقلعة الغراب. وانتبه: بجيشك واحد ياخذ ذهبه من سنان."'],3],
[3,'riddle',10,'اكشف الخائن في معسكر ديالى',['أنت|انكشف! الطباخ كان يوصل الأخبار.','طباخ|ما تعرف منو عدوك الحقيقي. اللي تحاربه... ضحية مثلك.'],['ثلاثة: الحارس يگول "الطباخ بريء"، الطباخ يگول "السايس هو الخائن"، السايس يگول "الطباخ يچذب". واحد بس صادق. منو الخائن؟',['الحارس','الطباخ','السايس'],1]],
[4,'build',null,'جهّز جيشاً متنوعاً: 5 رمّاحين و3 خيّالة',['قائد عجوز|فرسان الغراب ما يوكفهم إلا الرمح.'],[()=>S.units.spear>=5&&S.units.cav>=3,'من تبويب "الثكنة"']],
[4,'fight',2,'اكسر الحصار عن ميناء البصرة',['بحّار|الحصار انكسر! بالسفينة صندوق باسم الوزير: ذهب... وقناع.'],300],
[4,'own',6,'احتل قلعة الغراب',['أنت|النص الثاني: "...ونربّيه على كره أخيه، ونلبسه القناع، ونسمّيه ملك الأعداء."','أنت|ملك الأعداء... هو مازن.'],6],
[5,'talk',7,'اطلب المشورة في النجف',['شيخ حكيم|السيف يقتل الأخ، وما يقتل الچذبة.','شيخ حكيم|تحتاج دليل يشوفه بعينه: مرآة أمكم. راحت ويّه قافلة لقرية عين التمر.']],
[5,'bring',20,'استرجع المرآة من تاجر عين التمر',['تاجر|مرآة محفور وراها: "ولداي، نصفان لتاج واحد".'],['gems',2]],
[5,'riddle',7,'افتح سر المرآة',['أنت|انفتح الإطار... وبداخله وصية الملك: التاج للأخوين معاً.'],['"لي أسنان وما أعض، وأفتح المغلق وأنا ساكت." شنو أني؟',['المشط','المفتاح','المنشار'],1]],
[5,'own',30,'احتل قلعة النسر، آخر طريق للملك',['حارس مستسلم|الملك المقنّع ما ينام. يصرخ باسم أخ ما يتذكر وجهه.'],30],
[6,'build',null,'استعد للمعركة الأخيرة: المستوى 8 و3 مدرّعين',['جابر|ادخل عليه بجيش يخليه يوكف ويسمع.'],[()=>S.lv>=8&&S.units.heavy>=3,'المستوى من القتال والحصاد والقصة']],
[6,'king',null,'واجه الملك المقنّع (تبويب "الحرب")',['مازن|هالمرآة... صوت أمي.','مازن|سنان گلّي إنك أنت اللي حرگتني.','صوت من الظلام|يا للأسف. چان المفروض تقتلون بعض.']],
[6,'choice',null,'أخوك جاثٍ أمامك',['مازن|دمي بإيدك. حارب بجيشي ولا ويه جيشك؟'],[['سامحه وضمّه إليك','brother',1],['انفِه من المملكة','brother',0]]],
[7,'days',null,'طارد أثر سنان',['ليلى|سنان جمع آخر رجاله عند أربيل. يريد يسمّم النهر.'],2],
[7,'fight',4,'المعركة الأخيرة ضد الظل في أربيل',['سنان|خدمت ثلاث ملوك وما واحد ذكر اسمي. هسه راح تذكرونه.'],750]];
S.story=S.story||{i:0,log:[],c:{}};const T=S.story,save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},cur=()=>Q[T.i],active=()=>T.i<Q.length;
const make=(tag,p,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;p.appendChild(e);return e};
const modal=make('div',document.body,undefined,'smodal');modal.hidden=true;const sheet=make('div',modal,undefined,'sheet');
function dialog(title,lines,end){let k=0;const show=()=>{sheet.replaceChildren();make('small',sheet,title);const[who,text]=lines[k].split('|');make('h3',sheet,who);make('p',sheet,text);sheet.appendChild(btn(k<lines.length-1?'التالي':'تم',()=>{if(++k<lines.length)show();else{modal.hidden=true;end&&end()}}))};modal.hidden=false;if(document.exitPointerLock)document.exitPointerLock();show()}
function ask(title,q,opts){sheet.replaceChildren();make('small',sheet,title);make('p',sheet,q);opts.forEach(([t,f])=>sheet.appendChild(btn(t,f)));sheet.appendChild(btn('لاحقاً',()=>modal.hidden=true));modal.hidden=false}
function finish(){const s=cur();T.log.push(s[3]);T.i++;T.day=undefined;const reward=100+s[0]*60;S.gold+=reward;gain(60+s[0]*20);say(`تقدمت بالقصة: +${reward} ذهب`);save();hud();ui();
if(!active())dialog('الخاتمة',[`الراوي|مات سنان، وانكشفت "أخوية الغراب".`,T.c.brother?'الراوي|جلس الأخوان على تاج واحد، وصار اسم المملكة مضرب المثل بالرحمة.':'الراوي|حكمت وحدك. وكل ليلة تنظر بمرآة أمك وتتساءل عن أخ بالمنفى.',T.c.trust?'الراوي|صارت ليلى حارسة أسرار المملكة.':'الراوي|وبقيت رسالة من سجن ليلى بلا جواب: "چان عندي اسم آخر..."',T.c.mercy?'الراوي|والمهرّب اللي عفوت عنه صار أوفى عيونك.':'الراوي|وبعض أسرار الأخوية ماتت ويه المهرّب بالسجن.'])}
const here=s=>s[2]===null||(!world.hidden&&at===s[2])||(s[2]===0&&at===0);
function ready(s){const[,kind,,,,x]=s;if(kind==='bring')return(S.inv[x[0]]||0)>=x[1];if(kind==='build')return x[0]();if(kind==='own')return!!W.own[x];if(kind==='days'){T.day??=S.day;return S.day-T.day>=x}if(kind==='king')return!!S.king;return true}
function sAct(){const s=cur();if(!s||battle)return;const[ch,kind,,goal3,lines,x]=s,title=C[ch];if(!here(s)||!ready(s))return journal();jm.hidden=true;
if(kind==='riddle')ask(title,x[0],x[1].map((o,i)=>[o,()=>{if(i===x[2])dialog(title,lines,finish);else{S.gold=Math.max(0,S.gold-40);modal.hidden=true;say('جواب غلط، خسرت 40 ذهب. فكّر وارجع.');hud()}}]));
else if(kind==='choice')ask(title,lines[0].split('|')[1],x.map(([t,k,v])=>[t,()=>{T.c[k]=v;modal.hidden=true;finish()}]));
else if(kind==='fight'){if(!power())return say('تحتاج جيشاً لهالمعركة');world.hidden=true;fight(false,x);if(!battle)return;battle.home=true;battle.done=won=>{if(won)dialog(title,lines,finish);else say('انهزمت. قوِّ جيشك وارجع.')}}
else dialog(title,lines,()=>{if(kind==='bring')S.inv[x[0]]-=x[1];finish()})}
// دفتر القصة
const jm=make('div',document.body,undefined,'smodal');jm.hidden=true;const js=make('div',jm,undefined,'sheet');
const need=s=>s[1]==='bring'?`المطلوب: ${GOODS[s[5][0]].n} ${S.inv[s[5][0]]||0}/${s[5][1]}`:s[1]==='build'?s[5][1]:s[1]==='days'?`باقي ${Math.max(0,s[5]-(S.day-(T.day??S.day)))} يوم`:s[1]==='king'?'تحتاج القلاع الثلاث، ثم زر الملك':'';
function journal(){js.replaceChildren();make('h2',js,'التاج المكسور');const s=cur();
if(!s)make('p',js,'انتهت القصة. المملكة إلك.');else{make('small',js,`${C[s[0]]} | ${T.i}/${Q.length}`);make('h3',js,s[3]);if(s[2]!==null)make('p',js,'المكان: '+TOWNS[s[2]][0]);if(need(s))make('p',js,need(s));
const go=here(s)&&ready(s);if(go)js.appendChild(btn(s[1]==='fight'?'ابدأ المعركة':s[1]==='bring'?'سلّم':'تابع',sAct));
if(s[2]!==null&&!here(s))js.appendChild(btn('سافر إلى '+TOWNS[s[2]][0],()=>{jm.hidden=true;$('wbtn').click();dest=[TOWNS[s[2]][1],TOWNS[s[2]][2]];at=-1;townUI()}))}
if(T.log.length){make('h3',js,'ما عرفته');T.log.slice(-6).reverse().forEach(t=>make('p',js,'✓ '+t,'done'))}js.appendChild(btn('إغلاق',()=>jm.hidden=true));jm.hidden=false;if(document.exitPointerLock)document.exitPointerLock()}
const sb=btn('📜 القصة',journal);sb.id='sbtn';document.body.appendChild(sb);
const town2=townUI;townUI=()=>{town2();const s=cur();if(s&&s[2]!==null&&at===s[2]){const b=btn('📜 '+s[3],()=>ready(s)?sAct():journal());b.className='storygo';$('town').prepend(b)}};
const hud4=hud;hud=()=>{hud4();const s=cur();if(!s)return;const q=$('quest');q.replaceChildren();make('small',q,C[s[0]]);make('strong',q,s[3]);make('em',q,s[2]!==null?'في '+TOWNS[s[2]][0]:need(s)||'افتح "القصة"')};
window.STORY={active,act:sAct,journal,get i(){return T.i},total:Q.length,kingStep:Q.findIndex(q=>q[1]==='king'),
mark(x,c,w,h){const s=cur();if(!s||s[2]===null)return;const t=TOWNS[s[2]],X=w/2+(t[1]*2400-c.x)*c.z,Y=h/2+(t[2]*1500-c.y)*c.z-34-Math.sin(performance.now()/250)*5;x.fillStyle='#ffd24a';x.beginPath();x.arc(X,Y,13,0,7);x.fill();x.fillStyle='#101116';x.font='bold 18px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('!',X,Y+1)}};
setInterval(()=>{if(battle||!menu.hidden){return}const s=cur();if(!s)return;if(s[1]==='days')T.day??=S.day;hud();if(T.i===0&&!T.seen&&modal.hidden&&!$('splash')){T.seen=1;sAct()}},900)}
// المعركة الأخيرة ضد الملك تنفتح من القصة
{const r0=KING.ready;KING.ready=()=>r0()&&STORY.i>=STORY.kingStep}
