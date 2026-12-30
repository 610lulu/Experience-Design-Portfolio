'use strict';

// The 610 site is served from a same-origin Pages submodule.
(()=>{
 const nav=document.getElementById('home-nav');
 const links=nav.querySelector('.home-links');
 const panel=document.getElementById('portfolio');
 const frame=document.getElementById('portfolio-frame');
 const enter=document.getElementById('portfolio-enter');
 const sections=['mediums','selected-works','gallery','photography-project'];
 const home=new URL(frame.dataset.src,document.baseURI);
 let activeDoc=null, pending=null, timer=0, contactY=-1;
 function finishLoading(){
   clearInterval(timer);
   panel.removeAttribute('aria-busy');
   enter.textContent='';
   enter.hidden=panel.getBoundingClientRect().top<=nav.offsetHeight+2;
 }

 function mark(id){
   const link=links.querySelector('[data-section="'+id+'"]');
   if(!link || link.hasAttribute('aria-current'))return;
   links.querySelector('[aria-current]')?.removeAttribute('aria-current');
   link.setAttribute('aria-current','location');
   const box=link.getBoundingClientRect(), area=links.getBoundingClientRect();
   if(box.left<area.left || box.right>area.right){
     links.scrollLeft+=box.left-area.left-(area.width-box.width)/2;
   }
 }

 function update(){
   if(nav.hidden)return;
   if(panel.getBoundingClientRect().top>innerHeight*.5){
     mark(Math.abs(scrollY-contactY)<2 && contactY>=0?'contacts':'landing');
     return;
   }
   if(!activeDoc)return;
   const marker=frame.clientHeight*.25;
   const here=sections.filter(id=>activeDoc.getElementById(id)?.getBoundingClientRect().top<=marker);
   mark(here.at(-1)||'mediums');
 }

 function goToSection(){
   const target=activeDoc?.getElementById(pending);
   if(!target)return;
   frame.contentWindow.scrollTo(0,target.getBoundingClientRect().top+frame.contentWindow.scrollY);
   mark(pending);
   pending=null;
 }

 function connect(){
   const doc=frame.contentDocument;
   if(!doc || doc===activeDoc || doc.URL==='about:blank')return;
   if(!doc.querySelector('#root #snapshot-gallery'))return;
   finishLoading();
   activeDoc=doc;
   // Keep the original layout anchors used by 610's section ordering script.
   // Only the embedded view omits the duplicate navigation, bio, graph and footer.
   const style=doc.createElement('style');
   style.textContent='nav,#hero-section,#philosophy,#github-network,#footer{display:none!important}';
   doc.head.append(style);
   frame.contentWindow.arrangePortfolioOrder?.();
   frame.contentWindow.addEventListener('scroll',update,{passive:true});
   frame.contentWindow.addEventListener('pagehide',()=>{activeDoc=null},{once:true});
   frame.classList.add('ready');
   goToSection();
   update();
 }

 function openPortfolio(){
   if(activeDoc){goToSection();return}
   if(panel.hasAttribute('aria-busy'))return;
   enter.textContent='';
   panel.setAttribute('aria-busy','true');
   frame.classList.remove('ready');
   frame.src=home.href;
   // Don't wait for the photo gallery and all its large images to finish loading.
   timer=setInterval(connect,60);
   const request=timer;
   setTimeout(()=>{
     if(timer!==request || activeDoc)return;
     finishLoading();
     enter.textContent=document.documentElement.lang==='en'?'Retry loading portfolio':'重新加载作品集';
     enter.hidden=false;
   },30000);
 }
 frame.addEventListener('load',connect);

 nav.addEventListener('click',event=>{
   const button=event.target.closest('[data-section]');
   if(!button)return;
   const id=button.dataset.section;
   pending=null;
   contactY=-1;
   if(id==='landing'||id==='contacts'){
     if(id==='contacts'){
       const contacts=document.querySelector('#landing .contacts');
       contactY=Math.round(contacts.getBoundingClientRect().top+scrollY-nav.offsetHeight-24);
       contacts.querySelector('a').focus({preventScroll:true});
     }
     if(activeDoc)frame.contentWindow.scrollTo(0,0);
     mark(id);
     scrollPage(Math.max(0,contactY));
     return;
   }
   pending=id;
   openPortfolio();
   scrollPage(document.documentElement.scrollHeight);
 });
 enter.onclick=()=>{
   openPortfolio();
   scrollPage(document.documentElement.scrollHeight);
 };
 // Let the outer page finish scrolling before the embedded site receives input.
 const visibility=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=.01 && !frame.hasAttribute('src'))openPortfolio();
   enter.hidden=!enter.textContent && entry.intersectionRatio>=.98;
 },{threshold:[.01,.98]});
 visibility.observe(panel);
 window.addEventListener('scroll',update,{passive:true});
 window.addEventListener('resize',update);
})();
