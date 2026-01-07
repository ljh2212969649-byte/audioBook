export const storyData = {
  // 初始节点：离职街头遇暖光
  start: {
    id: 'start',
    text: `初冬的风裹着湿冷的气息，像无数细小的冰粒砸在你的羽绒服上，带着穿透布料的凉意，钻进领口与袖口，冻得你下意识缩了缩脖子，双手死死揣进衣兜，指节因用力而泛白，却还是挡不住刺骨的寒意。你攥着那张薄薄的离职通知书，指腹反复摩挲着边缘泛黄的纸页，几乎要将平整的纸张揉出褶皱，在梧桐树落尽叶子的街道上漫无目的地走了快一个小时。心底翻涌的委屈与迷茫，让你连抬头的力气都没有，只盯着脚下湿漉漉的路面，仿佛这样就能躲开所有无措。`,
    image: '/images/scene_start_new.png',
    imageText: '雨夜街头与拾光咖啡馆',
    choices: [{
      text: '任由脚步向前，沉下心绪',
      next: 'start_1'
    },
    {
      text: '抬眼望向街角暖光，缓步靠近',
      next: 'start_2'
    }],
    audio: 'rain_wind',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start',
    voiceText: '初冬寒夜，离职的你在街头漫无目的地行走，直到“拾光”咖啡馆的暖光，照亮了你迷茫的脚步...'
  },
  start_1: {
    id: 'start_1',
    text: `脚下的皮鞋踩过湿漉漉的路面，溅起细小的水花，沾湿了裤脚，带来一阵挥之不去的冰凉。手机屏幕亮了又暗，招聘软件刷到发烫，指尖在屏幕上滑动得发酸，刷新键按了无数次，却连一封简历投递成功的回执都没收到，只有满屏的“已读不回”像细小的针，密密麻麻扎在心上，刺得人眼涩又心凉。你抬手揉了揉发酸的眉心，指腹抵着太阳穴轻轻按压，试图缓解那份从心底蔓延的无力感，余光却总不自觉飘向不远处那片暖黄的光。`,
    image: '/images/scene_wander_street.png',
    imageText: '街头徘徊的迷茫',
    choices: [{
      text: '瞥见手机弹窗，心头更沉',
      next: 'start_3'
    },
    {
      text: '循着暖光方向，慢慢走近',
      next: 'start_2'
    }],
    audio: 'phone_vibrate',
    ambient: ['rain', 'footstep', 'phone_tap'],
    voice: 'voice_start1',
    voiceText: '求职无门的挫败感，像冷风一样包裹着你，让你愈发茫然无措。'
  },
  start_2: {
    id: 'start_2',
    text: `口袋里的手机突然震动了一下，你眼睛一亮，急忙掏出来查看，以为是期待已久的面试邀约，点开却只看到房东催缴房租的信息，字句直白又冰冷，沉重感瞬间像一块巨石压在心头，让你连呼吸都觉得困难。三年职场生涯，你从懵懂青涩的实习生熬成独当一面的部门骨干，陪着公司挤过狭窄逼仄、连空调都时好时坏的共享办公室，熬过无数个通宵加班的深夜。你抬手抹了把微湿的眼角，指尖触到冰凉的皮肤，才发现自己竟红了眼眶，而那片暖光就在前方几步远，像一双温柔的手，轻轻勾着你向前走。`,
    image: '/images/scene_see_cafe.png',
    imageText: '走向咖啡馆的路上',
    choices: [{
      text: '稳了稳心绪，抬手推开玻璃门',
      next: 'scene_1'
    },
    {
      text: '停在门前，目光掠过玻璃窗',
      next: 'scene_1_alt'
    }],
    audio: 'sigh_heavy',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start2',
    voiceText: '三年青春与付出，最终成了“优化结构”的牺牲品，满心委屈无处倾诉，那片暖光成了唯一的慰藉。'
  },
  start_3: {
    id: 'start_3',
    text: `桌上的咖啡渍换了又换，键盘被磨得发亮，指尖也因长期敲击留下了薄茧。终于等到业务走上正轨，公司搬进了宽敞明亮的写字楼，规模逐渐扩大，自己却成了老板口中“优化结构”的牺牲品。没有冗余的寒暄，没有半句解释，更没有补偿协议的拉扯，HR面无表情地递来通知书，眼神里的冷漠与疏离，比冬日的寒风更让人寒心。你将离职通知书攥成一团，又慢慢展开，纸页上的折痕像刻在心上的疤，而街角那抹暖光，成了此刻唯一能让你稍感心安的存在。`,
    image: '/images/scene_recall_work.png',
    imageText: '回忆职场过往',
    choices: [{
      text: '带着满心怅然，走向那间咖啡馆',
      next: 'scene_1_alt'
    },
    {
      text: '解锁手机，再翻一翻求职页面',
      next: 'start_4'
    }],
    audio: 'memory_soft',
    ambient: ['rain', 'silence_heavy', 'wind'],
    voice: 'voice_start3',
    voiceText: '曾经的付出与如今的结局形成鲜明对比，你的委屈与不甘，在冷风中肆意蔓延。'
  },
  start_4: {
    id: 'start_4',
    text: `你抱着一纸箱私人物品走出高耸的写字楼，看着曾经熟悉的办公区灯火通明，同事们依旧埋首忙碌，那里却再没有自己的一席之地。纸箱里的相框、记满工作心得的笔记本、印着公司LOGO的马克杯，每一样都承载着三年的青春与付出，如今却只能被打包带走，满肚子的委屈与茫然，找不到一个可以倾诉的出口。你蹲在路边，将额头抵在纸箱上，鼻尖泛酸，抬眼时恰好看到街角“拾光”的招牌在雨雾里发着暖光，像在无声地邀请你靠近。`,
    image: '/images/scene_leave_office.png',
    imageText: '离开写字楼的落寞',
    choices: [{
      text: '朝着暖光走去，推开那扇门',
      next: 'scene_1'
    },
    {
      text: '拎起纸箱，往出租屋方向走',
      next: 'start_5'
    }],
    audio: 'box_carry',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start4',
    voiceText: '打包的不仅是物品，还有三年的青春回忆，你在街头迷失了方向。'
  },
  start_5: {
    id: 'start_5',
    text: `冷风裹挟着情绪，在空旷的街道上蔓延。脚步不自觉停在街角一家不起眼的咖啡馆前，仿佛被某种无形的力量牵引。木质招牌被风拂得微微晃动，发出轻微的“吱呀”声，上面刻着的“拾光”二字带着温润的木纹，边缘被岁月磨得发亮，透着淡淡的复古气息。你抬手拂去肩头的雨珠，目光落在玻璃窗内晃动的人影上，心底竟生出一丝莫名的期待，期待能被这片温暖短暂包裹。`,
    image: '/images/scene_stop_cafe.png',
    imageText: '停在咖啡馆门口',
    choices: [{
      text: '伸手握住门把，推门而入',
      next: 'scene_1'
    },
    {
      text: '迟疑片刻，转身走向回家的路',
      next: 'start_6'
    }],
    audio: 'sign_squeak',
    ambient: ['rain', 'wind_chime', 'wind'],
    voice: 'voice_start5',
    voiceText: '暖黄色的灯光像一束希望，吸引着疲惫不堪的你，你会选择踏入这片温暖，还是继续独自承受？'
  },
  start_6: {
    id: 'start_6',
    text: `暖黄色的灯光从擦拭干净的玻璃门里漫出来，在湿漉漉的地面投下一片柔和的光晕，像一束温暖的光，驱散了一部分周身的寒意。你犹豫了几秒，玻璃门上映出自己憔悴的模样，眼底的红血丝藏不住连日来的疲惫，胡茬也冒出了些许，头发因奔波而有些凌乱，整个人透着一股狼狈。你抬手理了理凌乱的头发，指尖触到冰凉的玻璃，门内飘来的咖啡香混着奶香，勾得你脚步迟迟不肯挪动，心底的渴望终究压过了那点自卑。`,
    image: '/images/scene_hesitate_leave.png',
    imageText: '犹豫后转身离开',
    choices: [{
      text: '终究回头，走向那扇玻璃门',
      next: 'scene_1_alt'
    },
    {
      text: '咬着牙，继续往出租屋走',
      next: 'start_7'
    }],
    audio: 'footstep_heavy',
    ambient: ['rain', 'wind', 'city_distant'],
    voice: 'voice_start6',
    voiceText: '狼狈的模样让你有些自卑，但那份温暖的诱惑，又让你难以割舍。'
  },
  start_7: {
    id: 'start_7',
    text: `你深吸一口气，还是转身走向出租屋的方向——可每走一步，都觉得心里空落落的，咖啡馆的暖光像磁石一样吸引着你。走了没几步，你终究还是停下脚步，转身快步走向“拾光”咖啡馆，推开门走了进去——你太需要一个安静的地方坐下来，整理混乱的思绪，也需要一杯热饮，暖一暖冰凉的指尖和沉郁到冰点的心情。门轴转动的轻响落下时，你竟莫名松了口气，仿佛终于找到了一处可以暂时停靠的港湾。`,
    image: '/images/scene_return_cafe_final.png',
    imageText: '最终走进咖啡馆',
    choices: [{
      text: '径直走向吧台，准备点单',
      next: 'scene_2'
    },
    {
      text: '找个空位坐下，缓一缓情绪',
      next: 'scene_2_alt'
    }],
    audio: 'cafe_door_open',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_start7',
    voiceText: '终究抵不过内心的渴望，你踏入了这片暖光，一段温柔的故事即将开启。'
  },
  // 选择1：直接走进咖啡馆
  scene_1: {
    id: 'scene_1',
    text: `咖啡馆不大，却布置得格外温馨，装修是复古的原木风，桌椅都是深棕色的实木材质，表面带着自然的纹理，摸上去有着踏实的质感。墙面挂满了泛黄的旧唱片和各地寄来的明信片，边角泛卷的纸片藏着细碎的故事，有的写着青涩懵懂的告白，有的记着平淡温暖的日常，还有的是对未来的期许与祝福。你的目光扫过店内，无意间落在吧台后一个忙碌的身影上，她低头整理着咖啡豆，指尖纤细，动作轻柔，竟让你紧绷的神经不自觉松了几分。`,
    image: '/images/scene_enter_cafe.png',
    imageText: '拾光咖啡馆内景',
    choices: [{
      text: '被留声机吸引，驻足片刻',
      next: 'scene_1a'
    },
    {
      text: '缓步走向吧台，准备点单',
      next: 'scene_2'
    }],
    audio: 'cafe_ambient',
    ambient: ['vinyl_music', 'coffee_smell', 'soft_talk'],
    voice: 'voice_scene1',
    voiceText: '推开门，暖光与香气交织的小天地，让你紧绷的神经稍稍松弛，这里的一切都透着温柔与治愈。'
  },
  scene_1a: {
    id: 'scene_1a',
    text: `角落里的老式留声机正缓缓转动，唱针轻轻划过黑胶唱片，流淌出邓丽君温柔缱绻的歌声，旋律漫在空气中，抚平了几分心底的躁动。空气里混着咖啡豆的醇厚焦香、鲜牛奶的清甜，还夹杂着淡淡的黄油曲奇麦香，层层叠叠的香气裹着暖意，顺着鼻腔钻进心底，驱散了你身上的寒气，也让紧绷到发僵的神经稍稍放松下来。你抬眼望向吧台，那个女孩恰好抬头，目光与你短暂交汇，她愣了一下，随即露出一抹浅浅的笑，眼尾弯起的弧度，像春日里化开的冰溪，温柔得让你心头一颤。`,
    image: '/images/scene_listen_vinyl.png',
    imageText: '驻足聆听留声机',
    choices: [{
      text: '收回目光，走向吧台点单',
      next: 'scene_2'
    },
    {
      text: '移开视线，找个靠窗的位置',
      next: 'scene_2_alt'
    }],
    audio: 'teresa_song',
    ambient: ['vinyl_music', 'coffee_smell', 'cookie_smell'],
    voice: 'voice_scene1a',
    voiceText: '熟悉的老歌，浓郁的香气，让你仿佛暂时忘却了所有烦恼，沉浸在这份难得的平静中。'
  },
  // 选择1_alt：门口徘徊后走进咖啡馆
  scene_1_alt: {
    id: 'scene_1_alt',
    text: `你在门口徘徊了半分钟，玻璃门映出自己憔悴的模样：眼底红血丝密布，胡茬冒出些许，头发因奔波有些凌乱，整个人透着狼狈。木质招牌被风拂得微微晃动，“拾光”二字的木纹温润，边缘被岁月磨得发亮。你深吸一口气，推开玻璃门——暖黄灯光裹挟着咖啡豆的醇厚焦香、鲜牛奶的清甜与黄油曲奇的麦香扑面而来，瞬间驱散了周身寒意。吧台后的女孩听到动静抬眼看来，目光落在你身上时没有半分异样，只是弯了弯唇角，那抹笑意干净又纯粹，让你莫名觉得自己的狼狈好像也没那么难堪。`,
    image: '/images/scene_linger_enter.png',
    imageText: '徘徊后走进咖啡馆',
    choices: [{
      text: '慢步打量店内，再寻座位',
      next: 'scene_1b'
    },
    {
      text: '径直走向吧台，准备点单',
      next: 'scene_2'
    }],
    audio: 'cafe_door_open',
    ambient: ['cafe_ambient', 'vinyl_music', 'wind_chime'],
    voice: 'voice_scene1alt',
    voiceText: '犹豫再三，你还是踏入了这片暖光。咖啡馆里的一切都透着温柔，仿佛能抚平所有疲惫。'
  },
  scene_1b: {
    id: 'scene_1b',
    text: `店内是复古原木风装修，桌椅带着自然纹理，墙面挂满旧唱片与明信片，老式留声机正播放着邓丽君的歌，氛围温馨又治愈。你目光扫过店内，看到靠窗的位置正对着街景，光线充足又相对安静，便下意识朝那个方向走去，路过吧台时，瞥见穿米白色针织衫的女孩正低头整理咖啡豆，指尖轻轻拂过豆粒，动作轻柔专注。她的侧脸在暖光下泛着柔和的轮廓，你脚步不自觉慢了半拍，心底竟生出一丝不想打扰这份安静的念头。`,
    image: '/images/scene_look_around.png',
    imageText: '打量店内环境',
    choices: [{
      text: '落座靠窗位，抬手示意点单',
      next: 'scene_2_alt'
    },
    {
      text: '改了主意，走向吧台点单',
      next: 'scene_2'
    }],
    audio: 'footstep_soft',
    ambient: ['vinyl_music', 'coffee_smell', 'distant_talk'],
    voice: 'voice_scene1b',
    voiceText: '店内的每一个细节都透着用心，你渐渐被这份温暖打动，紧绷的神经也慢慢放松。'
  },
  // 场景2：走向吧台点单
  scene_2: {
    id: 'scene_2',
    text: `你走到吧台前，女孩温柔的声音传来：“您好，要点什么？”像春日里冰雪消融的溪水，清润又舒缓，落在耳边格外治愈，瞬间打破了你的沉思。你抬眼望去，只见吧台后站着一个女孩，穿着米白色的针织衫，领口绣着一朵小小的浅咖色雏菊，针脚细密精致，透着淡淡的温柔。她的目光落在你脸上，带着恰到好处的笑意，既不疏离也不过分热络，你喉结轻轻滚动了一下，竟一时忘了原本想说的话，只觉得这样的对视，让心底的沉郁都淡了几分。`,
    image: '/images/scene_order_coffee.png',
    imageText: '点单与递上曲奇',
    choices: [{
      text: '迎着她的目光，说出想点的咖啡',
      next: 'scene_2a'
    },
    {
      text: '稍作迟疑，询问适合的口味',
      next: 'scene_2b'
    }],
    audio: 'girl_voice_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene2',
    voiceText: '陌生的温柔最是治愈，女孩的声音像一道暖流，撞进了你冰冷的心房。'
  },
  scene_2a: {
    id: 'scene_2a',
    text: `她的头发松松地挽在脑后，用一根简单的木簪固定，额前垂着几缕碎发，被暖黄灯光染成了浅金色，柔和了脸部的轮廓。她正眉眼弯弯地笑着看你，眼睛很亮，像盛着揉碎的星光，笑容干净又温暖，不带半分商业化的敷衍，嘴角的梨涡浅浅泛起，让你莫名想起小时候外婆家的暖炉。你看着她的眼睛，那里面没有丝毫的同情或探究，只有纯粹的温柔，你心底的防备不自觉卸下几分，指尖轻轻扣了扣吧台台面，准备说出想点的咖啡。`,
    image: '/images/scene_see_girl.png',
    imageText: '被女孩的笑容打动',
    choices: [{
      text: '轻声说：“手冲曼特宁，谢谢”',
      next: 'scene_2c'
    },
    {
      text: '略感拘谨，问：“有什么推荐的吗”',
      next: 'scene_2b'
    }],
    audio: 'silence_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene2a',
    voiceText: '那份纯粹的温暖，让你心底筑起的防线，不自觉松动了几分。'
  },
  scene_2b: {
    id: 'scene_2b',
    text: `你有些拘谨地问：“请问有什么推荐的咖啡吗？我平时不怎么喝，想选一款温和点的。”女孩耐心解释：“温和的话可以选拿铁，奶香味重，口感顺滑；喜欢偏甜的可以试试桂花拿铁，是季节限定；如果想提神，手冲曼特宁也不错，苦味醇厚但回甘明显。”她一边说，一边指了指菜单上的图片，指尖纤细，指甲修剪得干净圆润，语气真诚没有敷衍。她的目光随着指尖落在菜单上，偶尔抬眼与你对视，那抹温柔的笑意始终挂在脸上，让你愈发放松。`,
    image: '/images/scene_ask_recommend.png',
    imageText: '询问咖啡推荐',
    choices: [{
      text: '选择手冲曼特宁',
      next: 'scene_2c'
    },
    {
      text: '选择季节限定桂花拿铁',
      next: 'scene_2d'
    }],
    audio: 'explain_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'page_turn'],
    voice: 'voice_scene2b',
    voiceText: '女孩的耐心与细致，让你愈发放松，也对这家小店更添好感。'
  },
  scene_2c: {
    id: 'scene_2c',
    text: `你顿了顿，喉结用力滚动了一下，才艰难地报出：“一杯...手冲曼特宁，谢谢。”连日来的压抑与奔波，让你的声音还有些沙哑干涩，带着难以掩饰的疲惫，连语气都透着几分不自信。你其实不懂咖啡，只是以前加班时，同事总点这个口味，说能提神。女孩点点头，眼底的笑意不变，她抬手将额前的碎发别到耳后，这个细微的动作温柔又自然，让你莫名觉得，就算声音沙哑，也不必觉得窘迫。`,
    image: '/images/scene_order_manteling.png',
    imageText: '点手冲曼特宁',
    choices: [{
      text: '安静站着，看她制作咖啡',
      next: 'scene_2e'
    },
    {
      text: '试着开口，缓解些许尴尬',
      next: 'scene_2f'
    }],
    audio: 'voice_hoarse',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene2c',
    voiceText: '疲惫与不自信写在脸上，你此刻最需要的，正是这份不期而遇的温柔。'
  },
  scene_2d: {
    id: 'scene_2d',
    text: `“那我选桂花拿铁吧，谢谢。”你笑着说，语气比刚才放松了些。女孩点点头：“好的，桂花拿铁一杯，稍等哦。”她转身开始忙碌，动作轻柔又熟练，先拿出咖啡豆研磨，磨豆机发出低沉的嗡鸣，随后将咖啡粉装入滤杯，动作专注认真，仿佛在对待一件珍贵的宝物。你看着她的背影，那抹米白色的针织衫在暖光下格外柔和，心底竟生出一丝庆幸，庆幸自己走进了这家店，遇见了这份恰到好处的温柔。`,
    image: '/images/scene_order_osmanthus.png',
    imageText: '点桂花拿铁',
    choices: [{
      text: '安静站着，看她制作咖啡',
      next: 'scene_2e'
    },
    {
      text: '轻声询问，店名的由来',
      next: 'scene_2f'
    }],
    audio: 'coffee_grind',
    ambient: ['cafe_ambient', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene2d',
    voiceText: '小小的互动，让气氛变得轻松起来，你渐渐卸下了防备。'
  },
  scene_2e: {
    id: 'scene_2e',
    text: `女孩的目光掠过你紧握的拳头、泛白的指节和眼底的疲惫，掠过一丝不易察觉的心疼，却没有多问，转身熟练地忙碌起来。磨豆机发出低沉的嗡鸣，咖啡豆被碾成均匀细腻的粉末，她小心地将粉末装入滤杯，指尖纤细灵活，指节泛着淡淡的粉，动作轻柔又专注。你看着她的指尖在滤杯上轻轻拂过，那抹认真的模样让你心头一暖，原本紧绷的拳头慢慢松开，指尖也渐渐放松下来。`,
    image: '/images/scene_watch_make_coffee.png',
    imageText: '观看制作咖啡的过程',
    choices: [{
      text: '咖啡做好，接过并轻声道谢',
      next: 'scene_3'
    },
    {
      text: '她递来曲奇，惊讶地道谢',
      next: 'scene_3'
    }],
    audio: 'coffee_make',
    ambient: ['cafe_ambient', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene2e',
    voiceText: '沉默的观察中，藏着细微的暖意，女孩的细心与温柔，让你倍感治愈。'
  },
  scene_2f: {
    id: 'scene_2f',
    text: `“这家店叫‘拾光’，有什么特别的含义吗？”你尝试搭话。女孩抬头笑了笑：“就是想留住那些温暖的时光，也希望来这里的客人，能拾起一份好心情。”她一边说，一边将热水顺着细口壶嘴缓缓注入，水流落在滤纸上，溅起细小的水花，发出轻柔的“沙沙”声，节奏舒缓而治愈。她的目光与你再次交汇，那里面盛着的温柔与真诚，让你忍不住也弯了弯唇角，连日来的阴霾，仿佛被这抹笑意吹散了一角。`,
    image: '/images/scene_chat_shop_name.png',
    imageText: '闲聊店名的由来',
    choices: [{
      text: '咖啡做好，接过并轻声道谢',
      next: 'scene_3'
    },
    {
      text: '她递来曲奇，惊讶地道谢',
      next: 'scene_3'
    }],
    audio: 'soft_talk',
    ambient: ['cafe_ambient', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene2f',
    voiceText: '简单的闲聊，拉近距离，你紧绷的神经，在这份温柔中渐渐放松。'
  },
  // 场景2_alt：先找位置坐下再点单
  scene_2_alt: {
    id: 'scene_2_alt',
    text: `你找了个靠窗的位置坐下，看着窗外行色匆匆的路人，每个人都带着明确的方向感，脚步坚定，奔赴各自的目的地，再低头看向自己洗得有些发白的运动鞋，鞋边还沾着路上的泥点，与周围精致的环境格格不入。一股强烈的挫败感涌上心头，连呼吸都沉了几分，指尖无意识地抠着衣角，满心都是对未来的迷茫。吧台后的女孩似乎察觉到你的低落，目光偶尔扫过来，却没有停留，只是默默将音乐调得轻柔了些，这份不动声色的照顾，让你心底微暖。`,
    image: '/images/scene_sit_first.png',
    imageText: '先找位置平复心情',
    choices: [{
      text: '抬手示意，准备点单',
      next: 'scene_2g'
    },
    {
      text: '再坐片刻，理一理思绪',
      next: 'scene_2_alt2'
    }],
    audio: 'sigh_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene2alt',
    voiceText: '靠窗的位置能看见街景，却看不清自己的未来，挫败感让你愈发沉郁。'
  },
  scene_2g: {
    id: 'scene_2g',
    text: `女孩看到你招手，立刻笑着走过来，手里拿着菜单：“您好，现在要点什么？”她的声音温柔，脚步很轻，走到桌前时微微俯身，保持着礼貌的距离，没有过多打扰。你看着她干净的笑容，心里的沉郁消散了几分，轻声说：“一杯手冲曼特宁，谢谢。”她的目光落在你微颤的指尖上，没有多问，只是轻轻点头：“好的，稍等片刻。”转身时，她的袖口轻轻扫过桌沿，带着淡淡的咖啡香，让你莫名觉得安心。`,
    image: '/images/scene_order_after_sit.png',
    imageText: '坐下后点单',
    choices: [{
      text: '她离开后，望着窗外出神',
      next: 'scene_3b'
    },
    {
      text: '她离开后，看向墙上的明信片',
      next: 'scene_2h'
    }],
    audio: 'order_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene2g',
    voiceText: '简单的点单，却因女孩的温柔，让你心里泛起一丝暖意。'
  },
  scene_2h: {
    id: 'scene_2h',
    text: `你转头看向墙面，那些泛黄的明信片上，有的写着青涩懵懂的告白：“愿我们永远是我们”；有的记着平淡温暖的日常：“今天和妈妈一起喝了咖啡，很开心”；还有的是对未来的期许与祝福：“希望明年能考上理想的大学”。每一张都藏着细碎的故事，让你看得有些出神。女孩端着咖啡走来时，脚步放得极轻，直到站在桌前才轻声开口：“您的咖啡好了。”你抬头时，恰好撞进她温柔的目光里，那里面没有丝毫的催促，只有恰到好处的温柔。`,
    image: '/images/scene_look_postcard.png',
    imageText: '打量墙上的明信片',
    choices: [{
      text: '她端来咖啡，礼貌道谢',
      next: 'scene_3'
    },
    {
      text: '沉浸在文字里，未察觉她走近',
      next: 'scene_3a'
    }],
    audio: 'page_turn_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene2h',
    voiceText: '他人的故事与祝福，像一束微光，照亮了你沉郁的心情。'
  },
  // 场景2_alt2：再坐一会儿后点单
  scene_2_alt2: {
    id: 'scene_2_alt2',
    text: `你又坐了十分钟，看着留声机缓缓转动，唱针划过黑胶唱片，邓丽君的歌声温柔缱绻，空气中的咖啡香与曲奇香渐渐抚平了心底的躁动。你深吸一口气，起身走向吧台。女孩正低头擦拭杯子，看到你过来，立刻露出温柔的笑容：“您好，现在要点什么？”她的指尖握着干净的抹布，在白瓷杯壁上轻轻擦拭，动作舒缓，那抹笑意像落在杯壁的光，让你忍不住也放松了神情，原本到了嘴边的话，也变得柔和起来。`,
    image: '/images/scene_order_later.png',
    imageText: '平复后点单',
    choices: [{
      text: '轻声说：“手冲曼特宁，谢谢”',
      next: 'scene_2c'
    },
    {
      text: '询问：“有温和些的咖啡吗”',
      next: 'scene_2b'
    }],
    audio: 'walk_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'cup_rub'],
    voice: 'voice_scene2alt2',
    voiceText: '慢下来的时光里，咖啡香与歌声交织，你终于找回了片刻的平静。'
  },
  // 场景3：接受曲奇，坐下品尝
  scene_3: {
    id: 'scene_3',
    text: `女孩端着咖啡轻轻走过来，白瓷杯垫贴着桌面放下，动作轻柔得没有一点声响，生怕惊扰了这个看起来格外落寞的男生。她还递过一块巴掌大的曲奇，饼干边缘带着微微的焦色，散发着浓郁的黄油香，热气顺着饼干的缝隙缓缓冒出：“刚烤好的黄油曲奇，还热着，配咖啡正好能中和一下口感，也能暖一暖身子。”她的指尖轻轻托着曲奇盘，指腹泛着淡淡的温度，你看着那抹温度，心底的冰冷仿佛也被融化了一角。`,
    image: '/images/scene_receive_cookie.png',
    imageText: '接受曲奇与咖啡',
    choices: [{
      text: '接过曲奇，轻声道谢',
      next: 'scene_3c'
    },
    {
      text: '下意识婉拒，怕添麻烦',
      next: 'scene_3_alt'
    }],
    audio: 'cookie_heat',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3',
    voiceText: '这份恰到好处的善意，不带刻意讨好，也不显得疏离，让你心里暖暖的。'
  },
  scene_3a: {
    id: 'scene_3a',
    text: `“您的咖啡好了。”女孩温柔的声音在耳边响起，你才回过神来，连忙道谢。女孩笑着递过咖啡和一块热曲奇：“刚烤好的，配咖啡试试，免费赠送的。”你有些不好意思地接过：“谢谢，麻烦你了。”“不客气。”女孩说完便轻轻转身离开，没有过多打扰，给了你足够的空间。她转身时，发梢轻轻扫过肩头，那抹温柔的弧度，让你忍不住多看了一眼，手里的曲奇温度，恰好暖了微凉的指尖。`,
    image: '/images/scene_surprised_by_girl.png',
    imageText: '被女孩的轻声唤醒',
    choices: [{
      text: '尝一口咖啡与曲奇',
      next: 'scene_3c'
    },
    {
      text: '将曲奇放一旁，先喝口咖啡',
      next: 'scene_3d'
    }],
    audio: 'soft_remind',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_smell'],
    voice: 'voice_scene3a',
    voiceText: '不打扰的温柔，让你倍感舒适，也对这个女孩更添好感。'
  },
  scene_3b: {
    id: 'scene_3b',
    text: `你看着窗外，思绪又飘回了失业的烦恼上：未来该何去何从？房租该怎么凑？无数个问题在脑海里盘旋。这时，女孩端着咖啡和曲奇走过来，轻轻放在桌上：“您的曼特宁，还有一块热曲奇，暖暖身子吧。”她的声音像一股暖流，打断了你的思绪，让你从混乱中回过神来。你抬眼看向她，她的眼底带着浅浅的关切，却没有追问，只是安静地站在一旁，那份分寸感，让你既感激又安心。`,
    image: '/images/scene_girl_bring_coffee.png',
    imageText: '女孩送来咖啡',
    choices: [{
      text: '回过神，道谢并收下',
      next: 'scene_3c'
    },
    {
      text: '略感不好意思，婉拒曲奇',
      next: 'scene_3_alt'
    }],
    audio: 'thought_break',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3b',
    voiceText: '在最迷茫的时候，这份突如其来的温柔，像一束光，照亮了你的思绪。'
  },
  scene_3c: {
    id: 'scene_3c',
    text: `你接过咖啡和曲奇，指尖触到温热的杯壁，暖意顺着指尖一点点蔓延开来，驱散了指尖的冰凉。你缓缓端起咖啡抿了一口，醇厚的苦味在舌尖瞬间散开，带着淡淡的坚果香气，随后又泛起绵长的回甘，暖意顺着喉咙滑进胃里，一点点蔓延到四肢百骸。女孩恰好抬头望过来，与你目光相遇，她弯了弯唇角，那抹笑意像加了糖的咖啡，甜而不腻，让你忍不住也回以一个浅浅的笑，这是你离职后，第一次真心笑出来。`,
    image: '/images/scene_taste_coffee.png',
    imageText: '品尝咖啡与曲奇',
    choices: [{
      text: '咬一口曲奇，感受甜味',
      next: 'scene_3e'
    },
    {
      text: '放下咖啡，主动和她搭话',
      next: 'scene_3f'
    }],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_crunch'],
    voice: 'voice_scene3c',
    voiceText: '咖啡的暖与曲奇的甜，交织成治愈的力量，一点点融化你心底的坚冰。'
  },
  scene_3d: {
    id: 'scene_3d',
    text: `你喝了一口咖啡，醇厚的苦味带着坚果香气，回甘绵长，让你紧绷的神经稍稍放松。你看向桌上的曲奇，黄油的香气不断飘来，诱惑着你。犹豫了一下，你还是拿起曲奇咬了一口，外皮酥脆，内里柔软，甜而不腻的味道在口腔里散开，温暖了味蕾，也悄悄软化了心底的坚硬。吧台后的女孩看到你吃下曲奇，眼底闪过一丝浅浅的笑意，那抹笑意落在你眼里，比曲奇更甜，让你心底的阴霾又散了几分。`,
    image: '/images/scene_taste_cookie_later.png',
    imageText: '后来品尝曲奇',
    choices: [{
      text: '继续坐在店里歇一会儿',
      next: 'scene_3e'
    },
    {
      text: '走向吧台，和她聊几句',
      next: 'scene_3f'
    }],
    audio: 'cookie_crunch',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3d',
    voiceText: '简单的食物，却带来了大大的治愈，你渐渐沉浸在这份温暖中。'
  },
  scene_3e: {
    id: 'scene_3e',
    text: `苏晚（你后来知道了她的名字）没有多问，只是安静地回到吧台后，拿起一本翻旧了的书翻看，书页翻动的轻响与留声机的歌声交织在一起，整个咖啡馆虽安静，却一点也不冷清，反而透着让人安心的烟火气，让你紧绷的神经彻底松弛下来。你偶尔抬眼看向她，她低头看书时，睫毛在暖光下投出浅浅的阴影，专注又温柔，你竟觉得这样的画面格外美好，只想让时间慢一点，再慢一点。你在咖啡馆坐了很久，从午后的阳光斜斜洒在桌面，到傍晚的暮色四合。`,
    image: '/images/scene_rest_in_cafe.png',
    imageText: '在咖啡馆安静休息',
    choices: [{
      text: '待到傍晚，准备离开',
      next: 'scene_4'
    },
    {
      text: '继续停留，待至关店前',
      next: 'scene_4_alt'
    }],
    audio: 'page_turn',
    ambient: ['cafe_quiet', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene3e',
    voiceText: '这份不被打扰的陪伴，让你格外安心，也让你渐渐依赖上这家小店的温暖。'
  },
  scene_3f: {
    id: 'scene_3f',
    text: `你走向吧台，笑着说：“你的曲奇很好吃，咖啡也很棒，谢谢。”苏晚抬起头，眼里带着笑意：“不客气，你喜欢就好。”“对了，我叫林舟。”她微笑着说：“我叫苏晚，这家店的店主。”两人简单自我介绍后，聊起了留声机里的老歌，苏晚说这张邓丽君的唱片是爷爷年轻时收藏的，承载着爷爷和奶奶的初恋回忆。她说话时，指尖轻轻拂过唱片封面，眼底带着浅浅的温柔，你看着她的侧脸，听着她轻柔的声音，竟觉得这样的闲聊，比任何安慰都管用，心底的喜欢，也悄悄生了根。`,
    image: '/images/scene_chat_with_suwan.png',
    imageText: '与苏晚闲聊',
    choices: [{
      text: '相谈甚欢，待到傍晚离开',
      next: 'scene_4'
    },
    {
      text: '聊了片刻，起身准备离开',
      next: 'scene_4_alt'
    }],
    audio: 'chat_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene3f',
    voiceText: '简单的闲聊，却格外投缘，你与苏晚之间，悄悄滋生出默契。'
  },
  // 场景3_alt：婉拒曲奇，品尝咖啡
  scene_3_alt: {
    id: 'scene_3_alt',
    text: `“谢谢，我没点这个。”你连忙摆手，下意识地想拒绝这份突如其来的善意。职场多年的客套与防备，让你习惯了与陌生人保持距离，也习惯了独自承受所有情绪，不敢轻易接纳这份陌生的温柔，生怕这份温暖只是短暂的慰藉，转身就会消失。苏晚看着你紧绷的神情，眼底闪过一丝浅浅的理解，没有勉强，只是将曲奇轻轻放在桌角：“没关系，放在这里，想尝了就吃。”那份不逼迫的温柔，让你心底的防备松动了些许。`,
    image: '/images/scene_refuse_cookie.png',
    imageText: '婉拒曲奇后品尝咖啡',
    choices: [{
      text: '她温柔解释，最终收下',
      next: 'scene_3g'
    },
    {
      text: '坚持婉拒，只接过咖啡',
      next: 'scene_3h'
    }],
    audio: 'refuse_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene3alt',
    voiceText: '习惯了防备与疏离，你下意识地推开了这份额外的温柔，却不知这份温柔并非短暂。'
  },
  scene_3g: {
    id: 'scene_3g',
    text: `“没关系，是给客人的小赠品。”苏晚笑了笑，眼底的温柔像化开的糖，语气自然又真诚，没有丝毫刻意，“看您好像不太开心，甜的东西能让人心情好一点。”她巧妙地转移了话题，没有追问你的烦心事，只是用最温和的方式，给予一点微不足道的慰藉，给了你足够的体面与空间。你看着她真诚的眼神，那里面没有丝毫的同情或怜悯，只有纯粹的善意，你终究还是点了点头，伸手接过了那块曲奇，指尖触到她的指尖，一丝温热的触感，让你心头一颤。`,
    image: '/images/scene_suwan_persuade.png',
    imageText: '苏晚温柔劝说',
    choices: [{
      text: '不好再拒，收下曲奇',
      next: 'scene_3c'
    },
    {
      text: '仍有拘谨，先放一旁',
      next: 'scene_3d'
    }],
    audio: 'persuade_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3g',
    voiceText: '这份通透与温柔，让你心里又暖了几分，也悄悄放下了些许防备。'
  },
  scene_3h: {
    id: 'scene_3h',
    text: `苏晚没有勉强，只是笑了笑：“没关系，那您慢用咖啡。”她转身回到吧台，继续忙碌，没有再多说什么，也没有露出丝毫不满。你端着咖啡回到座位，抿了一口，醇厚的苦味带着回甘，暖意从喉咙滑进胃里，驱散了些许寒意。你看着窗外行人，心里满是迷茫，职场的失意、房租的压力，让你呼吸都觉得沉重。偶尔抬眼看向吧台，苏晚忙碌的身影却让你莫名觉得心安，仿佛只要她在，这份温暖就不会消失。`,
    image: '/images/scene_drink_coffee_alone.png',
    imageText: '独自品尝咖啡',
    choices: [{
      text: '喝完咖啡，准备离开',
      next: 'scene_4_alt'
    },
    {
      text: '留在店里，平复心绪',
      next: 'scene_3i'
    }],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene3h',
    voiceText: '独自承受的情绪，像乌云一样笼罩着你，而这家安静的小店，成了你暂时的避风港。'
  },
  scene_3i: {
    id: 'scene_3i',
    text: `你坐在店里，看着苏晚忙碌的身影，她时而低头磨豆，时而温柔地回应客人，脸上始终带着淡淡的笑容，那份从容与平和，让你心里的躁动渐渐平息。苏晚似乎察觉到你的目光，偶尔抬头看过来，会礼貌地笑一笑，没有过多打扰。她的笑容像春日的暖阳，一点点驱散你心底的阴霾，你竟觉得，就算前路迷茫，好像也不是不能走下去。不知不觉，天色渐渐暗了下来，街灯次第亮起。`,
    image: '/images/scene_watch_suwan_busy.png',
    imageText: '看着苏晚忙碌',
    choices: [{
      text: '天色已晚，准备离开',
      next: 'scene_4'
    },
    {
      text: '再坐片刻，等客人少些',
      next: 'scene_4_alt'
    }],
    audio: 'dusk_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'street_lamp'],
    voice: 'voice_scene3i',
    voiceText: '看着苏晚的从容，你心里的迷茫也减轻了几分，仿佛从她身上汲取了一丝力量。'
  },
  // 场景4：待到傍晚遇雨
  scene_4: {
    id: 'scene_4',
    text: `你起身准备离开时，发现外面忽然下起了淅淅沥沥的小雨，雨丝细密如针，落在身上带着湿冷的凉意，瞬间浇灭了几分周身的暖意。你站在门口犹豫着要不要冒雨冲回去，手里攥着空荡荡的公文包，里面只有几张简历和那封离职通知书，却没勇气踏入冰冷的雨幕。苏晚从吧台后走过来，站在你身侧，目光望向窗外的雨丝，轻声说：“雨下得挺密的，别急着走。”她的声音带着淡淡的温度，落在你耳边，让你竟不想再冒雨前行。`,
    image: '/images/scene_rain_leave.png',
    imageText: '雨天离开遇赠伞',
    choices: [{
      text: '在门口稍等，盼雨势小些',
      next: 'scene_5'
    },
    {
      text: '咬咬牙，准备冒雨回去',
      next: 'scene_5_alt'
    }],
    audio: 'rain_light',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_scene4',
    voiceText: '午后到黄昏，咖啡馆的温暖包裹着你。可离开时的雨幕，又将你拉回冰冷的现实，此刻的你，不知该冒雨前行，还是等待一丝转机。'
  },
  // 场景4_alt：坐一小时后离开
  scene_4_alt: {
    id: 'scene_4_alt',
    text: `你坐了一小时左右，起身准备离开。苏晚抬头笑着说：“欢迎下次再来。”你点点头道谢，推开门走进街景。刚走几步，天空突然飘起小雨，雨丝越来越密，很快就变得淅淅沥沥。你停下脚步，看着雨幕，没有雨伞的你只能在路边避雨，心里有些无奈。想起咖啡馆里的暖光和苏晚温柔的笑容，你竟忍不住回头望向“拾光”的方向，心底生出一丝想回去的念头。`,
    image: '/images/scene_leave_rain.png',
    imageText: '离开后遇雨',
    choices: [{
      text: '返回咖啡馆，想借把伞',
      next: 'scene_5'
    },
    {
      text: '在路边等候，等雨势变小',
      next: 'scene_5_alt2'
    }],
    audio: 'rain_sudden',
    ambient: ['rain', 'street_ambient', 'footstep'],
    voice: 'voice_scene4alt',
    voiceText: '刚离开温暖的小店，就遭遇雨幕，你是否会选择回头，再次走进那片暖光？'
  },
  // 场景5：苏晚主动递伞
  scene_5: {
    id: 'scene_5',
    text: `你在门口犹豫时，苏晚忽然从吧台后拿出一把黑色的折叠伞，快步走过来递给你，伞面上印着简单的条纹，干净而素雅：“拿着吧，雨看着一时停不了，别淋感冒了。下次来还我就好。”她的语气带着不容拒绝的温柔，眼神清澈又真诚，没有半分虚假的客套。她的指尖握着伞柄，递过来时与你的指尖轻轻相触，那份温热的触感，让你心底的喜欢，又浓了几分。`,
    image: '/images/scene_receive_umbrella.png',
    imageText: '接过雨伞，约定再见',
    choices: [{
      text: '郑重道谢，说明日归还',
      next: 'scene_6'
    },
    {
      text: '略感不好意思，问伞的价格',
      next: 'scene_6_alt2'
    }],
    audio: 'umbrella_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5',
    voiceText: '一把雨伞，一份约定，让你与“拾光”、与苏晚的联系变得紧密，这份温暖也将延续下去。'
  },
  // 场景5_alt：冲雨时被叫住递伞
  scene_5_alt: {
    id: 'scene_5_alt',
    text: `你咬咬牙拉紧衣领，准备冲进雨幕，身后突然传来苏晚的声音：“等一下！”你回头，看见她拿着雨伞快步走来：“拿着伞，别淋感冒了。”“不用了，我跑回去很快。”你推辞道。“雨这么密，跑回去也会湿透的。”苏晚把伞塞进你手里，“下次来还我就行，就当是欢迎你常来。”她的手覆在你的手背上，将伞柄稳稳递到你掌心，那份坚定又温柔的力道，让你再也无法拒绝，只能低头接过伞，心底的暖意，早已盖过了雨幕的冰冷。`,
    image: '/images/scene_run_rain_called.png',
    imageText: '冒雨时被叫住赠伞',
    choices: [{
      text: '不再推辞，郑重道谢',
      next: 'scene_6'
    },
    {
      text: '仍觉过意不去，提出买伞',
      next: 'scene_6_alt2'
    }],
    audio: 'rain_rush',
    ambient: ['rain', 'footstep', 'cafe_ambient'],
    voice: 'voice_scene5alt',
    voiceText: '本想独自承受风雨，却被身后的温柔叫住，这份无法拒绝的善意，让你心里暖暖的。'
  },
  // 场景5_alt2：路边等雨返回借伞
  scene_5_alt2: {
    id: 'scene_5_alt2',
    text: `你在路边等了十分钟，雨没有变小的迹象，反而越来越密，打湿了你的衣角，带来一阵凉意。你犹豫了一下，还是转身返回咖啡馆：“不好意思，能借我一把伞吗？下次来还你。”苏晚笑着点头，从吧台后拿出一把黑色的折叠伞：“不用这么客气，拿着用吧，什么时候还都可以。”她的笑容在暖光下格外温柔，你接过伞柄时，指尖的温度交汇，让你忍不住想，明天一定要早点来还伞，也好再见到她。`,
    image: '/images/scene_return_borrow_umbrella.png',
    imageText: '返回咖啡馆借伞',
    choices: [{
      text: '道谢后，说次日来还',
      next: 'scene_6'
    },
    {
      text: '顺便点杯热饮，再坐会儿',
      next: 'scene_6_alt3'
    }],
    audio: 'cafe_door_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5alt2',
    voiceText: '主动回头借伞，让你再次走进暖光，这份交集，注定要延续下去。'
  },
  // 场景6：承诺明天归还
  scene_6: {
    id: 'scene_6',
    text: `你握紧伞柄，抬眼看向苏晚，她站在暖光里，眉眼弯弯地看着你：“路上小心，慢点走。”她的声音像裹了蜜的晚风，温柔又清甜，你点点头，郑重地说：“谢谢你，我明天一定把伞送回来。”苏晚摆摆手，笑意更深：“不急，我都在店里。”那句“我都在店里”像一颗定心丸，让你心底的不安彻底消散。你推开门走进雨幕，伞面撑开的瞬间，挡住了冰冷的雨丝，而掌心残留的、来自苏晚的温度，却比任何暖意都更让你心动。`,
    choices: [{
      text: '撑伞缓步离开，心头满是暖意',
      next: 'scene_6a'
    },
    {
      text: '回头望一眼，见她仍站在门口',
      next: 'scene_6b'
    }],
    audio: 'umbrella_walk',
    ambient: ['rain', 'cafe_ambient', 'footstep'],
    voice: 'voice_scene6',
    voiceText: '一把伞，一句承诺，让你与苏晚的故事，有了温柔的延续。'
  },
  scene_6_alt2: {
    id: 'scene_6_alt2',
    text: `你略感不好意思地问："这把伞多少钱？我直接买下来吧。"苏晚摇摇头，笑意温柔："不用买，只是一把旧伞，能帮到你就好。下次来还伞时，带个有趣的故事或者笑话来换，比钱更有意义。"她的提议温暖又特别，让你心里的过意不去消散了大半。你点头答应："好，那我来准备个有趣的故事给你听。"`,
    image: '/images/scene_ask_umbrella_price.png',
    imageText: '询问雨伞价格，苏晚提议用故事交换',
    choices: [{
      text: '握紧伞柄，带着故事约定离开',
      next: 'scene_6a'
    }],
    audio: 'soft_talk',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_scene6alt2',
    voiceText: '一份特别的约定，让还伞的客套变成了温暖的互动。'
  },

  // scene_6_alt3：借伞后又坐下（从 scene_5_alt2 选择支而来）
  scene_6_alt3: {
    id: 'scene_6_alt3',
    text: `你借到伞后，忽然觉得外面的雨声渐小，想着反正已经回来了，不如再坐会儿。你对苏晚说："麻烦再给我一杯热美式吧，我想等雨小些再走。"她点头微笑，很快煮好咖啡递给你："慢慢喝，雨看着还要下一阵呢。"你们没有多聊，只是安静地听着雨声和留声机的音乐，这份默契的陪伴让你格外放松，仿佛时间也慢了下来。`,
    image: '/images/scene_drink_again.png',
    imageText: '借伞后又点一杯咖啡坐下等待',
    choices: [{
      text: '喝完咖啡，雨渐小后道谢离开',
      next: 'scene_6a'
    }],
    audio: 'coffee_pour',
    ambient: ['rain_light', 'vinyl_music', 'cafe_ambient'],
    voice: 'voice_scene6alt3',
    voiceText: '意外的停留，让温暖的时光又延长了一些，雨声中的陪伴格外治愈。'
  },
  // 场景6a：撑伞离开，回味互动（原有基础上微调选择支，指向新增过渡节点）
  scene_6a: {
    id: 'scene_6a',
    text: `你撑着伞走在雨里，伞骨的弧度恰好挡住所有雨丝，脚步不自觉放慢——不是怕雨，而是舍不得那份刚从咖啡馆里带出来的暖意。指尖反复摩挲着伞柄，那上面还留着苏晚掌心的余温，不算滚烫，却像一缕细流，顺着指尖钻进心底，熨帖了所有褶皱。你想起她递伞时的眼神，清亮得像盛着碎星，笑起来时嘴角的梨涡浅浅陷下去，连带着邓丽君的歌声、咖啡豆的焦香，都在脑海里反复回放，心跳竟比平时快了半拍，连脚步都轻飘飘的，忘了失业的烦恼，只记着那抹暖光里的温柔。`,
    image: '/images/scene_walk_with_umbrella.png',
    imageText: '撑伞走在雨夜街头',
    choices: [{
      text: '走到街角，忍不住回头望',
      next: 'scene_6c'
    },
    {
      text: '收回思绪，往出租屋方向走',
      next: 'scene_6d'
    }],
    audio: 'rain_walk_soft',
    ambient: ['rain', 'footstep', 'heartbeat_soft'],
    voice: 'voice_scene6a',
    voiceText: '雨夜的冷风挡不住心底的暖意，苏晚的模样，成了你此刻最温柔的念想。'
  },
  // 场景6b：回头望，与苏晚再次对视（原有基础上微调选择支）
  scene_6b: {
    id: 'scene_6b',
    text: `你推开门的瞬间下意识回头，恰好撞上苏晚的目光——她还站在咖啡馆门口，暖光落在她的发梢，晕出一圈浅金色的边，手里正轻轻理着额前的碎发，见你回头，她愣了一下，随即又弯起唇角，朝你轻轻挥了挥手。那动作自然又温柔，没有半分刻意，却让你心头猛地一软，像被什么东西轻轻撞了一下。你也抬手朝她挥了挥，撑着伞转身，脚步却比刚才更慢，总觉得那扇玻璃门后的暖光，成了这座城市里唯一能让你心安的角落。`,
    image: '/images/scene_look_back_suwan.png',
    imageText: '回头与苏晚对视挥手',
    choices: [{
      text: '将伞柄攥得更紧，慢慢走远',
      next: 'scene_6d'
    },
    {
      text: '默念明天见，脚步轻快了些',
      next: 'scene_6e'
    }],
    audio: 'soft_wave',
    ambient: ['rain', 'cafe_ambient', 'breath_soft'],
    voice: 'voice_scene6b',
    voiceText: '简单的挥手，却像牵起了一根无形的线，将你与那片暖光，悄悄系在了一起。'
  },
  // 场景6c：街角回头，望见暖光（新增过渡细节，不指向结局）
  scene_6c: {
    id: 'scene_6c',
    text: `走到街角时，你还是忍不住回头，“拾光”的招牌在雨雾里泛着暖黄的光，苏晚的身影已经退回了店里，只能看到吧台后一个模糊的轮廓，正低头擦拭着杯子。你站在原地看了几秒，直到雨水打湿了睫毛，才回过神来。指尖摸了摸口袋里的手机，鬼使神差地想拍一张咖啡馆的照片，却又怕唐突，最终只是攥紧伞柄，在心里默念了一句“明天见”。那三个字在心底滚了一遍，竟让你对明天，生出了久违的期待。`,
    image: '/images/scene_corner_look_back.png',
    imageText: '街角回望咖啡馆',
    choices: [{
      text: '拍张咖啡馆的照片留存',
      next: 'scene_6e'
    },
    {
      text: '心底涌起一个念头，想为她带点甜',
      next: 'scene_6g'
    },
    // 新增选择支，指向新过渡节点
    {
      text: '放下念想，继续往家走',
      next: 'scene_6d'
    }],
    audio: 'rain_pause',
    ambient: ['rain', 'city_distant', 'silence_soft'],
    voice: 'voice_scene6c',
    voiceText: '哪怕只是一个模糊的轮廓，也足以让你对明天，多了一份温柔的期待。'
  },
  // 场景6d：回到出租屋，惦记伞与她（新增更多内心挣扎/准备细节）
  scene_6d: {
    id: 'scene_6d',
    text: `你回到狭小的出租屋，先把伞靠在门边，仔细抖掉上面的雨珠，又用干布轻轻擦了擦伞柄——像是在对待什么珍贵的东西。出租屋里冷飕飕的，没有暖气，与咖啡馆的暖形成鲜明对比，你裹紧外套，却总忍不住想起苏晚的笑容，想起她递曲奇时指尖的温度，想起她那句“我都在店里”。你翻出手机，想搜搜附近的咖啡店，却又只盯着“拾光”的方向发呆，连求职信息都没心思看，只盼着明天能早点去还伞，能再见到她。`,
    image: '/images/scene_back_rental.png',
    imageText: '回到出租屋惦记苏晚',
    choices: [{
      text: '将伞放在床头，翻出干净衬衫准备明天穿',
      next: 'scene_6h'
    },
    // 新增过渡节点
    {
      text: '翻出简历，强打精神修改，想让自己更体面',
      next: 'scene_6f'
    },
    {
      text: '打开相册，反复看拍下的咖啡馆照片',
      next: 'scene_6i'
    } // 新增选择支
    ],
    audio: 'rental_quiet',
    ambient: ['rain', 'clock_tick', 'breath_soft'],
    voice: 'voice_scene6d',
    voiceText: '冰冷的出租屋，抵不过心底的暖意，你满心都是明天还伞的期待，连烦恼都淡了几分。'
  },
  // 场景6e：带着期待回家，睡前回味（新增非结局导向分支）
  scene_6e: {
    id: 'scene_6e',
    text: `你脚步轻快地往出租屋走，手机里存着那张偷偷拍的咖啡馆照片，暖黄的灯光在雨雾里晕开，像一幅温柔的画。睡前你又点开照片看了看，指尖轻轻划过屏幕上的招牌，想起苏晚的样子，嘴角不自觉上扬。这是离职以来，你第一次睡得这么安稳，没有被求职的焦虑惊醒，梦里都是咖啡馆的暖光，还有她递伞时温柔的眼神。醒来时天刚亮，你第一件事就是找那把伞，还特意换了件干净的衬衫，想让自己看起来不那么狼狈。`,
    image: '/images/scene_sleep_with_photo.png',
    imageText: '睡前回味温柔的瞬间',
    choices: [{
      text: '早起去买苏晚可能喜欢的全麦面包',
      next: 'scene_6j'
    },
    // 新增过渡节点
    {
      text: '查咖啡种类，想明天和她聊相关话题',
      next: 'scene_6k'
    },
    // 新增过渡节点
    {
      text: '先整理衣着，准备简单出门还伞',
      next: 'scene_7'
    }],
    audio: 'sleep_soft',
    ambient: ['rain_stop', 'bird_chirp', 'clock_alarm'],
    voice: 'voice_scene6e',
    voiceText: '一夜好眠，只因心底藏了一份温柔的期待，天亮后的第一件事，就是奔向那片暖光。'
  },
  // 场景6f：改简历时，走神想她（新增犹豫细节）
  scene_6f: {
    id: 'scene_6f',
    text: `你强打精神打开简历文档，光标在屏幕上闪烁，可敲键盘的手指却频频停顿——脑子里全是苏晚的样子，她低头磨咖啡豆的专注，她笑起来的梨涡，她递伞时温热的指尖。你删删改改，半天只写了一行字，最终还是关掉文档，走到门边看着那把伞。窗外的雨已经停了，阳光透过云层洒下来，你深吸一口气，决定先去还伞，哪怕只是说一句话，也比对着空白的简历发呆好。`,
    image: '/images/scene_distracted_resume.png',
    imageText: '改简历时走神想苏晚',
    choices: [{
      text: '给简历加了“咖啡爱好者”的小标签',
      next: 'scene_6l'
    },
    // 新增过渡节点
    {
      text: '放下简历，先去楼下买瓶热牛奶再还伞',
      next: 'scene_6m'
    },
    // 新增过渡节点
    {
      text: '立刻出门，只想早点见到她',
      next: 'scene_7'
    }],
    audio: 'keyboard_pause',
    ambient: ['silence_soft', 'breath_heavy', 'clock_tick'],
    voice: 'voice_scene6f',
    voiceText: '连改简历的心思都被偷走，你终究还是抵不过那份想见她的心情。'
  },
  // 新增场景6g：买糖准备带给苏晚，纠结款式
  scene_6g: {
    id: 'scene_6g',
    text: `你走进街角的便利店，货架上摆着各式各样的糖果，有水果硬糖、牛奶糖，还有包装精致的焦糖饼干。你想起苏晚递的曲奇是焦糖味的，便伸手去拿焦糖饼干，又犹豫了——怕太刻意，显得唐突。最终选了一包低糖的柠檬硬糖，想着她煮咖啡时或许能润润喉。付完钱，你把糖揣进口袋，撑着伞继续往家走，指尖摸着糖纸的纹路，心里既紧张又期待，不知道明天把糖递给她时，她会是什么表情。`,
    image: '/images/scene_buy_candy.png',
    imageText: '便利店选糖准备带给苏晚',
    choices: [{
      text: '把糖放在随身包里，安心回家',
      next: 'scene_6d'
    },
    {
      text: '站在便利店门口，练习递糖的语气',
      next: 'scene_6n'
    } // 新增过渡节点
    ],
    audio: 'convenience_store_soft',
    ambient: ['store_ambient', 'rain', 'candy_wrap'],
    voice: 'voice_scene6g',
    voiceText: '一颗小小的糖果，藏着小心翼翼的心意，只想让她的甜，再多一分。'
  },
  // 新增场景6h：准备衬衫，纠结穿搭细节
  scene_6h: {
    id: 'scene_6h',
    text: `你翻出衣柜里仅有的两件干净衬衫，一件浅蓝，一件米白。浅蓝的那件有点皱，米白的那件袖口有个小小的磨损。你蹲在衣柜前，用挂烫机把浅蓝衬衫熨平整，又找了块布仔细擦了米白衬衫的袖口，纠结了半天，还是把两件都叠好放在床头。你想着，明天看天气选一件，既要体面，又不能太刻意，只想在她面前，展现最舒服的样子。做完这些，你靠在床头看着那把伞，心里的期待，像泡在温水里的糖，慢慢化开。`,
    image: '/images/scene_prepare_shirt.png',
    imageText: '纠结明天的穿搭细节',
    choices: [{
      text: '躺下休息，却忍不住想明天的对话',
      next: 'scene_6i'
    },
    {
      text: '起身给伞柄系了根小丝带，更显用心',
      next: 'scene_6o'
    } // 新增过渡节点
    ],
    audio: 'prepare_clothes_soft',
    ambient: ['iron', 'fabric_rub', 'clock_tick'],
    voice: 'voice_scene6h',
    voiceText: '小心翼翼的穿搭准备，只为在她面前，不显得狼狈，也藏起那份不敢言说的心动。'
  },
  // 新增场景6i：翻看咖啡馆照片，回忆细节
  scene_6i: {
    id: 'scene_6i',
    text: `你点开手机里的咖啡馆照片，放大看能看到吧台后的留声机，还有苏晚针织衫上绣的小雏菊。你想起她擦杯子时的动作，想起她笑的时候眼角的细纹，想起她说话时轻轻咬唇的小习惯。这些细碎的细节，像散落在心底的星光，一点点拼凑出她温柔的模样。你截图把照片设成手机壁纸，又怕被她看到尴尬，犹豫了半天还是换成了风景图，却把照片存进了加密相册，只想自己偷偷珍藏这份温柔。`,
    image: '/images/scene_look_photo_detail.png',
    imageText: '翻看照片回忆苏晚的细节',
    choices: [{
      text: '放下手机，闭眼回味这些细节',
      next: 'scene_6e'
    },
    {
      text: '打开备忘录，记下这些小细节',
      next: 'scene_6p'
    } // 新增过渡节点
    ],
    audio: 'photo_look_soft',
    ambient: ['phone_tap', 'silence_soft', 'breath_soft'],
    voice: 'voice_scene6i',
    voiceText: '那些你偷偷记住的细节，都是心动的证据，藏在相册里，也藏在心底。'
  },
  // 新增场景6j：买全麦面包，挑选温度
  scene_6j: {
    id: 'scene_6j',
    text: `你走到早餐店，老板刚出炉的全麦面包还冒着热气，麦香混着奶香扑面而来。你想起苏晚店里的曲奇是全麦底的，便买了两个，又特意让老板用保温袋包好，怕路上凉了。你捏着温热的保温袋，脚步更快了些，心里盘算着：把面包递给她时，就说“路过买的，觉得你可能喜欢”，既不刻意，又能让她尝到一点甜。走到“拾光”附近，你却放慢脚步，站在街角深呼吸，想让自己的语气更自然一点。`,
    image: '/images/scene_buy_bread.png',
    imageText: '买全麦面包准备带给苏晚',
    choices: [{
      text: '直接走进店里，递上面包还伞',
      next: 'scene_7a_new'
    },
    // 新增还伞分支
    {
      text: '在门口站两分钟，平复心跳',
      next: 'scene_7b_new'
    } // 新增还伞分支
    ],
    audio: 'breakfast_shop_soft',
    ambient: ['bread_bake', 'street_ambient', 'heartbeat_soft'],
    voice: 'voice_scene6j',
    voiceText: '一袋温热的面包，藏着小心翼翼的关心，只想让她的清晨，多一份温暖。'
  },
  // 新增场景6k：查咖啡种类，做功课
  scene_6k: {
    id: 'scene_6k',
    text: `你打开手机搜索“精品咖啡种类”，从美式、拿铁看到手冲、冷萃，还特意记下苏晚店里放的邓丽君的歌对应的咖啡搭配——“《我只在乎你》适合配焦糖玛奇朵”。你把这些知识点记在便签里，又怕聊起来太刻意，删了又写，最终只留了几句轻松的话题：“你家的手冲用的是什么豆子呀？”“邓丽君的歌和咖啡还挺配的”。收拾好手机，你拿起伞出门，心里既紧张又期待，只想和她有更多能聊到一起的话题，而不只是“借伞”的客套。`,
    image: '/images/scene_check_coffee_info.png',
    imageText: '查咖啡知识准备和苏晚聊天',
    choices: [{
      text: '把便签存在手机里，出门还伞',
      next: 'scene_7c_new'
    },
    // 新增还伞分支
    {
      text: '先背熟几句话题，再出门',
      next: 'scene_7d_new'
    } // 新增还伞分支
    ],
    audio: 'phone_search_soft',
    ambient: ['phone_tap', 'silence_soft', 'coffee_info_audio'],
    voice: 'voice_scene6k',
    voiceText: '偷偷做的功课，只为和她有更多共同话题，让这份相遇，不止于“客气”。'
  },
  // 场景7：次日清晨还伞（保留基础，选择支指向新增互动节点）
  scene_7: {
    id: 'scene_7',
    text: `你带着伞走到“拾光”门口，推开门时，风铃叮铃作响，苏晚正蹲在吧台前整理咖啡豆，听到动静抬头看过来——晨光落在她的脸上，睫毛在眼下投出浅浅的阴影，她的头发散下来几缕，比昨天多了几分随性。看到是你，她的眼睛亮了亮，笑意瞬间漫上来：“来啦？伞不用急着还的。”你走到吧台前，把伞递过去，指尖不经意碰到她的指尖，她的手温温的，你像触电似的轻轻缩了一下，耳根却悄悄发烫，只能故作镇定地说：“应该的，谢谢你昨天的伞。”`,
    image: '/images/scene_return_umbrella_morning.png',
    imageText: '清晨到店归还雨伞',
    choices: [{
      text: '试着聊聊咖啡，打开话匣子',
      next: 'scene_7e_new'
    },
    // 新增互动节点
    {
      text: '问她今早吃早餐了吗',
      next: 'scene_7f_new'
    },
    // 新增互动节点
    {
      text: '略作停顿，想多聊几句但没开口',
      next: 'scene_7g_new'
    } // 新增互动节点
    ],
    audio: 'cafe_bell_morning',
    ambient: ['coffee_grind', 'bird_chirp', 'vinyl_music_soft'],
    voice: 'voice_scene7',
    voiceText: '晨光里的重逢，指尖不经意的触碰，让空气里都多了几分甜意。'
  },
  // 新增场景7a_new：递面包还伞，自然互动
  scene_7a_new: {
    id: 'scene_7a_new',
    text: `你走进店里，把伞放在吧台，又把保温袋递过去：“路过早餐店，看到全麦面包刚出炉，想起你家的曲奇是全麦的，就买了两个，你尝尝。”苏晚愣了一下，接过保温袋，指尖碰到袋子的温度，抬头看你时，笑意里多了几分惊喜：“谢谢你呀，我今早还没来得及吃早餐，刚好。”她打开袋子，麦香飘出来，和店里的咖啡香混在一起，她掰了一小块放进嘴里，眼睛弯成了月牙：“超好吃，比我常买的那家还香。”你看着她的样子，心里的紧张瞬间消散，只觉得一切都刚刚好。`,
    image: '/images/scene_give_bread.png',
    imageText: '递全麦面包给苏晚',
    choices: [{
      text: '问她面包甜度合不合适',
      next: 'scene_8_new_1'
    },
    // 新增日常互动节点
    {
      text: '看她整理咖啡豆，想搭把手',
      next: 'scene_8_new_2'
    },
    // 新增日常互动节点
    {
      text: '说自己想点杯手冲，坐一会儿',
      next: 'scene_8_new_3'
    } // 新增日常互动节点
    ],
    audio: 'bread_share_soft',
    ambient: ['coffee_smell', 'bread_bake', 'soft_talk'],
    voice: 'voice_7a_new',
    voiceText: '一袋温热的面包，让客套的还伞，变成了自然的分享，距离又近了一步。'
  },
  // 新增场景7b_new：门口平复心跳后进店
  scene_7b_new: {
    id: 'scene_7b_new',
    text: `你在门口站了两分钟，抬手理了理衬衫的领口，又深呼吸两次，才推门走进店里。苏晚看到你，笑着招手：“进来呀，站在门口干嘛？”你走到吧台前，把伞递过去，不好意思地笑了笑：“刚在门口缓了缓，怕打扰你忙。”苏晚擦了擦手，接过伞靠在吧台边：“不忙呀，刚磨完豆子，正准备煮杯手冲，要不要尝尝？”她的语气自然又亲切，没有半分见外，让你心里的紧张慢慢化开，忍不住也笑了：“好呀，那就麻烦你了。”`,
    image: '/images/scene_calm_down_enter.png',
    imageText: '平复心跳后进店还伞',
    choices: [{
      text: '问她手冲用的是什么咖啡豆',
      next: 'scene_8_new_4'
    },
    // 新增日常互动节点
    {
      text: '聊起昨晚的雨，说伞很实用',
      next: 'scene_8_new_5'
    },
    // 新增日常互动节点
    {
      text: '看她的针织衫，夸雏菊绣得好看',
      next: 'scene_8_new_6'
    } // 新增日常互动节点
    ],
    audio: 'calm_enter_soft',
    ambient: ['cafe_bell', 'coffee_grind', 'breath_relax'],
    voice: 'voice_7b_new',
    voiceText: '小心翼翼的紧张，被她的温柔化解，这份自然的相处，比任何刻意都动人。'
  },
  // 新增场景7c_new：带着咖啡功课进店
  scene_7c_new: {
    id: 'scene_7c_new',
    text: `你走进店里，把伞递过去，顺势指了指吧台的手冲壶：“你家的手冲壶看着好专业，是用的埃塞俄比亚的豆子吗？”苏晚惊讶地挑了挑眉：“你还懂这个？没错，是耶加雪菲的豆子，果香比较浓。”你心里暗喜，假装轻松地说：“就随便了解了一点，觉得和你店里放的邓丽君的歌很配，温柔又有味道。”苏晚笑起来，眼角的梨涡陷得更深：“你还挺会形容的，那我煮一杯，让你尝尝这份‘温柔’。”`,
    image: '/images/scene_chat_coffee.png',
    imageText: '和苏晚聊咖啡种类',
    choices: [{
      text: '问她怎么分辨不同产地的豆子',
      next: 'scene_8_new_7'
    },
    // 新增日常互动节点
    {
      text: '说自己离职后想学点咖啡知识',
      next: 'scene_8_new_8'
    },
    // 新增日常互动节点
    {
      text: '夸她煮咖啡的动作很专业',
      next: 'scene_8_new_9'
    } // 新增日常互动节点
    ],
    audio: 'coffee_chat_soft',
    ambient: ['vinyl_music', 'coffee_smell', 'soft_talk'],
    voice: 'voice_7c_new',
    voiceText: '偷偷做的功课，成了拉近距离的钥匙，原来懂她的喜好，是这么幸福的事。'
  },
  // 其余新增过渡节点
  scene_6l: {
    id: 'scene_6l',
    text: `你在简历的“兴趣爱好”栏里加了“咖啡品鉴”，看着这几个字，忍不住笑了——明明昨天之前，你对咖啡的认知只有“苦”和“不苦”。改完这一笔，你觉得简历好像多了点“温度”，不再是冷冰冰的文字。你保存文档，把简历放进随身包，想着就算求职不顺，至少还能和苏晚聊几句咖啡，也算多了一点底气。`,
    choices: [{
      text: '出门还伞，顺便带份简历在身上',
      next: 'scene_7'
    },
    {
      text: '先喝杯热水，平复心情再出门',
      next: 'scene_6m'
    }],
    audio: 'resume_edit_soft',
    ambient: ['keyboard', 'silence_soft'],
    voice: 'voice_6l',
    voiceText: '给冰冷的简历加一点“温度”，只为靠近她的世界，也给自己一点新的期待。'
  },
  scene_6m: {
    id: 'scene_6m',
    text: `你下楼买了一瓶热牛奶，握在手里暖乎乎的。走到“拾光”门口，你把牛奶揣进包里，怕苏晚看到觉得唐突，又想如果她忙得没喝水，或许能递过去。站在门口，风铃的声音飘出来，夹杂着邓丽君的歌声，你深吸一口气，推开门——所有的犹豫，都在看到她笑容的那一刻，烟消云散。`,
    choices: [{
      text: '先还伞，牛奶等合适时机再递',
      next: 'scene_7'
    },
    {
      text: '把牛奶放在吧台，说“给你带的热饮”',
      next: 'scene_7a_new'
    }],
    audio: 'milk_warm_soft',
    ambient: ['street_ambient', 'cafe_bell'],
    voice: 'voice_6m',
    voiceText: '一瓶温热的牛奶，藏着说不出口的关心，只想让她忙的时候，能暖一暖手。'
  },
  scene_6n: {
    id: 'scene_6n',
    text: `你站在便利店门口，对着玻璃门练习递糖的语气：“这个柠檬糖挺好吃的，你试试？”“煮咖啡的时候含一颗，不那么苦。”“路过看到，就买了一包。”换了好几种说法，都觉得太刻意。最终你放弃练习，把糖揣进兜里，想着顺其自然就好——就算她不收，至少心意到了，也不算遗憾。`,
    choices: [{
      text: '揣着糖回家，准备明天随缘递出',
      next: 'scene_6d'
    },
    {
      text: '把糖放在伞袋里，和伞一起还过去',
      next: 'scene_7'
    }],
    audio: 'practice_talk_soft',
    ambient: ['rain', 'store_ambient'],
    voice: 'voice_6n',
    voiceText: '小心翼翼练习的语气，都是藏不住的心动，只想让这份心意，说得自然一点。'
  },
  scene_6o: {
    id: 'scene_6o',
    text: `你找了一根浅米色的小丝带，绕着伞柄系了个简单的蝴蝶结——和苏晚针织衫的颜色很像。系完后，你看着那把普通的黑伞，忽然觉得多了几分温柔。你把伞靠在床头，摸了摸蝴蝶结，心里想着：明天把伞递过去时，她会不会注意到这个小细节？就算没注意，也没关系，这是你偷偷给她的小小心意。`,
    choices: [{
      text: '躺下休息，期待明天的见面',
      next: 'scene_6e'
    },
    {
      text: '给蝴蝶结别了个小雏菊贴纸',
      next: 'scene_6i'
    }],
    audio: 'ribbon_tie_soft',
    ambient: ['fabric_rub', 'clock_tick'],
    voice: 'voice_6o',
    voiceText: '一根小小的丝带，把心意系在伞柄上，就算不说出口，也藏着温柔的期待。'
  },
  scene_6p: {
    id: 'scene_6p',
    text: `你打开备忘录，记下关于苏晚的小细节：“喜欢焦糖味的曲奇”“针织衫有小雏菊刺绣”“擦杯子时会轻轻哼歌”“笑的时候有梨涡”。写完这些，你数了数，竟有十几条，自己都忍不住笑了——原来不知不觉间，你已经记住了她这么多样子。你把备忘录加密，想着这些细节，都是属于你的“小秘密”。`,
    choices: [{
      text: '放下手机，安心睡觉',
      next: 'scene_6e'
    },
    {
      text: '补充一条“她的手冲很好喝”',
      next: 'scene_6k'
    }],
    audio: 'note_write_soft',
    ambient: ['phone_tap', 'silence_soft'],
    voice: 'voice_6p',
    voiceText: '偷偷记下的细节，是心动的证据，藏在备忘录里，也藏在心底最温柔的角落。'
  },
  scene_7d_new: {
    id: 'scene_7d_new',
    text: `你背熟了几句咖啡相关的话题，反复默念“耶加雪菲的果香”“手冲的水温控制”，直到觉得不会说错。推开门走进店里，苏晚看到你，笑着说：“等你好一会儿啦，还以为你不来了。”你愣了一下，才反应过来她竟在等你，心里一暖，所有背熟的话题都忘了，只脱口而出：“我来还伞，也想...再看看你。”`,
    choices: [{
      text: '说完脸红，低头不敢看她',
      next: 'scene_7f_new'
    },
    {
      text: '假装淡定，聊起别的话题',
      next: 'scene_7e_new'
    }],
    audio: 'memorize_talk_soft',
    ambient: ['cafe_bell', 'soft_talk'],
    voice: 'voice_7d_new',
    voiceText: '背熟的话题都忘了，脱口而出的真心话，才是最藏不住的心动。'
  },
  scene_7e_new: {
    id: 'scene_7e_new',
    text: `你聊起昨晚查的咖啡种类，苏晚听得很认真，时不时点头补充：“其实耶加雪菲的豆子，水温控制在88度最好，果香不会被烫没。”她说话时，指尖轻轻点着吧台，像在给你“划重点”。你看着她认真的样子，忍不住问：“你怎么懂这么多？”苏晚笑了：“开这家店之前，跟爷爷学了两年，他是老咖啡师了。”`,
    choices: [{
      text: '问她爷爷的故事',
      next: 'scene_8_new_10'
    },
    {
      text: '说自己想学煮咖啡',
      next: 'scene_8_new_11'
    }],
    audio: 'coffee_talk_deep_soft',
    ambient: ['vinyl_music', 'coffee_smell'],
    voice: 'voice_7e_new',
    voiceText: '聊起她的专业，她眼里的光，让你更想走进她的世界，了解她的一切。'
  },
  scene_7f_new: {
    id: 'scene_7f_new',
    text: `你问她今早吃早餐了吗，苏晚指了指吧台的空盘子：“刚吃了块曲奇，太忙了没顾上。”你心里一紧，想起兜里的柠檬糖，掏出来递过去：“那这个你拿着，忙的时候含一颗，别饿肚子。”苏晚接过糖，看了看包装，笑着说：“柠檬味的？我喜欢，谢谢你啦。”她拆开一颗放进嘴里，眉眼弯弯的，像含了一颗小星星。`,
    choices: [{
      text: '问她甜不甜',
      next: 'scene_8_new_12'
    },
    {
      text: '说“喜欢的话我下次再买”',
      next: 'scene_8_new_13'
    }],
    audio: 'candy_give_soft',
    ambient: ['candy_wrap', 'soft_talk'],
    voice: 'voice_7f_new',
    voiceText: '一颗小小的糖，让关心有了出口，她的一句“喜欢”，比任何甜都动人。'
  },
  scene_7g_new: {
    id: 'scene_7g_new',
    text: `你想多聊几句，却一时语塞，只能看着她整理咖啡豆。苏晚察觉到你的局促，笑着打破沉默：“是不是找工作遇到烦心事了？看你昨天心情就不太好。”你愣了一下，没想到她竟注意到了你的情绪。犹豫了几秒，你点了点头——在她的温柔面前，你不想假装坚强。`,
    choices: [{
      text: '简单说几句离职的事',
      next: 'scene_8_new_14'
    },
    {
      text: '说“没事，就是有点迷茫”',
      next: 'scene_8_new_15'
    }],
    audio: 'silence_talk_soft',
    ambient: ['coffee_grind', 'breath_soft'],
    voice: 'voice_7g_new',
    voiceText: '不用多说，她总能察觉到你的情绪，这份懂得，比千言万语都珍贵。'
  },
  // 所有scene_8_new系列节点均为日常互动/情绪倾诉导向，无结局，仅为后续扩写铺垫
  scene_8_new_1: {
    id: 'scene_8_new_1',
    text: `你问苏晚面包甜度合不合适，她又掰了一小块尝了尝，点头说：“刚好，不甜不腻，配黑咖啡绝了。”她转身给你倒了一杯温水，推到你面前：“先喝点水，我煮杯手冲，配你的面包试试。”你看着她忙碌的背影，心里暖暖的——原来被人记挂的感觉，这么好。`,
    choices: [{
      text: '看着她煮咖啡，不说话',
      next: 'scene_9_new'
    },
    {
      text: '和她聊起早餐店的老板',
      next: 'scene_9_new_1'
    }],
    audio: 'bread_sweet_soft',
    ambient: ['coffee_smell', 'soft_talk'],
    voice: 'voice_8n1',
    voiceText: '一句简单的“刚好”，让所有的用心都有了回应，温柔的相处，不过如此。'
  },
  scene_8_new_2: {
    id: 'scene_8_new_2',
    text: `你看着苏晚整理咖啡豆，主动说：“我来帮你吧，反正我没事。”苏晚愣了一下，随即把一袋豆子递给你：“那麻烦你帮我倒到密封罐里，小心别洒了。”你接过袋子，动作有点笨拙，洒了几颗在吧台上，苏晚笑着蹲下来捡：“没关系，我第一次弄的时候，洒了半袋呢。”两人蹲在吧台前捡豆子，距离近得能闻到她身上的咖啡香，空气里都是甜甜的味道。`,
    choices: [{
      text: '和她聊起自己笨拙的日常',
      next: 'scene_9_new'
    },
    {
      text: '捡完豆子，帮她擦吧台',
      next: 'scene_9_new_1'
    }],
    audio: 'help_busy_soft',
    ambient: ['bean_rub', 'soft_laugh'],
    voice: 'voice_8n2',
    voiceText: '笨拙的帮忙，却拉近了彼此的距离，细碎的日常，最是温柔。'
  },
  scene_8_new_3: {
    id: 'scene_8_new_3',
    text: `你说想点杯手冲坐一会儿，苏晚笑着说：“不用点，我刚煮的，专门给你留了一杯。”她把一杯手冲推到你面前，杯壁还带着温度，果香扑面而来。你抿了一口，果然和她描述的一样，温柔又有层次。苏晚靠在吧台上，看着你：“怎么样？比你喝的速溶咖啡好喝吧？”`,
    choices: [{
      text: '点头说“比所有咖啡都好喝”',
      next: 'scene_9_new'
    },
    {
      text: '问她能不能教你煮',
      next: 'scene_9_new_1'
    }],
    audio: 'handbrew_taste_soft',
    ambient: ['coffee_smell', 'vinyl_music'],
    voice: 'voice_8n3',
    voiceText: '一杯特意留的手冲，藏着说不出口的心意，喝进嘴里，甜在心里。'
  },
  scene_8_new_4: {
    id: 'scene_8_new_4',
    text: `你问苏晚手冲用的是什么咖啡豆，她从吧台拿出一小袋豆子给你看：“耶加雪菲的红樱桃品种，果香特别浓，适合早上喝，不腻。”她把豆子凑到你面前，让你闻香味，指尖不经意碰到你的手，两人都愣了一下，随即都笑了，气氛里多了几分暧昧的甜。`,
    choices: [{
      text: '闻着豆香，夸味道很好',
      next: 'scene_9_new'
    },
    {
      text: '问她哪里能买到这种豆子',
      next: 'scene_9_new_1'
    }],
    audio: 'bean_smell_soft',
    ambient: ['coffee_smell', 'soft_talk'],
    voice: 'voice_8n4',
    voiceText: '指尖不经意的触碰，让空气里的甜，又浓了几分。'
  },
  scene_8_new_5: {
    id: 'scene_8_new_5',
    text: `你聊起昨晚的雨，说伞很实用，苏晚笑着说：“那把伞是我爷爷的，用了好多年，质量特别好。”她指了指伞柄上的小划痕：“这是我小时候不小心划的，爷爷一直没舍得换。”你看着那个划痕，忽然觉得这把伞多了几分故事，也多了几分和她相关的“羁绊”。`,
    choices: [{
      text: '问她爷爷的趣事',
      next: 'scene_9_new'
    },
    {
      text: '说“这把伞有温度”',
      next: 'scene_9_new_1'
    }],
    audio: 'umbrella_story_soft',
    ambient: ['soft_talk', 'vinyl_music'],
    voice: 'voice_8n5',
    voiceText: '一把旧伞，藏着她的故事，也成了你们之间，温柔的羁绊。'
  },
  scene_8_new_6: {
    id: 'scene_8_new_6',
    text: `你夸她针织衫上的雏菊绣得好看，苏晚低头看了看，笑着说：“这是我自己绣的，闲着没事的时候，就喜欢绣点小东西。”她拉起袖口，给你看手腕上的小月亮刺绣：“还有这个，都是瞎绣的。”你看着那些小巧的刺绣，觉得她的温柔，都藏在这些小细节里。`,
    choices: [{
      text: '夸她手巧',
      next: 'scene_9_new'
    },
    {
      text: '说“我也喜欢雏菊”',
      next: 'scene_9_new_1'
    }],
    audio: 'embroidery_praise_soft',
    ambient: ['soft_talk', 'silence_soft'],
    voice: 'voice_8n6',
    voiceText: '发现她的小细节，夸出她的小骄傲，这份用心的关注，让她笑得更甜。'
  },
  scene_8_new_7: {
    id: 'scene_8_new_7',
    text: `你问苏晚怎么分辨不同产地的豆子，她从吧台拿出三袋不同的豆子，分别给你闻：“埃塞俄比亚的豆子有果香，哥伦比亚的有焦糖香，巴西的偏苦。”她耐心地讲解，手指划过袋子上的产地标签，动作温柔又专业。你认真听着，觉得这比任何求职课都有意思——因为身边有她。`,
    choices: [{
      text: '记下来，说“回去慢慢记”',
      next: 'scene_9_new'
    },
    {
      text: '让她写在纸上，方便你看',
      next: 'scene_9_new_1'
    }],
    audio: 'bean_distinguish_soft',
    ambient: ['coffee_smell', 'soft_talk'],
    voice: 'voice_8n7',
    voiceText: '她耐心的讲解，让你觉得就算学不会咖啡，能听她说话，也是一种幸福。'
  },
  scene_8_new_8: {
    id: 'scene_8_new_8',
    text: `你说自己离职后想学点咖啡知识，苏晚眼睛一亮：“那太好了！我正缺个帮手，你要是不嫌弃，每天来店里帮帮忙，我教你煮咖啡，怎么样？”你愣了一下，不敢相信自己的耳朵——这不仅是学咖啡，更是能每天见到她。你用力点头：“我愿意！”`,
    choices: [{
      text: '问她每天几点来合适',
      next: 'scene_9_new'
    },
    {
      text: '说“我现在就可以帮忙”',
      next: 'scene_9_new_1'
    }],
    audio: 'coffee_learn_soft',
    ambient: ['soft_laugh', 'coffee_smell'],
    voice: 'voice_8n8',
    voiceText: '一句“我教你”，成了新的羁绊，离职的迷茫，都被这份惊喜冲散了。'
  },
  scene_8_new_9: {
    id: 'scene_8_new_9',
    text: `你夸苏晚煮咖啡的动作很专业，她不好意思地笑了：“练了好多年，才有现在的样子。”她拿起手冲壶，给你演示：“你看，水流要稳，像这样慢慢绕圈。”她的手抬起时，袖口滑落一点，露出手腕上的小月亮刺绣，和她的温柔一样，藏在细节里。`,
    choices: [{
      text: '认真看她演示，不打扰',
      next: 'scene_9_new'
    },
    {
      text: '问她能不能让你试试',
      next: 'scene_9_new_1'
    }],
    audio: 'coffee_make_praise_soft',
    ambient: ['water_pour', 'coffee_smell'],
    voice: 'voice_8n9',
    voiceText: '她认真的样子，是最动人的风景，只想就这样，一直看着她。'
  },
  scene_8_new_10: {
    id: 'scene_8_new_10',
    text: `你问她爷爷的故事，苏晚靠在吧台上，眼神温柔起来：“爷爷年轻的时候在上海的老咖啡馆做学徒，后来回了老家，就把手艺教给了我。他总说，咖啡是暖的，要煮给懂的人喝。”你看着她的眼睛，觉得她说的“懂的人”，或许也包括你。`,
    choices: [{
      text: '问她爷爷现在还煮咖啡吗',
      next: 'scene_9_new'
    },
    {
      text: '说“我想尝尝爷爷煮的味道”',
      next: 'scene_9_new_1'
    }],
    audio: 'grandpa_story_soft',
    ambient: ['vinyl_music', 'soft_talk'],
    voice: 'voice_8n10',
    voiceText: '她的故事里，藏着温柔的传承，也让你更想走进她的世界，了解她的一切。'
  },
  scene_8_new_11: {
    id: 'scene_8_new_11',
    text: `你说自己想学煮咖啡，苏晚笑着说：“那从最简单的美式开始吧，今天教你磨豆子。”她把磨豆机递给你，手把手教你调整粗细：“手冲的豆子要磨得细一点，像盐粒一样。”她的手覆在你的手上，温度透过皮肤传过来，你只觉得心跳快得要跳出胸腔，磨豆子的动作都僵了。`,
    choices: [{
      text: '紧张得磨错了粗细',
      next: 'scene_9_new'
    },
    {
      text: '努力平复心跳，认真学习',
      next: 'scene_9_new_1'
    }],
    audio: 'coffee_teach_soft',
    ambient: ['grind_machine', 'heartbeat_fast'],
    voice: 'voice_8n11',
    voiceText: '手把手的教学，让心动藏不住，就算磨错了豆子，也是甜甜的失误。'
  },
  scene_8_new_12: {
    id: 'scene_8_new_12',
    text: `你问苏晚糖甜不甜，她含着糖，眯着眼睛笑：“甜，不过没有你买的面包甜。”她的语气带着一点点调皮，让你愣了一下，随即也笑了——原来她也会说这样的“悄悄话”。你看着她，觉得柠檬糖的酸味，都被这份甜，冲得一干二净。`,
    choices: [{
      text: '笑着说“那我下次多买几包”',
      next: 'scene_9_new'
    },
    {
      text: '说“你喜欢就好”',
      next: 'scene_9_new_1'
    }],
    audio: 'candy_sweet_soft',
    ambient: ['soft_laugh', 'candy_wrap'],
    voice: 'voice_8n12',
    voiceText: '一句调皮的回应，让空气里的甜，又多了几分，原来双向的心动，这么美好。'
  },
  scene_8_new_13: {
    id: 'scene_8_new_13',
    text: `你说“喜欢的话我下次再买”，苏晚摆摆手：“不用啦，总让你破费不好。”她转身从吧台拿了一罐曲奇：“这个给你，我自己烤的，算是回礼。”你接过曲奇罐，罐子还是温的，像她的心意一样，暖乎乎的。`,
    choices: [{
      text: '说“那我下次带别的口味的糖”',
      next: 'scene_9_new'
    },
    {
      text: '打开罐子，尝一块曲奇',
      next: 'scene_9_new_1'
    }],
    audio: 'cookie_gift_soft',
    ambient: ['cookie_smell', 'soft_talk'],
    voice: 'voice_8n13',
    voiceText: '一罐温热的曲奇，是她的回礼，也是双向的关心，温柔的互动，不过如此。'
  },
  scene_8_new_14: {
    id: 'scene_8_new_14',
    text: `你简单说几句离职的事，没有抱怨，只是说“公司裁员，刚好也想换个方向”。苏晚没有安慰你，只是说：“换方向挺好的，我以前做会计，后来还是辞了职开了这家店，做自己喜欢的事，才不算辜负自己。”她的话像一道光，照进你迷茫的心底。`,
    choices: [{
      text: '问她做会计的经历',
      next: 'scene_9_new'
    },
    {
      text: '说“我也想做自己喜欢的事”',
      next: 'scene_9_new_1'
    }],
    audio: 'career_talk_soft',
    ambient: ['soft_talk', 'vinyl_music'],
    voice: 'voice_8n14',
    voiceText: '她的经历，给了你新的勇气，原来做自己喜欢的事，永远都不晚。'
  },
  scene_8_new_15: {
    id: 'scene_8_new_15',
    text: `你说“没事，就是有点迷茫”，苏晚递给你一杯热美式：“迷茫就对了，说明你还在找方向。我开这家店之前，迷茫了半年，每天都在想，要不要放弃稳定的工作。”她靠在吧台上，和你聊起自己的迷茫，没有一点架子，像和朋友聊天一样。`,
    choices: [{
      text: '问她怎么走出迷茫的',
      next: 'scene_9_new'
    },
    {
      text: '说“和你聊天，我不迷茫了”',
      next: 'scene_9_new_1'
    }],
    audio: 'confusion_talk_soft',
    ambient: ['soft_talk', 'coffee_smell'],
    voice: 'voice_8n15',
    voiceText: '和她聊天的瞬间，所有的迷茫都淡了，原来有人懂，就是最好的解药。'
  },
  // 新增scene_9_new/9_new_1为核心过渡节点
  scene_9_new: {
    id: 'scene_9_new',
    text: `你和苏晚聊着细碎的日常，从咖啡聊到早餐，从雨景聊到刺绣，时间过得飞快。门口的风铃响了，有客人进来，苏晚抱歉地朝你笑了笑：“我先去忙啦，你随便坐，想喝什么自己倒。”你点点头，看着她忙碌的背影，心里没有一丝不耐烦——能这样看着她，就已经足够。`,
    choices: [{
      text: '坐在窗边，看她忙碌的样子',
      next: 'scene_10_new'
    },
    {
      text: '帮她收拾吧台，搭把手',
      next: 'scene_10_new_1'
    }],
    audio: 'daily_chat_soft',
    ambient: ['cafe_ambient', 'soft_talk'],
    voice: 'voice_9_new',
    voiceText: '细碎的日常聊天，让时间变得温柔，能陪着她，就是最好的时光。'
  },
  scene_9_new_1: {
    id: 'scene_9_new_1',
    text: `你主动帮苏晚招待客人，虽然笨手笨脚，点单时还记错了口味，但苏晚只是笑着纠正，没有一点嫌弃。忙完一波客人，她递给你一杯冰美式：“辛苦啦，奖励你的。”你接过杯子，和她靠在吧台边，看着窗外的阳光，觉得这样的日子，就算没有工作，也格外有意义。`,
    choices: [{
      text: '问她下午忙不忙，想多待一会儿',
      next: 'scene_10_new'
    },
    {
      text: '说“我去买瓶饮料，给你也带一瓶”',
      next: 'scene_10_new_1'
    }],
    audio: 'help_serve_soft',
    ambient: ['cafe_ambient', 'soft_laugh'],
    voice: 'voice_9_new_1',
    voiceText: '笨手笨脚的帮忙，却让相处更自然，这份烟火气的温柔，最是动人。'
  },
  scene_10_new: {
    id: 'scene_10_new',
    text: `你坐在窗边，看着苏晚招待客人，她应对自如，笑着和熟客打招呼，偶尔回头朝你笑一下，像在说“等我忙完”。你拿出手机，没有看求职信息，而是点开相机，偷偷拍了一张她忙碌的样子——阳光落在她身上，温柔得像一幅画。你想着，就算求职不顺，至少还有这个可以安心坐着的地方，有这个可以惦记的人。`,
    choices: [{
      text: '把照片存进加密相册',
      next: 'scene_11_new'
    },
    {
      text: '等她忙完，说“我帮你看店，你歇会儿”',
      next: 'scene_11_new_1'
    }],
    audio: 'watch_busy_soft',
    ambient: ['cafe_ambient', 'camera_click'],
    voice: 'voice_10_new',
    voiceText: '偷偷拍下的瞬间，藏着满心的欢喜，只想把她的温柔，永远留在镜头里。'
  },
  scene_10_new_1: {
    id: 'scene_10_new_1',
    text: `你去楼下买了两瓶冰镇的柠檬茶，一瓶递给苏晚：“忙了这么久，喝点凉的解解暑。”苏晚接过茶，拧开喝了一口，满足地叹了口气：“太舒服了，谢谢你。”她靠在吧台边，和你聊起店里的熟客，说张阿姨每天都来喝拿铁，说学生放学都会来买曲奇。你认真听着，觉得自己好像也成了“拾光”的一部分。`,
    choices: [{
      text: '问她“我也算你的熟客吗”',
      next: 'scene_11_new'
    },
    {
      text: '说“以后我每天都来帮忙”',
      next: 'scene_11_new_1'
    }],
    audio: 'lemon_tea_soft',
    ambient: ['soft_talk', 'cafe_ambient'],
    voice: 'voice_10_new_1',
    voiceText: '一瓶冰镇柠檬茶，让她卸下疲惫，也让你，慢慢融入她的世界。'
  },
  // scene_11_new/11_new_1为最终过渡节点
  scene_11_new: {
    id: 'scene_11_new',
    text: `你把照片存进加密相册，抬头时刚好对上苏晚的目光——她忙完了，正靠在吧台边看着你，眼里带着浅浅的笑意。“在干嘛呢？”她问，语气里带着一点点好奇。你收起手机，笑着说：“没什么，就是觉得今天的阳光很好。”她顺着你的目光看向窗外，阳光落在她的侧脸，你在心里默念：不是阳光好，是你很好。`,
    choices: [{
      text: '和她聊起窗外的街景',
      next: 'to_be_continued_1'
    },
    {
      text: '说“我该走了，晚点再来”',
      next: 'to_be_continued_2'
    }],
    audio: 'photo_hide_soft',
    ambient: ['soft_talk', 'sunlight_ambient'],
    voice: 'voice_11_new',
    voiceText: '藏在相册里的温柔，藏在心底的告白，都留到以后，慢慢说。'
  },
  scene_11_new_1: {
    id: 'scene_11_new_1',
    text: `你说“以后我每天都来帮忙”，苏晚眼睛一亮，随即又有点不好意思：“会不会太麻烦你了？你还要找工作呢。”你摇摇头：“找工作不急，能帮你忙，我也开心。”她笑着点头，从吧台拿了一本咖啡笔记递给你：“这个给你，里面是我记的煮咖啡的技巧，你先看看。”你接过笔记，封面是手绘的小雏菊，和她的刺绣一样，温柔又可爱。`,
    choices: [
      { text: '接过笔记，认真翻看', next: 'scene_12_new' },
      { text: '说“我们现在就试试笔记里的方法”', next: 'scene_13_new' }
    ],
    audio: 'help_promise_soft',
    ambient: ['book_page', 'soft_talk'],
    voice: 'voice_11_new_1',
    voiceText: '一句“每天都来”，成了新的约定，这份温柔的陪伴，才刚刚开始。'
  },

  // 新增scene_12_new：翻看咖啡笔记，发现手写备注（细节化互动）
  scene_12_new: {
    id: 'scene_12_new',
    text: `你坐在窗边的木椅上，翻开咖啡笔记，纸页带着淡淡的咖啡香，是苏晚常用的焦糖味香薰的味道。笔记里的字迹娟秀，除了煮咖啡的步骤，还有很多手写的小备注：“耶加雪菲豆子磨太细会苦，像失恋的味道”“打奶泡要慢，急了会出大泡，像没睡醒的云朵”“张阿姨的拿铁要少糖，她有糖尿病，偷偷记的”。你翻到一页夹着干雏菊的纸，上面写着：“煮咖啡和待人一样，要慢一点，暖一点。”抬头看苏晚，她正忙着给客人装曲奇，阳光落在她的发梢，你忽然懂了笔记里的温柔，都是她的样子。`,
    image: '/images/scene_read_coffee_notebook.png',
    imageText: '翻看苏晚的咖啡笔记，发现温柔备注',
    choices: [
      { text: '把干雏菊小心夹回页里，继续翻看', next: 'scene_12a_new' },
      { text: '走到吧台，问她“失恋的咖啡是什么味”', next: 'scene_12b_new' },
      { text: '记下“少糖拿铁”，准备帮她招待张阿姨', next: 'scene_12c_new' }
    ],
    audio: 'notebook_read_soft',
    ambient: ['paper_turn', 'cafe_ambient', 'soft_music'],
    voice: 'voice_12_new',
    voiceText: '笔记里的小字条，藏着她的温柔与细心，也让你更懂她的世界。'
  },

  // 新增scene_12a_new：翻到爷爷的咖啡配方，好奇追问
  scene_12a_new: {
    id: 'scene_12a_new',
    text: `你小心把干雏菊夹回纸页，继续往后翻，看到一页用泛黄的牛皮纸贴的配方，字迹比其他页更苍劲，标注着“爷爷的手冲配方——1998年记”。配方旁边有苏晚的小字：“爷爷说这是他给奶奶煮的第一杯咖啡的配方，甜里带点微酸，像初见的心动。”你指尖抚过泛黄的纸边，心里软软的，抬头时苏晚刚好走过来，递了一杯温水：“看入迷啦？这是爷爷最宝贝的配方，我都舍不得用。”`,
    choices: [
      { text: '问她“奶奶喜欢这杯咖啡吗”', next: 'scene_14_new' },
      { text: '说“我们改天试试这个配方吧”', next: 'scene_15_new' },
      { text: '把笔记抱在怀里，说“我会好好保管的”', next: 'scene_12b_new' }
    ],
    audio: 'grandpa_recipe_soft',
    ambient: ['paper_rub', 'soft_talk', 'coffee_smell'],
    voice: 'voice_12a_new',
    voiceText: '一页泛黄的配方，藏着老一辈的温柔，也让你们的话题，多了温暖的底色。'
  },

  // 新增scene_12b_new：聊“失恋的咖啡”，苏晚分享小趣事
  scene_12b_new: {
    id: 'scene_12b_new',
    text: `你走到吧台，指着笔记里“失恋的咖啡”的备注，笑着问：“失恋的咖啡是什么味？我倒想尝尝。”苏晚正在擦杯子，闻言噗嗤笑出声，水珠溅到围裙上：“就是我刚学煮咖啡时，磨豆子磨太细，煮出来苦得掉眼泪，那天刚好和前男友分手，就随手写了这句。”她语气轻松，没有半分难过，反而歪头看你：“要不要试试？让你尝尝‘失恋的味道’。”`,
    choices: [
      { text: '笑着说“还是算了，我怕苦”', next: 'scene_13_new' },
      { text: '说“试试吧，正好体验一下”', next: 'scene_13a_new' },
      { text: '问她“现在煮的咖啡，是心动的味道吗”', next: 'scene_14_new' }
    ],
    audio: 'funny_talk_soft',
    ambient: ['cup_rub', 'soft_laugh', 'vinyl_music'],
    voice: 'voice_12b_new',
    voiceText: '轻松聊起过往的小趣事，没有尴尬，只有自然的亲近，距离又近了一步。'
  },

  // 新增scene_12c_new：记备注招待张阿姨，收获熟客好感
  scene_12c_new: {
    id: 'scene_12c_new',
    text: `你把“张阿姨的拿铁要少糖”记在手机备忘录里，刚存好，门口的风铃就响了——头发花白的张阿姨拎着菜篮子走进来，笑着喊：“小晚，来杯拿铁！”你抢先一步走到吧台前，对苏晚说：“张阿姨的拿铁少糖，我来帮忙做吧？”苏晚愣了一下，随即笑着点头。你照着笔记里的步骤磨豆、煮浓缩，虽然动作生涩，但少糖的细节没忘。张阿姨接过拿铁，喝了一口，朝你竖大拇指：“小伙子手挺巧，比小晚第一次做的还好喝！”苏晚在一旁笑着撇嘴：“张阿姨偏心。”`,
    image: '/images/scene_serve_aunt_zhang.png',
    imageText: '帮苏晚招待张阿姨，记对少糖细节',
    choices: [
      { text: '和张阿姨聊几句家常', next: 'scene_14_new' },
      { text: '问苏晚“我做得还行吗”', next: 'scene_13_new' },
      { text: '帮张阿姨把拿铁装保温袋', next: 'scene_15_new' }
    ],
    audio: 'serve_customer_soft',
    ambient: ['cafe_ambient', 'soft_talk', 'coffee_pour'],
    voice: 'voice_12c_new',
    voiceText: '记住她的小备注，帮她招待熟客，这份用心，让相处多了烟火气的温柔。'
  },

  // 新增scene_13_new：立刻尝试咖啡笔记，笨手笨脚的互动
  scene_13_new: {
    id: 'scene_13_new',
    text: `你拉着苏晚走到吧台，指着笔记里的焦糖玛奇朵配方：“我们现在就试试这个！”苏晚无奈又好笑，挽起袖子：“行，不过你得听我指挥，不然又煮出‘失恋的咖啡’。”你负责打奶泡，按照笔记里写的“慢一点，绕圈打”，结果手一抖，奶泡溅了一脸，苏晚笑得直不起腰，拿纸巾帮你擦脸：“你看你，急什么？”她的指尖擦过你的脸颊，温温的，你愣在原地，连奶泡机还在转都忘了，直到她拍了拍你的胳膊：“傻啦？奶泡要糊了。”`,
    image: '/images/scene_make_coffee_mess.png',
    imageText: '打奶泡溅了一脸，苏晚温柔擦拭',
    choices: [
      { text: '手忙脚乱关奶泡机，不好意思笑', next: 'scene_13a_new' },
      { text: '抓住她擦脸的手，轻声说“你擦得更痒”', next: 'scene_14_new' },
      { text: '说“重来一次，这次肯定行”', next: 'scene_13b_new' }
    ],
    audio: 'milk_foam_mess_soft',
    ambient: ['milk_foam_machine', 'soft_laugh', 'tissue_rub'],
    voice: 'voice_13_new',
    voiceText: '笨手笨脚的失误，反而让互动更亲昵，指尖的触碰，藏着藏不住的心动。'
  },

  // 新增scene_13a_new：尝试煮“失恋咖啡”，苦涩中藏甜
  scene_13a_new: {
    id: 'scene_13a_new',
    text: `你关了奶泡机，不好意思地挠头笑，苏晚却把磨豆机调到最细：“既然你好奇，那就煮杯‘失恋咖啡’尝尝。”她磨好豆子，放进手冲壶，热水浇下去的瞬间，一股浓郁的苦味飘出来。你尝了一口，眉头皱成一团：“也太苦了吧！”苏晚笑着往你杯子里加了一勺焦糖：“现在呢？失恋的尽头，总会有点甜的。”你再尝，苦里带着焦糖的甜，像极了此刻的心情——找工作的苦，遇上她的甜，刚好中和。`,
    choices: [
      { text: '说“这甜，是你给的才好吃”', next: 'scene_14_new' },
      { text: '把杯子推给她“你也尝尝”', next: 'scene_15_new' },
      { text: '记下“加焦糖”的备注，补在笔记里', next: 'scene_13b_new' }
    ],
    audio: 'bitter_coffee_soft',
    ambient: ['coffee_pour', 'caramel_spoon', 'soft_talk'],
    voice: 'voice_13a_new',
    voiceText: '一杯苦涩的咖啡，加了她给的糖，就成了独一份的甜，心动都融在里面。'
  },

  // 新增scene_13b_new：第二次尝试，做出像样的玛奇朵
  scene_13b_new: {
    id: 'scene_13b_new',
    text: `你重新打奶泡，这次放慢速度，按照苏晚说的“手腕轻晃，绕圈打”，奶泡终于变得绵密，像笔记里写的“没睡醒的云朵”。苏晚帮你煮好浓缩咖啡，你小心地把奶泡倒在上面，还学着笔记里画的样子，用焦糖酱画了个歪歪扭扭的小雏菊。苏晚看到，眼睛弯成月牙：“虽然丑，但比我第一次画的好看多了。”你端起杯子递给她：“尝尝我的处女作。”她抿了一口，点头说：“甜得刚好，不腻，有进步。”`,
    image: '/images/scene_make_daisy_coffee.png',
    imageText: '做出带歪扭小雏菊的焦糖玛奇朵',
    choices: [
      { text: '用手机拍下这杯咖啡留念', next: 'scene_15_new' },
      { text: '问她“能贴在笔记里吗”', next: 'scene_14_new' },
      { text: '喊张阿姨“尝尝我的手艺”', next: 'scene_16_new' }
    ],
    audio: 'coffee_success_soft',
    ambient: ['milk_foam', 'caramel_drizzle', 'soft_laugh'],
    voice: 'voice_13b_new',
    voiceText: '笨拙的进步，被她温柔肯定，一杯玛奇朵，甜了味蕾，也甜了心底。'
  },

  // 新增scene_14_new：聊奶奶和爷爷的故事，更懂苏晚的温柔
  scene_14_new: {
    id: 'scene_14_new',
    text: `你问苏晚“奶奶喜欢那杯咖啡吗”，她靠在吧台边，望着窗外的梧桐树，语气温柔：“奶奶说，那杯咖啡酸得像她第一次见爷爷时的紧张，甜得像后来的几十年。”她从抽屉里拿出一张老照片，是年轻的爷爷和奶奶，奶奶手里端着咖啡杯，笑得眉眼弯弯。“爷爷走后，奶奶就再也没喝过手冲，说没人煮出那个味道了。”苏晚摸着照片，眼里有怀念，但没有难过，“所以我开这家店，也是想把这份甜，留给更多人。”`,
    image: '/images/scene_grandma_photo.png',
    imageText: '苏晚拿出爷爷奶奶的老照片分享故事',
    choices: [
      { text: '说“以后我陪你煮这个配方”', next: 'scene_16_new' },
      { text: '问她“奶奶现在还来店里吗”', next: 'scene_15_new' },
      { text: '把照片轻轻擦干净，还给她', next: 'scene_17_new' }
    ],
    audio: 'old_story_soft',
    ambient: ['photo_rub', 'soft_talk', 'vinyl_music_slow'],
    voice: 'voice_14_new',
    voiceText: '听她讲爷爷奶奶的故事，懂了她的温柔来自传承，也更想守护这份温柔。'
  },

  // 新增scene_15_new：约定周末逛咖啡市集，留足期待
  scene_15_new: {
    id: 'scene_15_new',
    text: `你把杯子推给苏晚，她尝了一口“失恋咖啡”，皱着眉头又笑了：“果然还是要加糖才好喝。”她放下杯子，忽然想起什么：“对了，周末城西有咖啡市集，有好多小众咖啡豆，我本来想一个人去，你要不要一起？就当...谢谢你每天来帮忙。”你心里一喜，差点碰倒旁边的奶缸：“我去！我周末没事，随时都可以。”苏晚笑着拿出手机：“那加个微信吧，我把时间发你，顺便把咖啡笔记的电子版也发你，方便你看。”`,
    choices: [
      { text: '立刻加微信，备注“咖啡学徒”', next: 'scene_17_new' },
      { text: '说“我请你喝市集的咖啡吧”', next: 'scene_16_new' },
      { text: '问她“需要提前做什么功课吗”', next: 'scene_18_new' }
    ],
    audio: 'market_invite_soft',
    ambient: ['phone_tap', 'soft_talk', 'coffee_smell'],
    voice: 'voice_15_new',
    voiceText: '一句周末的邀约，加了微信的心动，新的期待，让日子都变得甜滋滋的。'
  },

  // 新增scene_16_new：招待熟客，聊起求职的小进展（非结局铺垫）
  scene_16_new: {
    id: 'scene_16_new',
    text: `你喊张阿姨尝尝你的玛奇朵，张阿姨喝了一口，连连称赞：“小伙子有天赋，不如留在小晚店里帮忙吧，比找那些破工作强！”苏晚连忙摆手：“张阿姨别乱开玩笑，他还要找工作呢。”你笑着说：“没事，找工作的事有进展了，昨天投了一家文创公司，今天收到了面试邀请，下周一去试试。”苏晚眼睛一亮：“真的吗？太好了！那面试前我给你煮杯‘好运咖啡’，保证一次过。”`,
    choices: [
      { text: '说“要喝你煮的，才有用”', next: 'scene_18_new' },
      { text: '问她“好运咖啡是什么配方”', next: 'scene_17_new' },
      { text: '说“面试完再来帮你看店”', next: 'scene_19_new' }
    ],
    audio: 'job_progress_soft',
    ambient: ['cafe_ambient', 'soft_talk', 'congrats_soft'],
    voice: 'voice_16_new',
    voiceText: '求职有了小进展，她的一句祝福，成了最好的鼓励，温柔的陪伴，也给了你底气。'
  },

  // 新增scene_17_new：加微信后，发现她的朋友圈（细节铺垫）
  scene_17_new: {
    id: 'scene_17_new',
    text: `你加了苏晚的微信，备注改成“咖啡学徒”，她的朋友圈没有设置权限，最新一条是昨天发的：“拾光的雨，和刚烤好的曲奇一样甜。”配着咖啡馆雨天的照片，还有那把你借过的伞。往前翻，有她绣雏菊的照片、煮咖啡的视频、和爷爷奶奶的合照，没有矫情的文案，都是细碎的美好。苏晚见你在看她的朋友圈，有点不好意思：“都是随手拍的，不好看。”你笑着说：“很好看，都是温柔的样子。”`,
    image: '/images/scene_look_wechat_moments.png',
    imageText: '加微信后翻看苏晚的朋友圈',
    choices: [
      { text: '给她的曲奇照片点个赞', next: 'scene_19_new' },
      { text: '保存她绣雏菊的照片', next: 'scene_18_new' },
      { text: '说“我也发个朋友圈，夸夸我的咖啡老师”', next: 'scene_20_new' }
    ],
    audio: 'wechat_moments_soft',
    ambient: ['phone_tap', 'soft_talk', 'silence_soft'],
    voice: 'voice_17_new',
    voiceText: '翻看她的朋友圈，像走进她的日常，细碎的美好，让心动又多了几分。'
  },

  // 新增scene_18_new：准备咖啡市集功课，发现共同喜好
  scene_18_new: {
    id: 'scene_18_new',
    text: `你问苏晚要不要提前做功课，她从书架上拿了一本《小众咖啡豆图鉴》递给你：“不用特意做，随便看看就好，我就是想去逛逛，买点喜欢的豆子。”你翻开书，看到里面夹着一张便签，写着“喜欢哥伦比亚的焦糖豆，和邓丽君的歌最配”。你抬头说：“我也喜欢邓丽君的歌，昨天还循环了一下午《甜蜜蜜》。”苏晚惊讶地说：“真的？我店里的歌单都是她的，我还以为年轻人都不喜欢了。”`,
    choices: [
      { text: '和她聊喜欢的邓丽君的歌', next: 'scene_20_new' },
      { text: '记下焦糖豆的名字，准备市集买', next: 'scene_19_new' },
      { text: '说“市集上我们找个能听歌的摊位”', next: 'scene_21_new' }
    ],
    audio: 'common_hobby_soft',
    ambient: ['book_page', 'soft_talk', 'denglijun_music'],
    voice: 'voice_18_new',
    voiceText: '发现共同的喜好，像找到藏在心底的小默契，原来你们的契合，不止于咖啡。'
  },

  // 新增scene_19_new：打烊后一起整理店铺，细碎的温柔
  scene_19_new: {
    id: 'scene_19_new',
    text: `客人都走光了，你和苏晚一起整理店铺，你擦桌子，她洗杯子，阳光从西边照进来，把两个人的影子拉得很长。她洗杯子时哼着《甜蜜蜜》，你跟着轻轻唱，空气里都是咖啡香和淡淡的焦糖味。整理到吧台时，你看到她的咖啡笔记落在角落，便捡起来放好，还在扉页夹了一朵刚摘的小雏菊。苏晚看到，低头笑了：“你怎么也学我夹花？”你挠头说：“觉得和笔记很配。”`,
    image: '/images/scene_clean_shop_together.png',
    imageText: '打烊后和苏晚一起整理店铺，夹雏菊在笔记里',
    choices: [
      { text: '帮她锁门，说“我送你回家吧”', next: 'scene_21_new' },
      { text: '约她明天早上一起吃早餐', next: 'scene_20_new' },
      { text: '说“我先回去看面试资料了”', next: 'scene_22_new' }
    ],
    audio: 'clean_shop_soft',
    ambient: ['cup_wash', 'table_rub', 'soft_sing'],
    voice: 'voice_19_new',
    voiceText: '打烊后的细碎时光，一起整理，一起哼歌，温柔都藏在这些小事里。'
  },

  // 新增scene_20_new：约定早餐，聊起童年的咖啡记忆
  scene_20_new: {
    id: 'scene_20_new',
    text: `你约苏晚明天早上一起吃早餐，她爽快答应：“好啊，我知道巷口有家豆浆店，油条超脆，我请你！”收拾完最后一张桌子，你们坐在窗边，聊起喜欢的邓丽君的歌，从《甜蜜蜜》聊到《我只在乎你》，又聊到小时候喝的咖啡。你说：“小时候我妈总给我冲速溶咖啡，甜得齁人，那时候觉得咖啡就是这个味。”苏晚笑着说：“我也是！爷爷第一次给我煮手冲，我还哭了，说没有糖不好喝。”`,
    choices: [
      { text: '说“明天早餐我请，别和我抢”', next: 'scene_22_new' },
      { text: '聊起面试的岗位，有点紧张', next: 'scene_21_new' },
      { text: '说“以后我煮咖啡给你喝”', next: 'scene_23_new' }
    ],
    audio: 'childhood_talk_soft',
    ambient: ['soft_talk', 'vinyl_music', 'silence_soft'],
    voice: 'voice_20_new',
    voiceText: '聊起童年的小趣事，像认识了很久的朋友，距离在不知不觉间，已经很近了。'
  },

  // 新增scene_21_new：送苏晚回家，巷口的温柔告别
  scene_21_new: {
    id: 'scene_21_new',
    text: `你帮苏晚锁好店门，提出送她回家，她没有拒绝，只是笑着说：“不远，就前面的巷子里，不用特意送。”你还是跟在她身边，两人沿着街边慢慢走，晚风带着梧桐叶的味道，苏晚的头发被风吹乱，你伸手帮她理了理，她愣了一下，没有躲开，只是低头说了声“谢谢”。走到巷口，她停下脚步：“就到这里吧，你也早点回去，别熬夜看资料。”你点点头：“明天早餐见，我等你。”`,
    image: '/images/scene_send_suwan_home.png',
    imageText: '送苏晚到巷口，帮她理乱掉的头发',
    choices: [
      { text: '看着她走进巷子，再转身离开', next: 'scene_23_new' },
      { text: '说“记得发市集的时间给我”', next: 'scene_22_new' },
      { text: '轻声说“今晚的风，和你一样温柔”', next: 'scene_24_new' }
    ],
    audio: 'send_home_soft',
    ambient: ['wind', 'footstep', 'soft_talk'],
    voice: 'voice_21_new',
    voiceText: '巷口的告别，指尖理过的发梢，晚风里的温柔，都成了心动的证据。'
  },

  // 新增scene_22_new：回家准备面试，收到苏晚的鼓励消息
  scene_22_new: {
    id: 'scene_22_new',
    text: `你回到出租屋，刚打开面试资料，微信就响了，是苏晚发来的消息：“刚整理完豆子，想起你要面试，给你发个好运符✨，明天早餐我七点到豆浆店等你，别迟到～”还附了一张手绘的小雏菊咖啡杯的图片。你看着消息，心里暖暖的，原本紧张的情绪都消散了。你回复：“收到！一定不迟到，谢谢我的咖啡老师～”她很快回：“不用谢，面试加油，不管结果怎么样，拾光都有你的位置❤️。”`,
    image: '/images/scene_suwan_wechat_msg.png',
    imageText: '收到苏晚的鼓励微信和手绘好运符',
    choices: [
      { text: '回复她“晚安，梦里都是咖啡香”', next: 'scene_24_new' },
      { text: '把好运符存成壁纸', next: 'scene_23_new' },
      { text: '简单看几页资料，早点休息', next: 'scene_25_new' }
    ],
    audio: 'wechat_encourage_soft',
    ambient: ['phone_tap', 'silence_soft', 'breath_soft'],
    voice: 'voice_22_new',
    voiceText: '一条温柔的消息，一张手绘的好运符，成了面试前最好的慰藉。'
  },

  // 新增scene_23_new：预留过渡节点——期待次日早餐/市集
  scene_23_new: {
    id: 'scene_23_new',
    text: `你看着苏晚走进巷子，她的身影消失在路灯的光晕里，你才转身往家走。口袋里的手机震动了一下，是她发来的市集时间：“周末上午十点，城西咖啡市集见，我带个帆布包，方便装豆子～”你回复：“好，我带个保温杯，给你装热水，逛累了喝。”放下手机，你抬头看天上的星星，觉得找工作的焦虑、未来的迷茫，都在这一刻被温柔抚平——就算面试不顺，至少还有周末的市集，还有每天的“拾光”，还有她。`,
    choices: [
      { text: '睡前再看一眼咖啡笔记', next: 'scene_25_new' },
      { text: '准备好明天早餐要带的小礼物', next: 'scene_24_new' },
      { text: '定好早起的闹钟，期待早餐', next: 'to_be_continued_8' }
    ],
    audio: 'look_forward_soft',
    ambient: ['star_ambient', 'phone_tap', 'soft_music'],
    voice: 'voice_23_new',
    voiceText: '对明天的期待，对周末的向往，温柔的陪伴，让前路都变得清晰起来。'
  },

  // 新增scene_24_new：心动的试探，未点破的温柔
  scene_24_new: {
    id: 'scene_24_new',
    text: `你轻声说“今晚的风，和你一样温柔”，苏晚的耳根悄悄红了，低头踢了踢路边的小石子：“你嘴怎么突然这么甜？是不是跟咖啡里的焦糖学的？”你看着她泛红的耳根，忍不住想伸手捏捏她的脸，又怕唐突，只是笑了笑：“是跟你学的，你煮的咖啡甜，说的话也甜。”她抬头看你，眼里有星光，张了张嘴想说什么，巷子里传来邻居的声音，她连忙说：“我先进去了，明天见！”转身跑进巷子，却在拐角处回头看了你一眼，才消失不见。`,
    choices: [
      { text: '站在巷口，默念“明天见”', next: 'to_be_continued_8' },
      { text: '回家准备小雏菊书签，明天送给她', next: 'scene_25_new' },
      { text: '给她发微信“早点休息”', next: 'scene_22_new' }
    ],
    audio: 'heartbeat_talk_soft',
    ambient: ['wind', 'soft_talk', 'heartbeat_fast'],
    voice: 'voice_24_new',
    voiceText: '未点破的心动，试探的温柔，一句悄悄话，让夜色都变得甜起来。'
  },

  // 新增scene_25_new：准备小礼物，藏起的心意
  scene_25_new: {
    id: 'scene_25_new',
    text: `你翻出抽屉里的书签材料，是之前买的木质书签，还有一盒雏菊图案的颜料。你坐在桌前，慢慢在书签上画小雏菊，和苏晚笔记封面的雏菊一模一样。画完后，你用红绳系在书签上，想着明天早餐时递给她，就说“谢谢你教我煮咖啡，这个送你”。窗外的月光落在书签上，你看着它，心里既紧张又期待——不知道她收到时，会是什么表情。`,
    image: '/images/scene_make_daisy_bookmark.png',
    imageText: '深夜制作雏菊书签，准备送给苏晚',
    choices: [
      { text: '把书签放进随身包，安心睡觉', next: 'scene_26_new' },
      { text: '忍不住想分享这份期待，又怕打扰她', next: 'scene_27_new' },
      { text: '在书签背面写“拾光与你，皆是温柔”', next: 'scene_28_new' }
    ],
    audio: 'make_gift_soft',
    ambient: ['paint_brush', 'wood_rub', 'moonlight_ambient'],
    voice: 'voice_25_new',
    voiceText: '深夜制作的小书签，藏着不敢说出口的心意，只想把温柔，悄悄送给她。'
  },
  // 新增scene_26_new：把书签放随身包，睡前的小紧张（贴近日常的小心思）
  scene_26_new: {
    id: 'scene_26_new',
    text: `你把系好红绳的雏菊书签小心翼翼放进随身包的内袋，拉上拉链时还特意按了按，怕路上掉出来。躺到床上，却翻来覆去睡不着，脑海里反复演练明天递书签的场景：要是她问“为什么画雏菊”，该怎么说？要是她笑着收下，要不要趁机约她市集多逛一会儿？要是她客气道谢，是不是显得太生分？窗外的月光移到床头，你数着墙上的钟摆，直到后半夜才迷迷糊糊睡着，梦里都是她收到书签时弯起的眉眼。`,
    ambient: ['bag_zip', 'bed_sheet', 'clock_tick', 'soft_breath'],
    audio: 'sleep_nervous_soft',
    voice: 'voice_26_new',
    voiceText: '藏进包里的不只是书签，还有满心的紧张与期待，连梦里，都是和她有关的甜。',
    choices: [
      { text: '梦里都是递书签的场景，一夜浅眠', next: 'scene_29_new' },
      { text: '半夜醒一次，摸出书签再看一眼', next: 'scene_28_new' },
      { text: '索性起来，把书签和咖啡笔记放一起', next: 'scene_30_new' }
    ]
  },

  // 新增scene_27_new：拍书签照片发苏晚，睡前的小互动
  scene_27_new: {
    id: 'scene_27_new',
    text: `你拿起手机，对着书签拍了张照片，特意选了月光的角度，让雏菊的轮廓更温柔。编辑消息时删了又改，最后只发了一句：“刚做了个小东西，你看看好看吗？”发送后心跳得飞快，盯着聊天框等回复，连手机震动都不敢错过。没过五分钟，苏晚的消息弹了出来：“超好看！是小雏菊～是不是给我的呀😜”后面还跟了个笑脸表情。你看着消息，忍不住笑出声，手指飞快回复：“明天见面再说，早点睡～”`,
    image: '/images/scene_bookmark_photo_msg.png',
    imageText: '拍书签照片发给苏晚，收到俏皮回复',
    ambient: ['phone_camera', 'phone_tap', 'soft_laugh', 'moonlight_ambient'],
    audio: 'night_chat_bookmark_soft',
    voice: 'voice_27_new',
    voiceText: '一句试探的消息，一个俏皮的回复，睡前的小互动，让心动藏不住啦。',
    choices: [
      { text: '和苏晚聊两句煮咖啡的小事，互道晚安', next: 'scene_26_new' },
      { text: '截图她的回复，存进相册', next: 'scene_29_new' },
      { text: '回复“猜对了，明天给你惊喜”', next: 'scene_28_new' }
    ]
  },

  // 新增scene_28_new：在书签背面写字，藏更深的心意
  scene_28_new: {
    id: 'scene_28_new',
    text: `你找出细头的签字笔，想在书签背面写字，先写了“谢谢教我煮咖啡”，觉得太普通，划掉；又写“拾光的咖啡很甜”，还是觉得不够；最后慢慢写下“拾光与你，皆是温柔”，写完后轻轻摸了摸字迹，怕墨水晕开。半夜醒过来的你，摸出随身包里的书签，借着手机光又看了一遍这句话，心里软软的——不用她说什么，只要她收下这枚书签，就够了。`,
    image: '/images/scene_write_bookmark_back.png',
    imageText: '在书签背面写下“拾光与你，皆是温柔”',
    ambient: ['pen_write', 'phone_light', 'soft_breath', 'silence_soft'],
    audio: 'write_heart_soft',
    voice: 'voice_28_new',
    voiceText: '一句藏在背面的话，是不敢说出口的心意，只想让她在不经意间，发现这份温柔。',
    choices: [
      { text: '把书签放回包里，安心睡去', next: 'scene_29_new' },
      { text: '把书签压在枕头下，抱着枕头笑', next: 'scene_31_new' },
      { text: '想象她看到这句话的样子，有点害羞', next: 'scene_30_new' }
    ]
  },

  // 新增scene_29_new：次日早起，赴早餐之约（细节化出门前的准备）
  scene_29_new: {
    id: 'scene_29_new',
    text: `你定的闹钟还没响，你就醒了，第一件事就是摸随身包——书签还在。你特意挑了件浅蓝的衬衫，领口有小小的刺绣纹路，和苏晚的雏菊刺绣有点搭。出门前，你绕到楼下的花店，买了一小束新鲜的雏菊，想着和书签一起送给她。走到巷口的豆浆店时，苏晚已经坐在靠窗的位置，穿着米白色的针织衫，手里捏着温热的豆浆杯，看到你就笑着挥手，阳光落在她身上，像裹了一层温柔的光。`,
    image: '/images/scene_breakfast_date_ready.png',
    imageText: '早起赴早餐之约，特意搭配衣服还买了雏菊',
    ambient: ['alarm_clock', 'clothes_rustle', 'flower_shop', 'footstep'],
    audio: 'morning_ready_soft',
    voice: 'voice_29_new',
    voiceText: '早起的小心思，都是为了见她，连脚步都变得轻快起来。',
    choices: [
      { text: '走到她对面坐下，先把雏菊递给她', next: 'scene_32_new' },
      { text: '先点早餐，假装不经意拿出书签', next: 'scene_33_new' },
      { text: '笑着说“等很久了吗？我带了个小礼物”', next: 'scene_34_new' }
    ]
  },

  // 新增scene_30_new：书签和咖啡笔记同框，睡前的小仪式感
  scene_30_new: {
    id: 'scene_30_new',
    text: `你把书签放在床头的咖啡笔记旁，雏菊书签和笔记封面的手绘雏菊挨在一起，像一对小小的伴儿。你翻开笔记，找到那页夹着干雏菊的纸，把书签轻轻靠在旁边，拍了张照片存起来。想着明天把笔记还给苏晚时，顺便把书签夹在里面，让她自己发现——这样既不会太刻意，又能让她看到这份心意。做完这一切，你终于放下心，关灯睡觉，梦里都是豆浆油条的香气，和她收下书签时的笑容。`,
    ambient: ['book_page', 'phone_camera', 'light_switch', 'sleep_soft'],
    audio: 'bookmark_notebook_soft',
    voice: 'voice_30_new',
    voiceText: '把书签和笔记放在一起，是偷偷的小仪式感，只想让她在熟悉的地方，发现你的心意。',
    choices: [
      { text: '安心入睡，期待明天见面', next: 'scene_29_new' },
      { text: '设置手机壁纸为这张同框照片', next: 'scene_31_new' }
    ]
  },

  // 新增scene_31_new：睡前的小窃喜，脑补见面场景
  scene_31_new: {
    id: 'scene_31_new',
    text: `你抱着枕头，脑补明天递书签的场景：要是她看到背面的话，会不会脸红？要是她追问这句话的意思，该怎么回答？是说“随便写的”，还是鼓起勇气说“是心里话”？想着想着，你忍不住笑出声，又怕吵醒邻居，赶紧捂住嘴。窗外的天快亮了，你索性起床，把面试资料翻了两页，却一个字都看不进去——满脑子都是苏晚，都是那枚小小的雏菊书签。`,
    ambient: ['pillow_hug', 'soft_laugh', 'book_page', 'dawn_ambient'],
    audio: 'imagine_meeting_soft',
    voice: 'voice_31_new',
    voiceText: '脑补的千百种场景，都是因为在乎，连等待见面的时间，都变得又甜又急。',
    choices: [
      { text: '收拾好东西，提前出门去豆浆店', next: 'scene_29_new' },
      { text: '给苏晚发消息“早安，我快到了”', next: 'scene_32_new' }
    ]
  },

  // 新增scene_32_new：先递雏菊，自然引出书签（温柔的递进）
  scene_32_new: {
    id: 'scene_32_new',
    text: `你走到苏晚对面坐下，把手里的小束雏菊递给她：“路过花店，看到这个和你笔记上的花很像，就买了。”苏晚眼睛一亮，接过雏菊凑到鼻尖闻了闻，嘴角弯成月牙：“好香！谢谢你，我等下插在店里的小花瓶里。”她把雏菊放在手边，开始给你递油条：“快吃，刚出锅的，脆得很。”你趁她低头拿豆浆的空隙，从包里拿出书签，轻轻放在她面前：“还有这个，昨天熬夜做的，谢你教我煮咖啡。”`,
    image: '/images/scene_give_daisy_first.png',
    imageText: '先送雏菊，再递书签，苏晚满眼惊喜',
    ambient: ['soft_talk', 'soy_milk', 'fried_dough', 'flower_smell'],
    audio: 'give_flower_bookmark_soft',
    voice: 'voice_32_new',
    voiceText: '先送花的小铺垫，让递书签的心意更自然，她的笑容，就是最好的回应。',
    choices: [
      { text: '看着她拿起书签，紧张地捏着杯子', next: 'scene_35_new' },
      { text: '假装淡定吃油条，不敢看她的反应', next: 'scene_36_new' },
      { text: '说“背面有小字，你可以看看”', next: 'scene_37_new' }
    ]
  },

  // 新增scene_33_new：假装不经意，书签藏在笔记里送出
  scene_33_new: {
    id: 'scene_33_new',
    text: `你点了油条和甜豆浆，把咖啡笔记从包里拿出来，书签早就夹在那页有爷爷配方的纸里。你把笔记推到苏晚面前：“笔记我看完了，里面的备注超有意思，尤其是‘失恋的咖啡’那段。”苏晚笑着接过笔记，翻到夹书签的那页，一眼看到了雏菊书签，愣了一下，拿起书签摸了摸：“这个是...你做的？好精致。”她翻到书签背面，看到那行小字，耳根悄悄红了，低头抿了口豆浆，没说话，只是嘴角一直笑着。`,
    ambient: ['order_food', 'book_page', 'soft_talk', 'silence_soft'],
    audio: 'give_bookmark_hide_soft',
    voice: 'voice_33_new',
    voiceText: '把书签藏在笔记里，让她自己发现，这份小心翼翼的心意，温柔又动人。',
    choices: [
      { text: '问她“不喜欢吗？我再改改”', next: 'scene_35_new' },
      { text: '转移话题，聊面试的事', next: 'scene_38_new' },
      { text: '说“那行小字，是我的心里话”', next: 'scene_37_new' }
    ]
  },

  // 新增scene_34_new：直接说有小礼物，苏晚的期待感
  scene_34_new: {
    id: 'scene_34_new',
    text: `你笑着坐在苏晚对面，说“等很久了吗？我带了个小礼物”。苏晚好奇地睁大眼睛：“什么礼物？是不是咖啡相关的？”她最近总吐槽店里的书签都用旧了，你心里暗喜，幸好做的是书签。你从包里拿出书签，放在她面前：“本来想给你个惊喜，被你猜中了一半——专门做的雏菊书签，和你笔记配一脸。”苏晚拿起书签，对着阳光看上面的纹路，开心得像个小朋友：“也太好看了吧！我超喜欢！”`,
    image: '/images/scene_gift_surprise.png',
    imageText: '直接说有小礼物，苏晚满眼期待超开心',
    ambient: ['soft_talk', 'curious_voice', 'sunlight', 'flower_smell'],
    audio: 'gift_surprise_soft',
    voice: 'voice_34_new',
    voiceText: '直白的小惊喜，她的开心藏不住，你的心意，也被稳稳接住了。',
    choices: [
      { text: '问她“背面的字，看到了吗”', next: 'scene_37_new' },
      { text: '说“喜欢就好，我还怕你觉得丑”', next: 'scene_35_new' },
      { text: '约她“吃完早餐，一起去开店吧”', next: 'scene_39_new' }
    ]
  },

  // 新增scene_35_new：苏晚收下书签，温柔的回应（不点破心意）
  scene_35_new: {
    id: 'scene_35_new',
    text: `苏晚拿起书签，反复摸着木质的纹路，又看了看正面的雏菊，轻声说：“比我画的还好看，谢谢你。”她没提背面的小字，只是小心翼翼把书签放进自己的帆布包，拉上拉链：“我要把它收起来，夹在我的咖啡笔记里，以后翻笔记都能看到。”你悬着的心落了地，笑着吃了口油条：“喜欢就好，本来还怕做得不好看。”苏晚瞪了你一眼：“超好看！不许妄自菲薄，我的咖啡学徒超厉害的。”`,
    ambient: ['soft_talk', 'fried_dough', 'bag_zip', 'soft_laugh'],
    audio: 'accept_bookmark_soft',
    voice: 'voice_35_new',
    voiceText: '她不点破背面的心意，却用“收起来”的动作回应，这份默契，比说出口更温柔。',
    choices: [
      { text: '聊起周末的咖啡市集，约她早点去', next: 'scene_38_new' },
      { text: '说“吃完早餐，我陪你去开店吧”', next: 'scene_39_new' },
      { text: '问她“面试前，能喝到你的好运咖啡吗”', next: 'scene_40_new' }
    ]
  },

  // 新增scene_36_new：假装淡定，苏晚主动聊书签背面的字（试探）
  scene_36_new: {
    id: 'scene_36_new',
    text: `你假装淡定吃着油条，眼角却偷偷瞟苏晚的反应。她拿起书签，翻到背面，盯着那行“拾光与你，皆是温柔”看了很久，然后轻声问：“这行字，是专门写给我的吗？”你手里的油条差点掉在桌上，心跳瞬间加速，抬头看她，她的眼睛亮晶晶的，带着一点点期待，又有一点点害羞。你咽了口口水，刚想回答，豆浆店的老板喊了一声“小晚，你的油条好了”，她连忙应了一声，暂时放下书签，却在起身前看了你一眼，那眼神，像有星星。`,
    ambient: ['nervous_eat', 'soft_talk', 'shop_keeper', 'heartbeat_fast'],
    audio: 'bookmark_text_ask_soft',
    voice: 'voice_36_new',
    voiceText: '她的一句试探，让心跳漏了一拍，偏偏被小插曲打断，这份心动，悬在了半空。',
    choices: [
      { text: '等她回来，认真回答“是写给你的”', next: 'scene_37_new' },
      { text: '转移话题，说“先吃早餐，凉了就不好吃了”', next: 'scene_35_new' },
      { text: '小声说“等我面试完，再告诉你答案”', next: 'scene_40_new' }
    ]
  },

  // 新增scene_37_new：坦诚心意，未说透的告白（温柔试探）
  scene_37_new: {
    id: 'scene_37_new',
    text: `你看着苏晚的眼睛，认真说：“那行小字，是我的心里话。拾光咖啡店很温柔，你也很温柔，遇见你们，是我这段时间最开心的事。”苏晚的脸慢慢红了，低头抠着书签的红绳，小声说：“我也很开心...每天等你过来帮忙，教你煮咖啡，都很开心。”她没说更多，却抬起头冲你笑，那笑容比豆浆里的糖还甜。你看着她，想说“我喜欢你”，却又忍住——等面试结束，等周末的市集，等一个更合适的时机。`,
    image: '/images/scene_heart_talk_soft.png',
    imageText: '坦诚书签背后的心意，苏晚脸红害羞却满眼笑意',
    ambient: ['soft_talk', 'heartbeat_fast', 'silence_soft', 'sunlight'],
    audio: 'heart_talk_soft',
    voice: 'voice_37_new',
    voiceText: '没说透的告白，却把心意说进彼此心里，这份温柔的试探，比直白的喜欢更动人。',
    choices: [
      { text: '伸手轻轻揉了揉她的头发', next: 'scene_39_new' },
      { text: '说“面试完，我想请你喝杯咖啡”', next: 'scene_40_new' },
      { text: '聊起爷爷的配方，转移害羞的情绪', next: 'scene_38_new' }
    ]
  },

  // 新增scene_38_new：聊市集和爷爷的配方，日常的温柔延续
  scene_38_new: {
    id: 'scene_38_new',
    text: `你和苏晚聊起周末的咖啡市集，她说：“我想找哥伦比亚的焦糖豆，上次在图鉴里看到的，和邓丽君的歌最配。”你笑着说：“我记下来了，到时候我们一起找，我还想听听市集里的歌手唱《甜蜜蜜》。”聊着聊着，又聊到爷爷的配方，苏晚说：“等你面试完，我们试试煮爷爷的那杯咖啡吧，我还没敢自己煮，怕煮不出那个味道。”你点头：“好啊，我陪你一起，慢慢试。”`,
    ambient: ['soft_talk', 'soy_milk', 'coffee_talk', 'soft_music'],
    audio: 'market_recipe_talk_soft',
    voice: 'voice_38_new',
    voiceText: '聊不完的日常，说不尽的期待，市集和咖啡配方，都是属于你们的小约定。',
    choices: [
      { text: '吃完早餐，陪苏晚去花店买花瓶插雏菊', next: 'scene_39_new' },
      { text: '说“我先回家拿面试资料，晚点去店里找你”', next: 'scene_40_new' },
      { text: '约她“市集那天，我早点来接你”', next: 'scene_41_new' }
    ]
  },

  // 新增scene_39_new：吃完早餐，一起去开店（烟火气的温柔）
  scene_39_new: {
    id: 'scene_39_new',
    text: `你和苏晚吃完早餐，一起往拾光咖啡店走。她手里拿着那束雏菊，你帮她拎着帆布包，里面装着咖啡笔记和你送的书签。路上遇到晨练的张阿姨，张阿姨笑着喊：“小晚，这小伙子陪你开店呀？郎才女貌的！”苏晚的脸一下子红了，拉着你快走两步：“张阿姨就会乱开玩笑。”走到店门口，苏晚拿出钥匙开门，你帮她把门板卸下来，阳光照进空落落的店里，她说：“我先插花，你帮我把咖啡豆摆好，等下煮杯好运咖啡给你。”`,
    image: '/images/scene_go_shop_together.png',
    imageText: '吃完早餐和苏晚一起去开店，被张阿姨打趣脸红',
    ambient: ['footstep', 'soft_talk', 'door_key', 'shop_unlock'],
    audio: 'go_shop_together_soft',
    voice: 'voice_39_new',
    voiceText: '被打趣的小害羞，一起开店的小日常，烟火气里的温柔，最是动人。',
    choices: [
      { text: '帮她插雏菊，把书签夹在笔记里摆好', next: 'scene_40_new' },
      { text: '摆咖啡豆，听她哼邓丽君的歌', next: 'scene_41_new' },
      { text: '问她“好运咖啡需要什么材料，我来准备”', next: 'scene_42_new' }
    ]
  },

  // 新增scene_40_new：苏晚煮好运咖啡，用爷爷的配方（暖心铺垫）
  scene_40_new: {
    id: 'scene_40_new',
    text: `苏晚从柜子里拿出爷爷的手冲壶，又找出那包珍藏的咖啡豆：“这是爷爷留下的最后一包豆子，煮好运咖啡刚好。”她磨豆子时动作很慢，像在完成一件仪式，你站在旁边看着，不敢打扰。热水浇在豆子上，浓郁的香气飘满小店，她往咖啡里加了一点点焦糖，递给你：“爷爷说，焦糖能带来甜运，喝了这杯，面试肯定过。”你接过咖啡，喝了一口，甜里带点微酸，像她说的，是“初见的心动”，也像此刻的心情——甜滋滋的，充满希望。`,
    image: '/images/scene_luck_coffee_brew.png',
    imageText: '苏晚用爷爷的豆子煮好运咖啡，递给你加油',
    ambient: ['coffee_grind', 'water_pour', 'soft_talk', 'coffee_smell'],
    audio: 'brew_luck_coffee_soft',
    voice: 'voice_40_new',
    voiceText: '一杯用爷爷豆子煮的好运咖啡，不止是祝福，更是她藏在细节里的在乎。',
    choices: [
      { text: '喝完咖啡，和她告别去准备面试', next: 'scene_43_new' },
      { text: '说“等我面试完，回来煮咖啡给你喝”', next: 'scene_42_new' },
      { text: '拍张咖啡的照片，说“留着当好运符”', next: 'scene_41_new' }
    ]
  },

  // 新增scene_41_new：聊市集准备，藏小惊喜（延展空间）
  scene_41_new: {
    id: 'scene_41_new',
    text: `你摆好咖啡豆，听苏晚哼着《甜蜜蜜》，忍不住跟着唱。她回头笑：“没想到你唱得还挺好听。”你说：“为了市集的歌手摊位，我还特意练了几句，到时候点歌给你听。”苏晚好奇：“点什么歌？不会是《我只在乎你》吧？”你故作神秘：“保密，到时候就知道了。”她假装生气地瞪你，却转身从抽屉里拿出一个帆布包：“我准备了这个，装豆子用，还绣了小雏菊，和你的书签配一对。”`,
    ambient: ['soft_sing', 'coffee_arrange', 'canvas_bag', 'soft_laugh'],
    audio: 'market_prepare_soft',
    voice: 'voice_41_new',
    voiceText: '市集的小惊喜，配对的雏菊帆布包，心意是相互的，你走向她的每一步，她都在回应。',
    choices: [
      { text: '夸她的帆布包好看，说“一定要背去市集”', next: 'scene_43_new' },
      { text: '和她约定市集的集合时间和地点', next: 'scene_42_new' },
      { text: '帮她把帆布包装进包里，小心收好', next: 'scene_40_new' }
    ]
  },

  // 新增scene_42_new：准备好运咖啡的小互动，笨手笨脚的温柔
  scene_42_new: {
    id: 'scene_42_new',
    text: `你主动帮苏晚准备好运咖啡的材料，却把糖罐碰倒，白砂糖撒了一桌。苏晚没怪你，只是笑着拿纸巾擦：“笨手笨脚的，和第一次打奶泡一样。”她擦桌子时，头发垂下来，你伸手帮她把头发别到耳后，指尖碰到她的耳垂，她的身体僵了一下，抬头看你，眼里有慌乱，也有温柔。你连忙收回手，不好意思地说：“头发挡到你了。”她低头继续擦桌子，小声说：“没事...谢谢你。”`,
    ambient: ['sugar_spill', 'tissue_rub', 'soft_talk', 'heartbeat_soft'],
    audio: 'luck_coffee_mess_soft',
    voice: 'voice_42_new',
    voiceText: '笨手笨脚的小失误，不经意的肢体接触，心动在细节里，悄悄发芽。',
    choices: [
      { text: '帮她擦完桌子，说“我该去准备面试了”', next: 'scene_43_new' },
      { text: '说“我再笨，也会帮你看好店的”', next: 'scene_41_new' },
      { text: '轻声说“苏晚，等我面试完，有话想对你说”', next: 'scene_44_new' }
    ]
  },

  // 新增scene_43_new：告别去面试，苏晚的温柔叮嘱（过渡节点）
  scene_43_new: {
    id: 'scene_43_new',
    text: `你喝完最后一口好运咖啡，和苏晚告别：“我该去准备面试了，晚点再来店里。”苏晚送你到店门口，把那枚雏菊书签又拿出来，塞到你手里：“把这个带上，当面试的护身符，我的咖啡学徒肯定能过。”你接过书签，捏在手里，温温的。她又说：“不管结果怎么样，店里都有你的位置，都有热咖啡等你。”你点点头，转身往前走，走了几步回头，她还站在店门口冲你挥手，阳光落在她身上，像一道温柔的光。`,
    image: '/images/scene_leave_for_interview.png',
    imageText: '苏晚把书签塞给你当护身符，温柔叮嘱超暖心',
    ambient: ['soft_talk', 'footstep', 'shop_door', 'sunlight'],
    audio: 'leave_interview_soft',
    voice: 'voice_43_new',
    voiceText: '一枚书签当护身符，一句“都有热咖啡等你”，她的温柔，是你面试路上最好的底气。',
    choices: [
      { text: '挥手和她告别，奔赴面试', next: 'to_be_continued_17' },
      { text: '回头喊“等我回来，煮咖啡给你喝”', next: 'to_be_continued_18' },
      { text: '把书签放进衬衫口袋，小心翼翼收好', next: 'to_be_continued_19' }
    ]
  },

  // 新增scene_44_new：约定面试后告白，未说透的期待（进阶试探）
  scene_44_new: {
    id: 'scene_44_new',
    text: `你轻声说“苏晚，等我面试完，有话想对你说”，苏晚的心跳漏了一拍，手里的纸巾停在半空，抬头看你：“什么话？现在不能说吗？”你摇摇头：“等面试完再说，不管结果怎么样，我都想告诉你。”她眼里的慌乱慢慢变成期待，点了点头：“好，我等你回来，煮好焦糖玛奇朵等你。”你看着她的眼睛，笑了：“一言为定。”说完，你拿起包，转身走向店外，心里既紧张面试，又期待面试后的告白——终于，要把藏在心底的喜欢，说出口了。`,
    ambient: ['soft_talk', 'heartbeat_fast', 'bag_pick', 'door_open'],
    audio: 'promise_talk_soft',
    voice: 'voice_44_new',
    voiceText: '一句“等我面试完告诉你”，把心意藏进约定里，期待的不止是面试结果，还有和她的未来。',
    choices: [
      { text: '带着约定，信心满满去面试', next: 'to_be_continued_17' },
      { text: '走前回头看她，比了个加油的手势', next: 'to_be_continued_18' }
    ]
  },
  // 分支1：scene_45_new - 轻抱肩膀告别，苏晚的小动作（心动细节）
  scene_45_new: {
    id: 'scene_45_new',
    text: `你走前轻轻抱了抱她的肩膀，她的身体僵了一下，随即放松下来，抬手拍了拍你的后背：“加油，我等你。”她的指尖温温的，带着咖啡的香气，你松开她，转身走出店门。走了两步，你回头看，她还站在门口，手里捏着那枚雏菊书签，见你看她，连忙冲你挥手，耳根却偷偷红了。你笑着挥手回应，心里的紧张少了大半——有她的这份温柔，就算面试失利，也没什么可怕的。`,
    image: '/images/scene_hug_shoulder_leave.png',
    imageText: '轻抱苏晚肩膀告别，她红着耳根挥手',
    ambient: ['soft_hug', 'back_tap', 'footstep', 'door_bell'],
    audio: 'hug_leave_soft',
    voice: 'voice_45_new',
    voiceText: '一个轻轻的拥抱，藏不住的心动，她的鼓励，比任何好运符都管用。',
    choices: [
      { text: '快步走向地铁站，心里默念告白的话', next: 'scene_49_new' },
      { text: '在路口买瓶温豆浆，想面试完带给她', next: 'scene_50_new' },
      { text: '给她发语音“我走啦，咖啡记得留一口”', next: 'scene_51_new' },
      { text: '绕路去花店，想面试完带束雏菊给她', next: 'scene_52_new' }
    ]
  },

  // 分支2：scene_46_new - 拍下她的侧影，面试时偷偷看照片（暖心铺垫）
  scene_46_new: {
    id: 'scene_46_new',
    text: `你转身回头，悄悄拿出手机，拍下她低头整理咖啡杯的侧影——阳光落在她的发梢，睫毛投下浅浅的影子，温柔得像一幅画。她察觉到你的动作，抬头笑着瞪你：“偷拍我？小心我找你要版权费。”你收起手机，笑着说：“版权费就是面试完煮咖啡给你喝。”走到地铁站，你掏出手机翻看这张照片，忍不住截图设成锁屏，面试前紧张的时候，看一眼，就能静下心来。`,
    image: '/images/scene_photo_suwan_side.png',
    imageText: '偷拍苏晚煮咖啡的侧影，设成手机锁屏',
    ambient: ['phone_camera', 'soft_laugh', 'subway', 'photo_view'],
    audio: 'photo_side_soft',
    voice: 'voice_46_new',
    voiceText: '一张偷偷拍下的侧影，成了面试路上最暖的底气，想把她的温柔，随时带在身边。',
    choices: [
      { text: '面试候场时，反复看这张照片解压', next: 'scene_53_new' },
      { text: '给她发照片“锁屏是你，面试稳了”', next: 'scene_54_new' },
      { text: '把照片发给朋友，说“我喜欢的女孩”', next: 'scene_55_new' },
      { text: '面试前删掉照片，怕分心（口是心非）', next: 'scene_56_new' }
    ]
  },

  // 分支3：scene_47_new - 让她别等太久，苏晚的暖心回应（细节互动）
  scene_47_new: {
    id: 'scene_47_new',
    text: `你回头对苏晚说“别等太久，要是忙就先看店”，她靠在吧台边，笑着摇头：“不忙，张阿姨说晚点来聊天，我刚好煮着咖啡等你。”她从抽屉里拿出一个保温杯，倒了半杯焦糖玛奇朵：“这个先给你带着，面试间隙喝，别紧张。”你接过保温杯，温温的，杯壁还贴着一张小纸条：“咖啡甜，运气甜✨”。走到文创公司楼下，你捏着这张纸条，觉得连空气都是甜的。`,
    image: '/images/scene_thermal_coffee.png',
    imageText: '苏晚给你装保温杯咖啡，贴暖心小纸条',
    ambient: ['soft_talk', 'coffee_pour', 'paper_note', 'footstep'],
    audio: 'thermal_coffee_soft',
    voice: 'voice_47_new',
    voiceText: '一杯保温的焦糖玛奇朵，一张手写小纸条，她的在乎，都藏在这些小事里。',
    choices: [
      { text: '面试前喝一口咖啡，瞬间不紧张了', next: 'scene_57_new' },
      { text: '把小纸条夹进面试资料里，当书签', next: 'scene_58_new' },
      { text: '给她发消息“纸条超甜，咖啡更甜”', next: 'scene_59_new' },
      { text: '面试候场时，和邻座分享咖啡（社牛）', next: 'scene_60_new' }
    ]
  },

  // 分支4：scene_48_new - 归还书签，苏晚的小坚持（心意呼应）
  scene_48_new: {
    id: 'scene_48_new',
    text: `你把雏菊书签递给她，说“面试完再拿回来”，她却把书签塞回你手里：“不行，这是护身符，必须带着，面试完也不用还，本来就是给你的。”她的手指碰到你的指尖，微凉的，你攥着书签，说：“那我面试完，用它换你一杯焦糖玛奇朵。”她笑着点头：“成交！不管你说什么话，我都请你喝。”走到路口，你把书签挂在包上，路过的路人多看了两眼，你却觉得，这是最珍贵的装饰。`,
    ambient: ['bookmark_hand', 'soft_talk', 'footstep', 'street_ambient'],
    audio: 'bookmark_return_soft',
    voice: 'voice_48_new',
    voiceText: '她把书签硬塞回你手里，一句“本来就是给你的”，心意从来都是相互的。',
    choices: [
      { text: '把书签别在衬衫领口，显眼又安心', next: 'scene_61_new' },
      { text: '面试前摸一摸书签，给自己打气', next: 'scene_62_new' },
      { text: '和面试官聊到书签，说起咖啡的故事', next: 'scene_63_new' },
      { text: '面试完把书签收好，准备告白时用', next: 'scene_64_new' }
    ]
  },

  // 面试路上分支 - scene_49_new：默念告白的话，偶遇咖啡店熟客
  scene_49_new: {
    id: 'scene_49_new',
    text: `你快步走向地铁站，心里反复默念准备好的告白话：“苏晚，拾光与你皆是温柔，这句话不只是书签上的字，是我喜欢你。”走到地铁口，遇到买完菜的张阿姨，她笑着拍你的胳膊：“小伙子去面试啊？小晚刚才还和我说，盼着你能过呢。”你愣了一下，心跳加速——原来她早就和别人提起你了。张阿姨塞给你两个橘子：“吃个橘子，大吉大利，面试肯定过！”`,
    ambient: ['subway_entrance', 'soft_talk', 'orange_give', 'heartbeat_fast'],
    audio: 'encounter_aunt_zhang_soft',
    voice: 'voice_49_new',
    voiceText: '偶遇张阿姨，才知道她早就把你放在心上，这份偷偷的在乎，比告白更甜。',
    choices: [
      { text: '收下橘子，谢过张阿姨，进地铁站', next: 'scene_53_new' },
      { text: '问张阿姨“苏晚还和你说什么了”', next: 'scene_65_new' },
      { text: '把橘子收进包里，想面试完给苏晚吃', next: 'scene_50_new' },
      { text: '和张阿姨聊两句，说“面试完请她喝拿铁”', next: 'scene_66_new' }
    ]
  },

  // 面试路上分支 - scene_50_new：买温豆浆，想带给苏晚（日常温柔）
  scene_50_new: {
    id: 'scene_50_new',
    text: `你在路口的早餐店买了一瓶温豆浆，是苏晚喜欢的无糖款——她总说早上喝这个胃舒服。老板笑着说：“又是给拾光的小姑娘买的？你俩郎才女貌的，啥时候成啊？”你不好意思地笑了笑，付了钱，把豆浆揣进怀里捂热。走到文创公司楼下，你摸了摸怀里的豆浆，想着面试完第一时间递给她，就算告白被拒绝，至少能让她喝口热乎的。`,
    ambient: ['breakfast_shop', 'soy_milk_buy', 'heart_warm', 'footstep'],
    audio: 'buy_soy_milk_soft',
    voice: 'voice_50_new',
    voiceText: '一瓶温豆浆，藏着你对她的细心，就算还没告白，也想把温柔都给她。',
    choices: [
      { text: '把豆浆放进包里，进公司面试', next: 'scene_57_new' },
      { text: '给苏晚发消息“给你带了无糖豆浆”', next: 'scene_59_new' },
      { text: '面试前喝一口豆浆，甜滋滋的', next: 'scene_62_new' },
      { text: '担心豆浆凉了，先寄存在前台', next: 'scene_67_new' }
    ]
  },

  // 面试路上分支 - scene_51_new：发语音给她，苏晚秒回（互动细节）
  scene_51_new: {
    id: 'scene_51_new',
    text: `你在路口给苏晚发了条语音：“我走啦，咖啡记得留一口，要是我面试过了，就喝双倍糖的。”刚发送，手机就震动了，是她的秒回语音，语气甜甜的：“放心～焦糖玛奇朵给你留着，双倍糖也安排，等你回来～”你点开语音反复听了三遍，忍不住笑出声，路过的行人看了你一眼，你也不在意——满心都是她的声音，紧张感早就没了。`,
    ambient: ['phone_voice', 'soft_laugh', 'street_ambient', 'voice_play'],
    audio: 'voice_msg_soft',
    voice: 'voice_51_new',
    voiceText: '一条秒回的语音，反复听了三遍，她的声音，是最好的解压药。',
    choices: [
      { text: '把语音设成铃声，进公司面试', next: 'scene_53_new' },
      { text: '回复“等我回来，给你唱甜蜜蜜”', next: 'scene_54_new' },
      { text: '面试候场时，偷偷听语音解压', next: 'scene_68_new' },
      { text: '怕分心，把手机静音，专心面试', next: 'scene_57_new' }
    ]
  },

  // 面试路上分支 - scene_52_new：绕路买雏菊，准备告白用（浪漫铺垫）
  scene_52_new: {
    id: 'scene_52_new',
    text: `你特意绕路去常去的花店，老板认出你：“又是买雏菊？送给拾光的苏晚吧？她上次还来买过这种花呢。”你笑着点头，选了一束新鲜的雏菊，花瓣上还带着露水。老板帮你包花时说：“这花和你们俩一样，温柔又甜。”你接过花，藏在包里，怕被人看到，心里却偷偷期待——面试完把花递给她，然后说出那句藏了很久的“我喜欢你”。`,
    image: '/images/scene_buy_daisy_hide.png',
    imageText: '绕路买雏菊藏进包里，准备告白用',
    ambient: ['flower_shop', 'flower_hide', 'footstep', 'soft_talk'],
    audio: 'buy_daisy_hide_soft',
    voice: 'voice_52_new',
    voiceText: '一束藏在包里的雏菊，是告白的勇气，也是给她的温柔。',
    choices: [
      { text: '把花藏在面试资料袋里，进公司', next: 'scene_61_new' },
      { text: '担心花蔫了，先拍照发给她', next: 'scene_54_new' },
      { text: '面试前把花放在车里，面试完拿', next: 'scene_64_new' },
      { text: '让花店老板晚点送到咖啡店', next: 'scene_69_new' }
    ]
  },

  // 面试候场分支 - scene_53_new：看苏晚侧影照片解压，被面试官看到
  scene_53_new: {
    id: 'scene_53_new',
    text: `你在面试候场区坐下，掏出手机翻看苏晚的侧影照片，指尖轻轻划过屏幕上她的笑脸。这时，一位穿着西装的面试官走过，无意间瞥到你的手机屏幕，笑着说：“照片里的姑娘很温柔，是你的动力吧？”你不好意思地收起手机，点头说：“嗯，她煮的咖啡超好喝，我想好好面试，以后能常去她的店。”面试官拍了拍你的肩膀：“有这样的动力，肯定能发挥好，加油。”`,
    ambient: ['waiting_room', 'photo_view', 'soft_talk', 'interviewer_chat'],
    audio: 'photo_interviewer_soft',
    voice: 'voice_53_new',
    voiceText: '面试官的一句调侃，反而让你更放松，原来喜欢一个人，从来都不是软肋，是铠甲。',
    choices: [
      { text: '进入面试间，从容回答问题', next: 'scene_70_new' },
      { text: '和面试官聊两句咖啡，缓解紧张', next: 'scene_63_new' },
      { text: '面试前深呼吸，默念苏晚的名字', next: 'scene_62_new' },
      { text: '把照片锁屏关掉，专心面试', next: 'scene_57_new' }
    ]
  },

  // 互动分支 - scene_54_new：发照片/语音互动，苏晚的俏皮回应
  scene_54_new: {
    id: 'scene_54_new',
    text: `你给苏晚发消息：“锁屏是你，面试稳了”，还附上那张侧影照片。她很快回复：“不许用我的照片作弊！要是面试过了，我允许你多拍一百张～”后面还跟了个傲娇的表情。你笑着回复：“成交！不过我要拍你煮咖啡、绣雏菊、吃曲奇的样子，拍满一百张。”发完消息，面试的叫号声响起，你收起手机，深吸一口气——为了能拍满一百张她的照片，也要好好表现。`,
    ambient: ['phone_tap', 'soft_laugh', 'call_number', 'deep_breath'],
    audio: 'chat_photo_soft',
    voice: 'voice_54_new',
    voiceText: '一百张照片的约定，是藏在玩笑里的喜欢，为了这个约定，也要拼尽全力。',
    choices: [
      { text: '走进面试间，心里想着这个约定', next: 'scene_70_new' },
      { text: '面试前再回复“等我回来拍照”', next: 'scene_59_new' },
      { text: '把聊天记录截图，存进相册', next: 'scene_55_new' },
      { text: '怕苏晚等急，让她先忙不用回消息', next: 'scene_47_new' }
    ]
  },

  // 互动分支 - scene_55_new：给朋友发照片，朋友的助攻
  scene_55_new: {
    id: 'scene_55_new',
    text: `你把苏晚的侧影照片发给朋友，附言：“我喜欢的女孩，温柔得像咖啡里的焦糖。”朋友秒回：“兄弟冲！面试完直接告白，这姑娘一看就喜欢你，别磨磨唧唧的。”还发来一堆告白攻略。你笑着删掉攻略——不用攻略，只想把心里话告诉她。面试叫号声响起，你给朋友回：“等我好消息，告白成功请你喝焦糖玛奇朵。”`,
    ambient: ['phone_chat', 'strategy_send', 'call_number', 'soft_talk'],
    audio: 'friend_cheer_soft',
    voice: 'voice_55_new',
    voiceText: '朋友的助攻，让告白的勇气又多了一分，不用攻略，真心就够了。',
    choices: [
      { text: '收起手机，自信走进面试间', next: 'scene_70_new' },
      { text: '把告白攻略存下来，面试完看', next: 'scene_64_new' },
      { text: '回复朋友“成功了请你喝一年咖啡”', next: 'scene_66_new' },
      { text: '删掉攻略，靠自己的真心告白', next: 'scene_71_new' }
    ]
  },

  // 口是心非分支 - scene_56_new：删掉照片怕分心，却更想她
  scene_56_new: {
    id: 'scene_56_new',
    text: `你怕面试分心，狠心删掉苏晚的侧影照片，锁屏也换回了默认壁纸。可坐下候场时，脑子里全是她的样子——煮咖啡时的认真，笑起来的眉眼，红着耳根的害羞。你掏出手机，想把照片找回来，却发现自己早就记住了每一个细节。这时，面试官喊你的名字，你站起身，心里默念：“苏晚，我一定不让你失望。”`,
    ambient: ['photo_delete', 'mind_her', 'phone_tap', 'call_name'],
    audio: 'delete_photo_soft',
    voice: 'voice_56_new',
    voiceText: '删掉照片，却删不掉心里的她，原来喜欢早就刻进骨子里了。',
    choices: [
      { text: '走进面试间，把她的样子藏在心里', next: 'scene_70_new' },
      { text: '面试前再看一眼聊天记录，找回勇气', next: 'scene_59_new' },
      { text: '告诉面试官“我的动力是喜欢的女孩”', next: 'scene_63_new' },
      { text: '面试时走神，想起和她的咖啡约定', next: 'scene_72_new' }
    ]
  },

  // 面试核心分支 - scene_57_new：喝苏晚的咖啡，从容面试
  scene_57_new: {
    id: 'scene_57_new',
    text: `你拧开保温杯，喝了一口苏晚煮的焦糖玛奇朵，甜而不腻的味道在嘴里散开，紧张的情绪瞬间消散。走进面试间，面试官问你：“为什么想加入我们文创公司？”你想起苏晚的咖啡店，想起那些温柔的日常，认真说：“我想把生活里的温柔和美好，变成看得见、摸得着的东西，就像她煮的咖啡，简单却能暖到人心里。”面试官们相视一笑，对你的回答很满意。`,
    ambient: ['coffee_drink', 'interview_room', 'soft_talk', 'answer_seriously'],
    audio: 'drink_coffee_interview_soft',
    voice: 'voice_57_new',
    voiceText: '一杯咖啡，让你说出最真心的答案，原来最好的回答，从来都不是背好的模板，而是真心。',
    choices: [
      { text: '继续回答问题，聊到咖啡和文创的结合', next: 'scene_70_new' },
      { text: '面试间隙，给苏晚发消息报平安', next: 'scene_59_new' },
      { text: '面试官问你咖啡的故事，详细分享', next: 'scene_63_new' },
      { text: '面试结束，第一时间想回咖啡店', next: 'scene_73_new' }
    ]
  },

  // 细节分支 - scene_58_new：小纸条夹进资料，成了幸运符
  scene_58_new: {
    id: 'scene_58_new',
    text: `你把苏晚写的“咖啡甜，运气甜”小纸条夹进面试资料里，翻资料时总能看到。面试官让你做自我介绍时，你无意间瞥到这张纸条，紧张感瞬间消失，语速也变得从容：“我叫XX，喜欢咖啡，喜欢把生活里的小美好记录下来，就像这张纸条，简单却能给人力量。”面试官好奇地问：“这纸条是重要的人写的？”你笑着点头：“是，很重要的人。”`,
    ambient: ['paper_note', 'interview_talk', 'soft_smile', 'page_turn'],
    audio: 'note_lucky_soft',
    voice: 'voice_58_new',
    voiceText: '一张小小的纸条，成了面试的幸运符，提起她时的笑容，藏不住的喜欢。',
    choices: [
      { text: '和面试官聊起苏晚的咖啡店', next: 'scene_63_new' },
      { text: '面试结束，把纸条贴身收好', next: 'scene_64_new' },
      { text: '回答完问题，等待面试官的反馈', next: 'scene_70_new' },
      { text: '面试完第一时间告诉苏晚“纸条超管用”', next: 'scene_59_new' }
    ]
  },

  // 实时互动分支 - scene_59_new：和苏晚实时互动，她的鼓励
  scene_59_new: {
    id: 'scene_59_new',
    text: `你给苏晚发消息：“纸条超甜，咖啡更甜，面试官还夸我回答得好～”她秒回：“我就知道我的咖啡学徒最棒！要是紧张了，就想想焦糖玛奇朵的味道，甜滋滋的～”面试间隙，你蹲在走廊里和她聊天，她还给你发了一张刚煮好的咖啡照片，杯壁上画了个小小的笑脸。你看着照片，觉得就算没通过面试，能和她这样聊天，也值了。`,
    image: '/images/scene_chat_coffee_photo.png',
    imageText: '面试间隙和苏晚聊天，她发带笑脸的咖啡照片',
    ambient: ['corridor_chat', 'phone_tap', 'coffee_photo', 'soft_talk'],
    audio: 'chat_interview_soft',
    voice: 'voice_59_new',
    voiceText: '面试间隙的闲聊，一张带笑脸的咖啡照片，让等待都变得甜滋滋的。',
    choices: [
      { text: '回到面试间，完成剩下的环节', next: 'scene_70_new' },
      { text: '让她别总看手机，好好看店', next: 'scene_47_new' },
      { text: '面试完买她爱吃的曲奇，带回店里', next: 'scene_74_new' },
      { text: '约定面试完一起吃晚饭', next: 'scene_75_new' }
    ]
  },

  // 社牛分支 - scene_60_new：和邻座分享咖啡，聊到苏晚
  scene_60_new: {
    id: 'scene_60_new',
    text: `你在候场区和邻座的女生聊起来，她也是来面试的，看起来很紧张。你把苏晚给的保温杯递过去：“喝口焦糖玛奇朵吧，我喜欢的女孩煮的，超甜，能解压。”女生愣了一下，接过喝了一口，笑着说：“真的很甜！你女朋友煮的？”你不好意思地纠正：“还不是，不过我面试完就打算告白了。”女生给你加油：“加油！这么温柔的男生，她肯定会答应的。”`,
    ambient: ['waiting_chat', 'coffee_share', 'soft_laugh', 'cheer_up'],
    audio: 'share_coffee_soft',
    voice: 'voice_60_new',
    voiceText: '一杯咖啡的分享，一份陌生人的加油，告白的勇气，又多了一分。',
    choices: [
      { text: '和女生互相加油，一起进面试间', next: 'scene_70_new' },
      { text: '面试完和女生交换联系方式，当朋友', next: 'scene_76_new' },
      { text: '告诉苏晚“我把你的咖啡分享给别人了”', next: 'scene_59_new' },
      { text: '更坚定告白的想法，面试完就说', next: 'scene_71_new' }
    ]
  },

  // 细节分支 - scene_61_new：书签别在领口，面试官注意到
  scene_61_new: {
    id: 'scene_61_new',
    text: `你把雏菊书签别在衬衫领口，走进面试间时，面试官一眼就看到了：“这个书签很精致，是雏菊的？”你笑着说：“是我喜欢的女孩的幸运符，她的咖啡店叫拾光，笔记上全是雏菊，温柔得像这枚书签。”面试官点点头：“能把喜欢的人放在心上，还能把这份温柔融入生活，这正是我们文创公司需要的特质。”`,
    ambient: ['bookmark_collar', 'interview_talk', 'soft_smile', 'coffee_talk'],
    audio: 'bookmark_collar_soft',
    voice: 'voice_61_new',
    voiceText: '一枚别在领口的书签，成了你的加分项，原来喜欢一个人，也能成为你的闪光点。',
    choices: [
      { text: '继续聊书签和咖啡的故事', next: 'scene_63_new' },
      { text: '面试结束，把书签重新挂在包上', next: 'scene_64_new' },
      { text: '等待面试官的最终反馈', next: 'scene_70_new' },
      { text: '告诉苏晚“面试官夸你的书签好看”', next: 'scene_59_new' }
    ]
  },

  // 心理分支 - scene_62_new：摸书签打气，面试发挥超常
  scene_62_new: {
    id: 'scene_62_new',
    text: `你坐在面试间里，紧张时就偷偷摸一摸口袋里的雏菊书签，指尖碰到木质纹路，就想起苏晚的笑容。面试官问你一个比较难的问题，你本来答不上来，摸了摸书签，突然想起苏晚说的“煮咖啡要慢一点，稳一点”，慢慢整理思路，竟然答得很完整。面试官满意地说：“你的心态很稳，是我们想要的。”`,
    ambient: ['bookmark_touch', 'nervous_relax', 'answer_smooth', 'soft_breath'],
    audio: 'touch_bookmark_soft',
    voice: 'voice_62_new',
    voiceText: '一枚小小的书签，让你稳住心态，她的话，成了面试时最管用的口诀。',
    choices: [
      { text: '完成面试，走出面试间', next: 'scene_73_new' },
      { text: '面试后把书签的事告诉苏晚', next: 'scene_59_new' },
      { text: '把书签送给苏晚，说“谢谢你的好运”', next: 'scene_48_new' },
      { text: '更期待告白，想立刻见到她', next: 'scene_71_new' }
    ]
  },

  // 咖啡话题分支 - scene_63_new：和面试官聊咖啡，拉近距离
  scene_63_new: {
    id: 'scene_63_new',
    text: `你和面试官聊起咖啡，说起苏晚的拾光咖啡店，说起爷爷的手冲配方，说起“失恋的咖啡”和“好运咖啡”的小故事。面试官也是个咖啡爱好者，越聊越投缘：“我去过拾光咖啡店，就在我家楼下！苏晚的咖啡煮得超棒，小伙子有眼光。”你愣了一下，没想到这么巧——原来你和她的缘分，早就藏在这些小细节里。`,
    ambient: ['coffee_talk', 'interview_chat', 'surprise', 'soft_laugh'],
    audio: 'coffee_chat_interviewer_soft',
    voice: 'voice_63_new',
    voiceText: '和面试官聊起咖啡，才发现缘分早就埋下，原来喜欢她，也是一种幸运。',
    choices: [
      { text: '面试官说“等你入职，一起去喝咖啡”', next: 'scene_70_new' },
      { text: '面试完立刻去咖啡店，告诉苏晚这个巧合', next: 'scene_73_new' },
      { text: '和面试官交换咖啡心得，成了朋友', next: 'scene_76_new' },
      { text: '更想告白，让她知道这份缘分', next: 'scene_71_new' }
    ]
  },

  // 告白准备分支 - scene_64_new：收好书签，准备告白
  scene_64_new: {
    id: 'scene_64_new',
    text: `你面试完走出公司，把雏菊书签小心翼翼收好，放进衬衫口袋，贴在心口的位置。你在楼下的花店又买了一束雏菊，和书签上的图案一模一样。手里拿着花，心里默念告白的话：“苏晚，我喜欢你，不是书签上的客套话，是想每天陪你煮咖啡、看店、聊邓丽君的歌，想把拾光的温柔，变成我们的日常。”`,
    image: '/images/scene_prepare_confess.png',
    imageText: '收好书签买雏菊，默念告白的话',
    ambient: ['bookmark_collect', 'flower_buy', 'heartbeat_fast', 'confess_murmur'],
    audio: 'prepare_confess_soft',
    voice: 'voice_64_new',
    voiceText: '一枚书签，一束雏菊，告白的话在心里念了无数遍，只想亲口说给她听。',
    choices: [
      { text: '快步走向咖啡店，想立刻告白', next: 'scene_71_new' },
      { text: '先给苏晚发消息“面试完啦，有惊喜”', next: 'scene_59_new' },
      { text: '在咖啡店门口深呼吸，整理情绪', next: 'scene_77_new' },
      { text: '绕路买她爱吃的提拉米苏，搭配告白', next: 'scene_74_new' }
    ]
  },

  // 八卦分支 - scene_65_new：问张阿姨苏晚的小秘密
  scene_65_new: {
    id: 'scene_65_new',
    text: `你问张阿姨“苏晚还和你说什么了”，张阿姨笑着压低声音：“这丫头总说你煮咖啡笨手笨脚的，却又天天盼着你来，还说要把爷爷的配方教给你，这不是喜欢你是什么？”你心跳加速，张阿姨拍你的胳膊：“小伙子主动点，别让人家姑娘等！”你谢过张阿姨，走进地铁站，心里的告白话，又清晰了几分。`,
    ambient: ['aunt_chat', 'secret_talk', 'heartbeat_fast', 'subway'],
    audio: 'aunt_gossip_soft',
    voice: 'voice_65_new',
    voiceText: '张阿姨的一句悄悄话，让你确定了她的心意，原来喜欢早就双向奔赴了。',
    choices: [
      { text: '更自信地走进面试间', next: 'scene_70_new' },
      { text: '面试完立刻告白，不犹豫', next: 'scene_71_new' },
      { text: '告诉张阿姨“面试完就告白”', next: 'scene_66_new' },
      { text: '想给苏晚一个惊喜，先不告诉她', next: 'scene_52_new' }
    ]
  },

  // 承诺分支 - scene_66_new：和张阿姨约定，请她喝拿铁
  scene_66_new: {
    id: 'scene_66_new',
    text: `你和张阿姨说“面试完请你喝拿铁”，张阿姨笑着说：“不用请我，你要是能和小晚成了，我请你们俩喝！”她还塞给你一把糖：“给小晚的，她煮咖啡总舍不得放糖，你帮我多放两勺。”你收下糖，走进公司，心里想着——等面试完，不仅要请张阿姨喝拿铁，还要和苏晚一起，给她煮放满糖的咖啡。`,
    ambient: ['sugar_give', 'soft_talk', 'promise_coffee', 'footstep'],
    audio: 'promise_aunt_soft',
    voice: 'voice_66_new',
    voiceText: '和张阿姨的小约定，一把甜甜的糖，都是属于你们的小美好。',
    choices: [
      { text: '把糖收进包里，面试完给苏晚', next: 'scene_50_new' },
      { text: '面试时想起这个约定，更有动力', next: 'scene_70_new' },
      { text: '告诉苏晚“张阿姨给你带糖了”', next: 'scene_59_new' },
      { text: '面试完和张阿姨、苏晚一起喝咖啡', next: 'scene_78_new' }
    ]
  },

  // 细心分支 - scene_67_new：寄存豆浆，怕凉了
  scene_67_new: {
    id: 'scene_67_new',
    text: `你把无糖豆浆寄存在文创公司前台，叮嘱前台小姐姐：“麻烦帮我热一下，等我面试完拿，要送给喜欢的女孩。”前台小姐姐笑着答应：“放心吧，肯定给你热得暖暖的，告白成功哦！”面试结束后，你拿回温热的豆浆，揣进怀里，想着苏晚喝到热豆浆时的笑容，脚步都变得轻快起来。`,
    ambient: ['soy_milk_check', 'soft_talk', 'warm_keep', 'footstep_fast'],
    audio: 'keep_soy_milk_soft',
    voice: 'voice_67_new',
    voiceText: '一杯温热的豆浆，一份细心的叮嘱，只想把最好的，都给她。',
    choices: [
      { text: '拿着豆浆，走向拾光咖啡店', next: 'scene_73_new' },
      { text: '给苏晚发消息“给你带了热豆浆”', next: 'scene_59_new' },
      { text: '在咖啡店门口，把豆浆和花一起递过去', next: 'scene_71_new' },
      { text: '先喝一口豆浆，确认温度刚好', next: 'scene_50_new' }
    ]
  },

  // 解压分支 - scene_68_new：候场时听苏晚语音
  scene_68_new: {
    id: 'scene_68_new',
    text: `你在候场区戴上耳机，反复听苏晚的语音：“放心～焦糖玛奇朵给你留着，双倍糖也安排，等你回来～”她的声音软软的，像棉花糖一样，紧张的情绪慢慢消散。邻座的人问你：“听什么呢？这么放松。”你笑着摘下耳机：“听喜欢的人给我加油，比什么都管用。”`,
    ambient: ['earphone_voice', 'soft_relax', 'waiting_chat', 'voice_play'],
    audio: 'listen_voice_soft',
    voice: 'voice_68_new',
    voiceText: '耳机里她的声音，是最好的解压药，喜欢的人，总能给你无限的勇气。',
    choices: [
      { text: '摘下耳机，自信走进面试间', next: 'scene_70_new' },
      { text: '把语音设成闹铃，每天都能听到', next: 'scene_51_new' },
      { text: '面试完给她发语音，唱甜蜜蜜', next: 'scene_54_new' },
      { text: '告诉她“你的声音超治愈”', next: 'scene_59_new' }
    ]
  },

  // 惊喜分支 - scene_69_new：让花店送花到咖啡店
  scene_69_new: {
    id: 'scene_69_new',
    text: `你让花店老板晚点把雏菊送到拾光咖啡店，附了一张小卡片：“等我回来，有话对你说。”老板笑着说：“放心，肯定准时送到，保证给你制造惊喜。”面试结束后，你给老板发消息：“可以送了。”然后快步走向咖啡店，想看看苏晚收到花时的表情——肯定又惊又喜，像个小朋友。`,
    ambient: ['flower_delivery', 'card_write', 'phone_tap', 'footstep_fast'],
    audio: 'flower_delivery_soft',
    voice: 'voice_69_new',
    voiceText: '一束迟到的雏菊，一张神秘的卡片，只想给她一个甜甜的惊喜。',
    choices: [
      { text: '走到咖啡店门口，偷看她收花的样子', next: 'scene_77_new' },
      { text: '进店假装不知情，问“谁送的花呀”', next: 'scene_79_new' },
      { text: '等她问起卡片，再告白', next: 'scene_71_new' },
      { text: '先和她聊面试的事，再提花的事', next: 'scene_73_new' }
    ]
  },

  // 面试结果分支 - scene_70_new：面试顺利，等通知（非结局）
  scene_70_new: {
    id: 'scene_70_new',
    text: `你完成了所有面试环节，面试官笑着说：“你的表现很好，我们会在三天内给你通知，期待能和你共事，也期待能去拾光喝你说的焦糖玛奇朵。”你走出面试间，长舒一口气——不管结果如何，你都发挥出了最好的水平，而这一切，都离不开苏晚的鼓励。你掏出手机，第一个想联系的人，就是她。`,
    ambient: ['interview_end', 'soft_relax', 'phone_take', 'deep_breath'],
    audio: 'interview_smooth_soft',
    voice: 'voice_70_new',
    voiceText: '面试顺利结束，结果不重要，重要的是，你有了想立刻分享的人。',
    choices: [
      { text: '给苏晚发消息“面试超顺利，马上找你”', next: 'scene_73_new' },
      { text: '先买束雏菊，再去咖啡店', next: 'scene_64_new' },
      { text: '给朋友报喜，说“告白提上日程”', next: 'scene_55_new' },
      { text: '绕路买她爱吃的点心，带回店里', next: 'scene_74_new' },
      { text: '直接去咖啡店，准备告白', next: 'scene_71_new' }
    ]
  },

  // 告白核心分支 - scene_71_new：回到咖啡店，准备告白（未说透）
  scene_71_new: {
    id: 'scene_71_new',
    text: `你快步走到拾光咖啡店门口，推开门，风铃叮铃作响。苏晚正靠在吧台边煮咖啡，看到你回来，眼睛一亮：“回来啦？面试怎么样？”你手里拿着雏菊，心跳得飞快，走到她面前，把花递给她，刚想说“我喜欢你”，张阿姨却拎着菜篮子走进来：“小晚，小伙子，我来喝拿铁啦！”告白的话被打断，你只好把花塞给她，笑着说：“先给你的，面试的事慢慢说。”`,
    image: '/images/scene_confess_interrupt.png',
    imageText: '准备告白却被张阿姨打断，先把花递给苏晚',
    ambient: ['door_bell', 'heartbeat_fast', 'soft_talk', 'aunt_enter'],
    audio: 'confess_interrupt_soft',
    voice: 'voice_71_new',
    voiceText: '到嘴边的告白被打断，却把花递到她手里，心动藏不住，只差最后一句说出口。',
    choices: [
      { text: '和张阿姨聊面试的事，趁机铺垫', next: 'scene_78_new' },
      { text: '等张阿姨走后，再告白', next: 'scene_79_new' },
      { text: '假装淡定煮咖啡，找机会告白', next: 'scene_80_new' },
      { text: '约她晚上单独见面，说有话讲', next: 'scene_75_new' }
    ]
  },

  // 面试走神分支 - scene_72_new：走神想起咖啡约定，面试官包容
  scene_72_new: {
    id: 'scene_72_new',
    text: `你面试时不小心走神，想起和苏晚约定煮爷爷的手冲配方，想起周末的咖啡市集，想起她煮焦糖玛奇朵的样子。面试官轻轻敲了敲桌子，你回过神，不好意思地道歉：“对不起，想起和喜欢的女孩的咖啡约定了。”面试官笑着说：“没关系，年轻人有喜欢的人是好事，我们也看重真诚，你接着说。”你放松下来，把走神的内容变成回答的一部分，反而让面试官眼前一亮。`,
    ambient: ['distracted', 'soft_apology', 'interview_talk', 'soft_laugh'],
    audio: 'distracted_coffee_soft',
    voice: 'voice_72_new',
    voiceText: '面试时的走神，反而成了加分项，真诚的喜欢，从来都不是缺点。',
    choices: [
      { text: '完成面试，走出公司', next: 'scene_70_new' },
      { text: '面试后告诉苏晚“我走神想你了”', next: 'scene_59_new' },
      { text: '更想立刻见到她，快步走向咖啡店', next: 'scene_73_new' },
      { text: '买杯她喜欢的咖啡，带回店里道歉（逗她）', next: 'scene_74_new' }
    ]
  },

  // 回归咖啡店分支 - scene_73_new：回到店里，先聊面试
  scene_73_new: {
    id: 'scene_73_new',
    text: `你推开拾光咖啡店的门，苏晚立刻迎上来：“面试怎么样？快坐，焦糖玛奇朵给你留着，温度刚好。”你坐在窗边，喝着咖啡，和她聊面试的过程——聊到面试官也是咖啡爱好者，聊到爷爷的配方，聊到张阿姨给的橘子。她托着下巴认真听，时不时笑出声，阳光落在她的脸上，你看着她，觉得就算没通过面试，能这样和她聊天，也是最幸福的事。`,
    image: '/images/scene_chat_interview.png',
    imageText: '回到咖啡店和苏晚聊面试，她认真倾听超温柔',
    ambient: ['door_bell', 'soft_talk', 'coffee_drink', 'sunlight'],
    audio: 'chat_interview_shop_soft',
    voice: 'voice_73_new',
    voiceText: '回到熟悉的咖啡店，喝着她煮的咖啡，聊着面试的小事，温柔的日常，不过如此。',
    choices: [
      { text: '聊完面试，准备告白', next: 'scene_71_new' },
      { text: '帮她整理咖啡豆，趁机告白', next: 'scene_80_new' },
      { text: '约她周末去咖啡市集，顺便告白', next: 'scene_81_new' },
      { text: '先不告白，等面试结果出来再说', next: 'scene_82_new' }
    ]
  },

  // 贴心分支 - scene_74_new：买点心带回店里，投喂苏晚
  scene_74_new: {
    id: 'scene_74_new',
    text: `你面试完绕路去甜品店，买了苏晚爱吃的提拉米苏和曲奇，装进精致的盒子里。回到咖啡店，你把盒子递给她：“面试完的小奖励，给我的咖啡老师尝尝。”她惊喜地打开盒子，拿起一块曲奇咬了一口：“超好吃！是不是专门挑我爱吃的？”你笑着点头：“当然，我的咖啡学徒，这点记性还是有的。”`,
    image: '/images/scene_give_snacks.png',
    imageText: '买苏晚爱吃的点心带回店里，她超惊喜',
    ambient: ['dessert_shop', 'box_give', 'soft_laugh', 'cookie_eat'],
    audio: 'give_snacks_soft',
    voice: 'voice_74_new',
    voiceText: '一盒甜甜的点心，一份贴心的投喂，喜欢就是把她的喜好，都记在心里。',
    choices: [
      { text: '和她分吃提拉米苏，趁机告白', next: 'scene_71_new' },
      { text: '喂她吃曲奇，气氛超甜', next: 'scene_79_new' },
      { text: '把点心分给张阿姨，一起吃', next: 'scene_78_new' },
      { text: '聊起市集，说“买点心当市集的零食”', next: 'scene_81_new' }
    ]
  },

  // 约会分支 - scene_75_new：约定晚上一起吃晚饭
  scene_75_new: {
    id: 'scene_75_new',
    text: `你给苏晚发消息：“面试完啦，晚上一起吃晚饭吧？我知道一家超好吃的家常菜馆，主打甜口，和你的焦糖玛奇朵很配。”她很快回复：“好呀～不过我要先把店收拾好，大概六点关门，等我？”你回复：“我等你，六点准时在店门口等，顺便帮你收拾。”放下手机，你觉得晚上的晚饭，会是告白的最好时机。`,
    ambient: ['phone_tap', 'dinner_date', 'soft_expect', 'footstep'],
    audio: 'dinner_date_soft',
    voice: 'voice_75_new',
    voiceText: '一顿约定好的晚饭，成了告白的最佳时机，期待的不止是美食，还有和她的独处。',
    choices: [
      { text: '回到咖啡店，帮她收拾店铺', next: 'scene_80_new' },
      { text: '先去菜馆订位，选靠窗的位置', next: 'scene_83_new' },
      { text: '买束小雏菊，晚饭时送给她', next: 'scene_64_new' },
      { text: '准备告白的话，反复练习', next: 'scene_71_new' }
    ]
  },

  // 社交分支 - scene_76_new：和女生/面试官成朋友
  scene_76_new: {
    id: 'scene_76_new',
    text: `你和面试认识的女生/面试官交换了联系方式，她/他说：“等你入职了，我们一起去拾光喝咖啡，我还想尝尝那个‘好运咖啡’。”你笑着答应：“没问题，到时候让苏晚煮，她的咖啡超棒。”回到咖啡店，你和苏晚说起这件事，她笑着说：“好呀，欢迎来喝，不过要收双倍的版权费～”`,
    ambient: ['contact_exchange', 'soft_talk', 'coffee_promise', 'soft_laugh'],
    audio: 'make_friend_soft',
    voice: 'voice_76_new',
    voiceText: '一场面试，不仅收获了机会，还多了朋友，而她，是这一切的美好开端。',
    choices: [
      { text: '和苏晚聊市集，说多带个人热闹', next: 'scene_81_new' },
      { text: '趁机告白“不过我的咖啡，只煮给你喝”', next: 'scene_71_new' },
      { text: '等入职后，带同事来喝咖啡', next: 'scene_82_new' },
      { text: '和新朋友分享你和苏晚的小故事', next: 'scene_55_new' }
    ]
  },

  // 告白前分支 - scene_77_new：咖啡店门口深呼吸，偷看她
  scene_77_new: {
    id: 'scene_77_new',
    text: `你站在咖啡店门口，深吸一口气，反复练习告白的话。透过玻璃窗，你看到苏晚正把你送的雏菊插进花瓶里，动作温柔，嘴角还带着笑。她抬头看到窗外的你，冲你挥手，笑着指了指花瓶里的花。你看着她的笑容，觉得所有的紧张都消失了——就算被拒绝，能看到她的笑容，也值了。`,
    image: '/images/scene_peek_suwan.png',
    imageText: '在咖啡店门口深呼吸，偷看苏晚插雏菊',
    ambient: ['deep_breath', 'window_peek', 'soft_smile', 'wave_hand'],
    audio: 'peek_soft',
    voice: 'voice_77_new',
    voiceText: '窗外的偷看，她温柔的笑容，让告白的勇气，满到快要溢出来。',
    choices: [
      { text: '推开门，走进店里告白', next: 'scene_71_new' },
      { text: '给她发消息“窗外有个喜欢你的人”', next: 'scene_59_new' },
      { text: '买瓶她喜欢的气泡水，再进去', next: 'scene_74_new' },
      { text: '等张阿姨走后，再进去告白', next: 'scene_79_new' }
    ]
  },

  // 张阿姨助攻分支 - scene_78_new：和张阿姨一起喝咖啡，助攻告白
  scene_78_new: {
    id: 'scene_78_new',
    text: `你和张阿姨、苏晚坐在窗边喝咖啡，张阿姨故意说：“小晚，这小伙子面试这么顺利，都是你的功劳吧？要不你俩凑一对，以后我喝咖啡都有免费的了。”苏晚的脸一下子红了，低头抠着杯子：“张阿姨别乱开玩笑。”你笑着说：“要是苏晚愿意，别说免费喝咖啡，我天天煮给你们喝。”张阿姨拍桌子：“好！我就等你这句话！”`,
    ambient: ['soft_talk', 'tease_blush', 'table_tap', 'soft_laugh'],
    audio: 'aunt_assist_soft',
    voice: 'voice_78_new',
    voiceText: '张阿姨的神助攻，让告白的话差点说出口，她脸红的样子，就是最好的答案。',
    choices: [
      { text: '等张阿姨走后，正式告白', next: 'scene_79_new' },
      { text: '顺着话头告白“苏晚，我喜欢你”', next: 'scene_71_new' },
      { text: '假装淡定，转移话题聊市集', next: 'scene_81_new' },
      { text: '约张阿姨当告白见证人', next: 'scene_84_new' }
    ]
  },

  // 独处告白分支 - scene_79_new：张阿姨走后，独处准备告白
  scene_79_new: {
    id: 'scene_79_new',
    text: `张阿姨走后，店里只剩下你和苏晚，空气里飘着咖啡和雏菊的香气。你走到她面前，她正低头整理咖啡笔记，书签夹在里面，雏菊的图案格外显眼。你轻声说：“苏晚，我有话想对你说。”她抬起头，眼里带着期待，放下笔记：“你说，我听着。”你看着她的眼睛，刚要说出“我喜欢你”，门口的风铃却响了——有客人来了。`,
    ambient: ['silence_soft', 'soft_talk', 'door_bell', 'heartbeat_fast'],
    audio: 'alone_confess_interrupt_soft',
    voice: 'voice_79_new',
    voiceText: '好不容易的独处，告白的话又被打断，却让心动在沉默里，悄悄发酵。',
    choices: [
      { text: '先招待客人，等客人走后告白', next: 'scene_80_new' },
      { text: '让客人稍等，先说最重要的话', next: 'scene_71_new' },
      { text: '约她打烊后见面，说有话讲', next: 'scene_75_new' },
      { text: '把告白的话写在纸条上，递给她', next: 'scene_85_new' }
    ]
  },

  // 日常互动分支 - scene_80_new：一起收拾店铺，找机会告白
  scene_80_new: {
    id: 'scene_80_new',
    text: `你帮苏晚收拾店铺，她擦杯子，你擦桌子，邓丽君的《甜蜜蜜》在店里轻轻播放。你擦到吧台时，看到她的咖啡笔记放在那里，书签露出来一角。你拿起笔记，翻到那页有爷爷配方的纸，轻声说：“等我入职了，我们一起煮这个配方吧，煮给奶奶喝。”她回头看你，眼里有光：“好呀，我早就想煮了，就是不敢一个人。”你看着她，告白的话到了嘴边：“苏晚，我...”`,
    ambient: ['clean_shop', 'soft_sing', 'book_page', 'soft_talk'],
    audio: 'clean_shop_confess_soft',
    voice: 'voice_80_new',
    voiceText: '一起收拾店铺的温柔日常，告白的话到了嘴边，只差最后一个契机。',
    choices: [
      { text: '说完“我喜欢你”，认真告白', next: 'scene_71_new' },
      { text: '先不说，等打烊后单独说', next: 'scene_75_new' },
      { text: '转移话题，聊市集的准备', next: 'scene_81_new' },
      { text: '牵起她的手，用行动代替告白', next: 'scene_86_new' }
    ]
  },

  // 市集分支 - scene_81_new：聊咖啡市集，约定告白
  scene_81_new: {
    id: 'scene_81_new',
    text: `你和苏晚聊起周末的咖啡市集，她说：“我想找哥伦比亚的焦糖豆，还想听听歌手唱《甜蜜蜜》。”你故作神秘：“我准备了一个惊喜，到时候给你。”她好奇地追问：“什么惊喜？现在就告诉我！”你笑着说：“秘密，到市集就知道了——不过要是我告白成功，这个惊喜就双倍。”她的脸又红了，却笑着说：“那我期待你的惊喜和告白。”`,
    ambient: ['market_talk', 'secret_surprise', 'soft_blush', 'soft_laugh'],
    audio: 'market_surprise_soft',
    voice: 'voice_81_new',
    voiceText: '市集的惊喜，告白的约定，温柔的期待，都藏在周末的阳光里。',
    choices: [
      { text: '准备市集的惊喜，练唱《甜蜜蜜》', next: 'scene_87_new' },
      { text: '提前去市集踩点，找最好的咖啡豆摊位', next: 'scene_88_new' },
      { text: '告白的话写在市集的明信片上', next: 'scene_85_new' },
      { text: '等市集当天，在歌手摊位前告白', next: 'scene_89_new' }
    ]
  },

  // 等待结果分支 - scene_82_new：等面试结果，日常看店
  scene_82_new: {
    id: 'scene_82_new',
    text: `你决定等面试结果出来再告白，这段时间就每天来店里帮忙。你煮咖啡的手艺越来越熟练，甚至能煮出和苏晚差不多的焦糖玛奇朵。张阿姨每次来都夸：“小伙子越来越厉害，快把小晚的手艺都学走了。”苏晚笑着说：“他学走了，我就可以偷懒了。”你看着她，心里想着——等结果出来，不管过没过，都要把喜欢说出口。`,
    ambient: ['shop_help', 'coffee_make', 'soft_talk', 'aunt_praise'],
    audio: 'wait_result_shop_soft',
    voice: 'voice_82_new',
    voiceText: '等结果的日子里，每天的看店日常，都是温柔的铺垫，告白只是时间问题。',
    choices: [
      { text: '收到面试通过的消息，立刻告白', next: 'scene_90_new' },
      { text: '收到面试未通过的消息，依然告白', next: 'scene_91_new' },
      { text: '不等结果，市集当天告白', next: 'scene_81_new' },
      { text: '打烊后送她回家，路上告白', next: 'scene_75_new' }
    ]
  },

  // 晚餐准备分支 - scene_83_new：订菜馆位置，准备告白（补全原有+保持结构）
  scene_83_new: {
    id: 'scene_83_new',
    text: `你提前去家常菜馆订了靠窗的位置，还让老板准备了一小束雏菊，放在桌子中央。老板笑着说：“小伙子准备告白吧？放心，我给你们留安静的位置，保证不打扰。”你谢过老板，回到咖啡店接苏晚，她已经收拾好店，穿着浅粉色的裙子，看到你就笑着走过来：“走吧，去吃好吃的～”你看着她，觉得今晚的告白，一定会成功。`,
    image: '/images/scene_reserve_restaurant.png',
    imageText: '订好晚餐位置，准备雏菊，期待告白',
    ambient: ['restaurant_book', 'flower_prepare', 'soft_talk', 'walk_together'],
    audio: 'reserve_dinner_soft',
    voice: 'voice_83_new',
    voiceText: '一顿精心准备的晚餐，一束藏在桌角的雏菊，告白的氛围，刚刚好。',
    choices: [
      { text: '和她走去菜馆，路上聊日常', next: 'scene_92_new' }, // 新增分支1
      { text: '在去菜馆的路上，先告白', next: 'scene_93_new' }, // 新增分支2
      { text: '等上菜后，拿出雏菊告白', next: 'scene_94_new' }, // 新增分支3
      { text: '假装淡定吃饭，找机会告白', next: 'scene_95_new' }  // 新增分支4
    ]
  },

  // 新增分支1 - scene_92_new：走路去菜馆，聊起爷爷的咖啡配方（日常升温）
  scene_92_new: {
    id: 'scene_92_new',
    text: `你和苏晚并肩走在去菜馆的路上，晚风轻轻吹起她的发梢，她顺手把头发别到耳后，指尖蹭到你的胳膊，两人都愣了一下，又笑着错开。你聊起爷爷的手冲配方：“面试时面试官还问我，为什么想做文创，我就说想把爷爷的咖啡故事做成小册子。”她眼睛亮晶晶的：“我早就想整理爷爷的配方了，要是你入职了，我们一起做，封面就画雏菊。”走到菜馆门口，你偷偷攥紧口袋里的告白纸条，心跳慢慢变快。`,
    image: '/images/scene_walk_talk_coffee.png',
    imageText: '和苏晚走路去菜馆，聊爷爷的咖啡配方',
    ambient: ['walk_wind', 'soft_talk', 'hair_tuck', 'heartbeat_slow'],
    audio: 'walk_talk_coffee_soft',
    voice: 'voice_92_new',
    voiceText: '晚风里的并肩同行，聊起共同的期待，告白的话，藏在温柔的日常里。',
    choices: [
      { text: '进店先给她拉开椅子，细节拉满', next: 'scene_94_new' },
      { text: '趁等菜时，给她看市集的踩点照片', next: 'scene_88_new' },
      { text: '聊起邓丽君的《甜蜜蜜》，轻声哼两句', next: 'scene_87_new' },
      { text: '偷偷把雏菊藏在身后，等时机拿出来', next: 'scene_93_new' }
    ]
  },

  // 新增分支2 - scene_93_new：路上告白被打断，却有小甜蜜（心动铺垫）
  scene_93_new: {
    id: 'scene_93_new',
    text: `你和苏晚走在路灯下，看着她被灯光映得软软的侧脸，忍不住开口：“苏晚，我...”刚说出两个字，路边的小猫突然蹭到她脚边，她蹲下来摸小猫，轻声说：“好可爱呀，是不是饿了？”你也蹲下来，从包里拿出早上张阿姨给的糖，掰成小块喂小猫：“等喂完它，我有话对你说。”她抬头看你，眼里带着笑意：“什么话呀？还神神秘秘的。”你捏了捏手里的雏菊，笑着说：“秘密，吃完晚饭告诉你。”`,
    image: '/images/scene_road_confess_cat.png',
    imageText: '路上想告白被小猫打断，和苏晚一起喂猫',
    ambient: ['street_light', 'cat_rub', 'soft_feed', 'secret_talk'],
    audio: 'road_confess_cat_soft',
    voice: 'voice_93_new',
    voiceText: '被小猫打断的告白，却多了一份温柔的小插曲，喜欢藏在喂猫的瞬间里。',
    choices: [
      { text: '喂完猫，牵起她的手继续走', next: 'scene_92_new' },
      { text: '把雏菊别在她的发间，逗她开心', next: 'scene_94_new' },
      { text: '和她约定，晚饭後去喂流浪猫', next: 'scene_95_new' },
      { text: '先去菜馆，把小猫的事记下来想做文创', next: 'scene_70_new' }
    ]
  },

  // 新增分支3 - scene_94_new：上菜后拿雏菊，却先聊咖啡（氛围铺垫）
  scene_94_new: {
    id: 'scene_94_new',
    text: `菜上桌后，你刚要拿起桌中央的雏菊，苏晚却先给你夹了一块糖醋排骨：“尝尝这个，和我的焦糖玛奇朵一样甜。”你咬了一口，确实甜到心里，她托着下巴说：“这家店的老板和我爷爷认识，小时候爷爷总带我来吃，那时候我还嫌排骨太甜。”你拿起雏菊，轻轻放在她手边：“甜的才好呀，就像遇到你之后的日子，都是甜的。”她的脸微红，拿起雏菊闻了闻：“你嘴怎么突然这么甜？是不是偷偷练过？”`,
    image: '/images/scene_dinner_coffee_talk.png',
    imageText: '晚餐桌上聊童年，把雏菊放在苏晚手边',
    ambient: ['dinner_table', 'food_taste', 'flower_smell', 'soft_blush'],
    audio: 'dinner_coffee_talk_soft',
    voice: 'voice_94_new',
    voiceText: '餐桌上的甜排骨，手边的雏菊，童年的小故事，告白的氛围，甜到刚好。',
    choices: [
      { text: '顺着话头说“只对你甜”，靠近告白', next: 'scene_84_new' },
      { text: '聊起市集，说要给她煮焦糖豆咖啡', next: 'scene_81_new' },
      { text: '先拍张她拿雏菊的照片，存进相册', next: 'scene_54_new' },
      { text: '假装去洗手间，平复告白的紧张', next: 'scene_95_new' }
    ]
  },

  // 新增分支4 - scene_95_new：吃饭时假装淡定，却有小互动（细节心动）
  scene_95_new: {
    id: 'scene_95_new',
    text: `你假装淡定地吃饭，却总忍不住看苏晚——她吃糖醋排骨时会抿嘴笑，喝桂花酿时会轻轻皱眉（怕甜），和你说话时眼睛会弯成月牙。你偷偷给她的碗里夹了一块她爱吃的南瓜饼，她抬头看你：“你怎么知道我爱吃这个？”你笑着说：“偷偷记的，就像你记我不爱吃香菜一样。”她放下筷子，托着下巴看你：“你是不是有话想对我说？从咖啡店出来就怪怪的。”你攥紧手里的雏菊书签，刚要开口，老板却送来一碗甜汤：“送你们的，祝有情人终成眷属～”`,
    ambient: ['dinner_eat', 'food_clip', 'soft_tease', 'boss_gift'],
    audio: 'dinner_calm_soft',
    voice: 'voice_95_new',
    voiceText: '假装淡定的吃饭，藏不住的细心，老板的一碗甜汤，让告白的勇气又多了一分。',
    choices: [
      { text: '借老板的话头，说“老板说得对”', next: 'scene_84_new' },
      { text: '先喝甜汤，说“喝完再告诉你”', next: 'scene_94_new' },
      { text: '牵起她的手，摸一摸她的指尖', next: 'scene_86_new' },
      { text: '约她饭后散步，在河边告白', next: 'scene_92_new' }
    ]
  },
  scene_96_new: {
    id: 'scene_96_new',
    text: `你和苏晚走在去菜馆的路上，借着聊入职的话题问她：“如果我入职文创岗，后续可能要去上海总部轮岗半年，你会不会觉得远？”她脚步顿了一下，低头踢了踢路边的石子，声音轻轻的：“我爷爷的咖啡馆离不开人，我走不开的…之前也有人和我提过异地，最后都不了了之。”你攥紧手里的雏菊，想说“我可以回来”，却又怕只是空头承诺。她抬头勉强笑了笑：“先不想这些啦，今晚好好吃饭，难得你这么用心订位置。”但你能看出，她眼里藏着没说出口的顾虑。`,
    image: '/images/scene_talk_future_distance.png',
    imageText: '聊入职轮岗，苏晚透露异地无法兼顾咖啡馆的顾虑',
    ambient: ['walk_silent', 'soft_sigh', 'stone_kick', 'heart_sink'],
    audio: 'talk_future_distance_sad',
    voice: 'voice_96_new',
    voiceText: '未来的距离，像晚风里的一道坎，雏菊的甜，突然掺了点涩。',
    choices: [
      { text: '转移话题，聊小时候的趣事，假装没察觉', next: 'scene_95_new' }, // 逃避顾虑，仍走甜向但有伏笔
      { text: '认真问她，愿不愿意等我轮岗回来', next: 'scene_98_new' }, // 深入顾虑，加剧遗憾铺垫
      { text: '说“我可以放弃轮岗”，试探她的态度', next: 'scene_99_new' }, // 理念分歧铺垫
      { text: '沉默着牵她的手，先去菜馆吃饭', next: 'scene_94_new' } // 暂时搁置，但顾虑仍在
    ]
  },

  // 新增遗憾分支2 - scene_97_new：提相亲话题，暴露家人安排（无法在一起铺垫）
  scene_97_new: {
    id: 'scene_97_new',
    text: `你借着张阿姨的话试探苏晚：“张阿姨昨天还和我说，有人给你介绍相亲对象？”她夹了夹刘海，眼神闪躲了一下：“我妈安排的，推不掉，就见了一次面，没什么感觉。”你心里一沉，追问：“那你打算继续见吗？”她端起水杯喝了一口，没直接回答：“我爷爷身体不太好，我妈总说，找个本地稳定的，能照顾家里…你还年轻，有很多选择。”你看着桌中央的雏菊，突然觉得这束花，好像没那么应景了。`,
    image: '/images/scene_talk_blind_date.png',
    imageText: '聊起相亲话题，苏晚透露家人希望她找本地稳定的对象',
    ambient: ['dinner_silent', 'cup_sip', 'eye_avoid', 'heart_heavy'],
    audio: 'talk_blind_date_sad',
    voice: 'voice_97_new',
    voiceText: '家人的期待，像一层薄纱隔在中间，告白的话，突然哽在喉咙里。',
    choices: [
      { text: '问她“你心里到底想选什么”，逼她表态', next: 'scene_98_new' }, // 激化矛盾
      { text: '假装不在意，说“相亲也挺好，多认识人”', next: 'scene_95_new' }, // 隐藏情绪，遗憾升级
      { text: '聊回爷爷的咖啡，试图拉回甜向氛围', next: 'scene_92_new' }, // 逃避话题，但伏笔仍在
      { text: '说“我会努力留在本地”，承诺却没底气', next: 'scene_99_new' } // 无力承诺，铺垫遗憾
    ]
  },

  // 新增遗憾分支3 - scene_98_new：深入顾虑，暴露核心分歧（无法在一起关键铺垫）
  scene_98_new: {
    id: 'scene_98_new',
    text: `你认真追问苏晚的顾虑，她终于红了眼眶：“不是我不想等，也不是我在意异地，是我怕…怕你只是一时新鲜，怕爷爷不在了，我连个依靠都没有。”你伸手想擦她的眼泪，她却轻轻躲开了：“你有你的梦想，我有我的责任，我们好像…从一开始就不在一条路上。”你看着她躲开的手，手里的雏菊花瓣掉了一片，落在桌上，像一句没说出口的抱歉。`,
    image: '/images/scene_talk_core_conflict.png',
    imageText: '苏晚袒露核心顾虑，两人暴露根本的人生选择分歧',
    ambient: ['tear_silence', 'petal_fall', 'hand_avoid', 'breath_heavy'],
    audio: 'talk_core_conflict_sad',
    voice: 'voice_98_new',
    voiceText: '人生的岔路口，爱意抵不过现实的拉扯，雏菊落了一片，心动也凉了一分。',
    choices: [
      { text: '抱住她，说“我会改我的规划”', next: 'scene_99_new' }, // 妥协但无意义
      { text: '沉默离开，去洗手间平复情绪', next: 'scene_95_new' }, // 逃避，遗憾加深
      { text: '说“我懂了，先吃饭吧”，放弃告白念头', next: 'scene_100_new' }, // 新增：暂时放弃告白
      { text: '问“那我们还有可能吗”，最后确认', next: 'scene_97_new' } // 回到之前的分歧点
    ]
  },

  // 新增遗憾分支4 - scene_99_new：理念分歧，暴露价值观差异（无法在一起关键铺垫）
  scene_99_new: {
    id: 'scene_99_new',
    text: `你说愿意放弃上海轮岗，苏晚却摇了摇头：“不是放弃不放弃的问题，是你不该为我放弃。你喜欢文创，喜欢去不同的城市看风景，我却只想守着爷爷的咖啡馆，守着这个小地方。”她拿起桌上的雏菊，递给你：“这花很好看，但就像我们，好看却不适合。”你接过雏菊，花瓣已经蔫了一点，就像你此刻的心情——喜欢是真的，但不合适，好像也是真的。`,
    image: '/images/scene_talk_value_conflict.png',
    imageText: '苏晚点破价值观差异，两人喜欢却不合适的核心矛盾',
    ambient: ['flower_wilt', 'voice_soft', 'table_silent', 'heart_break_light'],
    audio: 'talk_value_conflict_sad',
    voice: 'voice_99_new',
    voiceText: '喜欢和合适是两回事，雏菊蔫了，告白的勇气，也跟着散了。',
    choices: [
      { text: '把雏菊扔了，说“我不想将就”', next: 'scene_100_new' }, // 新增：放弃关系铺垫
      { text: '把雏菊收好，说“我再想想”', next: 'scene_96_new' }, // 回到异地顾虑点
      { text: '聊回晚餐，说“先把这顿饭吃完”', next: 'scene_94_new' }, // 暂时搁置，矛盾仍在
      { text: '问她“真的没有一点余地吗”', next: 'scene_98_new' } // 回到核心分歧点
    ]
  },

  // 新增过渡场景 - scene_100_new：暂时放弃告白，氛围遗憾（非最终结局）
  scene_100_new: {
    id: 'scene_100_new',
    text: `你放弃了告白的念头，默默吃着饭，苏晚也没说话，桌上的甜排骨变得寡淡，桂花酿的甜也压不住心里的涩。老板送来甜汤，笑着说“有情人终成眷属”，你和苏晚对视一眼，都勉强笑了笑，却没接话。吃完饭后，你送她回咖啡店，她站在门口说：“谢谢你的晚餐，雏菊很好看。”你想说点什么，却最终只说了“早点休息”，看着她关上门，手里的告白纸条，被你揉成了一团。`,
    image: '/images/scene_give_up_confess.png',
    imageText: '放弃告白，晚餐在沉默中结束，两人氛围疏离',
    ambient: ['dinner_silent', 'food_tasteless', 'door_close', 'paper_crumple'],
    audio: 'give_up_confess_sad',
    voice: 'voice_100_new',
    voiceText: '没说出口的告白，揉成团的纸条，晚风里的告别，只剩遗憾的余温。',
    choices: [
      { text: '转身离开，不再回头（遗憾加深）', next: 'scene_101_new' }, // 指向更遗憾的铺垫（非结局）
      { text: '敲门，说“我还有话想对你说”（挽回）', next: 'scene_94_new' }, // 回到甜向分支
      { text: '把揉皱的纸条塞进门缝，默默离开', next: 'scene_102_new' }, // 新增遗憾铺垫
      { text: '去便利店买瓶酒，坐在路边发呆', next: 'scene_103_new' } // 新增情绪过渡
    ]
  },
  // 新增遗憾分支1 - scene_101_new：转身离开，遗憾加深（无法在一起铺垫）
  scene_101_new: {
    id: 'scene_101_new',
    text: `你转身离开，没有回头，晚风把菜馆的香味吹散，也把手里雏菊的淡淡清香吹没了。走在空荡的街上，手机亮了一下，是苏晚发来的消息：“纸条是不是忘拿了？我在门缝里看到一角。”你盯着消息看了很久，手指悬在输入框上，却不知道该回什么——说“是告白的话”，怕打破此刻的平静；说“没什么”，又舍不得这份仅存的牵连。最后只回了一句“早点睡”，把手机塞回口袋，脚步却慢了下来，心里清楚，有些话没说出口，就再也没机会了。`,
    image: '/images/scene_turn_leave_sad.png',
    imageText: '转身离开后收到苏晚消息，却不知如何回应',
    ambient: ['street_empty', 'phone_light', 'typing_pause', 'step_slow'],
    audio: 'turn_leave_sad_soft',
    voice: 'voice_101_new',
    voiceText: '转身的瞬间，像关掉了一盏灯，消息里的温柔，成了抓不住的余温。',
    choices: [
      { text: '删除输入框的话，直接关机（切断联系）', next: 'scene_104_new' }, // 更深入的遗憾铺垫
      { text: '回“明天我再来找你”（试图挽回）', next: 'scene_92_new' }, // 回到甜向分支
      { text: '把雏菊扔到路边的花坛里（放下执念）', next: 'scene_103_new' }, // 情绪过渡
      { text: '去爷爷的老房子，翻出旧咖啡日记（转移情绪）', next: 'scene_105_new' } // 新的遗憾铺垫
    ]
  },

  // 新增遗憾分支2 - scene_102_new：纸条塞门缝，无声告白（无法在一起铺垫）
  scene_102_new: {
    id: 'scene_102_new',
    text: `你蹲下来，把揉皱的纸条一点点展平，尽量让字迹清晰些，然后小心地塞进门缝里——纸条上只写了一句话：“我喜欢你，像爷爷的咖啡，苦里藏甜。”塞完纸条，你轻轻敲了两下门，没等回应就转身走了。走了几步，听见门内有轻微的响动，你停住脚步，却没回头，心里盼着她看见，又怕她看见后，连朋友都做不成。回到家，你把那束蔫了的雏菊插在水杯里，看着花瓣一片片往下掉，就像心里的期待，一点点落空。`,
    image: '/images/scene_paper_note_door.png',
    imageText: '把告白纸条塞进门缝，敲了门却不敢等回应',
    ambient: ['paper_flatten', 'door_tap', 'petal_drop', 'heart_empty'],
    audio: 'paper_note_door_sad',
    voice: 'voice_102_new',
    voiceText: '门缝里的告白，像没说出口的心事，雏菊蔫了，喜欢也藏进了晚风里。',
    choices: [
      { text: '整夜守在咖啡店楼下，等她早上开门（卑微挽回）', next: 'scene_96_new' }, // 回到异地顾虑分支
      { text: '把水杯里的雏菊扔掉，删掉她的聊天记录（断联铺垫）', next: 'scene_104_new' },
      { text: '写一封长信，第二天托老板转交（情绪延续）', next: 'scene_101_new' },
      { text: '整理文创素材，把这份遗憾写进故事里（转移注意力）', next: 'scene_105_new' }
    ]
  },

  // 新增遗憾分支3 - scene_103_new：买酒发呆，直面遗憾（无法在一起铺垫）
  scene_103_new: {
    id: 'scene_103_new',
    text: `你走进便利店，拿了一瓶桂花酿（和晚餐喝的一样），坐在路边的长椅上，拧开瓶盖喝了一口，甜里带涩，和今晚的心情一模一样。对面就是苏晚的咖啡店，灯还亮着，能看到她在里面收拾的身影，她偶尔抬头看向窗外，却没注意到长椅上的你。你想起面试时说的“把爷爷的咖啡故事做成文创”，想起和她聊起雏菊时她的笑脸，想起她说“咖啡馆离不开人”的无奈——原来喜欢和合适，真的是两回事。酒喝了一半，你把剩下的酒倒进花坛里，对着咖啡店的方向说了一句“对不起”，不知道是对她，还是对自己。`,
    image: '/images/scene_drink_sit_road.png',
    imageText: '坐在路边喝桂花酿，看着咖啡店的苏晚，直面遗憾',
    ambient: ['convenience_store', 'drink_sip', 'bench_silent', 'window_look'],
    audio: 'drink_sit_road_sad',
    voice: 'voice_103_new',
    voiceText: '一口桂花酿，半分遗憾，看着窗里的她，才懂有些喜欢，只能藏在心底。',
    choices: [
      { text: '喝完酒，去敲咖啡店的门（冲动挽回）', next: 'scene_98_new' }, // 回到核心分歧分支
      { text: '把空酒瓶扔进垃圾桶，打车回家（逃避遗憾）', next: 'scene_101_new' },
      { text: '在手机里写告白草稿，却不发送（自我拉扯）', next: 'scene_102_new' },
      { text: '去菜馆找老板，聊聊他眼里的苏晚（侧面了解）', next: 'scene_105_new' }
    ]
  },

  // 新增辅助遗憾分支 - scene_104_new：切断联系，遗憾升级（非最终结局）
  scene_104_new: {
    id: 'scene_104_new',
    text: `你关掉手机，把雏菊扔进垃圾桶，刻意绕开每天上班必经的咖啡店，甚至申请了文创岗上海总部的优先轮岗——你想靠距离，把这份没说出口的喜欢压下去。一周后，张阿姨告诉你，苏晚的相亲对象经常去咖啡馆帮忙，还会给爷爷带药。你握着刚打印好的轮岗申请表，心里像被咖啡渣堵住了，明明是自己选的“离开”，却又忍不住难过：原来有些遗憾，一旦开始，就再也回不去了。`,
    image: '/images/scene_cut_contact_sad.png',
    imageText: '切断和苏晚的联系，申请上海轮岗，却得知她相亲对象的消息',
    ambient: ['phone_off', 'trash_drop', 'paper_form', 'aunt_talk'],
    audio: 'cut_contact_sad_heavy',
    voice: 'voice_104_new',
    voiceText: '刻意的疏远，像给自己的喜欢判了刑，轮岗的申请表，成了遗憾的注脚。',
    choices: [
      { text: '撕毁申请表，跑回咖啡店找她（最终挽回）', next: 'scene_94_new' },
      { text: '提交申请表，买去上海的车票（加深遗憾）', next: 'scene_106_new' }, // 更后续的铺垫
      { text: '找张阿姨问清楚相亲对象的事（不甘）', next: 'scene_97_new' }, // 回到相亲话题分支
      { text: '去爷爷的咖啡馆，坐一下午不说话（情绪沉淀）', next: 'scene_105_new' }
    ]
  },

  // 新增辅助遗憾分支 - scene_105_new：转移情绪，却难释怀（非最终结局）
  scene_105_new: {
    id: 'scene_105_new',
    text: `你翻出爷爷的咖啡日记，里面夹着一张泛黄的纸条，是奶奶写的：“咖啡要趁热喝，喜欢的人要趁早说。”你坐在爷爷的老藤椅上，翻着日记里的配方，想起和苏晚聊起这些时她的眼神，想起今晚没说出口的告白，眼泪突然掉在日记上，晕开了墨迹。窗外的晚风把雏菊的香味吹进来（是你早上忘在窗台的），你才发现，就算把注意力放在文创上，就算整理再多的咖啡故事，心里的那个缺口，还是填不上——那个缺口，是没说出口的“我喜欢你”。`,
    image: '/images/scene_coffee_diary_sad.png',
    imageText: '翻爷爷的咖啡日记，看到奶奶的纸条，忍不住落泪',
    ambient: ['diary_turn', 'tear_drop', 'ink_smudge', 'wind_smell'],
    audio: 'coffee_diary_sad_soft',
    voice: 'voice_105_new',
    voiceText: '爷爷的咖啡日记，奶奶的纸条，都在提醒喜欢要趁早，可我却错过了最好的时机。',
    choices: [
      { text: '把日记带给苏晚，聊爷爷的故事（温和挽回）', next: 'scene_92_new' },
      { text: '把纸条撕下来，夹在告白纸条里（补全告白）', next: 'scene_102_new' },
      { text: '给苏晚发消息，只问“爷爷的咖啡还好吗”（试探）', next: 'scene_96_new' },
      { text: '把日记锁起来，再也不碰（彻底逃避）', next: 'scene_104_new' }
    ]
  },

  // 新增先遗憾后完美分支 - scene_106_new：试探发消息，冷回应后主动破冰（过渡铺垫）
  scene_106_new: {
    id: 'scene_106_new',
    text: `你犹豫了半小时，还是给苏晚发了消息：“爷爷的手冲配方，你最近有试过吗？”等了两个小时，她才回了一句：“还好，就是少了点陈皮，味道差些。”没有多余的话，没有表情包，和之前叽叽喳喳和你聊咖啡的她判若两人。你盯着屏幕，心里又涩又慌——怕她真的放下了，又怕自己的试探太苍白。你咬咬牙，翻出爷爷日记里夹的陈皮干（是奶奶当年晒的），装在小布袋里，决定明天一早去咖啡店找她：就算先低头，也不想让这份喜欢，埋在咖啡渣里。`,
    image: '/images/scene_msg_test_sad.png',
    imageText: '发消息试探苏晚，冷回应后决定带陈皮干主动找她',
    ambient: ['phone_wait', 'msg_cold', 'bag_pack', 'resolve_soft'],
    audio: 'msg_test_sad_soft',
    voice: 'voice_106_new',
    voiceText: '冷掉的消息，暖着的陈皮干，先遗憾的试探，藏着想要和解的温柔。',
    choices: [
      { text: '连夜去咖啡店，敲門送陈皮干（先遗憾后完美-主动和解）', next: 'scene_109_new' },
      { text: '把陈皮干扔掉，删了消息记录（遗憾分支-放弃试探）', next: 'scene_108_new' },
      { text: '写一段长消息，解释今晚的顾虑（完美分支-坦诚）', next: 'scene_107_new' },
      { text: '先睡一觉，明天再说（情绪过渡-暂缓）', next: 'scene_101_new' }
    ]
  },

  // 新增完美分支 - scene_107_new：带日记找苏晚，温柔破冰（甜向铺垫）
  scene_107_new: {
    id: 'scene_107_new',
    text: `你抱着爷爷的咖啡日记走到咖啡店门口，苏晚正在擦杯子，看到你愣了一下，手里的抹布停在半空。你把日记放在柜台上，指着奶奶的纸条说：“我翻到这个，突然懂了奶奶说的‘趁热喝’——咖啡凉了就苦，喜欢藏久了就怯。”她低头看着纸条，指尖轻轻摸过墨迹，眼眶红了：“我以为你今晚说的‘早点休息’，是不想再聊了…”你伸手轻轻擦去她的眼泪：“是我怂，怕你觉得我只是一时冲动，怕异地、怕你家人的顾虑，却忘了问你，愿不愿意和我一起熬这份苦里的甜。”`,
    image: '/images/scene_diary_break_ice.png',
    imageText: '带咖啡日记找苏晚，用奶奶的纸条温柔破冰',
    ambient: ['door_open', 'paper_touch', 'tear_wipe', 'heart_warm'],
    audio: 'diary_break_ice_soft',
    voice: 'voice_107_new',
    voiceText: '咖啡日记里的温柔，擦去眼泪的手，遗憾的缺口，被坦诚的喜欢填满。',
    choices: [
      { text: '和她坐在咖啡店，聊爷爷的故事到天亮（完美分支-深度升温）', next: 'scene_92_new' },
      { text: '拿出告白纸条，正式告白（完美分支-核心甜向）', next: 'scene_94_new' },
      { text: '聊起轮岗的事，商量折中方案（完美分支-解决顾虑）', next: 'scene_96_new' },
      { text: '先去吃早餐，慢慢聊（情绪过渡-轻松）', next: 'scene_83_new' }
    ]
  },

  // 新增遗憾分支 - scene_108_new：锁日记删联系方式，彻底逃避（加深遗憾）
  scene_108_new: {
    id: 'scene_108_new',
    text: `你把爷爷的咖啡日记锁进柜子，又删掉和苏晚的聊天记录，甚至拉黑了她的号码——你怕再看到她的消息，会忍不住回头，怕再想起奶奶的纸条，会怪自己没勇气。第二天上班，你绕了三条街避开咖啡店，却在便利店看到同款的桂花酿，脚步顿住，想起那晚坐在路边的自己，突然觉得，逃避不是放下，是把喜欢压成了咖啡渣，埋在心底，挥之不去。`,
    image: '/images/scene_lock_diary_sad.png',
    imageText: '锁起咖啡日记删掉联系方式，绕路避开咖啡店却触景生情',
    ambient: ['lock_click', 'delete_msg', 'street_avoid', 'memory_sad'],
    audio: 'lock_diary_sad_heavy',
    voice: 'voice_108_new',
    voiceText: '锁起来的日记，删不掉的回忆，逃避的遗憾，像咖啡渣一样，藏在心底。',
    choices: [
      { text: '辞职，申请立刻去上海轮岗（遗憾分支-彻底远离）', next: 'scene_110_new' }, // 预留遗憾铺垫
      { text: '忍不住解锁日记，看奶奶的纸条（先遗憾后完美-动摇）', next: 'scene_106_new' },
      { text: '去张阿姨家，打听苏晚的近况（遗憾分支-不甘）', next: 'scene_97_new' },
      { text: '买一束新雏菊，放在咖啡店门口就走（情绪过渡-无声牵挂）', next: 'scene_102_new' }
    ]
  },

  // 新增先遗憾后完美分支 - scene_109_new：连夜送陈皮干，主动和解（甜向过渡）
  scene_109_new: {
    id: 'scene_109_new',
    text: `你连夜走到咖啡店，轻轻敲了三下门，苏晚披着外套开门，头发乱糟糟的，显然没睡。你把装着陈皮干的小布袋递给她：“我知道今晚我怂得离谱，怕这怕那，却忘了你也在等我一句真话。”她接过布袋，捏着里面的陈皮干，声音哑哑的：“我以为你走了，就不会回来了…”你伸手把她揽进怀里，下巴抵着她的头顶：“走了会回头，怂了会勇敢，只要你还在，我就敢把这份喜欢，熬成爷爷的手冲，苦里藏甜。”`,
    image: '/images/scene_chenpi_reconcile.png',
    imageText: '连夜送陈皮干，主动揽住苏晚和解',
    ambient: ['night_knock', 'coat_warm', 'hug_soft', 'heart_relief'],
    audio: 'chenpi_reconcile_soft',
    voice: 'voice_109_new',
    voiceText: '深夜的敲门声，暖乎乎的拥抱，先遗憾的退缩，抵不过想要在一起的温柔。',
    choices: [
      { text: '和她进屋，聊透异地和家人的顾虑（完美分支-解决问题）', next: 'scene_98_new' },
      { text: '先陪她熬一壶陈皮手冲，慢慢说（完美分支-氛围升温）', next: 'scene_107_new' },
      { text: '突然犹豫，松开拥抱（先遗憾后完美-小拉扯）', next: 'scene_106_new' },
      { text: '送完陈皮干就走，明天再聊（情绪过渡-暂缓）', next: 'scene_101_new' }
    ]
  },

  // 预留遗憾分支 - scene_110_new：申请立刻轮岗，彻底远离（非最终结局）
  scene_110_new: {
    id: 'scene_110_new',
    text: `你提交了立刻去上海轮岗的申请，收拾行李时翻出那束蔫掉的雏菊，还有没送出去的告白纸条。张阿姨来送你，塞给你一罐苏晚熬的陈皮酱：“她知道你要走，熬了一晚上，说你喜欢爷爷手冲里的陈皮味。”你捏着罐子，看着咖啡店的方向，眼泪掉在行李箱上——原来就算你逃到上海，这份没说出口的喜欢，还是会被陈皮酱的甜勾住，甩不掉，忘不掉。`,
    image: '/images/scene_apply_rotation_sad.png',
    imageText: '申请立刻去上海轮岗，收到苏晚熬的陈皮酱忍不住落泪',
    ambient: ['luggage_pack', 'jar_hold', 'tear_drop', 'regret_heavy'],
    audio: 'apply_rotation_sad_heavy',
    voice: 'voice_110_new',
    voiceText: '逃向上海的车票，甜到发涩的陈皮酱，遗憾的远离，藏着没说出口的回头。',
    choices: [
      { text: '撕毁轮岗申请，跑回咖啡店（先遗憾后完美-最终回头）', next: 'scene_109_new' },
      { text: '带着陈皮酱上车，删掉苏晚的号码（遗憾分支-硬撑）', next: 'scene_108_new' },
      { text: '给苏晚发最后一条消息“谢谢陈皮酱”（情绪过渡）', next: 'scene_101_new' },
      { text: '把陈皮酱扔掉，假装不在意（遗憾分支-自我欺骗）', next: 'scene_104_new' }
    ]
  },
  // 新增先遗憾后完美分支 - scene_111_new：撕毁申请跑回咖啡店，和解拉扯（甜向铺垫）
  scene_111_new: {
    id: 'scene_111_new',
    text: `你撕毁轮岗申请的瞬间，心里的石头落了地——比起未知的上海，你更怕错过眼前的人。一路跑向咖啡店，风把眼泪吹干，到门口时正好撞见苏晚在擦玻璃，她看到你手里的碎纸片，愣了愣：“你…没走？”你喘着气，举起那罐陈皮酱：“走了会回头，怂了会勇敢，奶奶说喜欢要趁早，我不想让爷爷的陈皮手冲，只剩回忆的甜。”她低头笑了，眼眶却红了，转身去后厨拿出爷爷的旧咖啡壶：“那正好，我刚烘了豆子，陪我熬一壶？”`,
    image: '/images/scene_tear_apply_run.png',
    imageText: '撕毁轮岗申请跑回咖啡店，苏晚拿出爷爷的咖啡壶邀你熬咖啡',
    ambient: ['paper_tear', 'run_wind', 'glass_wipe', 'coffee_bean_rustle'],
    audio: 'tear_apply_run_warm',
    voice: 'voice_111_new',
    voiceText: '撕碎的申请表，跑出来的勇气，陈皮酱的甜，终于追上了想要的人。',
    choices: [
      { text: '和她一起熬陈皮手冲，聊透所有顾虑（完美分支-深度和解）', next: 'scene_107_new' },
      { text: '拿出告白纸条，借着咖啡香告白（完美分支-核心甜向）', next: 'scene_94_new' },
      { text: '突然怯场，说“先聊聊轮岗的折中方案”（先遗憾后完美-小拉扯）', next: 'scene_96_new' },
      { text: '帮她擦完剩下的玻璃，再慢慢说（完美分支-细节升温）', next: 'scene_109_new' }
    ]
  },

  // 新增遗憾分支 - scene_112_new：带陈皮酱上车，硬撑的遗憾（加深遗憾）
  scene_112_new: {
    id: 'scene_112_new',
    text: `你带着陈皮酱上了去上海的高铁，删掉苏晚号码的那一刻，指尖都在抖。高铁开动后，你打开罐子闻了闻，陈皮的甜混着一丝苦，像极了没说出口的告白。邻座的乘客在喝手冲咖啡，香味飘过来，你想起和苏晚熬咖啡的夜晚，想起爷爷的日记，想起奶奶的纸条——你把陈皮酱塞进背包最深处，却忍不住盯着窗外倒退的风景，心里清楚：删掉的是号码，删不掉的是藏在咖啡香里的喜欢。`,
    image: '/images/scene_take_jar_train.png',
    imageText: '带着陈皮酱坐高铁去上海，删掉苏晚号码却触景生情',
    ambient: ['train_start', 'jar_hide', 'coffee_smell', 'view_backward'],
    audio: 'take_jar_train_sad',
    voice: 'voice_112_new',
    voiceText: '驶向上海的高铁，藏起来的陈皮酱，删掉的号码，遗憾像铁轨一样长。',
    choices: [
      { text: '在上海找同款陈皮，熬爷爷的手冲（遗憾分支-触景生情）', next: 'scene_115_new' },
      { text: '中途下车，买返程票找苏晚（先遗憾后完美-回头）', next: 'scene_111_new' },
      { text: '把陈皮酱送给上海同事，假装放下（遗憾分支-自我欺骗）', next: 'scene_108_new' },
      { text: '给张阿姨发消息，问苏晚的近况（遗憾分支-不甘）', next: 'scene_97_new' }
    ]
  },

  // 新增情绪过渡分支 - scene_113_new：发消息感谢，收到温柔回应（先遗憾后完美）
  scene_113_new: {
    id: 'scene_113_new',
    text: `你给苏晚发了“谢谢陈皮酱”，犹豫了很久才点击发送。半小时后，她回了消息，没有多余的话，只有一张照片：爷爷的咖啡壶里煮着陈皮手冲，旁边放着一束新鲜的雏菊，配文：“壶还留着你的位置，咖啡凉了可以再热。”你盯着照片看了很久，手指划过屏幕里的雏菊，突然懂了——她没放下，只是在等你先回头。你拿起外套，决定去咖啡店，把没说出口的话，趁热说。`,
    image: '/images/scene_send_msg_response.png',
    imageText: '发感谢消息后收到苏晚的咖啡照片，决定回头找她',
    ambient: ['msg_send', 'photo_view', 'petal_touch', 'coat_grab'],
    audio: 'send_msg_response_soft',
    voice: 'voice_113_new',
    voiceText: '一条简短的消息，一张温暖的照片，咖啡可以热，喜欢也来得及。',
    choices: [
      { text: '立刻去咖啡店，当面告白（完美分支-主动）', next: 'scene_111_new' },
      { text: '回“我也想喝你熬的咖啡”，试探回应（先遗憾后完美）', next: 'scene_106_new' },
      { text: '假装没懂，回“上海的工作我会好好做”（遗憾分支-嘴硬）', next: 'scene_112_new' },
      { text: '先整理告白纸条，再出发（完美分支-仪式感）', next: 'scene_102_new' }
    ]
  },

  // 新增遗憾分支 - scene_114_new：扔掉陈皮酱，自我欺骗的遗憾（深化逃避）
  scene_114_new: {
    id: 'scene_114_new',
    text: `你把陈皮酱扔进垃圾桶，假装不在意地拉着行李箱去车站，却在路过便利店时，停下了脚步——货架上摆着同款的陈皮干，和爷爷日记里夹的一模一样。你盯着陈皮干看了很久，想起苏晚熬酱时的样子，想起她擦咖啡店玻璃的侧脸，想起奶奶“喜欢要趁早”的纸条，却还是咬咬牙转身离开。上车前，你最后看了一眼咖啡店的方向，心里默念：就这样吧，遗憾总比失望好。`,
    image: '/images/scene_throw_jar_sad.png',
    imageText: '扔掉陈皮酱假装不在意，却因同款陈皮干触景生情',
    ambient: ['trash_throw', 'convenience_store', 'chenpi_stare', 'footstep_hesitate'],
    audio: 'throw_jar_sad_heavy',
    voice: 'voice_114_new',
    voiceText: '扔掉的陈皮酱，骗自己的不在意，便利店的陈皮干，戳穿了所有假装。',
    choices: [
      { text: '捡回陈皮酱，跑回咖啡店（先遗憾后完美-幡然醒悟）', next: 'scene_111_new' },
      { text: '买一包陈皮干带上车，留作念想（遗憾分支-自我妥协）', next: 'scene_112_new' },
      { text: '给张阿姨打电话，哭诉心里的遗憾（情绪过渡）', next: 'scene_105_new' },
      { text: '删掉所有和咖啡相关的照片（遗憾分支-彻底逃避）', next: 'scene_104_new' }
    ]
  },

  // 新增遗憾铺垫分支 - scene_115_new：上海找陈皮，触景生情（非最终结局）
  scene_115_new: {
    id: 'scene_115_new',
    text: `你在上海找了好几家老字号，终于买到和爷爷同款的陈皮，在租住的小公寓里熬手冲咖啡。咖啡煮好的瞬间，陈皮的香味飘满房间，却没有熟悉的笑声，没有苏晚递过来的雏菊，也没有爷爷的老藤椅。你坐在飘窗上，看着上海的夜景，突然觉得：再正宗的陈皮，再好喝的咖啡，少了想要分享的人，也只剩寡淡。你拿出手机，翻出被拉黑的苏晚号码，手指悬在“恢复”按钮上，迟迟不敢按下去。`,
    image: '/images/scene_shanghai_chenpi_sad.png',
    imageText: '在上海熬陈皮手冲，却因少了苏晚觉得寡淡，想恢复她的号码',
    ambient: ['chenpi_boil', 'night_view', 'phone_hover', 'silence_heavy'],
    audio: 'shanghai_chenpi_sad_soft',
    voice: 'voice_115_new',
    voiceText: '上海的陈皮手冲，少了她的味道，再繁华的夜景，也填不满心里的缺口。',
    choices: [
      { text: '恢复号码，发“我想喝你熬的咖啡”（先遗憾后完美-跨城挽回）', next: 'scene_113_new' },
      { text: '把陈皮收起来，专心投入工作（遗憾分支-麻木）', next: 'scene_108_new' },
      { text: '请假回小城，偷偷看一眼咖啡店（先遗憾后完美-试探）', next: 'scene_111_new' },
      { text: '把咖啡壶送给同事，彻底放下（遗憾分支-自我放弃）', next: 'scene_104_new' }
    ]
  },
  // 新增先遗憾后完美分支 - scene_116_new：跨城发消息，忐忑等回应（结局向铺垫）
  scene_116_new: {
    id: 'scene_116_new',
    text: `你恢复苏晚的号码，一字一句敲下“我想喝你熬的陈皮手冲，上海的陈皮再正宗，也熬不出爷爷的味道，更熬不出你的味道”，反复修改三遍才发送。消息发出去的那一刻，手心全是汗，你坐在飘窗上等了整整一夜，咖啡凉了又热，热了又凉，手机却始终没亮。天快亮时，你几乎要放弃，手机突然震动——是苏晚的消息：“咖啡壶一直给你留着，陈皮我晒了新的，你什么时候回来？”`,
    image: '/images/scene_shanghai_msg_wait.png',
    imageText: '跨城发挽回消息，等了一夜终于收到苏晚的回应',
    ambient: ['msg_type', 'coffee_reheat', 'phone_wait', 'dawn_light'],
    audio: 'shanghai_msg_wait_soft',
    voice: 'voice_116_new',
    voiceText: '跨城的消息，熬了一夜的咖啡，一句“等你回来”，把遗憾熬成了温柔的期待。',
    choices: [
      { text: '买最早的高铁票，立刻回小城（完美分支-双向奔赴）', next: 'scene_120_new' },
      { text: '回“我怕回来还是会有顾虑”（先遗憾后完美-坦诚顾虑）', next: 'scene_113_new' },
      { text: '假装没及时看到，隔小时再回（遗憾分支-嘴硬拉扯）', next: 'scene_112_new' },
      { text: '打电话给她，哽咽着说想见面（完美分支-情绪爆发）', next: 'scene_111_new' }
    ]
  },

  // 新增遗憾分支 - scene_117_new：上海麻木工作，刻意遗忘（结局向铺垫）
  scene_117_new: {
    id: 'scene_117_new',
    text: `你把陈皮锁进储物柜，全身心扑在上海的工作里，每天加班到深夜，用咖啡和方案填满所有空隙。同事约你去网红咖啡馆，你摆摆手说“不爱喝咖啡了”——不是不爱，是怕闻到陈皮味，怕想起那个守着老咖啡壶的人。三个月后，你拿到第一个项目奖金，走在上海的街头，想买一杯庆祝，却发现自己只会点“陈皮手冲”，店员说“没有这个口味”，你站在柜台前，突然红了眼：原来有些习惯，刻进骨子里，忘不掉的。`,
    image: '/images/scene_shanghai_work_numb.png',
    imageText: '在上海麻木工作刻意忘咖啡，却因点单触景生情',
    ambient: ['office_overtime', 'locker_click', 'cafe_reject', 'tear_hold'],
    audio: 'shanghai_work_numb_sad',
    voice: 'voice_117_new',
    voiceText: '填满时间的工作，填不满心里的缺口，一句“没有这个口味”，戳穿了所有假装。',
    choices: [
      { text: '请假回小城，和苏晚说清所有顾虑（先遗憾后完美-迟来的坦诚）', next: 'scene_118_new' },
      { text: '辞掉工作，换一座没有咖啡的城市（遗憾分支-彻底逃避）', next: 'scene_119_new' },
      { text: '网购爷爷同款陈皮，自己熬手冲（遗憾分支-自我沉溺）', next: 'scene_115_new' },
      { text: '给张阿姨打电话，问爷爷的咖啡馆还好吗（遗憾分支-不甘牵挂）', next: 'scene_97_new' }
    ]
  },

  // 新增先遗憾后完美分支 - scene_118_new：偷偷回城，咖啡店外的试探（结局向铺垫）
  scene_118_new: {
    id: 'scene_118_new',
    text: `你请假回小城，没敢告诉苏晚，只是站在咖啡店对面的街角，看着她忙前忙后。她还是习惯擦完玻璃后，往窗边摆一束雏菊；还是会在下午三点，熬一壶陈皮手冲，放在爷爷的老藤椅旁。张阿姨路过看到你，拍了拍你的肩膀：“她每天都熬两杯陈皮手冲，一杯给爷爷，一杯…等你来取。”你攥紧手里的车票，突然懂了：异地不是距离，顾虑不是借口，错过才是最遗憾的事。你深吸一口气，抬脚走向咖啡店的门。`,
    image: '/images/scene_town_sneak_look.png',
    imageText: '偷偷回城站在街角看咖啡店，得知苏晚每天留一杯陈皮手冲',
    ambient: ['street_hide', 'daisy_arrange', 'aunt_talk', 'breath_deep'],
    audio: 'town_sneak_look_soft',
    voice: 'voice_118_new',
    voiceText: '街角的偷看，两杯陈皮手冲，迟到的勇气，终于敢走向想要的人。',
    choices: [
      { text: '推门进去，抱住苏晚说“我不走了”（完美分支-坚定挽回）', next: 'scene_111_new' },
      { text: '写一张纸条塞进门缝，说“等我处理好上海的事就回来”（先遗憾后完美-承诺）', next: 'scene_116_new' },
      { text: '转身离开，回上海继续工作（遗憾分支-再次逃避）', next: 'scene_117_new' },
      { text: '先去张阿姨家，问清苏晚的近况（完美分支-稳妥铺垫）', next: 'scene_107_new' }
    ]
  },

  // 新增遗憾分支 - scene_119_new：彻底放弃咖啡，斩断念想（结局向铺垫）
  scene_119_new: {
    id: 'scene_119_new',
    text: `你把咖啡壶送给同事，又扔掉所有陈皮，甚至删掉了手机里和咖啡相关的所有照片。你以为这样就能斩断念想，却在整理行李时，翻出那封没送出去的告白纸条，背面是苏晚写的小字：“陈皮手冲的配方，我记下来了，等你回来一起熬。”眼泪砸在纸条上，你蹲在地上，突然崩溃：你逃了上海的咖啡，逃了小城的咖啡店，却逃不过心里的那个人。可你还是咬咬牙，把纸条扔进垃圾桶——有些遗憾，一旦错过，就没勇气回头了。`,
    image: '/images/scene_shanghai_throw_note.png',
    imageText: '扔掉告白纸条斩断念想，却崩溃发现苏晚的小字备注',
    ambient: ['gift_give', 'chenpi_throw', 'note_turn', 'cry_collapse'],
    audio: 'shanghai_throw_note_sad_heavy',
    voice: 'voice_119_new',
    voiceText: '扔掉的纸条，扔不掉的回忆，逃了所有，却逃不过心里的遗憾。',
    choices: [
      { text: '捡回纸条，买最快的票回小城（先遗憾后完美-最后的回头）', next: 'scene_118_new' },
      { text: '联系相亲对象，开始新的生活（遗憾分支-替代式放下）', next: 'scene_97_new' },
      { text: '把手机里的苏晚照片彻底删除（遗憾分支-强制断联）', next: 'scene_108_new' },
      { text: '去爷爷的老房子，坐一夜不说话（情绪过渡-沉湎回忆）', next: 'scene_105_new' }
    ]
  },

  // 新增完美分支 - scene_120_new：立刻回城，双向奔赴的和解（结局向铺垫）
  scene_120_new: {
    id: 'scene_120_new',
    text: `你买了最早的高铁票，一路攥着手机里苏晚的消息，不敢合眼。回到小城时，天刚亮，咖啡店的门还没开，你就站在门口等。苏晚来开店，看到你愣在原地，手里的钥匙掉在地上。你走过去，捡起钥匙，打开店门，从背包里拿出上海买的陈皮：“我带了上海的陈皮，你有爷爷的咖啡壶，我们一起熬，熬掉异地的顾虑，熬掉所有遗憾。”她扑进你怀里，眼泪打湿你的衬衫：“我以为你不会回来了…”`,
    image: '/images/scene_town_return_hug.png',
    imageText: '坐最早高铁回城，在咖啡店门口和苏晚双向奔赴拥抱',
    ambient: ['train_hurry', 'door_wait', 'key_pick', 'hug_cry'],
    audio: 'town_return_hug_warm',
    voice: 'voice_120_new',
    voiceText: '跨越城市的车票，双向奔赴的拥抱，陈皮的甜，终于熬出了想要的结局。',
    choices: [
      { text: '和苏晚熬陈皮手冲，正式告白确定关系（完美结局铺垫-核心甜向）', next: 'scene_94_new' },
      { text: '商量轮岗折中方案，留在小城远程办公（完美结局铺垫-解决现实）', next: 'scene_96_new' },
      { text: '先陪苏晚照顾爷爷，慢慢规划未来（完美结局铺垫-温柔落地）', next: 'scene_107_new' },
      { text: '突然怯场，说“先吃碗小馄饨再聊”（先遗憾后完美-最后小拉扯）', next: 'scene_111_new' }
    ]
  },
  // 新增完美结局铺垫 - scene_121_new：告白确定关系，甜向收尾铺垫
  scene_121_new: {
    id: 'scene_121_new',
    text: `你和苏晚坐在爷爷的老藤椅旁，熬着陈皮手冲，咖啡的热气裹着陈皮的甜，飘满整个咖啡店。你拿出那张揉皱的告白纸条，展平后放在她面前：“之前怂了无数次，怕异地、怕顾虑，怕配不上你的温柔，但现在我想清楚了——爷爷的咖啡要趁热喝，喜欢你，要趁现在。”她红着眼笑，伸手握住你的手：“我等这句话，等了好久。”手冲煮好，你给她倒了一杯，杯沿插着一朵新鲜的雏菊，就像你们第一次聊起爷爷咖啡时那样，只是这一次，没有遗憾，只有甜。`,
    image: '/images/scene_confess_confirm.png',
    imageText: '熬陈皮手冲时正式告白，苏晚答应，两人牵手确定关系',
    ambient: ['coffee_steam', 'paper_flatten', 'hand_hold', 'daisy_put'],
    audio: 'confess_confirm_warm',
    voice: 'voice_121_new',
    voiceText: '展平的纸条，握紧的手，陈皮手冲的甜，终于熬出了双向奔赴的圆满。',
    choices: [
      { text: '和苏晚规划小城的生活，辞掉上海轮岗（完美结局-定居相守）', next: 'scene_125_new' }, // 终局前最后铺垫
      { text: '带苏晚去爷爷的老房子，聊未来的咖啡文创（完美结局-共同奔赴）', next: 'scene_94_new' },
      { text: '先陪苏晚照顾爷爷，慢慢确定后续计划（完美结局-温柔落地）', next: 'scene_107_new' },
      { text: '突然想起上海的工作，陷入短暂犹豫（小遗憾-现实拉扯）', next: 'scene_122_new' }
    ]
  },

  // 新增折中结局铺垫 - scene_122_new：异地相守，磨合前行
  scene_122_new: {
    id: 'scene_122_new',
    text: `你和苏晚坐在咖啡店的窗边，聊了整整一天轮岗的折中方案：你在上海远程处理核心工作，每月回小城待两周，她也会偶尔带着爷爷的陈皮手冲去上海看你。她拿出一个定制的咖啡壶，刻着“陈皮甜，归期近”：“异地不是距离，只要我们都朝着彼此走，慢一点也没关系。”你摩挲着咖啡壶上的字，心里的顾虑少了大半——原来最好的结局，不一定是朝夕相处，而是隔着山海，仍能共享一壶陈皮手冲的甜。`,
    image: '/images/scene_long_distance_compromise.png',
    imageText: '和苏晚商量出异地轮岗方案，定制刻字咖啡壶约定归期',
    ambient: ['plan_discuss', 'coffee_pot_carve', 'window_sit', 'heart_relief'],
    audio: 'long_distance_compromise_soft',
    voice: 'voice_122_new',
    voiceText: '刻字的咖啡壶，折中的归期，山海相隔的异地，藏着慢慢靠近的温柔。',
    choices: [
      { text: '接受方案，先回上海处理工作（折中结局-按计划前行）', next: 'scene_115_new' },
      { text: '反悔方案，辞掉上海工作留下（完美结局-放弃异地）', next: 'scene_121_new' },
      { text: '担心异地消磨感情，陷入焦虑（遗憾分支-顾虑复发）', next: 'scene_123_new' },
      { text: '和苏晚约定每周熬陈皮手冲视频通话（折中结局-细节磨合）', next: 'scene_116_new' }
    ]
  },

  // 新增遗憾结局铺垫 - scene_123_new：临门退缩，遗憾加深
  scene_123_new: {
    id: 'scene_123_new',
    text: `你借着“吃小馄饨”的借口躲开了告白的时机，和苏晚坐在熟悉的小馆子里，却没了之前的轻松。她看着你欲言又止的样子，轻轻叹了口气：“我知道你还在顾虑上海的工作，也知道你怕辜负我，没关系，我可以等，但我怕等久了，咖啡就凉了。”你捏着手里的勺子，看着碗里的小馄饨，突然觉得自己又回到了那个不敢告白的夜晚——明明伸手就能抓住的甜，却还是被现实的顾虑绊住了脚步。`,
    image: '/images/scene_last_minute_hesitate.png',
    imageText: '临门退缩躲去吃馄饨，苏晚坦言怕咖啡凉了，氛围再次陷入遗憾',
    ambient: ['dumpling_bowl', 'sigh_soft', 'spoon_clench', 'silence_awkward'],
    audio: 'last_minute_hesitate_sad',
    voice: 'voice_123_new',
    voiceText: '临门的退缩，微凉的馄饨，一句“怕咖啡凉了”，把刚靠近的圆满，又拉回了遗憾。',
    choices: [
      { text: '放下顾虑，立刻告白（先遗憾后完美-最后勇气）', next: 'scene_121_new' },
      { text: '借口工作忙，回上海继续逃避（遗憾结局-彻底退缩）', next: 'scene_117_new' },
      { text: '和苏晚说“给我点时间”，陷入长期拉扯（遗憾结局-消耗感情）', next: 'scene_119_new' },
      { text: '去爷爷的老房子，翻日记找勇气（情绪过渡-自我梳理）', next: 'scene_105_new' }
    ]
  },

  // 新增释然结局铺垫 - scene_124_new：和解不复合，温柔留白
  scene_124_new: {
    id: 'scene_124_new',
    text: `你坦诚告诉苏晚：“我很喜欢你，也很想留下来，但我还没准备好承担这份喜欢，我怕我的顾虑会辜负你的等待。”她沉默了很久，最终笑着点头：“我懂，喜欢不一定非要在一起，能和你熬完这壶陈皮手冲，能把没说开的话都说清楚，就够了。”你们喝完咖啡，她送你到路口，递来一罐新晒的陈皮：“不管你走多远，爷爷的陈皮手冲配方，我都给你留着，要是哪天想通了，回来喝就好。”没有争吵，没有拉扯，只有和解后的释然，和藏在陈皮香里的温柔留白。`,
    image: '/images/scene_reconcile_not_复合.png',
    imageText: '和苏晚坦诚顾虑，和解但不急于复合，她送你陈皮留温柔留白',
    ambient: ['talk_honest', 'coffee_finish', 'chenpi_jar', 'road_part'],
    audio: 'reconcile_not_love_soft',
    voice: 'voice_124_new',
    voiceText: '坦诚的顾虑，释然的分开，一罐陈皮的温柔，留白的结局，也是另一种圆满。',
    choices: [
      { text: '带着陈皮回上海，定期和苏晚联系（释然结局-友达以上）', next: 'scene_115_new' },
      { text: '突然反悔，抱住苏晚说“我不走了”（先释然后完美-回头）', next: 'scene_121_new' },
      { text: '和苏晚约定“一年后再谈”，各自成长（释然结局-静待时光）', next: 'scene_122_new' },
      { text: '删掉苏晚联系方式，彻底断联（遗憾结局-决绝留白）', next: 'scene_108_new' }
    ]
  },

  // 预留完美结局终局前铺垫 - scene_125_new：定居小城，相守收尾
  scene_125_new: {
    id: 'scene_125_new',
    text: `你提交了上海轮岗的辞呈，和苏晚一起把爷爷的咖啡店重新打理了一遍，窗台上摆着永远新鲜的雏菊，老藤椅旁永远煮着陈皮手冲。张阿姨路过笑着说：“爷爷要是看到你们这样，肯定高兴。”你握着苏晚的手，看着锅里翻滚的陈皮，突然明白：最好的结局，不是没有顾虑，而是有人愿意和你一起，把顾虑熬成甜。`,
    image: '/images/scene_settle_town_forever.png',
    imageText: '辞掉上海工作定居小城，和苏晚打理咖啡店，陈皮手冲熬出相守的甜',
    ambient: ['resign_submit', 'shop_clean', 'hand_hold_warm', 'aunt_laugh'],
    audio: 'settle_town_forever_warm',
    voice: 'voice_125_new',
    voiceText: '辞掉的轮岗，握紧的手，小城的咖啡店，陈皮手冲的甜，终于熬出了相守的终章。',
    choices: [
      { text: '和苏晚正式确定未来，求婚/长期陪伴（最终完美结局）', next: 'scene_end_perfect' },
      { text: '先专注咖啡文创，慢慢规划婚姻（完美结局-温柔延续）', next: 'scene_end_perfect_little_regret' },
      { text: '偶尔想起上海的工作，短暂感慨（折中结局-现实印记）', next: 'scene_end_compromise' },
      { text: '突然觉得“不必急着确定”，保留当下的甜（释然结局-温柔留白）', next: 'scene_end_relief' },
      { text: '因家人反对，犹豫是否真的留下（遗憾结局-现实阻碍）', next: 'scene_end_regret' }
    ]
  },

  // 最终完美结局 - scene_end_perfect：咖啡馆相守，陈皮手冲定终生
  scene_end_perfect: {
    id: 'scene_end_perfect',
    text: `你在爷爷的咖啡店里，用他留下的旧银勺，给苏晚的咖啡杯里加了一勺陈皮蜜——就像爷爷当年对奶奶做的那样。你单膝跪地，拿出用咖啡滤纸折的戒指：“爷爷的咖啡店，熬出了他和奶奶的一辈子，我想和你在这里，把陈皮手冲熬成岁岁年年，把小城的日子，熬成我们的一辈子。”苏晚哭着点头，把戒指套在手上，窗外的雏菊被风吹得晃，张阿姨在门口拍手笑：“这咖啡店啊，终于又有了该有的烟火气。”`,
    image: '/images/scene_end_perfect.png',
    imageText: '在爷爷的咖啡馆求婚，用咖啡滤纸戒指定下终生，陈皮手冲熬成岁岁年年',
    ambient: ['silver_spoon', 'knee_kneel', 'paper_ring', 'cheer_laugh'],
    audio: 'end_perfect_warm_full',
    voice: 'voice_end_perfect',
    voiceText: '爷爷的咖啡店，陈皮手冲的甜，滤纸折的戒指，把双向奔赴的喜欢，熬成了相守的终生。',
    choices: [] // 最终结局，无后续选择
  },

  // 完美结局（带小遗憾） - scene_end_perfect_little_regret：咖啡馆做文创，留一份上海的念想
  scene_end_perfect_little_regret: {
    id: 'scene_end_perfect_little_regret',
    text: `你和苏晚把爷爷的咖啡店改成了“陈皮手冲文创馆”，墙上挂着爷爷的咖啡日记，展柜里摆着刻着“陈皮甜，归期近”的咖啡壶。偶尔整理上海带回来的工作笔记，你会对着窗外发愣——不是后悔留下，只是偶尔想起上海的霓虹，会觉得人生总有一点未竟的遗憾。苏晚端来一杯陈皮手冲，坐在你身边：“遗憾才是生活的甜，就像这咖啡，少了点苦，就尝不出陈皮的香。”你握着她的手，看着满店的咖啡香，知道这份小遗憾，反而让眼前的甜更珍贵。`,
    image: '/images/scene_end_perfect_little_regret.png',
    imageText: '将咖啡馆改成文创馆，带一点上海的小遗憾，却让当下的甜更珍贵',
    ambient: ['diary_hang', 'notebook_turn', 'coffee_sip', 'hand_hold_soft'],
    audio: 'end_perfect_little_regret_soft',
    voice: 'voice_end_perfect_little_regret',
    voiceText: '文创馆里的咖啡香，上海的一点念想，遗憾衬得甜更浓，爷爷的咖啡馆，藏着最真实的圆满。',
    choices: [] // 最终结局，无后续选择
  },

  // 折中结局 - scene_end_compromise：双城咖啡，山海相望仍相守
  scene_end_compromise: {
    id: 'scene_end_compromise',
    text: `你最终还是保留了上海的远程工作，每月一半时间在小城打理爷爷的咖啡店，一半时间在上海的出租屋熬陈皮手冲。苏晚会把新晒的陈皮寄到上海，你会把上海的咖啡豆带回小城——你们的爱情，就像这跨城的陈皮手冲，隔着山海，却总能熬出一样的甜。每次离开咖啡店，苏晚都会在你包里塞一罐陈皮：“爷爷的咖啡店永远是你的归处，咖啡凉了，我等你回来热。”`,
    image: '/images/scene_end_compromise.png',
    imageText: '双城生活，咖啡跨城传递，爷爷的咖啡馆是永远的归处',
    ambient: ['package_send', 'train_rumble', 'coffee_boil_both', 'jar_put'],
    audio: 'end_compromise_soft_warm',
    voice: 'voice_end_compromise',
    voiceText: '跨城的陈皮，双城的咖啡，爷爷的咖啡馆是归处，山海相望，也能熬出相守的甜。',
    choices: [] // 最终结局，无后续选择
  },

  // 释然结局 - scene_end_relief：咖啡馆的留白，各自成长仍牵挂
  scene_end_relief: {
    id: 'scene_end_relief',
    text: `你没有急着求婚，也没有定下心留在小城，只是和苏晚约定：爷爷的咖啡店，永远为彼此留一把钥匙，陈皮手冲的配方，永远为彼此留一份。你偶尔回上海处理工作，苏晚偶尔去周边城市做咖啡分享，你们不纠缠于“必须在一起”，却总能在想念时，回到这家咖啡馆，熬一壶陈皮手冲，聊聊各自的成长。就像爷爷日记里写的：“咖啡不必趁热喝，只要想喝，什么时候都有温度；喜欢不必绑在一起，只要牵挂，什么时候都有甜。”`,
    image: '/images/scene_end_relief.png',
    imageText: '咖啡馆留着彼此的钥匙，不纠缠却常牵挂，陈皮手冲是永远的联结',
    ambient: ['key_leave', 'diary_read', 'coffee_boil_slow', 'chat_soft'],
    audio: 'end_relief_soft_calm',
    voice: 'voice_end_relief',
    voiceText: '咖啡馆的钥匙，陈皮手冲的甜，留白的喜欢，是另一种圆满，爷爷的店，藏着最温柔的成全。',
    choices: [] // 最终结局，无后续选择
  },

  // 最终遗憾结局 - scene_end_regret：咖啡馆凉了，陈皮手冲只剩回忆
  scene_end_regret: {
    id: 'scene_end_regret',
    text: `你因家人的反对，最终还是回到了上海，走的那天，苏晚没送你，只是让张阿姨转交给你一罐陈皮和一把咖啡店的钥匙。半年后你再回小城，咖啡店的门换了锁，窗台上的雏菊蔫了，爷爷的老藤椅空着，再也没有陈皮手冲的香味。张阿姨告诉你：“苏晚搬走了，她说‘咖啡凉了，就不必再热了’。”你握着那罐陈皮，站在空荡荡的咖啡馆里，终于懂了：错过的不是上海的工作，是能和她一起熬陈皮手冲的，爷爷的这家店，这份时光。`,
    image: '/images/scene_end_regret.png',
    imageText: '因家人反对离开，再回小城咖啡馆已空，陈皮手冲只剩回忆的甜',
    ambient: ['lock_change', 'daisy_wilt', 'empty_chair', 'tear_drop_jar'],
    audio: 'end_regret_sad_heavy',
    voice: 'voice_end_regret',
    voiceText: '换锁的咖啡馆，蔫掉的雏菊，凉了的陈皮手冲，错过的不仅是她，还有爷爷店里的烟火气。',
    choices: [] // 最终结局，无后续选择
  }
};