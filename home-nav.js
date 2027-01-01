'use strict';

// The 610 site is served from a same-origin Pages submodule.
(()=>{
 const nav=document.getElementById('home-nav');
 const links=nav.querySelector('.home-links');
 const panel=document.getElementById('portfolio');
 const frame=document.getElementById('portfolio-frame');
 const enter=document.getElementById('portfolio-enter');
 const sections=['mediums','selected-works','photography-project'];
 const home=new URL(frame.dataset.src,document.baseURI);
 let activeDoc=null, pending=null, timer=0;
 function finishLoading(){
   clearInterval(timer);
   timer=0;
   panel.removeAttribute('aria-busy');
   enter.textContent='';
   enter.hidden=panel.getBoundingClientRect().top<=nav.offsetHeight+2;
   frame.classList.add('ready');
   frame.contentWindow.addEventListener('pagehide',()=>{
     activeDoc=null;
     watchNavigation();
   },{once:true});
 }

 function mark(id){
   const link=links.querySelector('[data-section="'+id+'"]');
   if(link?.hasAttribute('aria-current'))return;
   links.querySelector('[aria-current]')?.removeAttribute('aria-current');
   if(!link)return;
   link.setAttribute('aria-current','location');
   const box=link.getBoundingClientRect(), area=links.getBoundingClientRect();
   if(box.left<area.left || box.right>area.right){
     links.scrollLeft+=box.left-area.left-(area.width-box.width)/2;
   }
 }

 function update(){
   if(nav.hidden)return;
   if(panel.getBoundingClientRect().top>innerHeight*.5){
     mark('landing');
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
   if(!doc || !timer || doc.URL==='about:blank')return;
   const project=doc.querySelector('.deepscape-page');
   if(project && project.querySelector('.project-media')){
     project.querySelector('.project-eyebrow')?.remove();
     project.querySelector('a[href="./deepscape-3d.html"]')?.remove();
     const back=project.querySelector('.project-back');
     if(back){
       back.textContent='Back';
       back.style.textTransform='none';
     }
     const title=project.querySelector('.project-title');
     if(title)title.textContent=title.textContent.replace(/^03-/,'');
     finishLoading();
     return;
   }
   if(!doc.querySelector('#root #snapshot-gallery'))return;
   finishLoading();
   activeDoc=doc;
   // Keep the original layout anchors used by 610's section ordering script.
   // Only the embedded view omits the duplicate navigation, bio, graph and footer.
   const style=doc.createElement('style');
   style.textContent=`
     nav,#hero-section,#philosophy,#github-network,#footer,
     [code-path^="src/components/FluidBackground.tsx:"]{display:none!important}
     html,body,#root,#gallery{background:#05080a}
   `;
   doc.head.append(style);
   // Remove both the plan control and its separate, scrollable detail panel.
   const plan='Research and Study Plan';
   const about=doc.querySelector('#mediums > section');
   const row=about?.querySelectorAll('[role="button"] text');
   const headings=about?.querySelectorAll('div > p:first-child');
   Array.from(row||[]).find(el=>el.textContent.trim()===plan)?.closest('[role="button"]')?.remove();
   Array.from(headings||[]).find(el=>el.textContent.trim()===plan)?.parentElement.remove();
   frame.contentWindow.arrangePortfolioOrder?.();
   frame.contentWindow.addEventListener('scroll',update,{passive:true});
   goToSection();
   update();
 }

 function watchNavigation(){
   if(timer)return;
   enter.textContent='';
   panel.setAttribute('aria-busy','true');
   frame.classList.remove('ready');
   // Don't wait for the photo gallery and all its large images to finish loading.
   timer=setInterval(connect,60);
   const request=timer;
   setTimeout(()=>{
     if(timer!==request)return;
     clearInterval(timer);
     timer=0;
     panel.removeAttribute('aria-busy');
     enter.textContent=document.documentElement.lang==='en'?'Retry loading portfolio':'重新加载作品集';
     enter.hidden=false;
   },30000);
 }
 function openPortfolio(){
   if(activeDoc){goToSection();return}
   if(timer)return;
   watchNavigation();
   frame.src=home.href;
 }
 frame.addEventListener('load',connect);

 nav.addEventListener('click',event=>{
   const button=event.target.closest('[data-section]');
   if(!button)return;
   const id=button.dataset.section;
   pending=null;
   if(id==='landing'||id==='contact'){
     if(activeDoc)frame.contentWindow.scrollTo(0,0);
     mark('landing');
     scrollPage(0);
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
