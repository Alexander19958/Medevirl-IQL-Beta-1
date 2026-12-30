// مدن الحملة وقراها والممالك
const REALMS=[['الإمبراطورية','#8e2da8'],['دوقية الجنوب','#1f8a5b'],['مملكة الجبال','#2b6cb0']];
const MAIN=[1,2,3,4],CITIES=[1,2,3,4];
{const POS=[[.48,.78],[.66,.66],[.87,.9],[.3,.24],[.52,.09],[.11,.52],[.86,.17]];POS.forEach((p,i)=>{TOWNS[i][1]=p[0];TOWNS[i][2]=p[1]});
const realm={1:0,2:0,3:2,4:2};
for(const[n,x,y,f,sp]of[['سانت إلدر',.62,.87,1,{cloth:.7,gems:.8,wheat:1.4}],['روزفيل',.37,.62,1,{olive:.7,tools:1.4}],['آشفورد',.2,.79,1,{wool:.65,weapons:1.4}],['غرينفيلد',.78,.43,0,{grape:.65,iron:1.4}],['آيرنهولد',.46,.37,2,{iron:.7,cotton:1.4}]]){const i=TOWNS.push([n,x,y,sp])-1;MAIN.push(i);CITIES.push(i);realm[i]=f}
const NAMES=['ميلبروك','أوكهيرست','سيبروك','كليفتون','فروستديل','باينوود','هايغارث','ريفرتون','مارشوود','كينغزفورد','ويلوديل','هازلمير','فوكسهول','برامبل','إلموود','لارككروس','كولريدج','ديبويل'];let k=0;
for(const c of[...MAIN])for(const[dx,dy]of[[-.065,.045],[.06,-.05]]){const t=TOWNS[c],cheap=['wheat','wool','egg','milk','carrot'][k%5];const i=TOWNS.push(['قرية '+NAMES[k%NAMES.length],Math.max(.04,Math.min(.96,t[1]+dx)),Math.max(.05,Math.min(.95,t[2]+dy)),{[cheap]:.6},0,c])-1;CITIES.push(i);realm[i]=realm[c];k++}
TOWNS.forEach((t,i)=>t[6]=realm[i])}
const CASTLE3=TOWNS.push(['قلعة النسر',.93,.42,{},240])-1;
