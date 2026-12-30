'use strict';

function aboutPage(){
 const gz=t('Guangzhou','广州');
 const education=[
   ['09/2021 – 06/2026',gz,t('Guangzhou Academy of Fine Arts','广州美术学院'),t('Bachelor’s degree in Architecture','建筑学 · 学士学位')]
 ];
 const projects=[
   ['07/2025','',t('Geek Lab, Peking University','北京大学 Geek Lab'),t('Generative Visual Design','生成式视觉设计')],
   ['12/2024','',t('The Future Laboratory, Tsinghua University','清华大学未来实验室'),t('Corporate IP Design · AI & AR Integration','企业 IP 设计 · AI 与 AR 融合')],
   ['06/2024 – 07/2024','',t('DigitalFUTURES, Tongji University','同济大学 DigitalFUTURES'),t('Parametric Urban Design','参数化城市设计'),'tongji']
 ];
 const experience=[
   ['03/2026 – 05/2026',gz,t('Tec-Do (Wholly Owned Subsidiary)','Tec-Do 全资子公司'),t('Interaction Design Intern','交互设计实习生')],
   ['08/2025 – 09/2025',gz,t('Guangzhou Academy of Fine Arts','广州美术学院'),t('Student Assistant','学生助理')],
   ['05/2023 – 08/2023',gz,t('Guangdong–Hong Kong–Macao Youth Innovation & Entrepreneurship Incubator','粤港澳青年创新创业孵化基地'),t('Design Assistant','设计助理')]
 ];
 const scholarship=['2025',t('Guangzhou Academy of Fine Arts','广州美术学院'),t('University Scholarship','校级奖学金')];
 const awards=[
   ['2025','China Creative Challenges Contest',t('National Second Prize · National Third Prize','全国二等奖、全国三等奖')],
   ['2025',t('China Internet Plus Competition','中国“互联网+”大赛'),t('Second Prize','二等奖')],
   ['2025',t('Milan Design Week China Collegiate Design Competition & Exhibition','米兰设计周中国高校设计学科师生优秀作品展'),t('Provincial Second Prize','省级二等奖')],
   ['2025','AdventureX',t('First Prize · “Intelligent for Good” Track','“Intelligent for Good” 赛道一等奖'),t('First Prize · “Minimax” Track','“Minimax” 赛道一等奖'),'Ten Framework Rising Star'],
   ['2025',t('Asian University Creative Design Exhibition','亚洲大学生创意设计展'),t('Selected Work Award','入选作品奖')],
   scholarship,
   ['2024',t('BMW Challenge Camp','宝马挑战营'),t('Bronze Prize','铜奖')]
 ];
 const details=lines=>lines.map(line=>'<p>'+line+'</p>').join('');
 const record=([date,city,name,detail,id])=>`
  <li class="cv-entry"${id?' id="'+id+'"':''}>
    <div class="cv-meta">${date}${city?'<span>'+city+'</span>':''}</div>
    <h3>${name}</h3><p>${detail}</p>
  </li>`;
 const award=([year,name,...lines],index)=>`
  <li class="cv-entry distinction"${awards[index]===scholarship?' id="gafa"':''}>
    <time class="cv-meta" datetime="${year}">${year}</time>
    <h3>${name}</h3>${details(lines)}
  </li>`;
 const section=(key,title,rows,view=record)=>`
  <section class="cv-section cv-${key}" aria-labelledby="cv-${key}">
    <h2 id="cv-${key}">${title}</h2><ul>${rows.map(view).join('')}</ul>
  </section>`;
 return `<article class="profile">
  <header class="profile-head">
    <a href="#home" class="monogram" aria-label="${t('Yilin Lu home','Yilin Lu 首页')}">${monogram}</a>
    <span>${t('About','关于我')}</span>
    <nav class="profile-nav" aria-label="${t('Navigation','导航')}">
      <a href="#home" class="back-home"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10H3m6-6-6 6 6 6"/></svg>${t('Home','首页')}</a>
      ${languageSwitch()}
    </nav>
  </header>
  <div class="cv-grid">
    <section class="profile-intro" aria-labelledby="profile-name">
      <div class="profile-bio">
        <h1 id="profile-name">Yilin Lu</h1>
        <p class="profession">${t('Interaction Designer','交互设计师')}</p>
        <p class="profile-note">${t('I studied architecture. Today I design how people interact with objects and spaces, from turning a radio dial to walking through a field of lights.','我从建筑学转向交互设计。无论是转动收音机的旋钮，还是走进一片灯阵，我都关注物件和空间如何回应人的动作。')}</p>
      </div>
      ${contactLinks()}
    </section>
    <div class="cv-column">
      ${section('education',t('Education','教育背景'),education)}
      ${section('awards',t('Awards','获奖经历'),awards,award)}
    </div>
    <div class="cv-column">
      ${section('projects',t('Selected Projects','精选项目'),projects)}
      ${section('experience',t('Experience','工作经历'),experience)}
    </div>
  </div>
 </article>`;
}
