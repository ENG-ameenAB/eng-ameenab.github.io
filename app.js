const $=sel=>document.querySelector(sel), all=sel=>Array.from(document.querySelectorAll(sel));
const icon=n=>'<i class="ico" aria-hidden="true">'+icons[n]+'</i>';
const socialLinks=[
['GitHub','https://github.com/ENG-ameenAB','<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.8 11.8 0 0 0-3.73 23c.59.11.81-.25.81-.56v-2.2c-3.32.72-4.02-1.4-4.02-1.4-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.73.08-.73 1.2.09 1.83 1.23 1.83 1.23 1.06 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.59-2.65-.3-5.43-1.33-5.43-5.9 0-1.3.47-2.37 1.22-3.2-.12-.31-.53-1.52.12-3.17 0 0 .99-.32 3.25 1.23A11.4 11.4 0 0 1 12 6.07c1 0 2 .14 2.95.39 2.26-1.55 3.25-1.23 3.25-1.23.65 1.65.24 2.86.12 3.17a4.6 4.6 0 0 1 1.22 3.2c0 4.58-2.79 5.59-5.45 5.89.43.37.81 1.08.81 2.2v3.26c0 .31.22.68.82.56A11.8 11.8 0 0 0 12 .5Z"/></svg>'],
['LinkedIn','https://www.linkedin.com/in/ameen-ababneh-677896254/','<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.52 8.26V20h3.29V9.26ZM6.16 4a1.91 1.91 0 1 0 0 3.82A1.91 1.91 0 0 0 6.16 4ZM10.05 9.26V20h3.28v-5.31c0-1.41.29-2.78 2.03-2.78 1.72 0 1.75 1.6 1.75 2.87V20h3.3v-5.88c0-2.88-.62-5.12-4-5.12-1.61 0-2.7.89-3.14 1.73h-.05V9.26Z"/></svg>'],
['TryHackMe','https://tryhackme.com/p/AMEEN.','<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M6 20a4.7 4.7 0 0 1-.5-9.4 6.7 6.7 0 0 1 13.1-1 5.3 5.3 0 1 1 2.3 10.4zM9 13v4m4-5v5m4-3v3m5-14v2m-4-2 1 2m6 2 2-1"/></svg>']
];
all('[data-icon]').forEach(n=>n.innerHTML=icons[n.dataset.icon]);
all('[data-socials]').forEach(n=>n.innerHTML=socialLinks.map(([s,u,g])=>'<a href="'+u+'" target="_blank" rel="noopener"><i aria-hidden="true">'+g+'</i>'+s+'</a>').join(''));
const categories=[['All work','كل الأعمال'],['Investigations','التحقيقات'],['Log & traffic analysis','السجلات وحركة الشبكة'],['Python','بايثون']];
const demoRepo="https://github.com/ENG-ameenAB/capstone-project-PY-";
const work=[
{cat:3,name:['Security Triage Tool','أداة تحليل سجلات الشبكة'],sub:['A Python command-line tool that finds the busiest source IP in network logs.','أداة بايثون تحدد عنوان المصدر الأكثر إرسالًا للبيانات في السجلات.'],detail:['I built a command-line utility to turn a CSV of network connections into a short text report. It adds up the bytes sent by each source IP and identifies the largest sender. A separate SHA-256 function supports file integrity checks.','طوّرت أداة لسطر الأوامر تحوّل ملف اتصالات الشبكة بصيغة CSV إلى تقرير نصّي موجز. تجمع حجم البيانات المُرسلة لكل عنوان مصدر وتحدّد أكثرها إرسالًا، وتشمل وظيفة مستقلة لحساب بصمة الملفات باستخدام SHA-256.'],tags:['Python','CSV','SHA-256'],color:'#6df3c4',ico:'SquareTerminal'},
{cat:1,name:['Elastic SOC Lab','مختبر عمليات الأمن في Elastic'],sub:['A lab for following endpoint activity from an Elastic Defend alert back to its source.','تتبّع نشاط الأجهزة من تنبيه Elastic Defend إلى الأحداث التي تفسّره.'],detail:['I set up Elasticsearch, Kibana and Fleet Server in a training environment. I reviewed Elastic Defend alerts alongside endpoint events to trace the activity behind an alert.','أعددت Elasticsearch وKibana وFleet Server في بيئة تدريبية. قارنت تنبيهات Elastic Defend بسجلات الأجهزة لتتبّع النشاط الذي أدّى إلى ظهور التنبيه.'],tags:['Elasticsearch','Kibana','Fleet Server','Elastic Defend'],color:'#7fb8ff',ico:'Layers'},
{cat:2,name:['Windows Event Logs','سجلات أحداث ويندوز'],sub:['Reading Windows event records to find the account, computer and time behind an event.','قراءة أحداث ويندوز لتحديد الحساب والجهاز والوقت المرتبط بالحدث.'],detail:['In the Windows Logging for SOC lab, I reviewed the information recorded in Windows events. I used timestamps, computer names and account details to put related activity in order and understand what happened on a host.','في مختبر Windows Logging for SOC، راجعت المعلومات المسجّلة في أحداث ويندوز. استخدمت التوقيت وأسماء الأجهزة وبيانات الحسابات لترتيب الأحداث المرتبطة وفهم ما جرى على الجهاز.'],tags:['Windows Event Logs','Log analysis','SOC'],color:'#baa2ff',ico:'PanelsTopLeft'},
{cat:1,name:['Alert Triage & Reporting','فرز التنبيهات وإعداد التقارير'],sub:['Reviewing evidence and deciding which alerts need a second look.','مراجعة أدلة التنبيهات وتحديد الحالات التي تحتاج إلى تصعيد.'],detail:['In the SOC L1 Alert Triage and Alert Reporting rooms, I compared alerts with available logs to distinguish routine activity from suspicious events. I documented the evidence and explained whether the alert needed escalation.','في مختبرات الفرز وإعداد تقارير المستوى الأول، قارنت التنبيهات بالسجلات المتاحة للتمييز بين النشاط الاعتيادي والمشبوه. وثّقت الأدلة وبيّنت متى يستدعي التنبيه التصعيد.'],tags:['SIEM','Alert triage','Incident reporting'],color:'#ffbd82',ico:'ShieldAlert'},
{cat:2,name:['Network Traffic Analysis','تحليل حركة الشبكة'],sub:['Following a connection through packet captures to see which devices communicated.','تتبّع اتصال في حزم الشبكة لمعرفة الأجهزة التي تبادلت البيانات.'],detail:['In network analysis labs, I used Wireshark and tcpdump to inspect packets. I compared source and destination addresses, ports and protocols to follow a connection and identify the service involved.','في مختبرات تحليل الشبكات، استخدمت Wireshark وtcpdump لفحص الحزم. قارنت عناوين المصدر والوجهة والمنافذ والبروتوكولات لتتبّع الاتصال وتحديد الخدمة المرتبطة به.'],tags:['Wireshark','tcpdump','TCP/IP'],color:'#5be0ee',ico:'Network'},
{cat:1,name:['Windows Forensics','الأدلة الجنائية في ويندوز'],sub:['Tracing user and system activity through Windows logs and registry artefacts.','تتبّع نشاط المستخدم والنظام من خلال السجلات وآثار سجل ويندوز.'],detail:['I completed Windows Forensics 1 and 2, Windows User Account Forensics and Compromised Windows Analysis. These labs covered evidence left by user activity, Windows Registry entries and system logs.','أنجزت مختبرات التحليل الجنائي لويندوز بجزأيها، والتحليل الجنائي لحسابات المستخدمين، وفحص نظام ويندوز مخترق. ركّزت على آثار المستخدم ومدخلات سجل ويندوز وسجلات النظام.'],tags:['Windows Registry','Event Logs','Sysmon'],color:'#80d9a0',ico:'Fingerprint'}
];
const skills=[
['ShieldCheck',['Security operations','العمليات الأمنية'],['I review alerts, check the supporting logs and record escalation decisions.','أراجع التنبيهات وأفحص السجلات المرتبطة بها وأوثّق قرارات التصعيد.'],['Elastic Stack','Splunk basics','Elastic Defend','SIEM']],
['ScanSearch',['Web traffic','حركة الويب'],['I inspect HTTP requests in lab environments to recognise suspicious input and unusual access patterns.','أفحص طلبات HTTP في المختبرات للتعرّف على المدخلات المشبوهة وأنماط الوصول غير المعتادة.'],['Burp Suite','OWASP Top 10','ffuf','Gobuster','sqlmap']],
['Activity',['Network analysis','تحليل الشبكات'],['I inspect packet captures and identify services in lab networks.','أفحص حزم البيانات وأحدّد الخدمات في الشبكات التدريبية.'],['Wireshark','tcpdump','Nmap','RustScan']],
['Fingerprint',['Digital forensics','الأدلة الجنائية الرقمية'],['I examine disk artefacts, account activity and operating system logs.','أتفحّص آثار الأقراص ونشاط الحسابات وسجلات أنظمة التشغيل.'],['Autopsy','CyberChef','Registry Explorer','Sysmon']],
['MonitorCog',['Systems and identity','الأنظمة والهويّات'],['I study user privileges and access relationships in Windows and Linux labs.','أدرس صلاحيات المستخدمين وعلاقات الوصول في مختبرات ويندوز ولينكس.'],['Active Directory','BloodHound','Linux','Windows','Metasploit']],
['CodeXml',['Scripting and automation','البرمجة والأتمتة'],['I use scripts to summarise network activity and check file integrity.','أستخدم البرمجة لتلخيص نشاط الشبكة والتحقق من سلامة الملفات.'],['Python','Bash','PowerShell']]
];
let arabic=false,filter=0;
const tr=a=>a[arabic?1:0];
const tags=items=>'<div class="chips">'+items.map(x=>'<span class="chip" dir="ltr">'+x+'</span>').join('')+'</div>';
function art(d,k){
const id='art'+k;let a='',c=d.color;
const path=(p,col=c,width=1.5)=>'<path d="'+p+'" stroke="'+col+'" stroke-width="'+width+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
const circle=(x,y,r,fc,stroke='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fc+'" stroke="'+stroke+'" />';
const card=(x,y,w,h,r=9,bg='#0b1822')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+bg+'" stroke="'+c+'" stroke-opacity=".59"/>';
const glyph=(name,x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r/24+')" color="'+c+'">'+icons[name].replace('<svg ','<svg width="24" height="24" ')+'</g>';
if(k===0){a=card(86,25,225,144)+path('M86 53H311',c+'55');[101,111,121].forEach(x=>a+=circle(x,39,2.6,c));a+=path('M106 72l8 6-8 6m14 0h12',c,2.3);[130,91,156,47].forEach((n,i)=>{let y=103+i*14;a+=path('M106 '+y+'h28','#405762',4)+path('M148 '+y+'h'+n*.8,i===2?c:c+'66',5)})}
if(k===1){for(let [i,col] of ['#143755','#1a4564','#28557d'].entries()){let y=89-i*22;a+='<path d="M116 '+(y+34)+'v10l84 37 84-37v-10" fill="#132835" stroke="'+c+'"/><path d="M116 '+(y+34)+'l84-38 84 38-84 38Z" fill="'+col+'" stroke="'+c+'"/>'}a+=path('M180 78l22-10 21 10-21 10z',c,2)+path('M99 70v58m202-83v78M200 18v25',c+'77');[99,301].forEach(x=>a+=circle(x,78,4,c))}
if(k===2){a=card(86,31,215,126)+path('M86 57H301M108 128h59M108 138h35',c+'77');[101,111,121].forEach(x=>a+=circle(x,44,2.6,c));a+=path('M132 82l-14 13 14 13m32-26 14 13-14 13m-21 4 10-34',c,3)+circle(254,110,53,'#12182b',c)+glyph('ShieldCheck',220,76,68)}
if(k===3){a=card(88,34,225,130);for(let i=0;i<4;i++){let y=56+i*28;a+=circle(110,y,4,i===1?c:'#47606c')+path('M125 '+y+'h'+[114,75,96,84][i],i===1?c:'#425763',4)}a+=circle(279,107,42,'#1f2022',c)+glyph('ShieldAlert',250,78,58)}
if(k===4){for(let j=0;j<7;j++){let x=200+116*Math.cos(j*6.28/7),y=100+68*Math.sin(j*6.28/7);a+=path('M200 100L'+x+' '+y,c+'99')+circle(x,y,10,'#143344',c)+circle(x,y,3.4,c)}a+=circle(200,100,38,'#0a2531',c)+glyph('Network',178,78,44)}
if(k===5){a=circle(200,100,72,c+'0d',c+'55')+circle(200,100,62,c+'08',c+'44')+glyph('Fingerprint',151,51,98)+path('M109 52V30h23m136 0h23v22M109 145v22h23m136 0h23v-22M91 106h218',c,1.5)}
return '<svg viewBox="0 0 400 200" aria-hidden="true" dir="ltr"><defs><pattern id="p'+id+'" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r=".74" fill="'+c+'" opacity=".24"/></pattern><radialGradient id="g'+id+'"><stop stop-color="'+c+'" stop-opacity=".17"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><rect width="400" height="200" fill="url(#p'+id+')"/><rect width="400" height="200" fill="url(#g'+id+')"/>'+a+'</svg>';
}
function gallery(){
 $('#gallery').innerHTML=work.map((d,i)=>filter&&d.cat!==filter?'':'<button class="project" data-index="'+i+'"><span class="art">'+art(d,i)+'</span><span class="project-info"><span class="kind">'+tr(categories[d.cat])+'</span><span class="project-title">'+tr(d.name)+'</span><span class="project-copy">'+tr(d.sub)+'</span><span class="details-link">'+icon('Plus')+tr(i===0?['Try the demo','جرّب العرض']:['View lab','تفاصيل المختبر'])+'</span></span></button>').join('');
 all('.project').forEach(el=>el.onclick=()=>project(+el.dataset.index));
}
function sections(){
 $('#filters').innerHTML=categories.map((c,i)=>'<button aria-pressed="'+(i===filter)+'">'+tr(c)+'</button>').join('');
 all('#filters button').forEach((el,i)=>el.onclick=()=>{filter=i;all('#filters button').forEach(btn=>btn.setAttribute('aria-pressed',btn===el));gallery()});gallery();
 $('#skillset').innerHTML=skills.map(([n,title,p,s])=>'<div class="skill">'+icon(n)+'<div><h3>'+tr(title)+'</h3><p>'+tr(p)+'</p>'+tags(s)+'</div></div>').join('')
}
const modal=$('#modal'), closeMenu=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu i').innerHTML=icons.Menu};
function show(s){closeMenu();$('#dialogContent').innerHTML=s;modal.showModal();modal.scrollTop=0;$('#close').focus({preventScroll:true})}
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function project(i){
 const data=work[i],demo=i===0;
 let m='<div class="label">'+(demo?tr(['Python capstone','مشروع بايثون']):tr(['TryHackMe lab','مختبر TryHackMe']))+'</div><h2 id="dialogTitle">'+tr(data.name)+'</h2><p>'+tr(data.detail)+'</p>'+tags(data.tags);
 if(demo)m+='<div class="demo"><h3>'+tr(['Traffic report demo','عرض تقرير حركة الشبكة'])+'</h3><label>'+tr(['Illustrative data','بيانات توضيحية'])+'<span class="sel"><select id="dataSet" aria-label="Choose sample"><option>'+tr(['Sample A','المثال الأول'])+'</option><option>'+tr(['Sample B','المثال الثاني'])+'</option></select>'+icon('ChevronDown')+'</span></label><div id="bars" dir="ltr"></div><output aria-live="polite" id="results"></output></div>';
 m+='<a class="btn solid" target="_blank" rel="noopener" href="'+(demo?demoRepo:socialLinks[2][1])+'">'+(demo?socialLinks[0][2].replace('<svg ','<svg width="21" height="21" '):icon('Cloud'))+tr(demo?['View on GitHub','المشروع على GitHub']:['TryHackMe profile','حساب TryHackMe'])+'</a>';
 show(m);
 if(demo){
 const sample=()=>{const values=$('#dataSet').selectedIndex?[4900,18100,8200]:[12700,7800,3500],max=Math.max(...values),ips=['192.0.2.12','192.0.2.28','192.0.2.44'];
 $('#bars').innerHTML=ips.map((ip,j)=>'<div class="log"><span>'+ip+'</span><span><b style="width:'+100*values[j]/max+'%"></b></span><span>'+values[j].toLocaleString('en')+' B</span></div>').join('');$('#results').innerHTML=tr(['Top source','المصدر الأكثر إرسالًا'])+' <bdi>'+ips[values.indexOf(max)]+' · '+(max/values.reduce((a,b)=>a+b)*100).toFixed(1)+'%</bdi> '+tr(['of bytes sent','من البيانات المرسلة'])};$('#dataSet').onchange=sample;sample()
 }
}
const lang=$('#lang');const dictionary=all('[data-ar]').map(e=>[e,e.textContent]);
function translate(ar){arabic=ar;document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';lang.textContent=ar?'EN':'عربي';lang.lang=ar?'en':'ar';lang.setAttribute('aria-label',ar?'Switch to English':'التحويل إلى العربية');dictionary.forEach(([el,en])=>el.textContent=ar?el.dataset.ar:en);sections();closeMenu();highlight()}
lang.onclick=()=>{translate(!arabic);try{localStorage.setItem('language',arabic?'ar':'en')}catch{}};
const links=all('#nav a'),menu=$('#menu');
menu.onclick=e=>{e.stopPropagation();if($('#nav').classList.contains('open'))return closeMenu();$('#nav').classList.add('open');menu.setAttribute('aria-expanded','true');$('#menu i').innerHTML=icons.X};
all('header a').forEach(l=>l.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});document.addEventListener('click',e=>{if(!e.composedPath().includes($('#head')))closeMenu()});
function highlight(){let current=links.filter(l=>$(l.hash).getBoundingClientRect().top<=innerHeight*.35).pop()||links[0];if(scrollY+innerHeight>=document.documentElement.scrollHeight-10)current=null;for(let l of links){if(l===current)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current')}}
window.addEventListener('scroll',highlight,{passive:true});
let timer;
$('#copy').onclick=async()=>{const mail='ameenababneh22@gmail.com';let ok=true;try{await navigator.clipboard.writeText(mail)}catch{const t=document.createElement('textarea');t.value=mail;document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}
$('#notice').textContent=ok?tr(['Email copied','تم نسخ البريد الإلكتروني']):mail;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2700)};
let initial=false;try{initial=localStorage.getItem('language')==='ar'}catch{}translate(initial);
