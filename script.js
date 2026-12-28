const $ = selector => document.querySelector(selector);
const reports = [60,12,71,46,76,63,54,75,77,72,...Array.from({length:78},(_,i)=>77-i)]
 .filter((n,i,list)=>list.indexOf(n)===i && ![23,40,24,38,25,41,74].includes(n))
 .map(id=>({
 id,year:id<49?'2025':'2026',
 source:id===46||id>=62&&id<=69?'GA4':id>=57&&id<=61?'AI features':id>=70&&id<=73?'Business Profile':'Search Console',
 url:'reports/'+id+'.jpg'
 }));
const names={60:'1.09K clicks from Google AI features',12:'42.7K clicks in three months',71:'962 profile interactions',46:'58K sessions in 30 days, all channels',76:'SaaS · single query',77:'SaaS · single query',63:'Sessions by channel',54:'88.2K clicks in three months',75:'Blog search performance',72:'October calls',70:'December calls',73:'December interactions'};
const caption=r=>r.year+' · '+r.source+' · '+(names[r.id]||'Report '+String(r.id+1).padStart(2,'0'));
let selection=reports, limit=9, index=0;
const modal=$('dialog');
function render(){
 selection=reports.filter(r=>(!$('#year').value||r.year===$('#year').value)&&(!$('#source').value||r.source===$('#source').value));
 $('output').textContent=selection.length?selection.length+' reports':'No reports for these filters';
 $('#grid').replaceChildren();
 selection.slice(0,limit).forEach((r,i)=>{
 const btn=document.createElement('button'),img=new Image();
 img.src=r.url;img.alt='';img.loading='lazy';
 btn.append(img,caption(r));btn.onclick=()=>show(i);$('#grid').append(btn);
 });
 $('#more').hidden=limit>=selection.length;
}
function show(i){
 index=(i+selection.length)%selection.length;
 const r=selection[index],img=new Image();
 img.src=r.url;img.alt=caption(r);$('#full').href=r.url;
 $('#caption').textContent=caption(r);$('#media').replaceChildren(img);
 $('#controls').hidden=false;
 if(!modal.open)modal.showModal();
}
$('#archive').ontoggle=()=>{if($('#archive').open)render()};
document.querySelectorAll('select').forEach(s=>s.onchange=()=>{limit=9;render()});
$('#more').onclick=()=>{limit+=9;render()};
document.querySelectorAll('[data-report]').forEach(button=>button.onclick=()=>{
 selection=reports;show(reports.findIndex(r=>r.id===Number(button.dataset.report)));
});
$('#prev').onclick=()=>show(index-1);
$('#next').onclick=()=>show(index+1);
$('#play').onclick=()=>{
 const v=document.createElement('video');v.controls=true;v.playsInline=true;v.poster='poster.jpg';v.src='search-console.mp4';
 $('#media').replaceChildren(v);$('#controls').hidden=true;
 $('#caption').textContent='28 days vs. prior 28 days · Clicks 15.3K → 33.2K · CTR 9.8% → 11.8%';
 modal.showModal();v.play().catch(()=>{});
};
$('#close').onclick=()=>modal.close();
modal.onclose=()=>{$('#media').replaceChildren();if($('#archive').open)render()};
modal.onkeydown=e=>{if($('#controls').hidden)return;if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
