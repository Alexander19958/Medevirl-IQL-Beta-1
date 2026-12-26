// مخطط المملكة: طرق وقطع أرض ثابتة حتى لا يتداخل مبنى مع طريق أو مبنى
const ROADS=[[-1.5,5.2,37,1.4],[0,-6.4,1.4,3.2],[-6.2,.3,1.2,8.8],[-3,-4.5,7.2,1.1]];
{const LOTS={house:[-8.6,8.6],mill:[-3.8,9.2],stable:[2.4,9.2],camp:[8.4,9.2],smith:[13.6,1.6],chapel:[-13,-1.2],market:[-11.2,-7.4],tower:[10,-13]};
for(const k in LOTS){BLD[k][3]=LOTS[k][0];BLD[k][4]=LOTS[k][1]}drawBuildings();
const G=m=>m.isMesh&&m.geometry.parameters||{};
scene.children.filter(m=>G(m).width===36||G(m).depth===26).forEach(m=>m.visible=false);
for(const[x,z,w,d]of ROADS)box(w,.05,d,0xa08a62,x,.035,z);
scene.children.filter(m=>G(m).radiusTop===.8&&G(m).height===.7).forEach(m=>m.position.set(-13.8,.35,10))}
