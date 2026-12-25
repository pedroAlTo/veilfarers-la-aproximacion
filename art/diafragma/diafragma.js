/* VeilFarers — cortinilla de iris. Canvas 2D transparente con avance de 0 a 1. */
(function(root){
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),S=x=>(x=clamp(x),x*x*(3-2*x)),rad=Math.PI/180;
const dimensions={panel:[1672,941],hoja:[1350,660],buje:[300,300]};
function pose(progress){
 const v=clamp(progress);
 return {lateral:1-S(v/.355),angle:62*(1-S((v-.302)/.570)),lock:S((v-.872)/.128),sealed:v>=.872};
}
async function load(src='png/'){
 const art={};
 await Promise.all(Object.entries(dimensions).map(async ([name,[w,h]])=>{
  const im=new Image();im.src=typeof src==='string'?src+name+'.png':src[name];await im.decode();
  if(im.naturalWidth!==w||im.naturalHeight!==h)throw Error('Dimensiones incorrectas en '+name);
  art[name]=im
 }));return art
}
function shine(c,x,y,r,tint,a){
 if(a<=0)return;c.save();const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,tint);g.addColorStop(1,tint+'00');
 c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
}
function render(c,art,progress){
 const w=c.canvas.width,h=c.canvas.height;c.save();c.setTransform(1,0,0,1,0,0);
 c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);
 if(!(progress>0)||!w||!h){c.restore();return}
 const {lateral,angle,lock,sealed}=pose(progress);
 // Tapar también los bordes suavizados cuando ya se puede cambiar de escena.
 if(sealed){c.fillStyle='#03070a';c.fillRect(0,0,w,h)}
 const s=h/941,extra=Math.max(0,(w/s-1672)/2),gap=(840+extra)*lateral;
 c.translate((w-1672*s)/2,0);c.scale(s,s);c.imageSmoothingEnabled=true;
 if(gap<.001){
  c.save();c.translate(834,467);c.beginPath();c.arc(0,0,401,0,2*Math.PI);c.clip();
  const turn=i=>{c.rotate(i*Math.PI/4);c.translate(445,0);c.rotate(-angle*rad);c.translate(-445,0)};
  const blade=i=>{
   c.save();turn(i);c.drawImage(art.hoja,-420,-12,900,440);
   // Un octavo de la cerradura está sujeto a la punta de cada hoja.
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(30,0,60,4.32,90,12.96);c.lineTo(90,110);c.lineTo(54.48,72.8);c.bezierCurveTo(38.18,46.5,21.21,21.21,0,0);c.closePath();c.clip();c.rotate(-i*Math.PI/4);c.drawImage(art.buje,-75,-75,150,150);c.restore()
  };
  for(let i=0;i<8;i++)blade(i);
  // Resolver el solape de la última hoja con la primera, sin una costura radial.
  c.save();turn(0);c.beginPath();c.moveTo(-420,282.24);c.bezierCurveTo(-120,-120.96,180,-92.16,480,368.64);c.lineTo(480,428);c.lineTo(-420,428);c.closePath();c.clip();c.translate(445,0);c.rotate(angle*rad);c.translate(-445,0);
  for(let i=0;i<4;i++)blade(i);c.restore();
  if(sealed){
   c.save();c.rotate(lock*Math.PI/8);c.drawImage(art.buje,-75,-75,150,150);c.restore();
   shine(c,0,0,49,'#00cbff',lock*.51);shine(c,0,0,14,'#dcffff',lock*.83)
  }
  c.restore();
 }
 // Mantener redonda la abertura incluso en una pantalla ultrapanorámica.
 const panel=art.panel;
 if(extra===0&&gap===0)c.drawImage(panel,0,0);
 else if(extra===0){
  c.drawImage(panel,0,0,836,941,-gap,0,836,941);c.drawImage(panel,836,0,836,941,836+gap,0,836,941)
 }else{
  c.drawImage(panel,0,0,340,941,-gap-extra,0,340+extra+.6,941);
  c.drawImage(panel,1332,0,340,941,1332+gap-.6,0,340+extra+.6,941);
  if(!gap)c.drawImage(panel,340,0,992,941,340,0,992,941);
  else {c.drawImage(panel,340,0,496,941,340-gap,0,496,941);c.drawImage(panel,836,0,496,941,836+gap,0,496,941)}
 }
 for(let x of [100-extra*.706,1571+extra*.703])for(let y of [275,650])shine(c,x,y,53,'#10caff',lock*.48);
 c.restore()
}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function create(canvas,art){
 const c=canvas.getContext('2d',{alpha:true});let v=0,busy=false;
 const update=z=>{v=clamp(z);render(c,art,v)};
 const resize=(w,h)=>{canvas.width=w;canvas.height=h;update(v)};
 function animate(to,ms){
  if(v===to||ms<=0){update(to);return Promise.resolve()}
  const begin=performance.now(),from=v;
  return new Promise(done=>{function tick(now){const frac=clamp((now-begin)/ms);update(frac>=1?to:from+(to-from)*frac);if(frac<1)requestAnimationFrame(tick);else done()}requestAnimationFrame(tick)})
 }
 async function transition(swap=()=>{},opt={}){
  if(busy)return false;
  busy=true;
  const {close=780,hold=180,open=690,reduce=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false}=opt;
  const old=canvas.style.pointerEvents;canvas.style.pointerEvents='auto';
  try{
   await animate(1,reduce?0:close);
   // Dos repintados aseguran que el cierre ya está visible antes de cargar.
   await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
   const start=performance.now();await swap();
   if(!reduce)await delay(Math.max(0,hold-(performance.now()-start)));
   return true
  }finally{
   try{await animate(0,reduce?0:open)}finally{canvas.style.pointerEvents=old;busy=false}
  }
 }
 update(0);
 return {transition,resize,draw(value){if(!busy)update(value)},get busy(){return busy},get progress(){return v}}
}
root.VFIris={create,load,render,pose};
})(globalThis);
