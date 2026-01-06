export const storyData = {
  // 初始节点：离职街头遇暖光
  start: {
    id: 'start',
    text: `初冬的风裹着湿冷的气息，像无数细小的冰粒砸在林舟的羽绒服上，带着穿透布料的凉意，钻进领口与袖口。他攥着那张薄薄的离职通知书，指腹反复摩挲着边缘泛黄的纸页，在梧桐树落尽叶子的街道上漫无目的地走了快一个小时。手机屏幕亮了又暗，招聘软件刷到发烫，满屏的“已读不回”像细小的针密密麻麻扎在心上，房东催缴房租的信息更是让沉重感瞬间压在心头。三年职场生涯，他从实习生熬成部门骨干，陪着公司熬过无数通宵，却成了“优化结构”的牺牲品。抱着一纸箱私人物品走出写字楼，满肚子的委屈与茫然找不到倾诉的出口，脚步不自觉停在街角一家不起眼的咖啡馆前——木质招牌刻着“拾光”二字，暖黄色的灯光从玻璃门里漫出来，在湿漉漉的地面投下一片柔和的光晕。`,
    image: '/images/scene_start_new.png',
    imageText: '雨夜街头与拾光咖啡馆',
    choices: [
      { text: '深吸一口气，推开门走进咖啡馆', next: 'scene_1' },
      { text: '在门口徘徊片刻，观察店内环境再决定', next: 'scene_1_alt' }
    ],
    audio: 'rain_wind',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start',
    voiceText: '初冬寒夜，离职的林舟揣着满心委屈与茫然，在街头漫无目的地行走，直到“拾光”咖啡馆的暖光，照亮了他迷茫的脚步...'
  },

  // 分支：直接进店
  scene_1: {
    id: 'scene_1',
    text: `推开门的瞬间，风铃发出清脆的响声，外面的雨声、寒风都被隔绝在外。咖啡馆不大，却布置得格外温馨，复古的原木风桌椅带着自然纹理，墙面挂满泛黄的旧唱片和各地寄来的明信片，角落里的老式留声机正流淌着邓丽君温柔缱绻的歌声。空气里混着咖啡豆的醇厚焦香、鲜牛奶的清甜，还有淡淡的黄油曲奇麦香，层层叠叠的暖意顺着鼻腔钻进心底。吧台后，一个穿着米白色针织衫的女孩抬起头，眉眼弯弯地笑着看你，眼睛亮得像盛着揉碎的星光，嘴角的梨涡浅浅泛起，声音清润又舒缓：“您好，要点什么？”`,
    image: '/images/scene_cafe_enter.png',
    imageText: '拾光咖啡馆内景',
    choices: [
      { text: '略带沙哑地说：“一杯手冲曼特宁，谢谢。”', next: 'scene_2' },
      { text: '犹豫着问：“我...可以先在这里坐一会儿吗？暂时不点单。”', next: 'scene_2_alt' }
    ],
    audio: 'cafe_door_bell',
    ambient: ['gramophone_old_song', 'coffee_machine_soft', 'cafe_whisper'],
    voice: 'voice_scene1',
    voiceText: '暖黄灯光下，原木风的咖啡馆藏着细碎的温柔，留声机的老歌、咖啡的香气，还有吧台后苏晚干净温暖的笑容，瞬间抚平了林舟心底的躁动...'
  },

  // 分支：门口徘徊后进店
  scene_1_alt: {
    id: 'scene_1_alt',
    text: `你在门口站了几分钟，看着玻璃门里映出的自己憔悴模样——眼底的红血丝藏不住疲惫，胡茬冒出些许，整个人透着狼狈。暖黄色的灯光不断从里面漫出来，驱散着周身的寒意，留声机的歌声隐约传来，温柔得让人安心。最终你还是推开门，风铃轻响，店内的暖意与香气瞬间包裹住你。吧台后的女孩抬起头，眉眼弯弯地笑着，声音柔和：“您好，快进来暖和暖和吧，外面挺冷的。”`,
    image: '/images/scene_cafe_hover.png',
    imageText: '林舟在咖啡馆门口徘徊',
    choices: [
      { text: '报以歉意的笑：“谢谢，那我点一杯手冲曼特宁。”', next: 'scene_2' },
      { text: '坦诚地说：“我刚失业，想找个安静的地方坐坐，不知道方便吗？”', next: 'scene_2_alt' }
    ],
    audio: 'cafe_door_bell_soft',
    ambient: ['gramophone_old_song', 'rain_light', 'cafe_quiet'],
    voice: 'voice_scene1_alt',
    voiceText: '看着自己狼狈的模样，林舟犹豫再三，终究还是被咖啡馆的暖光吸引，推开门走进了这片暂时能安放情绪的小天地...'
  },

  // 分支：点曼特宁后
  scene_2: {
    id: 'scene_2',
    text: `女孩点点头，眼底的笑意不变，转身熟练地忙碌起来。磨豆机发出低沉的嗡鸣，咖啡豆被碾成均匀细腻的粉末，她小心地将粉末装入滤杯，指尖纤细灵活，动作轻柔又专注。热水顺着细口壶嘴缓缓注入，水流落在滤纸上，溅起细小的水花，发出轻柔的“沙沙”声。你找了个靠窗的位置坐下，看着窗外行色匆匆的路人，再低头看看自己沾着泥点的运动鞋，一股强烈的挫败感涌上心头。不久，女孩端着咖啡走来，还递过一块热乎的黄油曲奇：“刚烤好的，曼特宁偏苦，配这个正好能中和口感，也暖身子。我叫苏晚，是这家店的店主。”`,
    image: '/images/scene_coffee_cookie.png',
    imageText: '苏晚递上咖啡与曲奇',
    choices: [
      { text: '接过东西，低声道谢：“谢谢，我叫林舟。”', next: 'scene_3' },
      { text: '连忙摆手：“我没点曲奇，不用了，谢谢。”', next: 'scene_3_alt' }
    ],
    audio: 'coffee_pour_hot',
    ambient: ['gramophone_old_song', 'cookie_bake_soft', 'water_drip'],
    voice: 'voice_scene2',
    voiceText: '一杯醇厚的曼特宁，一块热乎的黄油曲奇，苏晚的善意像暖流，悄悄融化了林舟心底的坚硬，也让这个落寞的男生，在陌生的店里找到了一丝安心...'
  },

  // 分支：请求先坐再点单/坦诚失业
  scene_2_alt: {
    id: 'scene_2_alt',
    text: `苏晚闻言，眼底闪过一丝温柔的理解，笑着点头：“当然可以，随便坐吧，想坐多久都没关系。”她转身给你倒了一杯温水递过来，“先喝点温水暖暖身子，不点单也没关系。”你接过水杯，掌心传来的暖意让紧绷的神经稍稍放松。坐下后，苏晚没有过多打探，只是安静地回到吧台后翻书，书页翻动的轻响与留声机的歌声交织，店内安静却不冷清。过了一会儿，她端来一块曲奇：“刚烤好的，尝尝吧，免费的小赠品。”`,
    image: '/images/scene_water_cookie.png',
    imageText: '苏晚递上温水与曲奇',
    choices: [
      { text: '接过曲奇，轻声说：“谢谢，我叫林舟，刚失业了...”', next: 'scene_3' },
      { text: '礼貌推辞：“不用麻烦了，我坐一会儿就走，谢谢你。”', next: 'scene_3_alt' }
    ],
    audio: 'water_pour',
    ambient: ['gramophone_old_song', 'page_turn', 'cafe_quiet'],
    voice: 'voice_scene2_alt',
    voiceText: '没有追问，没有敷衍，苏晚的包容让林舟卸下了几分防备，一杯温水，一块曲奇，成了寒夜里最温暖的慰藉...'
  },

  // 分支：接受曲奇，坦诚身份/失业
  scene_3: {
    id: 'scene_3',
    text: `你小口喝着咖啡，醇厚的苦味在舌尖散开，随后泛起绵长的回甘，暖意顺着喉咙滑进胃里。曲奇的黄油香气在口腔里留存，甜而不腻。苏晚偶尔过来添水，两人有一搭没一搭地聊天，从咖啡口味聊到老唱片故事，她从不多打探你的私事，却给了你足够的体面。不知不觉坐到傍晚，外面的雨还没停，你起身准备离开，苏晚忽然拿出一把黑色折叠伞：“拿着吧，雨一时停不了，别淋感冒了，下次来还我就好。”`,
    image: '/images/scene_umbrella.png',
    imageText: '苏晚递出雨伞',
    choices: [
      { text: '接过雨伞，郑重道谢：“谢谢，我明天一定来还你。”', next: 'scene_4' },
      { text: '婉言拒绝：“不用了，我跑回去就行，谢谢你的照顾。”', next: 'scene_4_alt' }
    ],
    audio: 'rain_continue',
    ambient: ['rain', 'gramophone_old_song', 'cafe_evening'],
    voice: 'voice_scene3',
    voiceText: '雨还在下，苏晚递来的雨伞，不仅挡住了湿冷的雨水，更像一道光，照亮了林舟迷茫的前路，也让他生出了再来这里的期待...'
  },

  // 分支：拒绝曲奇
  scene_3_alt: {
    id: 'scene_3_alt',
    text: `苏晚没有勉强，只是笑了笑把曲奇放回盘子里：“没关系，想尝了随时说。”你在座位上坐了一会儿，看着窗外的雨景，心里的烦闷稍稍缓解。起身离开时，苏晚抬头说：“要是以后想找个地方安静待着，随时可以来，这里永远为你留一个位置。”外面的雨还在下，你站在门口犹豫，她又补充道：“真的不用伞吗？雨挺大的。”`,
    image: '/images/scene_refuse_cookie.png',
    imageText: '林舟拒绝曲奇后准备离开',
    choices: [
      { text: '改口接过雨伞：“那...谢谢了，我下次来还你。”', next: 'scene_4' },
      { text: '坚持拒绝：“真的不用，谢谢你，我先走了。”', next: 'scene_4_alt' }
    ],
    audio: 'rain_heavy',
    ambient: ['rain', 'gramophone_old_song', 'cafe_quiet'],
    voice: 'voice_scene3_alt',
    voiceText: '习惯了独自承受的林舟，本能地拒绝着陌生的善意，但苏晚的温柔与包容，让他心里悄悄松动，或许，再来这里也不错...'
  },

  // 分支：接过雨伞，次日赴约
  scene_4: {
    id: 'scene_4',
    text: `第二天，你准时来到“拾光”咖啡馆归还雨伞。苏晚看到你，眼睛亮了亮：“你来啦，快坐。”你把雨伞递给她，她顺手放在吧台角落，笑着说：“不用这么客气，以后常来就好。”接下来的几天，你每天都会来这里，有时投完简历后来缓解焦虑，有时对着电脑修改简历。苏晚会习惯性给你留好靠窗的位置，偶尔送你一块刚烤好的曲奇，或是泡一杯新品咖啡让你试喝。你也会悄悄帮她整理明信片、摆正相框，两人的互动越来越自然。`,
    image: '/images/scene_daily_visit.png',
    imageText: '林舟每日到访咖啡馆',
    choices: [
      { text: '和苏晚分享求职的烦恼与进展', next: 'scene_5' },
      { text: '只默默待着，不愿过多提及自己的困境', next: 'scene_5_alt' }
    ],
    audio: 'coffee_machine_light',
    ambient: ['gramophone_old_song', 'cafe_soft_chat', 'keyboard_soft'],
    voice: 'voice_scene4',
    voiceText: '一把雨伞，成了两人默契的开端，每日的相伴让陌生的距离渐渐消融，“拾光”咖啡馆，慢慢成了林舟心里的避风港...'
  },

  // 分支：拒绝雨伞，后续主动到访
  scene_4_alt: {
    id: 'scene_4_alt',
    text: `你冒雨跑回住处，浑身湿透，却莫名想起咖啡馆的暖光和苏晚的笑容。几天后，你忍不住再次来到“拾光”，推开门时，苏晚正在忙碌，看到你后笑着打招呼：“你来了，快进来暖和暖和。”你有些不好意思地说：“上次谢谢你，我...想点一杯曼特宁。”她点点头，熟练地为你制作咖啡。之后的日子，你成了咖啡馆的常客，苏晚依旧温柔，会给你留座位，偶尔和你聊几句，你也会在店里帮些小忙，两人渐渐熟络起来。`,
    image: '/images/scene_return_visit.png',
    imageText: '林舟主动回访咖啡馆',
    choices: [
      { text: '在苏晚忙碌时主动帮忙，搭把手分担', next: 'scene_5' },
      { text: '只是安静坐着，看着苏晚忙碌的身影', next: 'scene_5_alt' }
    ],
    audio: 'cafe_door_bell_light',
    ambient: ['gramophone_old_song', 'coffee_pour', 'cafe_quiet'],
    voice: 'voice_scene4_alt',
    voiceText: '冒雨离开后，咖啡馆的温暖成了林舟挥之不去的念想，主动回访的脚步，让他再次靠近了那份久违的安心...'
  },

  // 分支：分享烦恼/主动帮忙，关系升温
  scene_5: {
    id: 'scene_5',
    text: `第五天下午，咖啡馆突然涌来很多客人，吧台前排起长队，后厨的曲奇没人装盘，桌面也来不及收拾。苏晚一个人穿梭忙碌，额角渗出细密的汗珠，鬓边的碎发被浸湿贴在脸颊，脸色有些苍白却依旧耐心回应客人。你看着她独自硬撑的样子，心里一动，下意识站起身走到吧台后：“我帮你吧。”苏晚愣了一下，眼中闪过惊喜，连忙点头：“那太谢谢你了！”`,
    image: '/images/scene_busy_help.png',
    imageText: '林舟帮忙打理忙碌的咖啡馆',
    choices: [
      { text: '手脚麻利地装盘曲奇、接待客人', next: 'scene_6' },
      { text: '略显生疏地帮忙收拾桌面、添水', next: 'scene_6' } // 同一后续，选择不影响分支
    ],
    audio: 'cafe_busy_chat',
    ambient: ['gramophone_old_song', 'order_voice', 'coffee_machine_busy'],
    voice: 'voice_scene5',
    voiceText: '客流突增，苏晚独自忙碌的身影让林舟心疼，主动伸出的援手，不仅分担了疲惫，更让两人的默契在忙碌中悄然滋生...'
  },

  // 分支：默默待着/不愿分享，关系平淡
  scene_5_alt: {
    id: 'scene_5_alt',
    text: `第五天下午，咖啡馆突然涌来很多客人，瞬间变得热闹。苏晚一个人在吧台后忙碌，点单声、交谈声交织，她额角渗出汗水，却依旧温柔回应每一位客人。你坐在座位上，看着她忙碌的样子，心里有些犹豫——想上前帮忙，又怕自己做不好，也怕唐突了她。苏晚偶尔抬头看向你，眼神里带着一丝疲惫，却还是笑了笑。`,
    image: '/images/scene_busy_watch.png',
    imageText: '林舟看着忙碌的苏晚',
    choices: [
      { text: '鼓起勇气上前：“我来帮你吧，能做点什么？”', next: 'scene_6' },
      { text: '继续坐在座位上，默默看着她忙碌', next: 'scene_6_alt' }
    ],
    audio: 'cafe_busy_noise',
    ambient: ['gramophone_old_song', 'order_voice', 'people_chat'],
    voice: 'voice_scene5_alt',
    voiceText: '看着忙碌的苏晚，林舟心里满是纠结，是主动靠近，还是保持距离？这份犹豫，悄悄影响着两人的关系走向...'
  },

  // 分支：帮忙后，苏晚提出邀请
  scene_6: {
    id: 'scene_6',
    text: `忙到晚上八点多，最后一批客人散去，咖啡馆终于恢复安静。苏晚瘫坐在椅子上舒了口气，脸上带着疲惫却满足的笑容，从冰箱里拿出一瓶冰可乐递给你：“今天真是太谢谢你了，没有你我肯定要忙到半夜。”你接过可乐，冰凉的气泡驱散了疲惫。苏晚看着你，眼神认真而诚恳，脸颊泛起淡淡的红晕：“林舟，我这里正好缺一个帮手，负责前场接待和简单饮品制作，薪资不如你以前丰厚，但包两餐、工作稳定，还能教你做咖啡。你要是暂时没找到合适的工作，要不要先来过渡一下？”`,
    image: '/images/scene_job_offer.png',
    imageText: '苏晚向林舟提出工作邀请',
    choices: [
      { text: '点头答应：“好，我留下来。”', next: 'branch_stay' },
      { text: '犹豫拒绝：“对不起，我还是想再找找本职工作。”', next: 'branch_leave' }
    ],
    audio: 'cola_open',
    ambient: ['gramophone_old_song', 'cafe_quiet_evening', 'ice_clink'],
    voice: 'voice_scene6',
    voiceText: '忙碌后的喘息中，苏晚的工作邀请像一束光，摆在了林舟面前——是留在温暖的小店，还是继续追逐未知的职场？命运的选择，从这一刻开始...'
  },

  // 分支：未帮忙，苏晚独自忙碌后
  scene_6_alt: {
    id: 'scene_6_alt',
    text: `忙到晚上九点，客人终于全部散去，苏晚累得靠在吧台边，揉着酸痛的肩膀。她看到你还在，笑了笑：“不好意思，刚才太忙了没顾上你。”你有些愧疚地说：“没关系，没能帮上你。”苏晚摇摇头：“不用客气，你能来我就很开心了。”过了一会儿，她像是鼓起勇气，看着你说：“林舟，我这里缺个帮手，如果你暂时没找到工作，要不要来我这里过渡？我可以教你做咖啡，工作也稳定。”`,
    image: '/images/scene_job_offer_alt.png',
    imageText: '苏晚疲惫地提出工作邀请',
    choices: [
      { text: '心软答应：“你一个人太辛苦了，我留下来帮你。”', next: 'branch_stay' },
      { text: '坚持拒绝：“谢谢你的好意，但我还是想坚持自己的专业。”', next: 'branch_leave' }
    ],
    audio: 'shoulder_rub',
    ambient: ['gramophone_old_song', 'cafe_quiet_night', 'breath_soft'],
    voice: 'voice_scene6_alt',
    voiceText: '看着苏晚疲惫的模样，林舟心里满是愧疚，这份工作邀请，既是帮助，也是试探，他会如何选择？'
  },

  // 主线分支一：选择留下
  branch_stay: {
    id: 'branch_stay',
    text: `你答应留下后，苏晚的眼睛瞬间亮了起来，疲惫一扫而空，满是雀跃：“太好了！明天我们就开始，我一点点教你做咖啡，从磨豆、控温开始。”第二天，你正式入职，两人开启了朝夕相伴的日常。清晨，你会提前到店打扫、通风，苏晚会带来热乎的早餐；午后客人不多时，她会教你拉花，手指覆在你手背上调整角度；晚上关店后，两人泡着咖啡聊天，分享彼此的故事。`,
    image: '/images/scene_stay_daily.png',
    imageText: '林舟与苏晚朝夕相处的日常',
    choices: [
      { text: '认真学习咖啡技巧，和苏晚默契配合', next: 'stay_harmony' },
      { text: '提出经营建议，与苏晚产生观念分歧', next: 'stay_conflict' }
    ],
    audio: 'coffee_grind',
    ambient: ['gramophone_old_song', 'cafe_morning', 'chat_soft'],
    voice: 'voice_branch_stay',
    voiceText: '选择留下的林舟，走进了苏晚的生活，朝夕相处的时光里，有温柔的默契，也难免有观念的碰撞，这份感情，在日常琐碎中慢慢发酵...'
  },

  // 留下子分支：默契搭档，感情升温
  stay_harmony: {
    id: 'stay_harmony',
    text: `你学得认真，苏晚教得细心，两人很快成为绝佳搭档。你会记住老客人的口味偏好，苏晚会根据你的建议调整新品配方；你负责前场接待，她负责饮品制作，眼神交汇间满是默契。日子一天天过去，你看着苏晚温柔的笑容，想起她在你最迷茫时的陪伴，心底的情愫悄悄滋生。苏晚生日那天，你提前准备了她念叨过的钢笔，还学着烤了曲奇，虽然形状不规则，边缘有些焦，但苏晚收到时眼睛瞬间红了。`,
    image: '/images/scene_birthday_surprise.png',
    imageText: '林舟为苏晚准备生日惊喜',
    choices: [
      { text: '鼓起勇气坦诚心意：“苏晚，我喜欢你。”', next: 'stay_express_love' },
      { text: '藏起情愫，笑着说：“快尝尝我烤的曲奇。”', next: 'stay_hide_love' }
    ],
    audio: 'gift_open',
    ambient: ['gramophone_love_song', 'cafe_warm', 'heart_beat_soft'],
    voice: 'voice_stay_harmony',
    voiceText: '默契的陪伴让感情逐渐升温，生日这天的惊喜，成了捅破窗户纸的契机——是坦诚心意，还是继续默默守护？'
  },

  // 留下子分支：观念分歧，产生隔阂
  stay_conflict: {
    id: 'stay_conflict',
    text: `相处日久，你和苏晚逐渐暴露出观念分歧。你注重效率与盈利，建议高峰期用预调咖啡加快速度，却被苏晚拒绝：“‘拾光’的意义是用心做好每一杯，预调的没有温度。”老客人老周频繁赊账，你觉得该委婉提醒，苏晚却认为“老客人不必计较”。两人为此争论了几次，苏晚觉得你太较真，少了人情味；你觉得苏晚太感性，不懂经营现实。争执后，两人陷入短暂冷战，店里的氛围变得压抑。`,
    image: '/images/scene_conflict.png',
    imageText: '林舟与苏晚因经营观念争执',
    choices: [
      { text: '主动妥协：“对不起，我忽略了你的心意，以后我们商量着来。”', next: 'conflict_resolve' },
      { text: '坚持己见：“经营不能只讲情怀，现实问题必须考虑。”', next: 'conflict_deepen' }
    ],
    audio: 'argue_soft',
    ambient: ['gramophone_sad_song', 'cafe_cold', 'silence_heavy'],
    voice: 'voice_stay_conflict',
    voiceText: '情怀与现实的碰撞，让曾经的默契渐渐消散，冷战的空气里，是坚持自我，还是换位思考？这个选择，决定着两人能否走下去...'
  },

  // 留下子分支：坦诚心意，确定关系
  stay_express_love: {
    id: 'stay_express_love',
    text: `你看着苏晚感动的模样，深吸一口气开口：“苏晚，和你在一起的这些日子，我很开心。从第一次你给我递曲奇开始，我就越来越喜欢你了。”苏晚愣了愣，脸颊泛红，嘴角扬起温柔的笑容，轻轻点头：“我也是。”两人正式确定关系，日常里多了几分甜蜜——你会悄悄帮她擦掉嘴角的奶渍，她会在你疲惫时帮你按摩肩膀。咖啡馆的每一个角落，都藏着你们的甜蜜回忆。平静的日子过了一个月，房东突然上门，递来租金翻倍的通知，限期缴清，语气强硬。苏晚看着通知单，整夜难眠，眼底布满红血丝。`,
    image: '/images/scene_confirm_relationship.png',
    imageText: '林舟与苏晚确定恋爱关系',
    choices: [
      { text: '握紧她的手：“别慌，我们一起凑钱，保住这家店。”', next: 'crisis_together' },
      { text: '犹豫说：“租金涨太多了，要不...考虑转让？”', next: 'crisis_give_up' }
    ],
    audio: 'confession_soft',
    ambient: ['gramophone_love_song', 'cafe_sweet', 'rain_worry'],
    voice: 'voice_stay_express_love',
    voiceText: '坦诚的心意让感情开花结果，可突如其来的租金危机，像一场暴风雨，考验着这对恋人的相守决心...'
  },

  // 留下子分支：藏起情愫，默契陪伴
  stay_hide_love: {
    id: 'stay_hide_love',
    text: `你话到嘴边又咽了回去，看着苏晚开心的样子，觉得维持现状也很好。苏晚咬了一口曲奇，眼里满是笑意：“很好吃，比我烤的还香。”两人依旧是默契的搭档，感情在温柔陪伴中慢慢沉淀，没有明确告白，却有着超越朋友的亲近——一个眼神、一个动作，就能读懂彼此的心意。平静的日子过了一个月，房东突然上门，递来租金翻倍的通知，限期缴清，没有商量余地。苏晚看着通知单，红了眼眶，语气里满是绝望：“我积蓄不够，这家店可能要转让了。”`,
    image: '/images/scene_hide_love.png',
    imageText: '林舟与苏晚默契陪伴',
    choices: [
      { text: '坚定地说：“我们一起想办法凑钱，不能让店没了。”', next: 'crisis_together' },
      { text: '犹豫劝道：“租金压力太大，转让或许是理智的选择。”', next: 'crisis_give_up' }
    ],
    audio: 'cookie_bite',
    ambient: ['gramophone_soft_song', 'cafe_quiet_sweet', 'rain_anxious'],
    voice: 'voice_stay_hide_love',
    voiceText: '未说出口的情愫，藏在默契的陪伴里，可租金危机的到来，让这份含蓄的感情，不得不面对现实的考验...'
  },

  // 留下子分支：化解分歧，感情稳固
  conflict_resolve: {
    id: 'conflict_resolve',
    text: `冷战过后，你主动打破僵局，诚恳道歉：“对不起，我太注重盈利，忽略了你对这家店的心意。以后坚持手工制作，老周那边我会委婉提醒，兼顾规矩与人情。”苏晚也有些愧疚：“我也没考虑经营压力，以后有分歧我们一起商量。”两人解开隔阂，感情在磨合中更加稳固。平静的日子过了一个月，房东突然上门，递来租金翻倍的通知，限期缴清。苏晚看着通知单，满眼无助：“我手里的积蓄不够，要是凑不齐，店就要没了。”`,
    image: '/images/scene_conflict_resolve.png',
    imageText: '林舟与苏晚化解分歧',
    choices: [
      { text: '安慰她：“别担心，我们一起凑钱，一定能保住店。”', next: 'crisis_together' },
      { text: '劝她：“现实点，租金压力太大，转让对我们都好。”', next: 'crisis_give_up' }
    ],
    audio: 'apology_soft',
    ambient: ['gramophone_calm_song', 'cafe_harmony', 'rain_worry'],
    voice: 'voice_conflict_resolve',
    resolve: 'voice_conflict_resolve',
    voiceText: '化解分歧后的感情更加稳固，可租金危机的突然降临，让这对并肩作战的搭档，再次面临艰难选择...'
  },

  // 留下子分支：隔阂加深，关系降温
  conflict_deepen: {
    id: 'conflict_deepen',
    text: `两人都不肯妥协，你觉得苏晚不懂现实残酷，咖啡馆要生存必须考虑盈利；苏晚觉得你不懂情怀珍贵，失去初心再赚钱也没意义。冷战时间越来越长，店里很少说话，各做各的事，曾经的默契消失殆尽。一个月后，房东上门递来租金翻倍的通知，限期缴清。苏晚看着通知单，眼底满是绝望，却还是倔强地说：“我一定要保住这家店。”你看着她，心里满是纠结。`,
    image: '/images/scene_conflict_deepen.png',
    imageText: '林舟与苏晚冷战加剧',
    choices: [
      { text: '心软妥协：“好吧，我们一起凑钱，保住店。”', next: 'crisis_together' },
      { text: '坚持劝道：“别固执了，转让是最好的选择。”', next: 'crisis_give_up' }
    ],
    audio: 'silence_heavy',
    ambient: ['gramophone_sad_song', 'cafe_cold', 'rain_heavy'],
    voice: 'voice_conflict_deepen',
    voiceText: '隔阂加深，感情降温，租金危机成了压垮骆驼的最后一根稻草，是妥协挽留，还是彻底放弃？'
  },

  // 危机分支：一起凑钱共担
  crisis_together: {
    id: 'crisis_together',
    text: `你握紧苏晚的手，语气坚定：“别慌，我们一起想办法。我手里有积蓄，剩下的找朋友借，实在不行就申请小额贷款，不管多难，我都陪着你。”苏晚看着你，眼泪掉了下来，靠在你的肩膀上释放情绪。接下来的日子，两人一起奔波凑钱——你放下面子找朋友借钱，遭遇过拒绝与不解；苏晚推出充值优惠，老顾客纷纷捧场支持。每天关店后，互相打气，分享进展，哪怕只借到一点钱也觉得有希望。半个月后，终于凑齐租金，成功保住了“拾光”。就在这时，你的手机收到一条面试邀请，来自知名大企业，职位对口，薪资待遇比以前还好。`,
    image: '/images/scene_crisis_together.png',
    imageText: '林舟与苏晚共渡租金危机',
    choices: [
      { text: '放弃面试：“我不去了，这里有你和店，才是我的归宿。”', next: 'ending_stay_forever' },
      { text: '决定面试：“这是我一直追求的机会，我想去试试。”', next: 'ending_interview' }
    ],
    audio: 'cheer_soft',
    ambient: ['gramophone_hope_song', 'cafe_warm', 'phone_notify'],
    voice: 'voice_crisis_together',
    voiceText: '共患难的时光让感情愈发坚固，可梦寐以求的职场机会突然降临，林舟会选择坚守温暖，还是重返职场？'
  },

  // 危机分支：劝苏晚转让
  crisis_give_up: {
    id: 'crisis_give_up',
    text: `你沉默很久，语气带着现实的考量：“苏晚，租金涨太多，就算凑齐这次，以后压力也大，没有盈利空间。你设计能力强，找份高薪工作不难，我们没必要困在这里。”苏晚难以置信地看着你：“这是我的梦想，你怎么能让我转让？”两人大吵一架，这是第一次红着脸争执。苏晚坚持保住店，你坚持劝她放弃，彼此不肯妥协，店里气氛僵硬冰冷。`,
    image: '/images/scene_crisis_give_up.png',
    imageText: '林舟与苏晚为转让店铺争执',
    choices: [
      { text: '妥协陪留：“对不起，我不逼你了，我们一起凑钱。”', next: 'ending_compromise_stay' },
      { text: '坚持离开：“你非要固执，那我只能走了，各自追求想要的生活。”', next: 'ending_breakup' }
    ],
    audio: 'argue_loud',
    ambient: ['gramophone_angry_song', 'cafe_cold', 'rain_heavy'],
    voice: 'voice_crisis_give_up',
    voiceText: '梦想与现实的碰撞，让感情出现裂痕，是妥协陪伴，还是决绝离开？'
  },

  // 主线分支二：选择离开
  branch_leave: {
    id: 'branch_leave',
    text: `你看着苏晚眼底的期待一点点褪去，语气满是愧疚：“对不起，我还是想再试试找本职工作，那是我学了几年的专业，不想轻易放弃。”苏晚的笑容淡了，却还是温柔地说：“没关系，我理解。这把伞你还可以拿着，等找到工作再还我。”你说了声谢谢，转身离开咖啡馆，走出门口时忍不住回头，看到苏晚站在吧台后，背影孤单。之后，你全身心投入找工作，屡屡碰壁——有的公司嫌弃你失业太久，有的薪资太低，有的加班无度。无数个深夜，你都会想起“拾光”的暖光和苏晚的笑容。`,
    image: '/images/scene_leave_cafe.png',
    imageText: '林舟离开咖啡馆',
    choices: [
      { text: '心系苏晚，悄悄关注咖啡馆动态', next: 'leave_care' },
      { text: '强迫放下，刻意疏离所有相关回忆', next: 'leave_avoid' }
    ],
    audio: 'footstep_away',
    ambient: ['rain_wind', 'city_distant', 'sigh_soft'],
    voice: 'voice_branch_leave',
    voiceText: '选择离开的林舟，重新踏入冰冷的现实职场，可“拾光”的温暖，却成了他心底挥之不去的牵挂...'
  },

  // 离开子分支：心系苏晚，默默关注
  leave_care: {
    id: 'leave_care',
    text: `你会悄悄绕到咖啡馆附近，远远看着店门，确认苏晚安好后默默离开；偶尔看到咖啡馆新品活动，会让朋友帮忙下单尝尝；听到朋友提起“拾光”，会忍不住追问细节。一周后，你收到一份靠谱的面试邀请，公司规模不大，但职位和薪资都符合预期。面试那天，你特意提前出门，绕路来到“拾光”附近，心里满是犹豫——是进去道歉求复合，还是先安稳工作再做打算？`,
    image: '/images/scene_leave_care.png',
    imageText: '林舟悄悄关注咖啡馆',
    choices: [
      { text: '鼓起勇气进店：“苏晚，我想和你谈谈。”', next: 'leave_return' },
      { text: '克制情绪：“先面试，等稳定了再回来找她。”', next: 'leave_stable' }
    ],
    audio: 'footstep_soft',
    ambient: ['rain_light', 'cafe_soft_noise', 'heart_beat_soft'],
    voice: 'voice_leave_care',
    voiceText: '默默的关注藏着深深的牵挂，面试机会与心底的爱意，让林舟再次面临选择...'
  },

  // 离开子分支：刻意疏离，封存回忆
  leave_avoid: {
    id: 'leave_avoid',
    text: `你刻意删除所有联系方式，避开通往咖啡馆的路，不再喝曼特宁，用忙碌麻痹自己。面试很成功，你顺利入职，主动加班参与项目，业绩渐渐有了起色，慢慢走出失业阴影。可心里始终空落落的，像是少了一块。半年后，你陪朋友/客户路过那条街，朋友提议去“拾光”坐坐，说那里的咖啡和曲奇很有名。你看着熟悉的街角，心里满是纠结。`,
    image: '/images/scene_leave_avoid.png',
    imageText: '林舟刻意避开咖啡馆',
    choices: [
      { text: '坦然面对：“好，进去坐坐吧。”', next: 'leave_meet' },
      { text: '刻意回避：“不了，我们绕路走吧。”', next: 'leave_regret' }
    ],
    audio: 'city_noise',
    ambient: ['office_busy_soft', 'cafe_distant', 'heart_beat_heavy'],
    voice: 'voice_leave_avoid',
    voiceText: '刻意的疏离没能真正封存回忆，再次遇到与“拾光”相关的机会，是坦然面对，还是继续逃避？'
  },

  // 结局一：圆满结局（放弃面试+坦诚心意）
  ending_stay_forever: {
    id: 'ending_stay_forever',
    text: `你握紧苏晚的手，语气坚定：“我不去了。以前我以为职场成功、高薪就是人生全部，可这段时间和你在一起，尤其是一起熬过难关后，我才明白，我想要的是安稳温暖的生活。这里有你，有‘拾光’，有我们的回忆，这才是我的归宿。”苏晚热泪盈眶，紧紧抱住你。后来，你和苏晚一起用心经营“拾光”，增加了照片墙、定制咖啡和免费书架，小店成了城市里最温暖的角落。第二年初冬，你用练习无数次的拉花技巧，在咖啡上拉出小玫瑰，把戒指放在杯碟里：“苏晚，往后余生，我想和你一起守护这家小店，把每一个平凡日子过成诗。”苏晚含泪点头。`,
    image: '/images/ending_perfect.png',
    imageText: '林舟与苏晚求婚成功',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'proposal_success',
    ambient: ['gramophone_love_song', 'cafe_sweet', 'cheer_soft'],
    voice: 'voice_ending_perfect',
    voiceText: '坚守温暖，收获圆满，“拾光”不仅是城市的暖角，更是两人爱情与时光的见证，往后余生，皆是温柔...'
  },

  // 结局二：遗憾圆满结局（放弃面试+藏起情愫）
  ending_stay_hide: {
    id: 'ending_stay_hide',
    text: `你把面试通知放在桌上，走到苏晚身边：“那个面试，我不去了。”苏晚愣了一下：“为什么？这是你一直想要的机会。”你笑了笑，伸手拂去她发间碎发：“以前是想要，但现在，我更想留在这儿，留在你身边。苏晚，我喜欢你很久了，从第一次你给我递曲奇开始。”苏晚脸颊泛红，主动握住你的手，轻轻“嗯”了一声。两人没有轰轰烈烈的告白，却在平淡的选择中确定心意，往后守着“拾光”，把每一份温柔藏在琐碎日常里，虽有过犹豫胆怯，却最终抓住了属于彼此的幸福。`,
    image: '/images/ending_regret_perfect.png',
    imageText: '林舟与苏晚确定心意',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'confession_soft',
    ambient: ['gramophone_soft_song', 'cafe_warm', 'heart_beat_soft'],
    voice: 'voice_ending_regret_perfect',
    voiceText: '含蓄的情愫，在坚定的选择中开花结果，没有轰轰烈烈，却有着细水长流的温暖，这便是最珍贵的幸福...'
  },

  // 结局三：遗憾结局（去面试+隔阂加深）
  ending_interview: {
    id: 'ending_interview',
    text: `你反复看着面试通知，最终咬了咬牙：“我想去试试。这是我努力很久才得到的机会，不想留下遗憾。等我稳定了，一定常来看你。”苏晚的笑容淡了，眼底光芒暗了一瞬，却还是温柔点头：“好，我支持你，祝你前程似锦。”面试很顺利，你成功入职，高薪却忙碌的工作让你喘不过气。偶尔下班去咖啡馆，只能坐十几分钟就被工作消息催促离开，两人聊天越来越少，只剩下客套寒暄。后来你被调去总公司，搬到另一个城市，临走前去告别，苏晚递来一瓶可乐：“照顾好自己。”火车开动时，你看着远去的街角，手里的可乐还带着余温，却再也暖不了冰凉的心——你终于明白，自己失去了最珍贵的温暖。`,
    image: '/images/ending_regret.png',
    imageText: '林舟与苏晚渐行渐远',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'train_depart',
    ambient: ['office_busy', 'cafe_distant', 'sigh_heavy'],
    voice: 'voice_ending_regret',
    voiceText: '追逐职场梦想，却弄丢了心底的温暖，这份遗憾，成了一生无法弥补的痛，提醒着曾经的错过...'
  },

  // 结局四：拉扯遗憾结局（妥协陪留店+主动化解分歧）
  ending_compromise_stay: {
    id: 'ending_compromise_stay',
    text: `你看着苏晚日渐憔悴的样子，心里满是愧疚：“对不起，我不该逼你放弃，我们一起凑钱保住店。”苏晚只是淡淡点头：“好。”两人一起凑齐租金，保住了店，却再也回不到以前的氛围。你虽然留下了，却始终对“妥协”心存芥蒂，偶尔抱怨经营辛苦，抱怨放弃了职场追求；苏晚也小心翼翼维系关系，生怕再次争执。后来，你收到职场面试邀请，没有犹豫，毅然选择离开。苏晚没有挽留，平静告别，仿佛只是送走一个普通员工。两人最终成了最熟悉的陌生人，“拾光”依旧温暖，却再没有属于你们的回忆。`,
    image: '/images/ending_pull_regret.png',
    imageText: '林舟与苏晚成为陌生人',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'goodbye_quiet',
    ambient: ['gramophone_sad_song', 'cafe_quiet', 'footstep_away'],
    voice: 'voice_ending_pull_regret',
    voiceText: '妥协的陪伴终究带着裂痕，勉强的相守敌不过心底的不甘，最终还是走向了陌生，只留下无尽的拉扯与遗憾...'
  },

  // 结局五：决裂结局（坚持劝转让并离开+坚持己见）
  ending_breakup: {
    id: 'ending_breakup',
    text: `你语气坚定冷漠：“你非要坚持，那我只能离开，各自追求想要的生活。”苏晚看着你，眼底满是失望与决绝：“好，你走吧。”你没有回头，没有说再见，没有归还那把伞，拿起东西走进夜色。后来，你找到合适的工作，在职场站稳脚跟，过上了曾经追求的生活，却时常想起苏晚和“拾光”。偶然从朋友口中得知，苏晚凭借自己的努力凑齐租金，把小店经营得越来越好，过得很幸福。你再也没有勇气回去，那把没还的伞，成了心底永远的执念，提醒着曾经的退缩与自私。`,
    image: '/images/ending_breakup.png',
    imageText: '林舟与苏晚彻底决裂',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'door_close_heavy',
    ambient: ['rain_heavy', 'city_cold', 'heart_break'],
    voice: 'voice_ending_breakup',
    voiceText: '决绝的离开，斩断了感情，也斩断了回头的路，虽然过上了曾经追求的生活，却永远失去了那份最纯粹的温暖与初心...'
  },

  // 结局六：释然结局（离开后偶遇+刻意放下）
  ending_meet_relax: {
    id: 'ending_meet_relax',
    text: `你坦然跟着朋友走进咖啡馆，里面依旧热闹温暖。苏晚正和一个男生聊天，男生笑容温和，眼神宠溺，苏晚脸上带着从未有过的轻松惬意。你看着他们，心里没有失落，只有释然。点了一杯曼特宁，口感依旧醇厚回甘，却没有了当初的酸涩。喝完后，你平静离开，彻底放下过往。后来，你在工作中找到价值，也遇到了适合自己的人，开启了新生活。偶尔想起“拾光”，心里只有淡淡的怀念，没有了遗憾。`,
    image: '/images/ending_relax.png',
    imageText: '林舟释然放下过往',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'coffee_sip',
    ambient: ['gramophone_calm_song', 'cafe_warm', 'breath_soft'],
    voice: 'voice_ending_relax',
    voiceText: '坦然面对过往，才能真正释然，放下不属于自己的温暖，才能拥抱新的生活，这便是成长的意义...'
  },

  // 结局七：旧情复燃结局（离开后重逢+心系苏晚）
  ending_rediscover: {
    id: 'ending_rediscover',
    text: `市集散场后，你和苏晚并肩走在路灯下，影子被拉得很长。你率先开口，满是歉意：“苏晚，当初我不告而别，对不起。这半年我总会想起‘拾光’，想起你。我知道我很自私，可我还是想问问，我们还有重新开始的可能吗？”苏晚抬头看着你，眼底映着路灯的光：“我以为你不会再回来了。其实这半年，我也偶尔想起你。”她轻轻点头，“过去的就让它过去吧，如果你还愿意留在‘拾光’，我很欢迎。”你递交了辞职申请，重新回到“拾光”，这一次，你不再纠结职场，安心陪着苏晚，两人在琐碎日常里找回默契与温柔，这份失而复得的感情，比初见时更珍贵。`,
    image: '/images/ending_rediscover.png',
    imageText: '林舟与苏晚旧情复燃',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'reunion_soft',
    ambient: ['gramophone_love_song', 'street_light', 'heart_beat_soft'],
    voice: 'voice_ending_rediscover',
    voiceText: '错过后的重逢，让感情更懂珍惜，放下执念，回归初心，原来最想要的温暖，一直都在原地等待...'
  },

  // 结局八：回避遗憾结局（离开后刻意回避）
  ending_avoid_regret: {
    id: 'ending_avoid_regret',
    text: `你拉着客户转身绕远路避开，呼吸带着慌乱。那之后，你刻意避开所有可能遇到苏晚的地方。你拼命加班，升职加薪，买了房子，过上了曾经向往的“成功生活”，却始终无法动心。三年后，你因工作调动回到这座城市，从朋友口中得知苏晚要结婚了，婚礼就在“拾光”。你没有去，只是托朋友送了礼金和那把从未归还的伞。婚礼当天，你开车绕到咖啡馆附近，看着门口的喜字和欢声笑语，心里满是遗憾与落寞。你知道，当初的刻意回避，终究错过了这辈子最珍贵的温暖。`,
    image: '/images/ending_avoid_regret.png',
    imageText: '林舟终身遗憾',
    choices: [
      { text: '重温故事', next: 'start' }
    ],
    audio: 'car_engine_soft',
    ambient: ['city_quiet', 'wedding_music_distant', 'sigh_heavy'],
    voice: 'voice_ending_avoid_regret',
    voiceText: '刻意的逃避，终究换来了终身的遗憾，有些温暖一旦错过，就再也回不去了，只剩下心底无尽的落寞...'
  },

  // 离开子分支：鼓起勇气回头道歉
  leave_return: {
    id: 'leave_return',
    text: `你推开门走进咖啡馆，阳光透过玻璃窗洒在桌面，一切都和以前一样。苏晚正坐在靠窗的位置和一个男生聊天，男生穿着白衬衫，笑容温和，小心翼翼地递给她一块蛋糕，眼神里满是宠溺。苏晚脸上带着浅浅的笑容，眉眼弯弯，看起来十分开心。你站在门口，心里一紧，所有勇气瞬间消散，误以为那是她的伴侣，心里涌上酸涩与失落。`,
    image: '/images/scene_leave_return.png',
    imageText: '林舟看到苏晚与男生聊天',
    choices: [
      { text: '默默转身离开，不再打扰', next: 'ending_avoid_regret' },
      { text: '鼓起勇气上前：“苏晚，好久不见。”', next: 'ending_rediscover' }
    ],
    audio: 'heart_beat_heavy',
    ambient: ['gramophone_soft_song', 'cafe_warm', 'chat_soft'],
    voice: 'voice_leave_return',
    voiceText: '以为她已有归宿，是默默离开，还是上前确认？这一步，决定着是否还有挽回的可能...'
  },

  // 离开子分支：先安稳工作再打算
  leave_stable: {
    id: 'leave_stable',
    text: `你克制住冲动，先去参加面试，凭借扎实的专业能力成功入职。工作稳定后，你心里的牵挂越来越强烈，无数次想再去咖啡馆，却都因胆怯退缩。三个月后，你终于鼓起勇气来到“拾光”，推开门时，看到苏晚正在吧台后忙碌，身边没有其他人。她看到你，愣了一下，随即温柔点头：“好久不见。”`,
    image: '/images/scene_leave_stable.png',
    imageText: '林舟稳定后回到咖啡馆',
    choices: [
      { text: '坦诚道歉：“苏晚，当初我不该走，我想回来。”', next: 'ending_rediscover' },
      { text: '客套寒暄：“过来看看，你这里还是这么好。”', next: 'ending_meet_relax' }
    ],
    audio: 'cafe_door_bell',
    ambient: ['gramophone_soft_song', 'cafe_warm', 'breath_soft'],
    voice: 'voice_leave_stable',
    voiceText: '稳定后的重逢，是坦诚心意，还是客套寒暄？这份迟来的勇气，能否挽回曾经的错过？'
  },

  // 离开子分支：偶然相遇
  leave_meet: {
    id: 'leave_meet',
    text: `你跟着朋友走进咖啡馆，暖黄色的灯光、熟悉的歌声与香气扑面而来。苏晚正忙着点单，身边站着一个温柔的男生，动作亲昵，透着满满的幸福。你看着他们，心里没有失落，只有释然。点了一杯曼特宁，喝完后，你平静地和朋友离开，彻底放下了过往。后来，你在工作中找到价值，也遇到了适合自己的人，开启了新生活。`,
    image: '/images/scene_leave_meet.png',
    imageText: '林舟偶遇苏晚',
    choices: [
      { text: '彻底放下，开启新生活', next: 'ending_meet_relax' },
      { text: '上前打招呼：“苏晚，好久不见。”', next: 'ending_rediscover' }
    ],
    audio: 'coffee_sip',
    ambient: ['gramophone_calm_song', 'cafe_warm', 'chat_soft'],
    voice: 'voice_leave_meet',
    voiceText: '偶然的相遇，是彻底放下，还是再续前缘？不同的选择，走向不同的归宿...'
  }
};