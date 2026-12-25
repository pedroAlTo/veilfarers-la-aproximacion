/* Interior de Fosa. Coordenadas de la ilustración, tiempo en segundos. */
(()=> {
const W=1672,H=941,top=[[118,486],[128,412],[158,384],[224,341],[275,326],[350,332],[438,364],[490,367],[550,346],[592,316],[643,270],[685,242],[715,215],[778,188],[828,182],[900,207],[943,205],[995,182],[1068,126],[1116,98],[1200,84],[1290,51],[1350,45],[1410,58],[1470,85],[1522,130],[1555,187],[1579,254],[1582,312]],base=[[78,585],[91,642],[126,693],[200,745],[300,801],[406,852],[501,875],[622,881],[679,874],[805,829],[884,794],[968,747],[1061,695],[1130,646],[1220,605],[1282,577],[1380,540],[1454,506],[1513,470],[1562,418],[1579,364],[1582,312]];
const glandX=[314,507,672,887,1082,1408,1510], sin=Math.sin,cos=Math.cos,TAU=Math.PI*2;
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function height(points,x){for(let i=1;i<points.length;i++){let [a,b]=points[i-1],[u,v]=points[i];if(x<=u)return b+(v-b)*clamp((x-a)/(u-a),0,1)}return points.at(-1)[1]}
const vector=[...top,...base.slice().reverse(),[80,564],[108,540],[122,510]];
function mask(c){c.beginPath();vector.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
const wave=(x,t)=>5*sin(x*TAU/256+t*2)+2.7*sin(x*TAU/128-t*3)+1.2*sin(x*TAU/32+t*5);
function light(c,x,y,r,color,k=1){c.save();let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.globalAlpha*=k;c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function acid(c,level,t,width=W,deep=H){
 c.save();let grad=c.createLinearGradient(0,level-7,0,level+235);
 for(let [p,v] of [[0,'#e3ff67'],[.047,'#b3ed0b'],[.11,'#79bb03f5'],[.23,'#437404f6'],[.55,'#1d4508f7'],[1,'#0c210dee']])grad.addColorStop(p,v);
 c.beginPath();for(let x=0;x<=width+3;x+=3)c.lineTo(x,level+wave(x,t));c.lineTo(width,deep);c.lineTo(0,deep);c.closePath();c.fillStyle=grad;c.fill();c.save();c.clip();
 for(let i=0;i<Math.ceil(width/512)*42;i++){
 const x=(i%42*177.42)%512+512*Math.floor(i/42),d=((i*97.39-t*(23+i%8*4))%210+210)%210,y=level+d,r=1.6+i%7;
 c.globalAlpha=.6*(1-d/210);c.strokeStyle='#c7ff58';c.lineWidth=1.4;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.fillStyle='#edff8b';c.beginPath();c.arc(x-r*.32,y-r*.42,r*.27,0,TAU);c.fill()
 }
 c.restore();
 for(let j=0;j<4;j++){c.beginPath();for(let x=0;x<=width+3;x+=3)c.lineTo(x,level+wave(x,t)+j*4+(j?j*2*sin(x*TAU/64-t*3+j):0));c.lineWidth=[3.5,2,1.8,1][j];c.strokeStyle=['#f5ffaf','#d8fa26','#efff716e','#cdff32a0'][j];c.stroke()}
 c.restore()
}
const defaults={hits:14,hull:5,seconds:29,shotDelay:.22,dropPeriod:.57,gravity:710};
function create(canvas,art,overrides={},onEvent=()=>{}){
 let cfg={...defaults,...overrides},c=canvas.getContext('2d');canvas.width=W;canvas.height=H;
 let t,ship,drops,bolts,fx,glands,hp,wait,flash,stun,phase,elapsed,level,clock,n,kick,organ;
 const reset=(idle=false)=>{
 t=0;ship={x:360,y:555,hp:cfg.hull,face:1};drops=[];fx=[];bolts=[];glands=glandX.map((x,i)=>({x,y:height(top,x)-9,charge:0}));hp=cfg.hits;clock=.23;wait=stun=flash=kick=n=elapsed=0;phase=idle?'idle':'play';level=812;organ=pose()
 };
 function pose(){const a=.33*sin(t*1.63)+.048*sin(t*3.2)+kick*.14,len=296+61*sin(t*1.29+.15)-kick*19;return {x:1163+len*sin(a),y:96+len*cos(a),a,len}}
 function idle(dt){t+=dt;organ=pose();level=724+4*sin(t*2);glands[1].charge=.76;glands[4].charge=.5;drops=[{x:314,y:426+(t*92)%260,r:17},{x:887,y:285+(t*119)%365,r:20},{x:1408,y:155+(t*75)%305,r:15}];ship.y=516+sin(t*2)*8}
 function damage(){if(stun>0)return;ship.hp--;stun=1.02;onEvent('damage');if(ship.hp<=0){phase='lost';onEvent('lost')}}
 function step(dt,input={}){
 if(phase==='idle'){idle(dt);return}if(phase==='lost'||phase==='won')return;
 t+=dt;flash=Math.max(0,flash-dt);kick=Math.max(0,kick-dt*3);stun=Math.max(0,stun-dt);organ=pose();
 fx=fx.filter(f=>(f.age+=dt)<f.life);
 if(phase==='spit'){elapsed+=dt;let p=Math.min(1,elapsed/1.5);ship.x=ship.sx+(104-ship.sx)*p*p;ship.y=ship.sy+(486-ship.sy)*Math.sqrt(p)-sin(p*Math.PI)*24;ship.face=-1;
 if(p===1){phase='won';onEvent('escape')}return}
 level=812-775*Math.min(1,t/cfg.seconds);wait-=dt;clock-=dt;
 if(clock<=0){let idx=[1,4,0,3,5,2,4,6,3,0,1,5,2][n++%13];let g=glands[idx];
 if(n%3===0){g=glands.filter(o=>!o.charge&&o.y+80<level).sort((a,b)=>Math.abs(a.x-ship.x)-Math.abs(b.x-ship.x))[0]||g}
 if(!g.charge&&g.y+55<level)g.charge=.001;clock=cfg.dropPeriod*(1-.38*t/cfg.seconds)}
 for(let g of glands)if(g.charge){g.charge+=dt/.79;if(g.charge>=1){drops.push({x:g.x,y:g.y+56,r:15+n%4*2,v:52});g.charge=0}}
 let dx=input.x||0,dy=input.y||0,scale=410*dt/Math.max(1,Math.hypot(dx,dy));
 let nx=clamp(ship.x+dx*scale,180,1525);let lo=Math.max(height(top,nx-30),height(top,nx+30))+27,hi=Math.min(height(base,nx-30),height(base,nx+30))-27;
 ship.x=nx;ship.y=clamp(ship.y+dy*scale,lo,hi);ship.face=organ.x>=ship.x?1:-1;
 if(input.fire&&wait<=0){wait=cfg.shotDelay;bolts.push({x:ship.x+ship.face*32,y:ship.y,d:ship.face})}
 for(let b of bolts){
 b.x+=b.d*dt*1210;
 if(((b.x-organ.x)/63)**2+((b.y-organ.y)/67)**2<1){
 b.dead=true;hp--;flash=.118;kick=1;onEvent('hit');fx.push({x:b.x,y:b.y,age:0,life:.27,gold:true});
 if(hp<=0){phase='spit';ship.sx=ship.x;ship.sy=ship.y;drops=[];bolts=[];onEvent('spit');return}
 }else if(b.y<height(top,b.x)||b.y>height(base,b.x)||b.x<120||b.x>1580||b.y>level)b.dead=true
 }
 bolts=bolts.filter(b=>!b.dead);
 for(let o of drops){
 o.v+=cfg.gravity*dt;o.y+=o.v*dt;
 let floor=Math.min(height(base,o.x),level+wave(o.x,t));
 if(o.y+o.r>floor){o.dead=true;fx.push({x:o.x,y:floor,age:0,life:.38})}
 else if(Math.hypot(o.x-ship.x,o.y-ship.y)<o.r+19){damage();o.dead=true;fx.push({x:o.x,y:o.y,age:0,life:.29})}
 }
 drops=drops.filter(o=>!o.dead);
 if(ship.y+17>=level+wave(ship.x,t))damage();
 if(t>=cfg.seconds&&phase==='play'){phase='lost';onEvent('lost')}
 }
 function render(){
 const sprite=(name,x,y,w,ax=.5,ay=.5)=>{let im=art[name],h=im.height*w/im.width;c.drawImage(im,x-w*ax,y-h*ay,w,h)};
 c.save();c.drawImage(art.estomago,0,0,W,H);
 const spit=phase==='spit'||phase==='won',p=spit?Math.min(1,elapsed/1.5):0;
 if(spit){light(c,105,486,40+215*p,'#ffa24c',p);c.save();c.translate(103,486);c.scale(.54,1);c.beginPath();c.ellipse(0,0,73*p,100*p,0,0,TAU);c.fillStyle='#100516';c.fill();c.strokeStyle='#e87254';c.lineWidth=6;c.stroke();c.restore()}
 for(let g of glands){
 const roll=clamp(Math.atan2(height(top,g.x+38)-height(top,g.x-38),76),-.59,.58);
 const width=[112,133,98,118,109,96,87][glandX.indexOf(g.x)];
 c.save();c.translate(g.x,g.y+23);c.rotate(roll*.77);sprite('glandula',0,0,width,.5,.9);c.restore();
 if(g.charge){let z=g.charge;light(c,g.x,g.y+23,40,'#b2ff07',z*.62);sprite('gota',g.x,g.y+19,7+z*28,.5,.12)}
 }
 const {x,y,a,len}=organ;let dy=spit?p*97:0;
 c.save();c.translate(1163,96);c.rotate(-a);let cord=len-112-dy;let cw=clamp(cord/4.7,23,49);c.drawImage(art.tendon,-cw/2,-19,cw,cord+27);c.restore();
 sprite('anclaje',1163,90,222,.47,.74);
 c.save();c.translate(x-dy*sin(a),y-dy*cos(a));c.rotate(-a);let pulse=1+.025*sin(t*5)+flash*.55;
 light(c,0,0,151,'#ff7605',.25+.06*sin(t*5));sprite('organo',0,0,147*pulse,.5,.642);
 c.drawImage(art.tendon,0,art.tendon.height*.65,art.tendon.width,art.tendon.height*.31,-14,-147*pulse,28,33);
 if(flash>0||spit)light(c,0,0,119,'#fff6b8',spit?.72:flash*9);c.restore();
 for(let o of drops){light(c,o.x,o.y,48,'#9bfc09',.29);sprite('gota',o.x,o.y,o.r*2.15,.5,.65)}
 for(let b of bolts){light(c,b.x,b.y,23,'#29ceff',.85);c.fillStyle='#b8ffff';c.fillRect(b.x-17,b.y-2.7,34,5.4)}
 if(phase!=='won'){c.save();c.translate(ship.x,ship.y);c.scale(ship.face*(1-p**6),1-p**6);if(stun>0&&sin(t*35)>0)c.globalAlpha=.48;
 light(c,-41,0,35,'#0fafff');c.shadowColor='#88daff';c.shadowBlur=5;sprite('vanguard',0,0,85);c.restore()}
 c.save();mask(c);c.clip();for(let x=0;x<W;x+=60)light(c,x,level,112,'#8dc402',.18);acid(c,level,t);c.restore();
 for(let f of fx){let k=f.age/f.life;c.save();c.globalAlpha=1-k;
 if(f.gold){for(let i=0;i<13;i++)light(c,f.x+cos(i*13)*k*71,f.y+sin(i*13)*k*71,7,'#ffb900')}
 else sprite('salpicadura',f.x,f.y,50+75*k,.5,.91);c.restore()}
 if(spit&&phase!=='won')light(c,104,486,300*p,'#ffdd9c',.66);
 c.restore()
 }
 reset(true);return {step,render,reset,state:()=>({time:t,hp,hull:ship.hp,phase,level,organ,ship,dropCount:drops.length})}
}
window.VFFosa={create,acid,mask,defaults,geometry:{size:[W,H],contour:vector,glands:glandX.map(x=>[x,height(top,x)-9]),anchor:[1163,96],exit:[104,486],organPivot:[.5,.642]}}
})();
