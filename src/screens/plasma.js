// The two charge bars: tubes of plasma. The drawing is the author's (art/plasma/tubos.js), as it came: a clear canvas over the metal of the button.
// Blue, the power of the ship, and gold once it is full; violet, the shot that is being held. It reads the width that hud.js gives to the `b` of each button, and its class `ready`.
const TAU=Math.PI*2, sin=Math.sin, clamp=x=>Math.min(1,Math.max(0,x));
export function paint(c,w,h,value,t,ready=value>=1,reduced=false,seed=0,mode="nova"){
 const wave=mode==="wave";
 const p=clamp(value),on=ready&&p>=1, a=on?(wave?'#ce42ff':'#ff9b11'):(wave?'#8c55ff':'#00c7ff'), b=on?(wave?'#ffe1ff':'#fff39a'):(wave?'#ddacff':'#93fbff');
 t=reduced ? .42 : t+seed;
 c.save();c.clearRect(0,0,w,h);c.lineJoin='round';c.lineCap='round';
 const x=18,y=11,L=w-39,H=h-23,e=x+L*p;
 function path(x0,y0,l,j,r=5){c.beginPath();c.roundRect(x0,y0,l,j,r)}
 function grad(u,v,st){const g=c.createLinearGradient(0,u,0,v);st.forEach(([f,k])=>g.addColorStop(f,k));return g}
 function line(points,color,size,blur=0){c.beginPath();points.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.lineWidth=size;c.strokeStyle=color;c.shadowColor=color;c.shadowBlur=blur;c.stroke();c.shadowBlur=0}
 function glow(u,v,r,col,amt=1){let g=c.createRadialGradient(u,v,0,u,v,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha*=amt;c.fillStyle=g;c.fillRect(u-r,v-r,r*2,r*2);c.restore()}
 path(x-3,y-3,L+6,H+6,7);c.fillStyle=grad(y-3,y+H+3,[[0,'#00060b'],[.52,'#0e1e28'],[.92,'#0a1119'],[1,'#8396a0']]);c.fill();
 path(x,y,L,H);c.fillStyle=grad(y,y+H,[[0,'#010811'],[.28,'#102632'],[.65,'#03111b'],[1,'#142d39']]);c.fill();c.save();c.clip();
 if(p>0){
 c.save();c.beginPath();c.moveTo(x-1,y);c.lineTo(e,y);c.bezierCurveTo(e-3,y+H*.28,e+4,y+H*.7,e,y+H);c.lineTo(x-1,y+H);c.closePath();c.clip();
 c.fillStyle=grad(y,y+H,on?[[0,(wave?'#470d95':'#87300d')],[.1,(wave?'#c044ff':'#ffb20e')],[.23,(wave?'#edaaff':'#ffdf67')],[.52,(wave?'#751dd0':'#cc5b00')],[.78,(wave?'#bd43fc':'#ff9907')],[.94,(wave?'#fab9ff':'#ffe270')],[1,(wave?'#570eab':'#ae4210')]]:[[0,(wave?'#2a0a61':'#023c6c')],[.1,(wave?'#5226be':'#008bc7')],[.24,(wave?'#985dff':'#1ccff3')],[.54,(wave?'#371186':'#014f93')],[.78,(wave?'#7133da':'#0589db')],[.96,(wave?'#b481ff':'#2fd9ff')],[1,(wave?'#3e1175':'#00406a')]]);c.fillRect(x,y,L,H);
 c.globalCompositeOperation='lighter';
 for(let j=0;j<6;j++){
 const pts=[];for(let i=0;i<60;i++){let f=i/59;pts.push([x+L*f,y+H*(.51+.24*sin(f*8-t*3+j*.8)+.09*sin(f*19+t*4+j))])}
 c.globalAlpha=.12;line(pts,b,1.3);
 }
 c.globalAlpha=.35;for(let i=0;i<28;i++)glow(x+L*((i*.618+t*(.12+i%4*.04))%1),y+H*(.5+.43*sin(i*31+t*3)),1.2+i%4,b);
 c.globalAlpha=.65;glow(e-1,y+H*.5,H,a);c.restore();
 if(!on&&p<1){line([[e-1,y+2],[e,y+H*.45],[e+1,y+H*.7],[e,y+H-2]],(wave?'#f8eaff':'#dbffff'),1.4,5)}
 }
 c.fillStyle=grad(y,y+H,[[0,'#0008'],[.1,'#e7fcff66'],[.26,'#d7f6ff18'],[.32,'#0000'],[.8,'#02080e30'],[.96,'#b7fbff44'],[1,'#0014']]);c.fillRect(x,y,L,H);
 for(let i=1;i<10;i++){let u=x+i*L/10;line([[u,y+1],[u,y+(i===5?5:3)]],'#ffffff80',1)}
 c.restore();
 for(let side of [-1,1]){let u=side===-1?x-1:x+L-3;path(u,y-1,4,H+2,1.5);c.fillStyle=grad(y,y+H,[[0,'#374c56'],[.2,'#9bafbd'],[.5,'#18262d'],[.87,'#4c6671'],[1,'#000']]);c.fill();line([[u+2,y+4],[u+2,y+H-4]],on||side<0&&p>0?b:'#254049',1.25,4)}
 if(on){
 c.globalCompositeOperation='lighter';const pulse=.76+.17*sin(t*5);
 for(let i=0;i<2;i++){
 let tip=((t*.84+i*.47)%1)*1.48-.12;
 let s=i?1:-1;const Y=f=>y+H*(.5+s*(.41+.09*sin(f*15-t*6+i)+.035*sin(f*45+t*9)));
 let pts=[];for(let j=0;j<65;j++){let f=j/64;pts.push([x+f*L,Y(f)+sin(j*176.1+Math.floor(t*22)*3.1+i)*1.05])}
 c.globalAlpha=pulse*.54;line(pts,(wave?'#c576ff':'#ffb622'),2.3,6);c.globalAlpha=.5;line(pts,(wave?'#ffedff':'#fffcd1'),.85);
 let bolts=[];for(let j=0;j<30;j++){let f=tip-(29-j)*.015;if(f<0||f>1)continue;let u=x+L*f,v=Y(f)+Math.sin(Math.floor(t*24)*18+i+j*716)*3.1;bolts.push([u,v]);if(j%7===2){c.globalAlpha=.75;line([[u,v],[u-5,v+s*4],[u-4,v+s*5],[u-13,v+s*9]],(wave?'#ffdfff':'#ffeeb5'),.8)}}
 c.globalAlpha=.92;line(bolts,(wave?'#dc8bff':'#ffcc42'),2.35,6);line(bolts,'#ffffff',1.1);if(tip>0&&tip<1){glow(x+tip*L,Y(tip),14,(wave?'#d858ff':'#ffc429'));glow(x+tip*L,Y(tip),5,'#ffffff')}
 }
 }
 c.restore()
}
const mounted=new WeakMap();
export function mount(el,seed=0,mode=()=>el.id==="nova"&&el.closest(".drift")?"wave":"nova"){
 if(mounted.has(el))return mounted.get(el);
 const bar=el.querySelector('b'),cv=document.createElement('canvas'),ctx=cv.getContext('2d');cv.setAttribute('aria-hidden','true');cv.className='vf-tube';el.append(cv);el.dataset.plasma='';let raf=0,w,h,ratio,prev='',last=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const size=()=>{w=el.offsetWidth;h=el.offsetHeight;ratio=Math.min(2,window.devicePixelRatio||1);cv.width=w*ratio;cv.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);prev=''};
 const ro=new ResizeObserver(size);ro.observe(el);size();
 function tick(ms){
 if(!el.isConnected){stop();return}raf=requestAnimationFrame(tick);
 if(!w||!h||document.hidden||ms-last<1000/40)return;
 let v=clamp((parseFloat(bar.style.width)||0)/90),ready=el.classList.contains('ready')&&v>=1,still=motion.matches||!v;
 const tone=typeof mode==='function'?mode():mode; if(el.dataset.tone!==tone)el.dataset.tone=tone;let key=tone+'-'+v+'-'+ready+'-'+still;if(key===prev&&still)return;prev=key;last=ms;
 if(el.hasAttribute('data-full')!==ready)el.toggleAttribute('data-full',ready);paint(ctx,w,h,v,ms/1000,ready,motion.matches,seed,tone);
 }
 function stop(){cancelAnimationFrame(raf);ro.disconnect();cv.remove();delete el.dataset.plasma;delete el.dataset.full;delete el.dataset.tone;mounted.delete(el)}
 mounted.set(el,stop);raf=requestAnimationFrame(tick);return stop
}
export const createPlasma = () => ['nova', 'power'].map((id, i) => mount(document.getElementById(id), i * .38));
