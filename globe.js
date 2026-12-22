// Dot positions follow the public-domain Natural Earth land outlines. Routes are illustrative.
(async()=>{
const el=document.getElementById('globe'),ctx=el.getContext('2d'),reset=document.getElementById('reset');
const tau=Math.PI*2,rad=Math.PI/180,{sin,cos,sqrt,abs}=Math;
const pos=(lon,lat)=>[sin(lon*rad)*cos(lat*rad),sin(lat*rad),cos(lon*rad)*cos(lat*rad)];
const cities=[[35.93,31.95],[-.1,51.5],[2.35,48.86],[13.4,52.5],[31,30],[55.27,25.2],[72.87,19.07],[103.82,1.35],[36.82,-1.28],[18.42,-33.92],[3.39,6.45],[-17.46,14.7],[-46.63,-23.55],[-73.9,40.71],[37.62,55.75],[77.2,28.6],[116.41,39.9],[139.7,35.7],[28.97,41],[10.75,59.91],[-79.38,43.65],[-99,19.4],[151.2,-33.9],[-3.7,40.4],[90.4,23.8],[21,52],[-122.3,47.6],[-58.4,-34.6],[7.58,47.56],[101.7,3.1],[-23,65],[-6,34]].map(c=>pos(...c));
let mesh=[],rot=19*rad,tilt=21*rad,drag=null,pause=false,inView=true,sz=0;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let seed=1403;const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
const stars=Array.from({length:215},()=>[rand()*706-353,rand()*580-290,rand()+.3,rand()*4]);
const routes=[[0,1,.18],[0,6,.23],[0,8,.14],[0,10,.24],[0,14,.14],[0,16,.36],[0,13,.36],[1,13,.3],[1,11,.19],[11,12,.37],[9,10,.29],[8,9,.17],[8,7,.35],[14,17,.26],[14,19,.14],[16,7,.17],[1,30,.24],[5,7,.22],[11,23,.13],[13,21,.14],[9,27,.31],[19,16,.27],[30,20,.2],[12,21,.36],[16,22,.35],[22,7,.17],[13,26,.16],[28,18,.11],[12,27,.2],[25,14,.15],[10,31,.1]].map(([a,b,h],k)=>{
 let p=cities[a],q=cities[b],points=[];
 for(let i=0;i<=70;i++){let t=i/70,f=p.map((v,j)=>v*(1-t)+q[j]*t),s=(1+4*h*t*(1-t))/Math.hypot(...f);points.push(f.map(v=>v*s))}
 return {points,phase:rand(),rate:.09+rand()*.16,k};
});
let ang,slat,clat,slon,clon;
function project([x,y,z]){let u=clon*x-slon*z,v=slon*x+clon*z;return [u*210,(slat*v-clat*y)*210,clat*v+slat*y]}
function ball(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()}
function glow(x,y,r,col){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(20,235,188,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function line(pts,color,width,hide=false){ctx.beginPath();let pen=false;for(let [x,y,z] of pts){if(z<0&&(hide||x*x+y*y<44100)){pen=false;continue}if(!pen)ctx.moveTo(x,y);else ctx.lineTo(x,y);pen=true}ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
const grid=[];
for(let lat=-75;lat<90;lat+=15)grid.push(Array.from({length:121},(_,i)=>pos(i*3,lat)));
for(let lon=0;lon<360;lon+=15)grid.push(Array.from({length:61},(_,i)=>pos(lon,i*3-90)));
const lands=await fetch('assets/land.bin').then(r=>r.arrayBuffer()).then(r=>new Int16Array(r)).catch(()=>[]);
for(let i=0;i<lands.length;i+=2)mesh.push([...pos(lands[i]/100,lands[i+1]/100),rand()]);
function draw(t){
const ratio=Math.min(devicePixelRatio||1,2);const w=Math.round(el.clientWidth*ratio),h=Math.round(el.clientHeight*ratio);
if(w!==el.width||h!==el.height){el.width=w;el.height=h}
sz=Math.min(h/580,w/660);ctx.setTransform(sz,0,0,sz,w/2,h/2-4*sz);ctx.clearRect(-w/sz,-h/sz,2*w/sz,2*h/sz);
ang=rot+(pause||reduced.matches?0:.082*sin(t*.23));clon=cos(ang);slon=sin(ang);clat=cos(tilt);slat=sin(tilt);
for(const [x,y,r,a] of stars)if(x*x+y*y>45000)ball(x,y,r,'rgba(112,218,197,'+(.23+.16*sin(t*.8+a))+')');
let halo=ctx.createRadialGradient(0,0,175,0,0,279);halo.addColorStop(0,'#35ecc900');halo.addColorStop(.33,'#1efdc31e');halo.addColorStop(.41,'#27ffbf0e');halo.addColorStop(1,'#10d6d000');ball(0,0,280,halo);
const ocean=ctx.createRadialGradient(-75,-104,12,3,8,224);ocean.addColorStop(0,'#123b3b');ocean.addColorStop(.73,'#0a2029');ocean.addColorStop(.97,'#091820');ocean.addColorStop(1,'#153d43');ball(0,0,210,ocean);
ctx.save();ctx.beginPath();ctx.arc(0,0,210,0,tau);ctx.clip();
for(const path of grid)line(path.map(project),'rgba(81,201,183,.16)',.65,true);
const groups=Array.from({length:10},()=>[]);
for(const v of mesh){let [x,y,z]=project(v);if(z<0)continue;let k=Math.max(0,Math.min(9,Math.floor(1+z*3.1-y*.009-x*.004+v[3]*4)));groups[k].push([x,y,.63+z*.44+v[3]*.31])}
for(let k=0;k<10;k++){ctx.beginPath();for(let [x,y,r] of groups[k]){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,tau)}ctx.fillStyle='rgba(77,239,200,'+(.18+.078*k)+')';ctx.fill()}
const edge=ctx.createRadialGradient(0,0,170,0,0,211);edge.addColorStop(0,'#56f8c800');edge.addColorStop(.87,'#66fbd11a');edge.addColorStop(1,'#72fcd754');ball(0,0,212,edge);ctx.restore();
ctx.beginPath();ctx.arc(0,0,210,0,tau);ctx.lineWidth=.85;ctx.strokeStyle='#76f9d789';ctx.stroke();
ctx.save();ctx.setLineDash([1,7]);ctx.beginPath();ctx.arc(0,0,222,0,tau);ctx.strokeStyle='#85d8ce55';ctx.stroke();ctx.restore();
for(const a of [-.49,.36]){
 let curve=[],shift=t*.12+(a<0?2:1);for(let j=0;j<=160;j++){let q=j/160*tau+shift;let x=278*cos(q),y=84*sin(q);curve.push([x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),sin(q)])}
 line(curve,'#87dfdb3d',.8);let [x,y,z]=curve[0];if(z>0||x*x+y*y>44500){glow(x,y,11,'#83e8ff90');ball(x,y,2.2,'#9ef7ff')}
}
for(let route of routes){
 const pts=route.points.map(project),k=route.k;line(pts,k<7?'#6cf5cfa6':'#66cfe18c',k<7?1.1:.8);
 const n=Math.floor(((t*route.rate+route.phase)%1)*70);let [x,y,z]=pts[n];if(z>=0||x*x+y*y>44100){line(pts.slice(Math.max(0,n-3),n+1),'#c7ffefb8',1.5);glow(x,y,7,'#65ffcdba');ball(x,y,1.35,'#e0fff7')}
}
cities.forEach((v,i)=>{let [x,y,z]=project(v);if(z<=0)return;let r=i===0?4:2+.65*sin(i);glow(x,y,r*6,i%4===2?'#5dd7ffaa':'#44ffc0a8');ball(x,y,r+1,'#3bf9b0a1');ball(x,y,r*.73,'#e0fffa');
if(i===0){ctx.strokeStyle='#83ffda';ctx.lineWidth=1.15;ctx.beginPath();ctx.arc(x,y,9+sin(t*2)*1.5,0,tau);ctx.stroke();let dir=x>110?-1:1;line([[x+dir*8,y-8,1],[x+dir*41,y-41,1],[x+dir*61,y-41,1]],'#b1fce1',1);let tx=x+(dir<0?-140:61);ctx.fillStyle='#0b2728';ctx.strokeStyle='#61e1be99';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(tx,y-55,79,28,4);ctx.fill();ctx.stroke();ctx.fillStyle='#8effd9';ctx.textAlign='center';ctx.font='bold 13px monospace';ctx.fillText('AMMAN',tx+39.5,y-36.5)}
});
}
let last=0,clock=0;
function animate(n){if(inView&&!document.hidden&&!reduced.matches&&!drag&&n-last>=42){last=n;clock=n/1000;draw(clock)}requestAnimationFrame(animate)}
function fix(){tilt=Math.max(-1.33,Math.min(1.33,tilt));draw(clock)}
function centre(){pause=false;rot=19*rad;tilt=21*rad;fix()}
reset.addEventListener('click',centre);
el.addEventListener('pointerdown',e=>{rot=ang;pause=true;drag=[e.clientX,e.clientY,rot,tilt];el.setPointerCapture(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!drag)return;let s=el.clientWidth;rot=drag[2]-(e.clientX-drag[0])*3.6/s;tilt=drag[3]+(e.clientY-drag[1])*3.6/s;fix()});
for(let type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,()=>drag=null);
el.addEventListener('dblclick',centre);el.addEventListener('keydown',e=>{if(!['Home','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();pause=true;if(e.key==='Home')return centre();rot+=(e.key==='ArrowRight'?-1:e.key==='ArrowLeft'?1:0)*.23;tilt+=(e.key==='ArrowDown'?-1:e.key==='ArrowUp'?1:0)*.2;fix()});
new ResizeObserver(fix).observe(el);new IntersectionObserver(([v])=>inView=v.isIntersecting).observe(el);fix();requestAnimationFrame(animate);
})();
