'use strict';
const $ = id => document.getElementById(id);
const read = key => {try{return localStorage.getItem('yl-'+key)}catch{return null}};
const save = (key,value) => {try{localStorage.setItem('yl-'+key,value)}catch{}};
let lang=read('lang')==='zh'?'zh':'en';
const t=(en,zh)=>lang==='zh'?zh:en;
const tr=pair=>t(...pair);
const siteImage=path=>path;
const asset=key=>siteImage('assets/'+(typeof key==='number'?'boards/'+String(key).padStart(2,'0')+'.webp':key.endsWith('.png')?key:key+'.webp'));
const linkTo=p=>'#'+p.id;
const fmt=(p,i)=>tr(p.labels[i].split('|'));
function contactLinks(){
 const chain='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"/></svg>';
 const video='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 3.5c-2.5 0-6.2.1-8.3.6A3.8 3.8 0 0 0 .8 7C.45 8.6.4 10.6.4 12s.05 3.4.4 5a3.8 3.8 0 0 0 2.9 2.9c2.1.5 5.8.6 8.3.6s6.2-.1 8.3-.6a3.8 3.8 0 0 0 2.9-2.9c.35-1.6.4-3.6.4-5s-.05-3.4-.4-5a3.8 3.8 0 0 0-2.9-2.9c-2.1-.5-5.8-.6-8.3-.6ZM9.7 8.3v7.4l6.4-3.7Z"/></svg>';
 const email='lululukivivi@gmail.com';
 const xhs='https://xhslink.com/m/1MOIj2xyWt1';
 const behance='https://www.behance.net/lulu629';
 const youtube='@610lulu';
 const github='https://github.com/610lulu';
 const githubIcon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.11.78-.25.78-.55v-2.13c-3.18.7-3.85-1.36-3.85-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.46.11-3.03 0 0 .96-.31 3.14 1.17a10.92 10.92 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.74.11 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.35-5.22 5.64.41.36.78 1.05.78 2.11v3.16c0 .3.21.66.79.55A11.4 11.4 0 0 0 12 .9Z"/></svg>';
 const rows=[
  ['YouTube','https://www.youtube.com/'+youtube,youtube,video],
  [t('Email','邮箱'),'mailto:'+email,email,chain],
  [t('Xiaohongshu','小红书'),xhs,xhs,chain],
  ['Behance',behance,behance,chain],
  ['GitHub',github,github,githubIcon]
 ];
 return `<address class="contacts" aria-label="${t('Contact and profiles','联系与社交平台')}">
  ${rows.map(([name,href,text,icon])=>`<a href="${href}" aria-label="${name} · ${text}" title="${name}" ${href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${icon}<span>${text}</span></a>`).join('')}
 </address>`;
}
const coverAsset=number=>siteImage('assets/covers/'+number+'.png');
const homepageCovers={
 vitavoice:[1,1600,900],
 nomad:[2,1604,900],
 thermia:[3,1601,900],
 palimflux:[4,1600,900],
 'startup-town':[5,1603,902]
};
const monogram='<svg viewBox="0 0 52 34" width="52" height="34" aria-hidden="true"><path fill="currentColor" d="M0 1h10.2l4.6 11L25.5 1h11.2L18.1 20l-3.6 13H5.1l4-14zM38.7 1h9.4l-6.7 24H52l-2.2 8H29.8z"/></svg>';
function homepage(){
 const folder=p=>{
   const [number,width,height]=homepageCovers[p.id];
   const description=p.name+' · '+tr(p.category);
   return `<a href="${linkTo(p)}" class="folder ${p.id}" aria-label="${description}">
    <span class="folder-back" aria-hidden="true"></span>
    <span class="loose-page" aria-hidden="true"></span>
    <span class="folder-photo">
     <img src="${coverAsset(number)}" width="${width}" height="${height}" alt="${description}" draggable="false" decoding="async" fetchpriority="${number===1?'high':number>3?'low':'auto'}">
    </span>
    <span class="folder-face" aria-hidden="true"><span class="folder-number">${String(number).padStart(2,'0')}</span></span>
   </a>`;
 };
 const mark=(key,first,second,href,description)=>{
   const label=`<span>${first}</span> <span>${second}</span>`;
   if(!href)return `<span class="mark mark-${key}" lang="en">${label}</span>`;
   return `<a class="mark mark-${key}" lang="en" href="${href}" title="${description}" aria-label="${first}, ${second} · ${description}">${label}</a>`;
 };
 const award=(i,first,second)=>mark(i,first,second,linkTo(works[i]),tr(works[i].credit));
 return `<div class="left-panel"><div class="personal">
   <div class="byline">
    <div class="author">
     <span class="monogram">${monogram}</span>
     <span>Yilin Lu<small>${t('Interaction Designer','交互设计师')}</small></span>
    </div>
    <nav class="profile-nav" aria-label="${t('Navigation','导航')}">
      <a class="about-link" href="#about" aria-label="${t('About Yilin Lu','About · 关于我')}" lang="en">About</a>
      ${languageSwitch()}
    </nav>
   </div>
   <div class="pitch">
    <h1>${t('From everyday objects<br>to interactive spaces.','从日常物件，<br>到会回应的空间。')}</h1>
    <p>${t('With a strong interest in product-service systems and digital interaction, my work explores how research, strategy, and prototyping can turn complex user needs into clear, meaningful experiences. From spatial thinking to digital interaction, I design experiences that connect people, services, and emerging technologies.','我设计产品和交互装置，让一段熟悉的声音、一次挥手，甚至风向的变化，都能得到回应。')}</p>
    ${contactLinks()}
   </div>
  </div>
  <section class="proof">
   <h2>${t('Awards & selections','获奖与入选')}</h2>
   <div class="marks">
    ${award(0,'Milan','Design Week')}
    ${award(1,'BMW','Challenge Camp')}
    ${mark('gafa','GAFA','Guangzhou Academy of Fine Arts')}
    <div class="school-marks">
     ${mark('geek','Geek Lab','Peking University',linkTo(works[3]),t('PALIMFLUX · Generative Visual Design','PALIMFLUX · 北京大学 Geek Lab · 生成式视觉设计'))}
     ${mark('future','The Future Laboratory','Tsinghua University',linkTo(works[4]),t('Startup Town · Corporate IP Design · AI & AR Integration','Startup Town · 清华大学未来实验室 · 企业 IP 设计 · AI 与 AR 融合'))}
     ${mark('tongji','DigitalFUTURES','Tongji University')}
    </div>
   </div>
   <div class="legal"><span>© 2026 Yilin Lu</span><span>${t('All rights reserved.','保留所有权利。')}</span></div>
  </section>
  </div>
  <section class="archive" aria-label="${t('Selected projects','精选项目')}">
   <div class="folders">${works.map(folder).join('')}</div>
  </section>`;
}
function languageSwitch(){
 return `<div class="language" role="group" aria-label="${t('Language','语言')}">
  <button lang="en" data-language="en" aria-pressed="${lang==='en'}">EN</button>
  <span aria-hidden="true">/</span>
  <button lang="zh-CN" data-language="zh" aria-pressed="${lang==='zh'}">中文</button>
 </div>`;
}
function returnLink(){
 const label=t('Home','首页');
 return `<a class="all-link text-link" href="#home" aria-label="${label}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/></svg>${label}</a>`;
}
let gallery=[],current=null;
function coverText(p){
 return `<div class="cover-copy">
   <div class="eyebrow">${tr(p.category)}</div>
   <h2>${p.name}</h2>
   <p>${tr(p.summary)}</p>
   <div class="credits">
     <p>${p.dates}　·　${p.team===1?'个人项目':p.team+' 人合作'}</p>
     <p>${tr(p.role)}</p><p>${tr(p.credit)}</p>
   </div>
 </div>`;
}
function readingText(slide,index){
 if(!index) return coverText(current);
 const [heading,...paragraphs]=readings[slide.image];
 return `<div class="reading-copy">
  <div class="eyebrow">${String(index+1).padStart(2,'0')}　/　${slide.label}</div>
  <h2>${heading}</h2>
  ${paragraphs.map(line=>'<p>'+line+'</p>').join('')}
 </div>`;
}
function sheet(p,slide,i){
 const {image,label}=slide;
 const cover=lang==='zh' && i===0;
 const alt=cover ? tr(p.heroAlt||p.alt) : p.name+' · '+label;
 return `<figure class="sheet${cover?' title-sheet':''}">
   <button type="button" data-image="${i}" class="board" aria-label="${t('Enlarge page '+(i+1),'放大第 '+(i+1)+' 页原图')} · ${label}">
    <img src="${asset(cover?p.hero:image)}" alt="${alt}" ${cover?'':'width="2000" height="1125"'} loading="${i<2?'eager':'lazy'}" fetchpriority="${i===0?'high':'auto'}">
   </button>
   ${lang==='zh'?'<figcaption>'+readingText(slide,i)+'</figcaption>':''}
 </figure>`;
}
function project(p) {
 const next=works[(works.indexOf(p)+1)%works.length];
 gallery=p.labels.map((_,i)=>({image:!i&&lang==='zh'&&p.zoomHero?p.hero:p.start+i,label:fmt(p,i)}));
 return `<article class="case ${p.id}">
  <header class="reading-bar">
    ${returnLink()}
    <div class="reader-title"><h1>${p.name}</h1><span id="page-position">1 / ${gallery.length}</span></div>
    ${languageSwitch()}
  </header>
  <section class="pdf-pages${lang==='zh'?' bilingual':''}" aria-label="${p.name} · ${t('Project pages','项目展板')}">
   ${gallery.map((slide,i)=>sheet(p,slide,i)).join('')}
  </section>
  <div class="reader-end wrap">
   <details class="project-notes" open>
    <summary>${t('Project notes','项目说明')}</summary>
    <p>${tr(p.summary)}</p>
    <p>${p.dates} · ${p.team===1?t('Individual project','个人项目'):t('Team of '+p.team,p.team+' 人合作')} · ${tr(p.role)}</p>
    <p>${tr(p.credit)}</p>
    ${p.chapters.map(([title,body])=>`<h3>${tr(title)}</h3><p>${tr(body)}</p>`).join('')}
    ${p.links?`<div class="resources">${p.links.map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="https://github.com/610lulu/'+url+'">'+name+'</a>').join('')}</div>`:''}
   </details>
   <div class="after">${returnLink()} <a class="text-link" href="${linkTo(next)}"><span>${t('Next project','下一个项目')}</span> ${next.name}</a></div>
  </div>
 </article>`;
}
let pages=[];
const clamp=value=>Math.min(1,Math.max(0,value));
// Keep the reading line on the first and last sheets even on very tall screens.
function geometry(){
 const bar=document.querySelector('.reading-bar').offsetHeight;
 const free=innerHeight-bar;
 const start=bar+Math.min(free,pages[0].offsetHeight)*.5;
 const finish=innerHeight-Math.min(free,pages.at(-1).offsetHeight)*.5;
 const end=Math.max(1,pages.at(-1).getBoundingClientRect().bottom+scrollY-innerHeight);
 return {start,finish,end};
}
function readingPoint(){
 const {start,finish,end}=geometry();
 const line=start+clamp(scrollY/end)*(finish-start);
 let index=pages.findIndex(page=>page.getBoundingClientRect().bottom>=line);
 if(index===-1)index=pages.length-1;
 const rect=pages[index].getBoundingClientRect();
 return {index,ratio:clamp((line-rect.top)/rect.height)};
}
function restorePoint(point){
 const {start,finish,end}=geometry();
 const rect=pages[point.index].getBoundingClientRect();
 const target=rect.top+scrollY+rect.height*point.ratio;
 const y=target>=end+finish?target-finish:(target-start)/(1+(finish-start)/end);
 window.scrollTo(0,y);
}
function positionInDocument(){
 if(!current || !pages.length) return;
 const reading=(readingPoint().index+1)+' / '+pages.length;
 if($('page-position').textContent!==reading) $('page-position').textContent=reading;
}
window.addEventListener('scroll',positionInDocument,{passive:true});
window.addEventListener('resize',positionInDocument);
const dialog=$('viewer'),stage=$('stage'),photo=$('plate');
let pos=0,zoom=false,pointer;
function zoomTo(value,event){
 zoom=value;
 stage.classList.toggle('zoomed',value);
 const label=value?t('Fit to screen','适应屏幕'):t('Zoom in','放大');
 $('fit').setAttribute('aria-label',label);
 $('fit').title=label;
 $('fit').innerHTML='<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5 22 22M6 10h8'+(zoom?'':'M10 6v8')+'"/></svg>';
 if(value){
   const ratio=photo.naturalWidth/photo.naturalHeight || 1.78;
   const width=Math.max(2* Math.min(stage.clientWidth,stage.clientHeight*ratio),Math.min(photo.naturalWidth,1600));
   photo.style.width=width+'px';
   const [x,y]=event||[.5,.5];
   stage.scrollLeft=width*x-stage.clientWidth/2;
   stage.scrollTop=width/ratio*y-stage.clientHeight/2;
 } else {photo.style.width='';stage.scrollLeft=stage.scrollTop=0}
}
function showImage(index){
 pos=(index+gallery.length)%gallery.length;
 const slide=gallery[pos];
 zoomTo(false);
 photo.alt=slide.label;
 photo.src=asset(slide.image);
 $('gallery-title').textContent=current.name+' / '+slide.label;
 $('counter').textContent=(pos+1)+' / '+gallery.length;
 dialog.setAttribute('aria-label',current.name+t(' gallery',' 图集'));
 if(!$('gallery-language').childElementCount) $('gallery-language').innerHTML=languageSwitch();
 const notes=$('gallery-notes');
 notes.hidden=lang!=='zh';
 notes.innerHTML=lang==='zh'?readingText(slide,pos):'';
 notes.scrollTop=0;
 if(!dialog.open){
   dialog.showModal();
   document.documentElement.classList.add('locked');
   $('close').focus();
 }
 const preload=new Image();
 preload.src=asset(gallery[(pos+1)%gallery.length].image);
}
$('next').onclick=()=>showImage(pos+1);
$('prev').onclick=()=>showImage(pos-1);
$('close').onclick=()=>dialog.close();
dialog.onclose=()=>{
 document.documentElement.classList.remove('locked');
 $('gallery-language').innerHTML='';
 const button=pages[pos]?.querySelector('button');
 if(current && button && !button.matches(':focus')){
   if(readingPoint().index!==pos)restorePoint({index:pos,ratio:.5});
   button.focus({preventScroll:true});
 }
};
$('fit').onclick=()=>zoomTo(!zoom);
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();showImage(pos+(e.key==='ArrowRight'?1:-1));
 }
});
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0) return;
 pointer=[e.clientX,e.clientY,stage.scrollLeft,stage.scrollTop,e.pointerId];
 stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 if(pointer && zoom && e.pointerId===pointer[4] && e.pointerType==='mouse') {
   stage.scrollLeft=pointer[2]+pointer[0]-e.clientX;
   stage.scrollTop=pointer[3]+pointer[1]-e.clientY;
 }
});
stage.onpointercancel=()=>pointer=null;
stage.addEventListener('pointerup',e=>{
 if(!pointer||e.pointerId!==pointer[4]) return;
 const dx=e.clientX-pointer[0],dy=e.clientY-pointer[1];pointer=null;
 if(!zoom && Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) return showImage(pos+(dx<0?1:-1));
 if(Math.abs(dx)+Math.abs(dy)>7) return;
 const r=photo.getBoundingClientRect();
 zoomTo(!zoom,[(e.clientX-r.x)/r.width,(e.clientY-r.y)/r.height]);
});
$('inside').addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn) return;
 if(btn.dataset.image!=null) showImage(Number(btn.dataset.image));
});
let homeY=0;
function render(translate=false){
 const inViewer=translate&&dialog.open;
 const center=inViewer&&zoom?[
  (stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth,
  (stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight
 ]:null;
 const y=scrollY;
 const point=translate&&current&&y>0?readingPoint():null;
 const wasOpen=translate && document.querySelector('.project-notes')?.open;
 const endOffset=point?document.querySelector('.reader-end').getBoundingClientRect().top:null;
 if(!translate && dialog.open) dialog.close();
 const key=location.hash.slice(1);
 current=works.find(p=>p.id===key);
 const profileTarget=key==='about/tongji'?'tongji':key==='about/gafa'?'gafa':null;
 const profile=key==='about'||!!profileTarget;
 const home=!current&&!profile;
 if(home&&key&&key!=='home') history.replaceState(null,'','#home');
 document.documentElement.lang=t('en','zh-CN');
 document.body.classList.toggle('show-home',home);
 document.body.classList.toggle('reading',!!current);
 document.body.classList.toggle('show-profile',profile);
 $('landing').hidden=!home;
 $('portfolio').hidden=!home;
 $('portfolio-top').querySelector('span').textContent=t('Back to top','返回顶部');
 $('portfolio-link').title=t('Open 610 Portfolio in a new tab','在新标签页打开 610 Portfolio');
 $('portfolio-link').setAttribute('aria-label',$('portfolio-link').title);
 $('portfolio-enter').setAttribute('aria-label',t('View 610 Portfolio','浏览 610 Portfolio'));
 $('inside').hidden=home;
 document.querySelector('footer').hidden=home;
 $('landing').innerHTML=home?homepage():'';
 if(home)bindFolders();
 else openFolder=null;
 $('inside').innerHTML=current?project(current):profile?aboutPage():'';
 pages=[...document.querySelectorAll('.pdf-pages .sheet')];
 $('to-top').textContent=t('Back to top','回到顶部');
 $('prev').textContent=t('Previous','上一张');
 $('next').textContent=t('Next','下一张');
 $('close').setAttribute('aria-label',t('Close','关闭'));
 $('gallery-language').innerHTML='';
 document.title=home?'Yilin Lu — '+t('Interaction Designer','交互设计师'):(profile?t('About','关于我'):current.name)+' — Yilin Lu';
 if(translate&&current) document.querySelector('.project-notes').open=wasOpen;
 if(point&&current){
   if(endOffset<innerHeight*.5) window.scrollBy(0,document.querySelector('.reader-end').getBoundingClientRect().top-endOffset);
   else restorePoint(point);
 }else window.scrollTo(0,translate?y:home?homeY:0);
 if(inViewer){
   showImage(pos);
   if(center)zoomTo(true,center);
 }
 if(translate) {
   const group=inViewer?$('gallery-language'):document.querySelector('main');
   group.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 }else if(!home) {
   const record=profileTarget&&$(profileTarget);
   const title=record?record.querySelector('h3'):$('inside').querySelector('h1');
   if(record)record.scrollIntoView({block:'center'});
   title.tabIndex=-1;title.focus({preventScroll:true});title.style.outline='none';
 }
 positionInDocument();
 requestAnimationFrame(positionInDocument);
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('scroll',()=>{if(!$('landing').hidden) homeY=window.scrollY},{passive:true});
window.addEventListener('hashchange',()=>render());
// A lifted print stays within the viewport even when its folder is near the top.
let openFolder=null;
function positionPhoto(link){
 const bounds=link.getBoundingClientRect();
 const photo=link.querySelector('.folder-photo');
 const scale=Math.min(1.58,(innerHeight-32)/photo.offsetHeight);
 const height=photo.offsetHeight*scale;
 const top=Math.max(16,Math.min(innerHeight-height-16,bounds.top+bounds.height*.43-height));
 link.style.setProperty('--lift',(top-bounds.top-photo.offsetTop)+'px');
 link.style.setProperty('--enlarge',scale);
}
function showFolder(link){
 if(openFolder && openFolder!==link)openFolder.classList.remove('is-open');
 openFolder=link;
 positionPhoto(link);
 link.classList.add('is-open');
}
function hideFolder(link){
 if(openFolder!==link)return;
 link.classList.remove('is-open');
 openFolder=null;
}
function bindFolders(){
 openFolder=null;
 for(const link of document.querySelectorAll('.folder')){
   link.addEventListener('pointerenter',event=>{
     if(event.pointerType==='mouse'||event.pointerType==='pen')showFolder(link);
   });
   link.addEventListener('pointerleave',()=>{if(!link.matches(':focus-visible'))hideFolder(link)});
   link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))showFolder(link)});
   link.addEventListener('blur',()=>hideFolder(link));
   link.addEventListener('keydown',event=>{
     if(event.key==='Escape')hideFolder(link);
   });
 }
}
function fitPhoto(){
 if(openFolder&&openFolder.isConnected)positionPhoto(openFolder);
}
window.addEventListener('scroll',fitPhoto,{passive:true});
window.addEventListener('resize',fitPhoto);
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-language]');
 if(!btn||btn.dataset.language===lang) return;
 lang=btn.dataset.language;save('lang',lang);render(true);
});
function scrollPage(top){
 window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('to-top').onclick=$('portfolio-top').onclick=()=>scrollPage(0);
$('portfolio-enter').onclick=()=>scrollPage(document.documentElement.scrollHeight);
// Keep scrolling the main page until the embedded site fills the viewport.
const portfolioFrame=$('portfolio-frame');
const portfolioObserver=new IntersectionObserver(([entry])=>{
 if(entry.intersectionRatio>=.01 && !portfolioFrame.hasAttribute('src')){
   portfolioFrame.src=$('portfolio-link').href;
 }
 $('portfolio-enter').hidden=entry.intersectionRatio>=.98;
},{threshold:[.01,.98]});
portfolioObserver.observe($('portfolio'));
render();
