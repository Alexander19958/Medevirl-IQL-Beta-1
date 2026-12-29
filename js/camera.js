let ang=0,dist=30,down=null,moved=0,pinch=0;const pts=new Map(),ray=new THREE.Raycaster(),el=ren.domElement;
const zoom=d=>dist=Math.max(14,Math.min(95,dist+d));
el.onpointerdown=e=>{pts.set(e.pointerId,e);down=e.clientX;moved=pts.size>1?99:0;pinch=0;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);if(pts.size>1){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)zoom((pinch-d)*.08);pinch=d}else{const dx=e.clientX-down;down=e.clientX;moved+=Math.abs(dx);if(battle)battle.face-=dx*.008;else if(mode)myFace-=dx*.008;else ang-=dx*.008}};
el.onpointerup=e=>{pts.delete(e.pointerId);if(moved>8)return;if(battle)return swing();const r=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);const h=ray.intersectObjects(soils)[0];if(h)tapPlot(h.object.userData.i)};
el.onpointercancel=e=>pts.delete(e.pointerId);
el.onwheel=e=>{e.preventDefault();zoom(e.deltaY*.02)};
new ResizeObserver(()=>{const w=view.clientWidth,h=view.clientHeight;ren.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?70:50;cam.updateProjectionMatrix()}).observe(view);

