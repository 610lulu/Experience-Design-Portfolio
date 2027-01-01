// Each text pair is [English, 简体中文]. Board numbers refer to the supplied portfolio.
const works = [
{
 id:"vitavoice",name:"VitaVoice", year:2025, dates:"09 – 12 / 2025", team:1,
 category:["Product & App Design","产品与应用设计"],
 alt:["Three pastel voice companions with physical buttons and a dial","三款带有实体按键和旋钮的柔和配色语音设备"],
 summary:["A voice companion for older adults living with chronic conditions. It brings reminders and family messages to a small, radio-like device at home.","VitaVoice 是为居家管理慢性病的长者设计的语音陪伴设备。它有一副收音机的模样，把用药提醒和家人的留言带到日常生活里。"],
 role:["Research, product design and app design","用户研究、产品设计与应用设计"],
 credit:["Second Prize · Milan Design Week China Collegiate Design Competition & Exhibition","米兰设计周中国高校设计学科师生优秀作品展 · 二等奖"],
 hero:"home",heroAlt:["An older woman listens to the voice companion at home","长者在家中使用语音设备的场景效果图"],
 heading:["A familiar voice, on their own time","熟悉的声音，随时都能听见"],
 chapters:[
  [["A call takes two","电话需要两个人都有空"],["In home interviews, older adults described reminders that sounded cold and devices that didn’t fit their routines. A family call felt warmer, but both people had to be free. A recorded message could wait until the listener was ready.","入户访谈中，长者提到机器的声音很冷淡，使用设备还得改变生活习惯。家人的电话更亲切，却需要双方同时有空。语音留言可以等到长者想听的时候再播放。"],"family"],
  [["Press the heart to listen","按下爱心，听听留言"],["The heart lights up when a message arrives. Press it once to listen or hold it to reply. Moving the antenna adjusts the volume, and the rotary control offers a way to call for help.","收到留言时，爱心指示灯亮起。轻按播放，长按回复。拨动天线可以调节音量，旋转实体旋钮可以求助。"],"vitavoice"],
  [["Who is speaking?","是谁在说话？"],["The app separates original recordings from reminders in an AI-generated family voice. The design asks the speaker for permission and lets them withdraw consent or delete voice data.","家人端应用将真实录音与 AI 合成的提醒分开标识。使用家人的声音前需要本人授权，之后也可以撤销授权或删除语音数据。"],14]
 ],
 start:3,labels:["Overview|项目概览","Care at home|居家照护","Empathy map|同理心地图","Daily routines|日常旅程","Product landscape|竞品分析","Interviews & privacy|访谈与隐私","Design brief|设计目标","Voice interactions|语音交互","Device & app|设备与应用","Storyboard|故事板","System & wireframes|系统与线框图","App prototype|应用原型"]
},
{
 id:"nomad",name:"NOMAD",year:2024,dates:"07 – 10 / 2024",team:3,
 category:["Product & Service Design","产品与服务设计"],
 alt:["Silver suitcase with a detachable bag on a wheeled base","银色智能行李箱与底座上的小提包"],
 summary:["A suitcase concept for BMW’s Challenge Camp. NOMAD follows a traveler from the car to the boarding gate, leaving both hands free for the moments that need them.","为宝马挑战营设计的智能跟随行李箱。从停车场到登机口，行李箱跟着人走，旅客可以腾出双手拿证件、扫登机牌。"],
 role:["Research, UI design, 3D printing and video editing","用户研究、界面设计、3D 打印与视频剪辑"],
 credit:["Bronze Award · BMW Challenge Camp","宝马挑战营 · 铜奖"],
 hero:"nomad-features.png",zoomHero:true,heroAlt:["NOMAD’s auto-follow system, obstacle avoidance, and companion app","NOMAD 行李箱自动跟随、动态避障与配套应用功能示意图"],heading:["From the car to the gate","从停车场到登机口"],
 chapters:[
  [["Keeping up in a queue","跟上队伍的节奏"],["Passing through security means handling documents as the line moves. The case is designed to match walking speed, stop when the traveler stops, and slow down or reroute around obstacles.","安检时既要拿证件，又要随队伍往前走。设计让行李箱跟随人的步速，人在队伍里停下时它也停下，遇到推车等障碍物时减速或绕行。"],22],
  [["Taking the controls","随时接管行李箱"],["The app pairs with a specific case and shows a live view for steering in narrow spaces. Releasing the joystick stops the case. The traveler can also check its weight against the flight allowance and find its last reported position.","应用与指定行李箱配对。在狭窄处，旅客可以看着实时画面操控行李箱，松开摇杆即停。应用也能对照航班限额显示剩余额度，并在地图上标出行李箱最后上报的位置。"],23],
  [["Making the model","从模型到展示"],["Our three-person team explored how BMW’s service might extend beyond the car. My work connected traveler research to the interface, the 3D-printed model and the project video.","三人团队一起探索宝马的服务如何延伸到离车后的旅程。我参与出行研究，把旅客的需求落实到应用界面，并参与模型的 3D 打印和项目视频剪辑。"],"bmw"]
 ],
 start:15,labels:["Overview|项目概览","BMW brief|项目背景","Traveler profiles|用户画像","Empathy map|同理心地图","Airport journey|机场旅程","Design requirements|设计需求","Product features|产品功能","Storyboard|故事板","App prototype|应用原型","Service blueprint|服务蓝图","Team & exhibition|团队与展览"]
},
{
 id:"thermia",name:"THERMIA",year:2026,dates:"06 – 09 / 2026",team:2,
 category:["Interactive Installation","交互装置"],
 alt:["A field of glowing light towers at dusk","暮色中发出彩色光芒的灯柱群"],
 summary:["What would the heat of an AI request look like? THERMIA translates changes in data centre waste heat into the colour, brightness and pulse of an outdoor light installation.","一次 AI 请求产生的热量，看起来会是什么样？THERMIA 将数据中心的余热变化转化为户外灯阵的颜色、亮度与呼吸节奏。"],
 role:["Hardware design, user research and parametric design","硬件设计、用户研究与参数化设计"],
 credit:["Parametric Design · Course project","参数化设计 · 课程项目"],
 hero:"thermia", heading:["Two inputs shape the light","两种输入，共同改变光"],
 chapters:[
  [["A field that breathes","随负载呼吸的灯阵"],["At low computational loads the lights pulse slowly in warm white. As the load rises, they brighten, shift colour and pulse faster. The prototype explores simulated load patterns alongside potential live and proxy data sources.","计算负载较低时，灯阵发出缓慢呼吸的暖白光。负载升高时，亮度增强、颜色变得丰富，呼吸节奏也随之加快。原型探索了模拟负载，并比较了实时数据与电网代理数据的可能性。"],"low"],
  [["Approaching a light","靠近其中一盏灯"],["Visitors in our research wanted the nearest light to respond first. A magnetic wristband activates a Hall sensor, amplifying the light beside the wearer while the rest of the field continues to show the underlying thermal state.","参与调研的访客希望离自己最近的灯先回应。磁性手环靠近时触发霍尔传感器，让身旁的灯更亮，其他灯柱依然呈现整体的热量变化。"],"wrist"],
  [["Testing the response","测试灯光响应"],["An ESP32 connects a Hall sensor to an RGB LED. The bench prototype tests how to detect a nearby magnet reliably while keeping the transition between light levels smooth.","桌面原型通过 ESP32 连接霍尔传感器与 RGB 灯。测试的重点是稳定识别磁体靠近的时刻，同时让灯光在不同亮度之间平滑过渡。"],"circuit"]
 ],
 links:[["Computational Respiration","Computational-Respiration"],["Magnetic Local Reveal","Magnetic-Local-Reveal"]],
 start:26,labels:["Overview|项目概览","Heat & computation|热与计算","Data sources|数据来源","Visitor research|访客研究","Light mapping|灯光映射","Interaction concept|交互概念","Structure|结构建模","Light behaviours|灯光变化","System design|系统设计","Electronics prototype|硬件原型"]
},
{
 id:"palimflux",name:"PALIMFLUX",year:2025,dates:"05 – 07 / 2025",team:2,
 category:["Generative Media","生成式新媒体"],
 alt:["White Yi glyphs drifting through a dark, turbulent current","彝文字形在深色流场中运动"],
 summary:["Live wind data carries a stream of Yi characters across a projection. Step closer and the characters gather. Move a hand through the air and they scatter.","实时风向与风速牵引着投影中的彝文。人一靠近，字符便向身体聚拢。抬手划过空气，字形随之散开。"],
 role:["Desk research, technical setup and visual layout","案头研究、技术搭建与视觉排版"],
 credit:["Selected for Geek Lab, Peking University","入选北京大学 Geek Lab"],
 hero:"palimflux",heading:["A current that responds to the body","身体如何改变流向"],
 chapters:[
  [["Following the wind","风吹动文字"],["We studied the strokes and rhythms of Yi writing and the role of water in Yi cultural traditions. Our first sensor tests produced too little variation, so we switched to live wind direction and speed to drive the flow of characters.","我们观察彝文的笔画与节奏，也研究水在彝族文化中的意义。早期原型的固定传感器输入变化过少，于是我们改用实时风向决定文字的流向，用风速决定它的快慢。"],"wind"],
  [["Within reach","伸手扰动流场"],["A camera locates the visitor and estimates movement intensity. Their position determines where the current breaks. A small gesture creates a ripple, while a larger movement pulls nearby characters into turbulence.","摄像头捕捉访客的位置与动作强度。身体位置决定扰动发生在哪里，动作幅度决定扰动有多强。轻轻挥手带起涟漪，大幅动作则卷起一片文字。"],"disturb"],
  [["Returning to the current","重新汇入水流"],["As the visitor stands still, the local disturbance subsides. Some participants noticed a delay when they waved. Lighting changes and overlapping visitors are the next tracking challenges to test.","人停下后，局部扰动逐渐消退，字形重新汇入风驱动的流场。测试中，有人注意到挥手后画面偶尔滞后。光照变化和多人重叠时的识别稳定性还需要进一步验证。"],44]
 ],
 start:36,labels:["Overview|项目概览","Yi script & water|彝文与水","Embodied interaction|具身交互","Design brief|设计目标","Visual language|视觉语言","Interaction flow|交互流程","Motion studies|动态原型","Technical system|技术系统","Visitor testing|访客测试"]
},
{
 id:"startup-town",name:"Startup Town",year:2024,dates:"11 – 12 / 2024",team:3,
 category:["AR & Service Design","AR 与服务设计"],
 alt:["An AR explorer in the Startup Town mobile prototype","Startup Town 移动端 AR 探险家"],
 summary:["An augmented reality experience for Tsinghua Science and Technology Park. A lunch break becomes a chance to discover a new place and meet the people who work next door.","为清华科技园设计的增强现实体验。利用一次午休，园区里的人就能发现新去处，也能认识隔壁公司的人。"],
 role:["Design research and AR design","设计研究与 AR 设计"],
 credit:["Selected for The Future Laboratory, Tsinghua University","入选清华大学未来实验室"],
 hero:"startup-town-ar.png",zoomHero:true,heroAlt:["An AR explorer on a phone screen asks, “What does that company do?”","手机屏幕中的 AR 探险家问：“那家公司是做什么的？”"],heading:["A day in the park","园区里的一天"],
 chapters:[
  [["Shared spaces, separate routines","擦肩而过的邻居"],["Across more than ten site visits, conversations with 25 people and around 62 survey responses, we found that people from different companies passed through the same places. Few had a reason to stop and talk.","经过十余次实地走访，与 25 人交流并收集约 62 份问卷后，我们发现不同公司的员工经常经过同一片公共空间，却很少有理由停下来相互认识。"],"places"],
  [["An excuse to say hello","从一张 AR 名片开始"],["Visitors create an explorer, exchange AR business cards and ask an AI guide about nearby companies. At lunch, scanning a storefront adds a location to the map and introduces the visitor to a company mascot.","访客创建自己的探险家，交换 AR 名片，也能向 AI 向导打听附近的公司。午休时扫描店铺，就能在地图上解锁地点，遇见企业吉祥物。"],"arcard"],
  [["Keeping the park connected","让偶遇延续下去"],["The digital twin lights up the route a visitor has taken. Check-ins can start conversations in the online community. Our service proposal keeps basic activities free, with implementation and annual subscription fees paid by park operators.","数字孪生地图会点亮当天走过的路线。访客可以将打卡记录分享到线上社区，延续线下的相遇。服务方案让基础活动免费开放，由园区运营方承担实施费和年度订阅费。"],"route"]
 ],
 start:45,labels:["Overview|项目概览","Park context|园区背景","Field research|现场调研","Visitor profiles|用户画像","Design opportunities|设计机会","AR prototype|AR 原型","Community services|社区服务","Storyboard|故事板","Business model|商业模式","Revenue|收入模型","Launch plan|推广策略","Behind the scenes|项目花絮"]
}
];
