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
function line(pts,color,width,hide=false){ctx.beginPath();let pen=false;for(let [x,y,z] of pts){if(z<0&&(hide||x*x+y*y<44100)){pen=false;continue}if(!pen)ctx.moveTo(x,y);else ctx.lineTo(x,y);pen=true}ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
const grid=[];
for(let lat=-75;lat<90;lat+=15)grid.push(Array.from({length:121},(_,i)=>pos(i*3,lat)));
for(let lon=0;lon<360;lon+=15)grid.push(Array.from({length:61},(_,i)=>pos(lon,i*3-90)));
const lands=await fetch('assets/land.bin').then(r=>r.ok?r.arrayBuffer():null).then(r=>r?new Int16Array(r):[]).catch(()=>[]);
for(let i=0;i<lands.length;i+=2)mesh.push([...pos(lands[i]/100,lands[i+1]/100),rand()]);
// These are fictional cases to illustrate how to interpret an alert. No live telemetry.
const cases=[
 {code:'01',ico:'MonitorCog',x:-.39,y:-.31,tint:'#ffc44b',
 title:['Repeated sign-in failures','محاولات دخول متكرّرة'],
 source:['Windows event log','سجل أحداث ويندوز'],
 evidence:[['08:41','WS-12','4625 × 8'],['08:43','WS-12','4624 × 1']],
 event:['Eight sign-ins failed within two minutes. The next sign-in to the same account succeeded.','فشلت ثماني محاولات دخول خلال دقيقتين، ثم نجحت محاولة على الحساب نفسه.'],
 review:['I compare the source address, device and logon type across the records, then check with the account owner. A successful sign-in alone does not establish who signed in.','أقارن عنوان المصدر والجهاز ونوع تسجيل الدخول في السجلات، ثم أتحقق من صاحب الحساب. نجاح الدخول وحده لا يكشف هوية المستخدم.'],
 result:['Escalate if the owner denies signing in or if the successful session came from an unfamiliar device.','أصعّد الحالة إذا نفى صاحب الحساب تسجيل الدخول أو كان الجهاز غير مألوف.']},
 {code:'02',ico:'ShieldAlert',x:.42,y:-.095,tint:'#ff7973',
 title:['Endpoint alert','تنبيه على جهاز موظّف'],
 source:['Elastic Defend','Elastic Defend'],
 evidence:[['10:16','PC-04','WINWORD.EXE'],['10:16','PC-04','powershell.exe']],
 event:['Elastic Defend flagged a script interpreter launched by a document on a workstation.','رصد Elastic Defend تشغيل مفسّر أوامر من مستند على جهاز أحد الموظفين.'],
 review:['I check the parent process, document origin and subsequent connections. I compare them with approved automation on this workstation.','أراجع العملية الأم ومصدر المستند والاتصالات التي تلت فتحه، وأقارنها بالأتمتة المصرّح بها على الجهاز.'],
 result:['Escalate for investigation if the document is untrusted and the process contacts an unfamiliar destination. Include the process tree and timestamps.','أصعّد الحالة إذا كان المستند غير موثوق واتصلت العملية بوجهة غير مألوفة. أرفق تسلسل العمليات وأوقاتها.']},
 {code:'03',ico:'Activity',x:-.11,y:.52,tint:'#52f3dd',
 title:['Unusual outbound traffic','ارتفاع مفاجئ في البيانات الصادرة'],
 source:['Network flow logs','سجلات اتصالات الشبكة'],
 evidence:[['01:00','SRV-06','1.8 GB'],['01:00','Backup job','Approved']],
 event:['A server sent more data than usual shortly after midnight.','أرسل خادم حجم بيانات أكبر من المعتاد بعد منتصف الليل.'],
 review:['I check the destination and compare the transfer time and volume with the backup schedule. The destination in this example belongs to the approved backup service.','أتحقق من الوجهة وأقارن الوقت وحجم النقل بجدول النسخ الاحتياطي. في هذا المثال تعود الوجهة لخدمة النسخ المعتمدة.'],
 result:['Document and close after confirming the backup job, destination and transfer size all match.','أوثّق النتيجة وأغلق التنبيه بعد التأكد من تطابق المهمة المجدولة والوجهة وحجم البيانات.']}
];
function explain(n){
 const e=cases[n];
 show('<div class="label">'+tr(['SOC simulation','محاكاة تدريبية'])+' · '+e.code+'</div><h2 id="dialogTitle">'+tr(e.title)+'</h2><p>'+tr(e.event)+'</p><div class="logs"><strong>'+icon(e.ico)+tr(e.source)+'</strong>'+e.evidence.map(row=>'<div dir="ltr">'+row.map(v=>'<span>'+v+'</span>').join('')+'</div>').join('')+'</div><h3 class="subcase">'+tr(['How I investigate','كيف أحقّق'])+'</h3><p>'+tr(e.review)+'</p><div class="verdict"><h3>'+tr(['Triage decision','قرار الفرز'])+'</h3><p>'+tr(e.result)+'</p></div><div class="caseNav"><small>'+tr(['Illustrative data only','بيانات افتراضية للتدريب'])+'</small><button class="inline" id="nextEvent">'+tr(['Next case','الحالة التالية'])+icon('Forward')+'</button></div>');
 $('#nextEvent').onclick=()=>explain((n+1)%cases.length)
}
const posScale=210,vis=$('#visual'),marks=$('#markers'),motion=$('#motion'),r=posScale;
let radar=false,paused=reduced.matches,aimX=0,aimY=0,px=0,py=0,clock=0,last=0,needs=true;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const mul=(f)=>Math.round(f*1000)/1000;
const arc=(x,y,rad,color,width=1,a=0,b=tau)=>{ctx.beginPath();ctx.arc(x,y,rad,a,b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
const gradient=(g,stops)=>{for(const [n,c] of stops)g.addColorStop(n,c);return g};
const aura=(x,y,r,c)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');ball(x,y,r,g)};
const shape=(pts,color,w)=>{ctx.beginPath();for(const [x,y] of pts)ctx.lineTo(x,y);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()};
function bead(x,y,r,c){
 aura(x,y,r*4,c+'7a');ball(x,y,r+1,'#ffffffb0');
 const shine=gradient(ctx.createRadialGradient(x-r*.35,y-r*.42,0,x,y,r),[[0,'#ffffff'],[.3,'#ddfdff'],[.6,c],[1,'#194dcd']]);
 ball(x,y,r,shine)
}
const rings=[
 {radius:287,ratio:.29,angle:-.40,color:'#175cff',bright:'#39e5ff',off:.9,speed:.35},
 {radius:266,ratio:.42,angle:.57,color:'#7662fe',bright:'#c4b7ff',off:4.9,speed:-.27},
 {radius:237,ratio:.63,angle:-1.03,color:'#0b9eee',bright:'#8ffbff',off:2.7,speed:-.41}
];
function hoop(q,side,t,index){
 const a=q.angle+py*.16+sin(t*.27+q.off)*.07+px*.075,ratio=q.ratio+px*.07+py*.085,ca=cos(a),sa=sin(a);
 const xy=b=>{const x=q.radius*cos(b),y=q.radius*ratio*sin(b);return [x*ca-y*sa,x*sa+y*ca]};
 const pts=[];for(let j=0;j<=108;j++)pts.push(xy((side?0:Math.PI)+Math.PI*j/108));
 const start=pts[0],end=pts.at(-1);let g=gradient(ctx.createLinearGradient(...start,...end),[[0,q.color+'a5'],[.22,q.bright+'ae'],[.5,'#ffffffca'],[.78,q.bright+'ee'],[1,q.color+'a5']]);
 ctx.save();ctx.globalAlpha=index===2?.58:.94;
 shape(pts,q.color+(side?'17':'21'),side?6:3);
 shape(pts,side?g:q.color+'89',index===2?.94:1.45);
 if(side)shape(pts.slice(10,88),'#ffffffb5',.6);
 const b=q.off+t*q.speed;
 if((sin(b)>=0)===side){
  const tr=[];for(let k=20;k>=0;k--)tr.push(xy(b-k*Math.sign(q.speed)*.012));
  const [x,y]=xy(b);const tail=gradient(ctx.createLinearGradient(...tr[0],x,y),[[0,q.color+'00'],[1,q.bright]]);
  shape(tr,tail,3);bead(x,y,side?5:3.8,q.color)
 }
 ctx.restore()
}
const dots=Array.from({length:13},()=>[]);
function continents(){
 for(const a of dots)a.length=0;
 for(const v of mesh){
  let [x,y,z]=project(v);
  if(z<0){if(!radar&&v[3]>.23)dots[12].push(x*.93,y*.93,.8);continue}
  const shade=clamp(Math.floor(5+z*3.9-x*.013-y*.01+v[3]*2.5),0,11);
  dots[shade].push(x,y,.75+z*.57+v[3]*.29)
 }
 for(let k=12;k>=0;k--){
  let buf=dots[k];if(!buf.length)continue;
  ctx.fillStyle=k===12?'#b4e6ff33':radar?'rgba(83,206,255,'+(.17+.045*k)+')':'rgba('+(43+16*k)+','+(152+8*k)+',255,'+(.45+.048*k)+')';
  ctx.beginPath();for(let j=0;j<buf.length;j+=3){ctx.moveTo(buf[j]+buf[j+2],buf[j+1]);ctx.arc(buf[j],buf[j+1],buf[j+2],0,tau)}ctx.fill()
 }
}
function routesLayer(t){
 for(let route of routes){
  const pts=route.points.map(project),k=route.k;
  line(pts,k<7?'#99fbffcb':'#aad9ff95',k<7?1.1:.8);
  const n=Math.floor(((t*route.rate+route.phase)%1)*70),[x,y,z]=pts[n];
  if(z>=0||x*x+y*y>44100){
   line(pts.slice(Math.max(0,n-4),n+1),'#ffffffde',1.65);aura(x,y,7,'#79ffedc8');ball(x,y,1.5,'#fff')
  }
 }
 cities.forEach((v,i)=>{
  let [x,y,z]=project(v);if(z<=0)return;
  const s=i===0?4:1.95+.7*sin(i);aura(x,y,s*6.4,i%4===2?'#9bfbffcc':'#48f3ffbd');ball(x,y,s+1,'#52f8f3d0');ball(x,y,s*.72,'#fff');
  if(i===0){arc(x,y,10+sin(t*2)*1.6,'#aaffff',1.25);arc(x,y,17+2*sin(t*2),'#bfffff66');}
 })
}
function amman(){
 const [x,y,z]=project(cities[0]);if(z<0)return;
 const side=x>104?-1:1,sign=y<-143?1:-1,sx=x+side*60,sy=y+sign*43;
 shape([[x+side*8,y+sign*8],[x+side*40,sy],[sx,sy]],'#ffffff',1.35);
 const w=el.clientWidth<515?98:88,f=w===98?16:14;
 const tx=side>0?sx:sx-w;
 ctx.save();ctx.shadowColor='#004c9f88';ctx.shadowBlur=10;
 ctx.fillStyle='#fffffffa';ctx.strokeStyle='#98ceff';ctx.beginPath();ctx.roundRect(tx,sy-15,w,30,9);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 ctx.fillStyle='#123ca9';ctx.font='bold '+f+'px Arial';ctx.textAlign='center';ctx.fillText('AMMAN',tx+w/2,sy+f*.34);ctx.restore();
}
function radarLayer(t){
 const angle=t*1.0-.9;
 ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();
 for(let i=1;i<=4;i++)arc(0,0,i*51,'#74fff866',1);
 for(let j=0;j<12;j++){
  let a=j*tau/12;shape([[0,0],[r*cos(a),r*sin(a)]],'#4ad3ff55',.84)
 }
 for(let j=0;j<120;j++){
  const a=j*tau/120,d=j%10===0?15:j%5===0?10:5;
  shape([[(r-3)*cos(a),(r-3)*sin(a)],[(r-d)*cos(a),(r-d)*sin(a)]],j%5===0?'#adffffd5':'#5aeeff90',1.1)
 }
 const sweep=ctx.createConicGradient?gradient(ctx.createConicGradient(angle,0,0),[[0,'#00ffd100'],[.72,'#00ffd100'],[.96,'#14ffda42'],[1,'#45ffeaa1']]):'#0affdf12';ball(0,0,r,sweep);
 ctx.shadowBlur=13;ctx.shadowColor='#00ffdb';shape([[0,0],[210*cos(angle),210*sin(angle)]],'#81ffee',2);ctx.shadowBlur=0;ball(0,0,4,'#beffff');
 for(let q of cases){
  let x=q.x*r,y=q.y*r,dt=((angle-Math.atan2(y,x)+tau*3)%tau)/tau;
  const wave=paused?.33:(dt*3)%1;
  arc(x,y,11+wave*23,q.tint+Math.round((1-wave)*186).toString(16).padStart(2,'0'),1.7);aura(x,y,46,q.tint+(dt<.12?'bd':'54'));
 }
 ctx.restore()
}
function shell(t){
 const x=-72+px*59,y=-136+py*49;
 ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();
 const col=radar?[[0,'#194c79'],[.65,'#0b2d59'],[.93,'#082452'],[1,'#227dae']]:
 [[0,'#62d6ffb0'],[.26,'#258ef4d7'],[.6,'#2464d7e3'],[.82,'#2541b5ef'],[.95,'#5428b7db'],[1,'#147ee5f5']];
 ball(0,0,r,gradient(ctx.createRadialGradient(x,y,4,10,6,231),col));
 if(!radar){aura(-145,92,208,'#16dcf5af');aura(117,100,157,'#6524b67b');aura(120,-89,153,'#6edbff96')}
 for(const path of grid)line(path.map(project),radar?'#5fdeff22':'#d4f9ff3d',.66,true);
 continents();
 if(!radar){
  let edge=gradient(ctx.createRadialGradient(0,0,153,0,0,r),[[0,'#e7fbff00'],[.58,'#dcffff1a'],[.8,'#96faff52'],[.944,'#a2fbffae'],[.985,'#ecffffee'],[1,'#54adff']]);
  ball(0,0,r,edge);
  ctx.save();ctx.translate(x*.66+18,y+7);ctx.rotate(-.37+px*.14);ctx.scale(1,.39);aura(0,0,172,'#ffffffe0');ctx.restore();
  ctx.save();ctx.translate(22+px*56,175+py*11);ctx.rotate(-.2);ctx.scale(1,.2);aura(0,0,150,'#5deaff90');ctx.restore();
 }
 ctx.restore();
 if(radar)radarLayer(t);else routesLayer(t);
 arc(0,0,r+.3,radar?'#57f8ff':'#f7ffff',1.7);arc(0,0,r+4,radar?'#006acf80':'#306bed89',1);
 if(!radar){
  const a=py*.25+px*.15+.025*sin(t);arc(0,0,202,'#ffffff60',3.5,3.39+a,4.91+a);arc(0,0,206,'#ffffffea',1.35,3.7+a,4.4+a);arc(0,0,203,'#c7ffff9f',2.3,.25+a,1.58+a);
  arc(0,0,217,'#9eafffd0',1.1,4.95-a,6.39-a);arc(0,0,217,'#2abcd6b8',1.1,1.65-a,3.1-a)
 }
}
function draw(t){
 const ratio=Math.min(devicePixelRatio||1,2),w=Math.round(el.clientWidth*ratio),h=Math.round(el.clientHeight*ratio);
 if(!w||!h)return;if(w!==el.width||h!==el.height){el.width=w;el.height=h}
 sz=Math.min(h/580,w/660);ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
 ctx.setTransform(sz,0,0,sz,w/2,h/2);
 ang=rot+(pause?0:.094*sin(t*.255))+px*.22;const elev=tilt+py*.15;
 clon=cos(ang);slon=sin(ang);clat=cos(elev);slat=sin(elev);
 for(let [x,y,s,a] of stars)if(x*x+y*y>47700)ball(x+px*3*a,y+py*3*a,s,'rgba(62,128,247,'+(.25+.13*sin(t+a))+')');
 ball(0,0,283,gradient(ctx.createRadialGradient(0,0,181,0,0,282),[[0,'#2363ef66'],[.36,radar?'#38cbeb57':'#70caff63'],[1,'#868dff00']]));
 if(!radar)rings.forEach((q,i)=>hoop(q,false,t,i));
 shell(t);
 if(!radar){rings.forEach((q,i)=>hoop(q,true,t,i));amman()}
}
function placeMarkers(){
 const unit=Math.min(el.clientWidth/660,el.clientHeight/580);
 [...marks.children].forEach((b,i)=>{
  b.style.left='calc(50% + '+(cases[i].x*r*unit)+'px)';b.style.top='calc(50% + '+(cases[i].y*r*unit)+'px)'
 })
}
function updateLabels(){
 const name=tr(paused?['Play motion','تشغيل الحركة']:['Pause motion','إيقاف الحركة']);
 motion.title=name;motion.setAttribute('aria-label',name);motion.innerHTML=icon(paused?'Play':'Pause');
 $('#switchGlobe').setAttribute('aria-label',tr(['Globe mode','نمط الكرة']));
 $('#orbTip').textContent=tr(radar?['Simulation · select an alert','محاكاة تدريبية · اختر تنبيهًا']:['Drag to rotate','اسحب لتدوير الكرة']);
 $('#orbTip').dir=arabic?'rtl':'ltr';$('.orbControls').dir=arabic?'rtl':'ltr';
 el.setAttribute('aria-label',tr(radar?['SOC radar simulation. Select an alert to investigate.','رادار تدريبي. اختر تنبيهًا للتحقيق.']:['Holographic globe. Drag or use arrow keys to rotate. Home to reset.','كرة هولوغرافية. اسحب أو استخدم الأسهم للتدوير واضغط على مفتاح البداية لإعادة التوسيط.']));
 [...marks.children].forEach((b,i)=>{b.title=tr(cases[i].title);b.setAttribute('aria-label',cases[i].code+' · '+b.title)});
}
marks.innerHTML=cases.map((q,i)=>'<button class="signal" type="button" style="--ping:'+q.tint+'"><span>'+icon(q.ico)+'</span><b>'+q.code+'</b></button>').join('');
[...marks.children].forEach((b,i)=>b.onclick=()=>explain(i));
function switchMode(isRadar){
 radar=isRadar;vis.dataset.view=radar?'radar':'glass';
 $('#glass').setAttribute('aria-pressed',!radar);$('#radar').setAttribute('aria-pressed',radar);
 marks.hidden=!radar;placeMarkers();updateLabels();needs=true;
}
$('#glass').onclick=()=>switchMode(false);$('#radar').onclick=()=>switchMode(true);
motion.onclick=()=>{paused=!paused;needs=true;updateLabels()};
reduced.addEventListener('change',()=>{paused=reduced.matches;updateLabels();needs=true});
document.addEventListener('localechange',()=>{updateLabels();needs=true});
function fix(){tilt=clamp(tilt,-1.31,1.31);needs=true}
function centre(){pause=false;rot=19*rad;tilt=21*rad;aimX=aimY=px=py=0;fix()}
reset.onclick=centre;
el.onpointerdown=e=>{if(!e.isPrimary)return;rot=ang;tilt=clamp(tilt+py*.15,-1.31,1.31);px=aimX=py=aimY=0;pause=true;drag=[e.clientX,e.clientY,rot,tilt];el.setPointerCapture(e.pointerId);fix()};
el.onpointermove=e=>{
 if(!e.isPrimary)return;
 if(drag){const s=el.clientWidth;rot=drag[2]-(e.clientX-drag[0])*4/s;tilt=drag[3]+(e.clientY-drag[1])*4/s;fix()}
 else if(!paused){const b=el.getBoundingClientRect();aimX=clamp(((e.clientX-b.left)/b.width-.5)*2,-1,1);aimY=clamp(((e.clientY-b.top)/b.height-.5)*2,-1,1)}
};
el.onpointerleave=()=>{aimX=aimY=0};
for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,()=>{drag=null});
el.ondblclick=centre;el.onkeydown=e=>{if(!['Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='Home')return centre();pause=true;rot+=(e.key==='ArrowRight'?-1:e.key==='ArrowLeft'?1:0)*.21;tilt+=(e.key==='ArrowDown'?-1:e.key==='ArrowUp'?1:0)*.21;fix()};
function frame(n){
 if(inView&&!document.hidden&&!modal.open&&!$('#reader').open&&(needs||!paused&&n-last>31)){
  const delta=Math.min(.075,(n-last)/1000);
  if(!paused){clock+=delta;px+=(aimX-px)*.135;py+=(aimY-py)*.135}
  last=n;draw(clock);needs=false
 }
 requestAnimationFrame(frame)
}
new ResizeObserver(()=>{placeMarkers();needs=true}).observe(el);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;needs=true}).observe(el);
switchMode(false);frame(0);
})();
