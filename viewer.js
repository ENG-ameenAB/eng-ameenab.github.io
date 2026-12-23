// Load the renderer only while the visitor is reading the CV. Both views use the same PDF.
(()=>{
const dialog=$('#reader'),body=$('#readBody'),paper=$('#cvPaper'),text=$('#cvText'),status=$('#cvStatus'),jump=$('#jump');
const make=(type,cls='',s='')=>{const n=document.createElement(type);n.className=cls;n.textContent=s;return n};
const label=(id,s)=>{const b=$(id);b.setAttribute('aria-label',tr(s));b.title=tr(s)};
const vals={enlarge:['Zoom in','تكبير'],shrink:['Zoom out','تصغير'],scale:['Reset zoom','الحجم الأصلي'],exitRead:['Close CV','إغلاق السيرة'],copyCV:['Copy viewing link','نسخ رابط العرض'],jump:['Jump to section','انتقل إلى قسم'],saveCV:['Download PDF','تنزيل PDF']};
let pending=0,pages=[],source,loaded=false,mode='paper',zoom=1,pdfTask,prev,tipTimer;
function note(s){
 const tip=$('#cvTip');tip.textContent=s;tip.hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>tip.hidden=true,3000);
}
function clean(){
 clearTimeout(tipTimer);$('#cvTip').hidden=true;pending++;loaded=false;
 if(pdfTask){pdfTask.destroy().catch(()=>{});pdfTask=null}
 pages=[];source=null;paper.replaceChildren();text.replaceChildren();jump.replaceChildren();jump.hidden=true;
}
function linkFor(raw){
 if(!raw)return '';
 try{const u=new URL(raw);return ['https:','http:','mailto:','tel:'].includes(u.protocol)?u.href:''}catch{return ''}
}
function anchor(url,title){
 const a=make('a','',title);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function readRows(items,annotations,num){
 const rows=[];
 for(const item of items){
  if(!item.str?.trim())continue;
  const [, , ,size,x,y]=item.transform;
  let line=rows.at(-1);
  if(!line||Math.abs(line.y-y)>2){line={y,fields:[],num};rows.push(line)}
  const ref=annotations.find(a=>a.url&&x>=a.rect[0]-2&&x<=a.rect[2]+1&&y>=a.rect[1]-2&&y<a.rect[3]+2);
  line.fields.push({x,y,size:Math.abs(size),font:item.fontName,t:item.str.trim(),link:linkFor(ref?.url)});
 }
 return rows
}
function buildReader(rows){
 if(!rows.length)return;
 let section=make('div','who'),previous=null; text.append(section);
 jump.append(new Option(tr(['Top of CV','بداية السيرة']),'0'));
 const headingFont=rows[0].fields[0].font;
 for(let {fields,num} of rows){
  fields.sort((a,b)=>a.x-b.x);
  const first=fields[0],whole=fields.map(f=>f.t).join(' ').replace(/\s+,/g,',');
  if(first.size>=12.7&&first.size<19&&whole.toUpperCase()===whole&&/[A-Z]/.test(whole)){
   section=make('section','cvGroup');
   section.append(make('h3','',whole));text.append(section);previous=null;
   jump.append(new Option(whole[0]+whole.slice(1).toLowerCase(),String(text.children.length-1)));continue
  }
  const intro=section.classList.contains('who');
  if(!intro&&previous&&first.font!==headingFont&&fields.length===1&&!first.link&&(first.x>59&&previous.classList.contains('bullet')||section.querySelector('h3')?.textContent==='PROFESSIONAL SUMMARY'||previous.classList.contains('narrative'))){
   previous.append(document.createTextNode(' '+whole));continue
  }
  const isBullet=first.t==='•',row=make('div',intro?'cvLine headLine':isBullet?'cvLine bullet':'cvLine');
  if(intro&&first.size>=19)row.classList.add('cvName');
  if(intro&&first.size>=12&&first.size<19)row.classList.add('cvJob');
  if(!intro&&first.font!==headingFont&&!isBullet&&fields.length===1)row.classList.add('narrative');
  for(let i=0;i<fields.length;i++){
   const f=fields[i];if(isBullet&&i===0)continue;
   let n=f.link?anchor(f.link,f.t):make(f.font===headingFont?'strong':'span','',f.t);
   if(f.x>395&&!intro)n.classList.add('cvDate');
   if(!intro&&f.x>169&&f.x<197&&i&&section.querySelector('h3')?.textContent==='TECHNICAL SKILLS')row.classList.add('cvPair');
   if(i&&!intro&&!f.t.startsWith(',')&&!(isBullet&&i===1))row.append(' ');
   row.append(n)
  }
  section.append(row);previous=row
 }
}
function progress(){
 let d=body.scrollHeight-body.clientHeight;$('#progress').style.width=(d>0?Math.max(0,Math.min(100,body.scrollTop/d*100)):100)+'%';
 if(mode==='reflow'&&!jump.hidden){
  const y=body.getBoundingClientRect().top+38;
  let i=0;[...text.children].forEach((n,k)=>{if(n.getBoundingClientRect().top<=y)i=k});jump.selectedIndex=body.scrollTop+body.clientHeight>=body.scrollHeight-2&&body.scrollTop>1?jump.options.length-1:i;
 }
}
function scale(value){
 const y=(body.scrollTop+body.clientHeight/2)/(body.scrollHeight||1),x=(body.scrollLeft+body.clientWidth/2)/(body.scrollWidth||1);
 zoom=Math.max(.75,Math.min(2.5,value));$('#scale').textContent=Math.round(zoom*100)+'%';$('#shrink').disabled=zoom<=.75;$('#enlarge').disabled=zoom>=2.5;
 paper.style.width='min('+Math.round(zoom*100)+'%, '+860*zoom+'px)';
 body.scrollTop=y*body.scrollHeight-body.clientHeight/2;body.scrollLeft=x*body.scrollWidth-body.clientWidth/2;progress()
}
function toggle(next){
 mode=next;const isPaper=mode==='paper';
 $('#paper').setAttribute('aria-pressed',isPaper);$('#reflow').setAttribute('aria-pressed',!isPaper);$('#magnify').hidden=!isPaper;
 jump.hidden=isPaper||jump.children.length<=1;paper.hidden=!isPaper;text.hidden=isPaper;
 if(isPaper)scale(1);
 body.scrollTop=0;body.scrollLeft=0;progress()
}
body.addEventListener('scroll',progress,{passive:true});
new ResizeObserver(progress).observe(body);
jump.onchange=()=>{const dest=text.children[+jump.value];if(dest)body.scrollTop+=dest.getBoundingClientRect().top-body.getBoundingClientRect().top-20};
$('#enlarge').onclick=()=>scale(zoom+.25);$('#shrink').onclick=()=>scale(zoom-.25);$('#scale').onclick=()=>scale(1);
$('#paper').onclick=()=>toggle('paper');$('#reflow').onclick=()=>toggle('reflow');
$('#saveCV').onclick=()=>{if(!source)return;const a=make('a'),url=URL.createObjectURL(source);a.href=url;a.download=fileName;dialog.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);note(tr(['PDF ready. Check your downloads.','ملف PDF جاهز في التنزيلات.']))};
$('#copyCV').onclick=async()=>{
 const address=new URL('#cv',location.href).href;
 try{await navigator.clipboard.writeText(address);note(tr(['Viewing link copied','تم نسخ رابط عرض السيرة']))}
 catch{const input=make('input');input.value=address;input.dir='ltr';input.readOnly=true;$('#cvTip').replaceChildren(input);$('#cvTip').hidden=false;input.focus();input.select();clearTimeout(tipTimer)}
};
function state(message){
 status.replaceChildren();status.hidden=!message;if(message)status.append(make('span','',message))
}
async function present(){
 clean();const key=pending;Object.entries(vals).forEach(([k,v])=>label('#'+k,v));
 const compact=innerWidth<=690;$('#paper').setAttribute('aria-pressed',!compact);$('#reflow').setAttribute('aria-pressed',compact);$('#saveCV').disabled=true;$('#paper').disabled=true;$('#reflow').disabled=true;$('#magnify').hidden=true;paper.hidden=text.hidden=true;
 state(tr(['Opening the latest CV…','جارٍ فتح أحدث سيرة…']));status.classList.add('loading');
 if(!dialog.open){closeMenu();dialog.showModal()}
 try{
  const render=import('./assets/pdf/pdf.js').catch(()=>null),file=await loadCV(fileName);
  if(key!==pending)return;
  source=file;$('#saveCV').disabled=false;
  const pdf=await render;if(key!==pending)return;
  if(!pdf)throw Error('renderer');
  pdf.GlobalWorkerOptions.workerSrc=new URL('./assets/pdf/worker.js',document.baseURI).href;
  const raw=await file.arrayBuffer();if(key!==pending)return;
  pdfTask=pdf.getDocument({data:new Uint8Array(raw),isEvalSupported:false,enableXfa:false,useWasm:false,verbosity:0});
  const doc=await pdfTask.promise;if(key!==pending)return;
  const rows=[];
  for(let i=1;i<=doc.numPages;i++){
   const p=await doc.getPage(i);
   const [meta,ann]=await Promise.all([p.getTextContent(),p.getAnnotations({intent:'display'})]);if(key!==pending)return;
   const vp=p.getViewport({scale:1});const factor=Math.min(3.3,2200/vp.width,3600/vp.height);
   const full=p.getViewport({scale:factor}),canvas=make('canvas'),sheet=make('div','cvSheet');
   canvas.height=Math.ceil(full.height);canvas.width=Math.ceil(full.width);canvas.setAttribute('role','img');canvas.setAttribute('aria-label','CV · '+i+' / '+doc.numPages);
   sheet.append(canvas);
   for(let a of ann){
    const url=linkFor(a.url);if(!url||!a.rect)continue;
    const [x,y,xx,yy]=vp.convertToViewportRectangle(a.rect),l=anchor(url,'');l.setAttribute('aria-label',url);l.title=url;
    l.style.left=100*Math.min(x,xx)/vp.width+'%';l.style.top=100*Math.min(y,yy)/vp.height+'%';
    l.style.width=100*Math.abs(xx-x)/vp.width+'%';l.style.height=100*Math.abs(yy-y)/vp.height+'%';sheet.append(l)
   }
   rows.push(...readRows(meta.items,ann,i));
   await p.render({canvasContext:canvas.getContext('2d'),viewport:full}).promise;
   if(key!==pending)return;paper.append(sheet);pages.push(p)
  }
  buildReader(rows);state('');loaded=true;
  $('#paper').disabled=false;$('#reflow').disabled=!rows.length;
  toggle(rows.length&&innerWidth<=690?'reflow':'paper')
 }catch(e){
  if(key!==pending)return;
  state(tr(['The preview could not open.','تعذّر فتح المعاينة.']));
  const retry=make('button','btn secondary',tr(['Try again','إعادة المحاولة']));retry.onclick=present;status.append(retry);
  const open=anchor(fileName,tr(['Open original PDF','فتح ملف PDF الأصلي']));status.append(open)
 }finally{if(key===pending)status.classList.remove('loading')}
}
function close(){
 if(dialog.open)dialog.close();
 if(location.hash==='#cv'){if(history.state?.reader)history.back();else history.replaceState(null,'',location.pathname+location.search)}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
dialog.addEventListener('close',()=>{if(dialog.open)return;clean();if(prev?.isConnected)prev.focus({preventScroll:true});prev=null});
$('#exitRead').onclick=close;
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
all('.viewCV').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
 e.preventDefault();prev=a;if(location.hash!=='#cv')history.pushState({reader:true},'','#cv');present()
});
function route(){
 if(location.hash==='#cv'){if(!dialog.open)present()}else if(dialog.open)dialog.close()
}
addEventListener('popstate',route);addEventListener('hashchange',route);route();
})();
