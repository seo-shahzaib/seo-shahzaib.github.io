'use strict';
const carousel=document.querySelector('.credential');
if(carousel){
 const slides=Array.from(carousel.querySelectorAll('figure'));
 let current=0;
 function go(offset){
   current=(current+offset+slides.length)%slides.length;
   slides.forEach((slide,i)=>{slide.style.order=(i-current+slides.length)%slides.length;slide.dataset.selected=String(i===current)});
   carousel.querySelector('output').textContent=(current+1)+' / '+slides.length;
 }
 carousel.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.step))));
 carousel.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}});
 go(0);
}
const form=document.querySelector('#enquiry');
if(form){
 const topic=form.elements.namedItem('service');
 const selected=new URLSearchParams(location.search).get('service');
 if(Array.from(topic.options).some(o=>o.value===selected))topic.value=selected;
 const note=document.querySelector('#response'),copy=document.querySelector('#draft');
 form.addEventListener('input',()=>{note.textContent='';copy.hidden=true;copy.textContent=''});
 form.addEventListener('submit',e=>{
   e.preventDefault();
   const fields=new FormData(form), name=fields.get('name').trim(), concern=fields.get('problem').trim();
   if(!name||!concern){note.textContent='Please include your name and a short description of the problem.';return}
   const label=topic.options[topic.selectedIndex].text;
   const message=['Hello Shahzaib, I’m '+name+'.','Service requested — '+label,fields.get('business').trim()&&'Business or city — '+fields.get('business').trim(),fields.get('website').trim()&&'Website or Maps listing — '+fields.get('website').trim(),concern].filter(Boolean).join('\n');
   let mode=e.submitter?.value||'whatsapp';
   copy.textContent=message;copy.hidden=false;
   note.textContent=mode==='copy'?'Select and copy your message below.':'Review the draft and press Send in your app. If it does not open, copy the message below.';
   if(mode==='whatsapp')window.open('https://wa.me/923147942527?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
   if(mode==='email')location.href='mailto:m.shahzaibsewra@gmail.com?subject='+encodeURIComponent('SEO enquiry — '+label)+'&body='+encodeURIComponent(message);
 });
}

if(document.querySelector("#archive")){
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
 $('#reportCount').textContent=selection.length?selection.length+' reports':'No reports for these filters';
 $('#grid').replaceChildren();
 selection.slice(0,limit).forEach((r,i)=>{
 const btn=document.createElement('button'),img=new Image();
 img.src=r.url;img.alt=caption(r);img.loading='lazy';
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
document.querySelectorAll('#archive select').forEach(s=>s.onchange=()=>{limit=9;render()});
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

}
