export const storyData = {
  // 初始节点：离职街头遇暖光
  start: {
    id: 'start',
    text: `初冬的风裹着湿冷的气息，像无数细小的冰粒砸在林舟的羽绒服上，带着穿透布料的凉意，钻进领口与袖口，冻得他下意识缩了缩脖子，双手死死揣进衣兜，指节因用力而泛白，却还是挡不住刺骨的寒意。他攥着那张薄薄的离职通知书，指腹反复摩挲着边缘泛黄的纸页，几乎要将平整的纸张揉出褶皱，在梧桐树落尽叶子的街道上漫无目的地走了快一个小时。`,
    image: '/images/scene_start_new.png',
    imageText: '雨夜街头与拾光咖啡馆',
    choices: [
      { text: '继续在街上徘徊，梳理情绪', next: 'start_1' },
      { text: '看向街角的暖光，走向咖啡馆', next: 'start_2' }
    ],
    audio: 'rain_wind',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start',
    voiceText: '初冬寒夜，离职的林舟揣着满心委屈与茫然，在街头漫无目的地行走，直到“拾光”咖啡馆的暖光，照亮了他迷茫的脚步...'
  },
  start_1: {
    id: 'start_1',
    text: `脚下的皮鞋踩过湿漉漉的路面，溅起细小的水花，沾湿了裤脚，带来一阵挥之不去的冰凉。手机屏幕亮了又暗，招聘软件刷到发烫，指尖在屏幕上滑动得发酸，刷新键按了无数次，却连一封简历投递成功的回执都没收到，只有满屏的“已读不回”像细小的针，密密麻麻扎在心上，刺得人眼涩又心凉。`,
    image: '/images/scene_wander_street.png',
    imageText: '街头徘徊的迷茫',
    choices: [
      { text: '看到房东催租消息，更显沉重', next: 'start_3' },
      { text: '被街角暖光吸引，走向咖啡馆', next: 'start_2' }
    ],
    audio: 'phone_vibrate',
    ambient: ['rain', 'footstep', 'phone_tap'],
    voice: 'voice_start1',
    voiceText: '求职无门的挫败感，像冷风一样包裹着林舟，让他愈发茫然无措。'
  },
  start_2: {
    id: 'start_2',
    text: `口袋里的手机突然震动了一下，他眼睛一亮，急忙掏出来查看，以为是期待已久的面试邀约，点开却只看到房东催缴房租的信息，字句直白又冰冷，沉重感瞬间像一块巨石压在心头，让他连呼吸都觉得困难。三年职场生涯，他从懵懂青涩的实习生熬成独当一面的部门骨干，陪着公司挤过狭窄逼仄、连空调都时好时坏的共享办公室，熬过无数个通宵加班的深夜。`,
    image: '/images/scene_see_cafe.png',
    imageText: '走向咖啡馆的路上',
    choices: [
      { text: '深吸一口气，推开门走进咖啡馆', next: 'scene_1' },
      { text: '在门口徘徊片刻，观察店内环境', next: 'scene_1_alt' }
    ],
    audio: 'sigh_heavy',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start2',
    voiceText: '三年青春与付出，最终成了“优化结构”的牺牲品，满心委屈无处倾诉，那片暖光成了唯一的慰藉。'
  },
  start_3: {
    id: 'start_3',
    text: `桌上的咖啡渍换了又换，键盘被磨得发亮，指尖也因长期敲击留下了薄茧。终于等到业务走上正轨，公司搬进了宽敞明亮的写字楼，规模逐渐扩大，自己却成了老板口中“优化结构”的牺牲品。没有冗余的寒暄，没有半句解释，更没有补偿协议的拉扯，HR面无表情地递来通知书，眼神里的冷漠与疏离，比冬日的寒风更让人寒心。`,
    image: '/images/scene_recall_work.png',
    imageText: '回忆职场过往',
    choices: [
      { text: '抱着遗憾，走向街角咖啡馆', next: 'scene_1_alt' },
      { text: '再刷一遍招聘软件，不放弃', next: 'start_4' }
    ],
    audio: 'memory_soft',
    ambient: ['rain', 'silence_heavy', 'wind'],
    voice: 'voice_start3',
    voiceText: '曾经的付出与如今的结局形成鲜明对比，林舟的委屈与不甘，在冷风中肆意蔓延。'
  },
  start_4: {
    id: 'start_4',
    text: `他抱着一纸箱私人物品走出高耸的写字楼，看着曾经熟悉的办公区灯火通明，同事们依旧埋首忙碌，那里却再没有自己的一席之地。纸箱里的相框、记满工作心得的笔记本、印着公司LOGO的马克杯，每一样都承载着三年的青春与付出，如今却只能被打包带走，满肚子的委屈与茫然，找不到一个可以倾诉的出口。`,
    image: '/images/scene_leave_office.png',
    imageText: '离开写字楼的落寞',
    choices: [
      { text: '被暖光吸引，走进咖啡馆', next: 'scene_1' },
      { text: '先回出租屋，再做打算', next: 'start_5' }
    ],
    audio: 'box_carry',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start4',
    voiceText: '打包的不仅是物品，还有三年的青春回忆，林舟在街头迷失了方向。'
  },
  start_5: {
    id: 'start_5',
    text: `冷风裹挟着情绪，在空旷的街道上蔓延。脚步不自觉停在街角一家不起眼的咖啡馆前，仿佛被某种无形的力量牵引。木质招牌被风拂得微微晃动，发出轻微的“吱呀”声，上面刻着的“拾光”二字带着温润的木纹，边缘被岁月磨得发亮，透着淡淡的复古气息。`,
    image: '/images/scene_stop_cafe.png',
    imageText: '停在咖啡馆门口',
    choices: [
      { text: '推开门走进咖啡馆', next: 'scene_1' },
      { text: '犹豫片刻，还是转身回出租屋', next: 'start_6' }
    ],
    audio: 'sign_squeak',
    ambient: ['rain', 'wind_chime', 'wind'],
    voice: 'voice_start5',
    voiceText: '暖黄色的灯光像一束希望，吸引着疲惫不堪的林舟，他会选择踏入这片温暖，还是继续独自承受？'
  },
  start_6: {
    id: 'start_6',
    text: `暖黄色的灯光从擦拭干净的玻璃门里漫出来，在湿漉漉的地面投下一片柔和的光晕，像一束温暖的光，驱散了一部分周身的寒意。林舟犹豫了几秒，玻璃门上映出自己憔悴的模样，眼底的红血丝藏不住连日来的疲惫，胡茬也冒出了些许，头发因奔波而有些凌乱，整个人透着一股狼狈。`,
    image: '/images/scene_hesitate_leave.png',
    imageText: '犹豫后转身离开',
    choices: [
      { text: '终究放不下暖光，返回咖啡馆', next: 'scene_1_alt' },
      { text: '咬牙坚持，回出租屋', next: 'start_7' }
    ],
    audio: 'footstep_heavy',
    ambient: ['rain', 'wind', 'city_distant'],
    voice: 'voice_start6',
    voiceText: '狼狈的模样让他有些自卑，但那份温暖的诱惑，又让他难以割舍。'
  },
  start_7: {
    id: 'start_7',
    text: `他深吸一口气，还是转身走向出租屋的方向——可每走一步，都觉得心里空落落的，咖啡馆的暖光像磁石一样吸引着他。走了没几步，他终究还是停下脚步，转身快步走向“拾光”咖啡馆，推开门走了进去——他太需要一个安静的地方坐下来，整理混乱的思绪，也需要一杯热饮，暖一暖冰凉的指尖和沉郁到冰点的心情。`,
    image: '/images/scene_return_cafe_final.png',
    imageText: '最终走进咖啡馆',
    choices: [
      { text: '径直走向吧台点单', next: 'scene_2' },
      { text: '先找个位置坐下平复心情', next: 'scene_2_alt' }
    ],
    audio: 'cafe_door_open',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_start7',
    voiceText: '终究抵不过内心的渴望，林舟踏入了这片暖光，一段温柔的故事即将开启。'
  },
  // 选择1：直接走进咖啡馆
  scene_1: {
    id: 'scene_1',
    text: `咖啡馆不大，却布置得格外温馨，装修是复古的原木风，桌椅都是深棕色的实木材质，表面带着自然的纹理，摸上去有着踏实的质感。墙面挂满了泛黄的旧唱片和各地寄来的明信片，边角泛卷的纸片藏着细碎的故事，有的写着青涩懵懂的告白，有的记着平淡温暖的日常，还有的是对未来的期许与祝福。`,
    image: '/images/scene_enter_cafe.png',
    imageText: '拾光咖啡馆内景',
    choices: [
      { text: '被留声机吸引，驻足聆听', next: 'scene_1a' },
      { text: '直接走向吧台，准备点单', next: 'scene_2' }
    ],
    audio: 'cafe_ambient',
    ambient: ['vinyl_music', 'coffee_smell', 'soft_talk'],
    voice: 'voice_scene1',
    voiceText: '推开门，暖光与香气交织的小天地，让林舟紧绷的神经稍稍松弛，这里的一切都透着温柔与治愈。'
  },
  scene_1a: {
    id: 'scene_1a',
    text: `角落里的老式留声机正缓缓转动，唱针轻轻划过黑胶唱片，流淌出邓丽君温柔缱绻的歌声，旋律漫在空气中，抚平了几分心底的躁动。空气里混着咖啡豆的醇厚焦香、鲜牛奶的清甜，还夹杂着淡淡的黄油曲奇麦香，层层叠叠的香气裹着暖意，顺着鼻腔钻进心底，驱散了他身上的寒气，也让紧绷到发僵的神经稍稍放松下来。`,
    image: '/images/scene_listen_vinyl.png',
    imageText: '驻足聆听留声机',
    choices: [
      { text: '走向吧台点单', next: 'scene_2' },
      { text: '找个靠窗位置坐下', next: 'scene_2_alt' }
    ],
    audio: 'teresa_song',
    ambient: ['vinyl_music', 'coffee_smell', 'cookie_smell'],
    voice: 'voice_scene1a',
    voiceText: '熟悉的老歌，浓郁的香气，让林舟仿佛暂时忘却了所有烦恼，沉浸在这份难得的平静中。'
  },
  // 选择1_alt：门口徘徊后走进咖啡馆
  scene_1_alt: {
    id: 'scene_1_alt',
    text: `林舟在门口徘徊了半分钟，玻璃门映出自己憔悴的模样：眼底红血丝密布，胡茬冒出些许，头发因奔波有些凌乱，整个人透着狼狈。木质招牌被风拂得微微晃动，“拾光”二字的木纹温润，边缘被岁月磨得发亮。他深吸一口气，推开玻璃门——暖黄灯光裹挟着咖啡豆的醇厚焦香、鲜牛奶的清甜与黄油曲奇的麦香扑面而来，瞬间驱散了周身寒意。`,
    image: '/images/scene_linger_enter.png',
    imageText: '徘徊后走进咖啡馆',
    choices: [
      { text: '先打量店内环境，再找位置', next: 'scene_1b' },
      { text: '直接走向吧台点单', next: 'scene_2' }
    ],
    audio: 'cafe_door_open',
    ambient: ['cafe_ambient', 'vinyl_music', 'wind_chime'],
    voice: 'voice_scene1alt',
    voiceText: '犹豫再三，林舟还是踏入了这片暖光。咖啡馆里的一切都透着温柔，仿佛能抚平所有疲惫。'
  },
  scene_1b: {
    id: 'scene_1b',
    text: `店内是复古原木风装修，桌椅带着自然纹理，墙面挂满旧唱片与明信片，老式留声机正播放着邓丽君的歌，氛围温馨又治愈。他目光扫过店内，看到靠窗的位置正对着街景，光线充足又相对安静，便下意识朝那个方向走去，路过吧台时，瞥见穿米白色针织衫的女孩正低头整理咖啡豆，动作轻柔专注。`,
    image: '/images/scene_look_around.png',
    imageText: '打量店内环境',
    choices: [
      { text: '坐在靠窗位置，再招手点单', next: 'scene_2_alt' },
      { text: '改变主意，直接去吧台点单', next: 'scene_2' }
    ],
    audio: 'footstep_soft',
    ambient: ['vinyl_music', 'coffee_smell', 'distant_talk'],
    voice: 'voice_scene1b',
    voiceText: '店内的每一个细节都透着用心，林舟渐渐被这份温暖打动，紧绷的神经也慢慢放松。'
  },
  // 场景2：走向吧台点单
  scene_2: {
    id: 'scene_2',
    text: `林舟走到吧台前，女孩温柔的声音传来：“您好，要点什么？”像春日里冰雪消融的溪水，清润又舒缓，落在耳边格外治愈，瞬间打破了林舟的沉思。他抬眼望去，只见吧台后站着一个女孩，穿着米白色的针织衫，领口绣着一朵小小的浅咖色雏菊，针脚细密精致，透着淡淡的温柔。`,
    image: '/images/scene_order_coffee.png',
    imageText: '点单与递上曲奇',
    choices: [
      { text: '看着女孩的笑容，报出咖啡名', next: 'scene_2a' },
      { text: '犹豫片刻，询问推荐款式', next: 'scene_2b' }
    ],
    audio: 'girl_voice_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene2',
    voiceText: '陌生的温柔最是治愈，女孩的声音像一道暖流，撞进了林舟冰冷的心房。'
  },
  scene_2a: {
    id: 'scene_2a',
    text: `她的头发松松地挽在脑后，用一根简单的木簪固定，额前垂着几缕碎发，被暖黄灯光染成了浅金色，柔和了脸部的轮廓。她正眉眼弯弯地笑着看他，眼睛很亮，像盛着揉碎的星光，笑容干净又温暖，不带半分商业化的敷衍，嘴角的梨涡浅浅泛起，让林舟莫名想起小时候外婆家的暖炉。`,
    image: '/images/scene_see_girl.png',
    imageText: '被女孩的笑容打动',
    choices: [
      { text: '报出“手冲曼特宁”', next: 'scene_2c' },
      { text: '有些拘谨，问“有什么推荐吗”', next: 'scene_2b' }
    ],
    audio: 'silence_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene2a',
    voiceText: '那份纯粹的温暖，让林舟心底筑起的防线，不自觉松动了几分。'
  },
  scene_2b: {
    id: 'scene_2b',
    text: `林舟有些拘谨地问：“请问有什么推荐的咖啡吗？我平时不怎么喝，想选一款温和点的。”女孩耐心解释：“温和的话可以选拿铁，奶香味重，口感顺滑；喜欢偏甜的可以试试桂花拿铁，是季节限定；如果想提神，手冲曼特宁也不错，苦味醇厚但回甘明显。”她一边说，一边指了指菜单上的图片，语气真诚没有敷衍。`,
    image: '/images/scene_ask_recommend.png',
    imageText: '询问咖啡推荐',
    choices: [
      { text: '选择手冲曼特宁', next: 'scene_2c' },
      { text: '选择季节限定桂花拿铁', next: 'scene_2d' }
    ],
    audio: 'explain_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'page_turn'],
    voice: 'voice_scene2b',
    voiceText: '女孩的耐心与细致，让林舟愈发放松，也对这家小店更添好感。'
  },
  scene_2c: {
    id: 'scene_2c',
    text: `他顿了顿，喉结用力滚动了一下，才艰难地报出：“一杯...手冲曼特宁，谢谢。”连日来的压抑与奔波，让他的声音还有些沙哑干涩，带着难以掩饰的疲惫，连语气都透着几分不自信。他其实不懂咖啡，只是以前加班时，同事总点这个口味，说能提神。女孩点点头，眼底的笑意不变。`,
    image: '/images/scene_order_manteling.png',
    imageText: '点手冲曼特宁',
    choices: [
      { text: '安静看着女孩做咖啡', next: 'scene_2e' },
      { text: '尝试搭话，缓解尴尬', next: 'scene_2f' }
    ],
    audio: 'voice_hoarse',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene2c',
    voiceText: '疲惫与不自信写在脸上，林舟此刻最需要的，正是这份不期而遇的温柔。'
  },
  scene_2d: {
    id: 'scene_2d',
    text: `“那我选桂花拿铁吧，谢谢。”林舟笑着说，语气比刚才放松了些。女孩点点头：“好的，桂花拿铁一杯，稍等哦。”她转身开始忙碌，动作轻柔又熟练，先拿出咖啡豆研磨，磨豆机发出低沉的嗡鸣，随后将咖啡粉装入滤杯，动作专注认真，仿佛在对待一件珍贵的宝物。`,
    image: '/images/scene_order_osmanthus.png',
    imageText: '点桂花拿铁',
    choices: [
      { text: '安静看着女孩做咖啡', next: 'scene_2e' },
      { text: '询问女孩店名的由来', next: 'scene_2f' }
    ],
    audio: 'coffee_grind',
    ambient: ['cafe_ambient', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene2d',
    voiceText: '小小的互动，让气氛变得轻松起来，林舟渐渐卸下了防备。'
  },
  scene_2e: {
    id: 'scene_2e',
    text: `女孩的目光掠过他紧握的拳头、泛白的指节和眼底的疲惫，掠过一丝不易察觉的心疼，却没有多问，转身熟练地忙碌起来。磨豆机发出低沉的嗡鸣，咖啡豆被碾成均匀细腻的粉末，她小心地将粉末装入滤杯，指尖纤细灵活，指节泛着淡淡的粉，动作轻柔又专注。`,
    image: '/images/scene_watch_make_coffee.png',
    imageText: '观看制作咖啡的过程',
    choices: [
      { text: '咖啡做好，接过并道谢', next: 'scene_3' },
      { text: '女孩递来曲奇，惊讶道谢', next: 'scene_3' }
    ],
    audio: 'coffee_make',
    ambient: ['cafe_ambient', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene2e',
    voiceText: '沉默的观察中，藏着细微的暖意，女孩的细心与温柔，让林舟倍感治愈。'
  },
  scene_2f: {
    id: 'scene_2f',
    text: `“这家店叫‘拾光’，有什么特别的含义吗？”林舟尝试搭话。女孩抬头笑了笑：“就是想留住那些温暖的时光，也希望来这里的客人，能拾起一份好心情。”她一边说，一边将热水顺着细口壶嘴缓缓注入，水流落在滤纸上，溅起细小的水花，发出轻柔的“沙沙”声，节奏舒缓而治愈。`,
    image: '/images/scene_chat_shop_name.png',
    imageText: '闲聊店名的由来',
    choices: [
      { text: '咖啡做好，接过并道谢', next: 'scene_3' },
      { text: '女孩递来曲奇，惊讶道谢', next: 'scene_3' }
    ],
    audio: 'soft_talk',
    ambient: ['cafe_ambient', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene2f',
    voiceText: '简单的闲聊，拉近距离，林舟紧绷的神经，在这份温柔中渐渐放松。'
  },
  // 场景2_alt：先找位置坐下再点单
  scene_2_alt: {
    id: 'scene_2_alt',
    text: `林舟找了个靠窗的位置坐下，看着窗外行色匆匆的路人，每个人都带着明确的方向感，脚步坚定，奔赴各自的目的地，再低头看向自己洗得有些发白的运动鞋，鞋边还沾着路上的泥点，与周围精致的环境格格不入。一股强烈的挫败感涌上心头，连呼吸都沉了几分，指尖无意识地抠着衣角，满心都是对未来的迷茫。`,
    image: '/images/scene_sit_first.png',
    imageText: '先找位置平复心情',
    choices: [
      { text: '招手示意，准备点单', next: 'scene_2g' },
      { text: '再坐一会儿，整理混乱思绪', next: 'scene_2_alt2' }
    ],
    audio: 'sigh_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene2alt',
    voiceText: '靠窗的位置能看见街景，却看不清自己的未来，挫败感让林舟愈发沉郁。'
  },
  scene_2g: {
    id: 'scene_2g',
    text: `女孩看到他招手，立刻笑着走过来，手里拿着菜单：“您好，现在要点什么？”她的声音温柔，脚步很轻，走到桌前时微微俯身，保持着礼貌的距离，没有过多打扰。林舟看着她干净的笑容，心里的沉郁消散了几分，轻声说：“一杯手冲曼特宁，谢谢。”`,
    image: '/images/scene_order_after_sit.png',
    imageText: '坐下后点单',
    choices: [
      { text: '女孩离开后，继续看窗外发呆', next: 'scene_3b' },
      { text: '女孩离开后，打量店内的明信片', next: 'scene_2h' }
    ],
    audio: 'order_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene2g',
    voiceText: '简单的点单，却因女孩的温柔，让林舟心里泛起一丝暖意。'
  },
  scene_2h: {
    id: 'scene_2h',
    text: `他转头看向墙面，那些泛黄的明信片上，有的写着青涩懵懂的告白：“愿我们永远是我们”；有的记着平淡温暖的日常：“今天和妈妈一起喝了咖啡，很开心”；还有的是对未来的期许与祝福：“希望明年能考上理想的大学”。每一张都藏着细碎的故事，让林舟看得有些出神。`,
    image: '/images/scene_look_postcard.png',
    imageText: '打量墙上的明信片',
    choices: [
      { text: '女孩端来咖啡，礼貌道谢', next: 'scene_3' },
      { text: '沉浸在明信片的故事里，没注意女孩走近', next: 'scene_3a' }
    ],
    audio: 'page_turn_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene2h',
    voiceText: '他人的故事与祝福，像一束微光，照亮了林舟沉郁的心情。'
  },
  // 场景2_alt2：再坐一会儿后点单
  scene_2_alt2: {
    id: 'scene_2_alt2',
    text: `林舟又坐了十分钟，看着留声机缓缓转动，唱针划过黑胶唱片，邓丽君的歌声温柔缱绻，空气中的咖啡香与曲奇香渐渐抚平了心底的躁动。他深吸一口气，起身走向吧台。女孩正低头擦拭杯子，看到他过来，立刻露出温柔的笑容：“您好，现在要点什么？”`,
    image: '/images/scene_order_later.png',
    imageText: '平复后点单',
    choices: [
      { text: '报出“手冲曼特宁”', next: 'scene_2c' },
      { text: '询问“有没有温和点的咖啡推荐”', next: 'scene_2b' }
    ],
    audio: 'walk_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'cup_rub'],
    voice: 'voice_scene2alt2',
    voiceText: '慢下来的时光里，咖啡香与歌声交织，林舟终于找回了片刻的平静。'
  },
  // 场景3：接受曲奇，坐下品尝
  scene_3: {
    id: 'scene_3',
    text: `女孩端着咖啡轻轻走过来，白瓷杯垫贴着桌面放下，动作轻柔得没有一点声响，生怕惊扰了这个看起来格外落寞的男生。她还递过一块巴掌大的曲奇，饼干边缘带着微微的焦色，散发着浓郁的黄油香，热气顺着饼干的缝隙缓缓冒出：“刚烤好的黄油曲奇，还热着，配咖啡正好能中和一下口感，也能暖一暖身子。”`,
    image: '/images/scene_receive_cookie.png',
    imageText: '接受曲奇与咖啡',
    choices: [
      { text: '接过道谢，收下曲奇', next: 'scene_3c' },
      { text: '下意识婉拒，怕添麻烦', next: 'scene_3_alt' }
    ],
    audio: 'cookie_heat',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3',
    voiceText: '这份恰到好处的善意，不带刻意讨好，也不显得疏离，让林舟心里暖暖的。'
  },
  scene_3a: {
    id: 'scene_3a',
    text: `“您的咖啡好了。”女孩温柔的声音在耳边响起，林舟才回过神来，连忙道谢。女孩笑着递过咖啡和一块热曲奇：“刚烤好的，配咖啡试试，免费赠送的。”他有些不好意思地接过：“谢谢，麻烦你了。”“不客气。”女孩说完便轻轻转身离开，没有过多打扰，给了他足够的空间。`,
    image: '/images/scene_surprised_by_girl.png',
    imageText: '被女孩的轻声唤醒',
    choices: [
      { text: '品尝咖啡和曲奇', next: 'scene_3c' },
      { text: '先将曲奇放在一旁，喝口咖啡', next: 'scene_3d' }
    ],
    audio: 'soft_remind',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_smell'],
    voice: 'voice_scene3a',
    voiceText: '不打扰的温柔，让林舟倍感舒适，也对这个女孩更添好感。'
  },
  scene_3b: {
    id: 'scene_3b',
    text: `林舟看着窗外，思绪又飘回了失业的烦恼上：未来该何去何从？房租该怎么凑？无数个问题在脑海里盘旋。这时，女孩端着咖啡和曲奇走过来，轻轻放在桌上：“您的曼特宁，还有一块热曲奇，暖暖身子吧。”她的声音像一股暖流，打断了他的思绪，让他从混乱中回过神来。`,
    image: '/images/scene_girl_bring_coffee.png',
    imageText: '女孩送来咖啡',
    choices: [
      { text: '回过神来，道谢并收下', next: 'scene_3c' },
      { text: '有些不好意思，婉拒曲奇', next: 'scene_3_alt' }
    ],
    audio: 'thought_break',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3b',
    voiceText: '在最迷茫的时候，这份突如其来的温柔，像一束光，照亮了林舟的思绪。'
  },
  scene_3c: {
    id: 'scene_3c',
    text: `林舟接过咖啡和曲奇，指尖触到温热的杯壁，暖意顺着指尖一点点蔓延开来，驱散了指尖的冰凉。他缓缓端起咖啡抿了一口，醇厚的苦味在舌尖瞬间散开，带着淡淡的坚果香气，随后又泛起绵长的回甘，暖意顺着喉咙滑进胃里，一点点蔓延到四肢百骸。`,
    image: '/images/scene_taste_coffee.png',
    imageText: '品尝咖啡与曲奇',
    choices: [
      { text: '尝一口曲奇，感受甜味', next: 'scene_3e' },
      { text: '放下咖啡，主动和女孩搭话', next: 'scene_3f' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_crunch'],
    voice: 'voice_scene3c',
    voiceText: '咖啡的暖与曲奇的甜，交织成治愈的力量，一点点融化林舟心底的坚冰。'
  },
  scene_3d: {
    id: 'scene_3d',
    text: `林舟喝了一口咖啡，醇厚的苦味带着坚果香气，回甘绵长，让他紧绷的神经稍稍放松。他看向桌上的曲奇，黄油的香气不断飘来，诱惑着他。犹豫了一下，他还是拿起曲奇咬了一口，外皮酥脆，内里柔软，甜而不腻的味道在口腔里散开，温暖了味蕾，也悄悄软化了心底的坚硬。`,
    image: '/images/scene_taste_cookie_later.png',
    imageText: '后来品尝曲奇',
    choices: [
      { text: '继续坐在店里休息', next: 'scene_3e' },
      { text: '走向吧台，和女孩聊几句', next: 'scene_3f' }
    ],
    audio: 'cookie_crunch',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3d',
    voiceText: '简单的食物，却带来了大大的治愈，林舟渐渐沉浸在这份温暖中。'
  },
  scene_3e: {
    id: 'scene_3e',
    text: `苏晚（他后来知道了她的名字）没有多问，只是安静地回到吧台后，拿起一本翻旧了的书翻看，书页翻动的轻响与留声机的歌声交织在一起，整个咖啡馆虽安静，却一点也不冷清，反而透着让人安心的烟火气，让林舟紧绷的神经彻底松弛下来。他在咖啡馆坐了很久，从午后的阳光斜斜洒在桌面，到傍晚的暮色四合。`,
    image: '/images/scene_rest_in_cafe.png',
    imageText: '在咖啡馆安静休息',
    choices: [
      { text: '待到傍晚，准备离开', next: 'scene_4' },
      { text: '继续留下，直到关店前再走', next: 'scene_4_alt' }
    ],
    audio: 'page_turn',
    ambient: ['cafe_quiet', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene3e',
    voiceText: '这份不被打扰的陪伴，让林舟格外安心，也让他渐渐依赖上这家小店的温暖。'
  },
  scene_3f: {
    id: 'scene_3f',
    text: `林舟走向吧台，笑着说：“你的曲奇很好吃，咖啡也很棒，谢谢。”苏晚抬起头，眼里带着笑意：“不客气，你喜欢就好。”“对了，我叫林舟。”“我叫苏晚，这家店的店主。”两人简单自我介绍后，聊起了留声机里的老歌，苏晚说这张邓丽君的唱片是爷爷年轻时收藏的，承载着爷爷和奶奶的初恋回忆。`,
    image: '/images/scene_chat_with_suwan.png',
    imageText: '与苏晚闲聊',
    choices: [
      { text: '聊得投机，待到傍晚才离开', next: 'scene_4' },
      { text: '聊了一会儿，起身准备离开', next: 'scene_4_alt' }
    ],
    audio: 'chat_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene3f',
    voiceText: '简单的闲聊，却格外投缘，林舟和苏晚之间，悄悄滋生出默契。'
  },
  // 场景3_alt：婉拒曲奇，品尝咖啡
  scene_3_alt: {
    id: 'scene_3_alt',
    text: `“谢谢，我没点这个。”林舟连忙摆手，下意识地想拒绝这份突如其来的善意。职场多年的客套与防备，让他习惯了与陌生人保持距离，也习惯了独自承受所有情绪，不敢轻易接纳这份陌生的温柔，生怕这份温暖只是短暂的慰藉，转身就会消失。`,
    image: '/images/scene_refuse_cookie.png',
    imageText: '婉拒曲奇后品尝咖啡',
    choices: [
      { text: '苏晚温柔解释，最终收下', next: 'scene_3g' },
      { text: '坚持婉拒，只接过咖啡', next: 'scene_3h' }
    ],
    audio: 'refuse_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene3alt',
    voiceText: '习惯了防备与疏离，林舟下意识地推开了这份额外的温柔，却不知这份温柔并非短暂。'
  },
  scene_3g: {
    id: 'scene_3g',
    text: `“没关系，是给客人的小赠品。”苏晚笑了笑，眼底的温柔像化开的糖，语气自然又真诚，没有丝毫刻意，“看您好像不太开心，甜的东西能让人心情好一点。”她巧妙地转移了话题，没有追问他的烦心事，只是用最温和的方式，给予一点微不足道的慰藉，给了他足够的体面与空间。`,
    image: '/images/scene_suwan_persuade.png',
    imageText: '苏晚温柔劝说',
    choices: [
      { text: '不好意思再拒绝，收下曲奇', next: 'scene_3c' },
      { text: '还是有些拘谨，先放在一旁', next: 'scene_3d' }
    ],
    audio: 'persuade_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3g',
    voiceText: '这份通透与温柔，让林舟心里又暖了几分，也悄悄放下了些许防备。'
  },
  scene_3h: {
    id: 'scene_3h',
    text: `苏晚没有勉强，只是笑了笑：“没关系，那您慢用咖啡。”她转身回到吧台，继续忙碌，没有再多说什么，也没有露出丝毫不满。林舟端着咖啡回到座位，抿了一口，醇厚的苦味带着回甘，暖意从喉咙滑进胃里，驱散了些许寒意。他看着窗外行人，心里满是迷茫，职场的失意、房租的压力，让他呼吸都觉得沉重。`,
    image: '/images/scene_drink_coffee_alone.png',
    imageText: '独自品尝咖啡',
    choices: [
      { text: '喝完咖啡，准备离开', next: 'scene_4_alt' },
      { text: '继续坐在店里，平复心情', next: 'scene_3i' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene3h',
    voiceText: '独自承受的情绪，像乌云一样笼罩着林舟，而这家安静的小店，成了他暂时的避风港。'
  },
  scene_3i: {
    id: 'scene_3i',
    text: `林舟坐在店里，看着苏晚忙碌的身影，她时而低头磨豆，时而温柔地回应客人，脸上始终带着淡淡的笑容，那份从容与平和，让他心里的躁动渐渐平息。苏晚似乎察觉到他的目光，偶尔抬头看过来，会礼貌地笑一笑，没有过多打扰。不知不觉，天色渐渐暗了下来，街灯次第亮起。`,
    image: '/images/scene_watch_suwan_busy.png',
    imageText: '看着苏晚忙碌',
    choices: [
      { text: '天色已晚，准备离开', next: 'scene_4' },
      { text: '再坐一会儿，等客人少点再走', next: 'scene_4_alt' }
    ],
    audio: 'dusk_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'street_lamp'],
    voice: 'voice_scene3i',
    voiceText: '看着苏晚的从容，林舟心里的迷茫也减轻了几分，仿佛从她身上汲取了一丝力量。'
  },
  // 场景4：待到傍晚遇雨
  scene_4: {
    id: 'scene_4',
    text: `林舟起身准备离开时，发现外面忽然下起了淅淅沥沥的小雨，雨丝细密如针，落在身上带着湿冷的凉意，瞬间浇灭了几分周身的暖意。他站在门口犹豫着要不要冒雨冲回去，手里攥着空荡荡的公文包，里面只有几张简历和那封离职通知书，却没勇气踏入冰冷的雨幕。`,
    image: '/images/scene_rain_leave.png',
    imageText: '雨天离开遇赠伞',
    choices: [
      { text: '在门口等待，希望雨能变小', next: 'scene_5' },
      { text: '咬咬牙，准备冒雨冲回去', next: 'scene_5_alt' }
    ],
    audio: 'rain_light',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_scene4',
    voiceText: '午后到黄昏，咖啡馆的温暖包裹着林舟。可离开时的雨幕，又将他拉回冰冷的现实，此刻的他，不知该冒雨前行，还是等待一丝转机。'
  },
  // 场景4_alt：坐一小时后离开
  scene_4_alt: {
    id: 'scene_4_alt',
    text: `林舟坐了一小时左右，起身准备离开。苏晚抬头笑着说：“欢迎下次再来。”他点点头道谢，推开门走进街景。刚走几步，天空突然飘起小雨，雨丝越来越密，很快就变得淅淅沥沥。他停下脚步，看着雨幕，没有雨伞的他只能在路边避雨，心里有些无奈。`,
    image: '/images/scene_leave_rain.png',
    imageText: '离开后遇雨',
    choices: [
      { text: '返回咖啡馆借伞', next: 'scene_5' },
      { text: '在路边等雨变小', next: 'scene_5_alt2' }
    ],
    audio: 'rain_sudden',
    ambient: ['rain', 'street_ambient', 'footstep'],
    voice: 'voice_scene4alt',
    voiceText: '刚离开温暖的小店，就遭遇雨幕，林舟是否会选择回头，再次走进那片暖光？'
  },
  // 场景5：苏晚主动递伞
  scene_5: {
    id: 'scene_5',
    text: `林舟在门口犹豫时，苏晚忽然从吧台后拿出一把黑色的折叠伞，快步走过来递给他，伞面上印着简单的条纹，干净而素雅：“拿着吧，雨看着一时停不了，别淋感冒了。下次来还我就好。”她的语气带着不容拒绝的温柔，眼神清澈又真诚，没有半分虚假的客套。`,
    image: '/images/scene_receive_umbrella.png',
    imageText: '接过雨伞，约定再见',
    choices: [
      { text: '郑重道谢，承诺明天归还', next: 'scene_6' },
      { text: '有些不好意思，询问伞的价格', next: 'scene_6_alt2' }
    ],
    audio: 'umbrella_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5',
    voiceText: '一把雨伞，一份约定，让林舟与“拾光”、与苏晚的联系变得紧密，这份温暖也将延续下去。'
  },
  // 场景5_alt：冲雨时被叫住递伞
  scene_5_alt: {
    id: 'scene_5_alt',
    text: `林舟咬咬牙拉紧衣领，准备冲进雨幕，身后突然传来苏晚的声音：“等一下！”他回头，看见她拿着雨伞快步走来：“拿着伞，别淋感冒了。”“不用了，我跑回去很快。”他推辞道。“雨这么密，跑回去也会湿透的。”苏晚把伞塞进他手里，“下次来还我就行，就当是欢迎你常来。”`,
    image: '/images/scene_run_rain_called.png',
    imageText: '冒雨时被叫住赠伞',
    choices: [
      { text: '不再推辞，郑重道谢', next: 'scene_6' },
      { text: '还是觉得过意不去，提出买伞', next: 'scene_6_alt2' }
    ],
    audio: 'rain_rush',
    ambient: ['rain', 'footstep', 'cafe_ambient'],
    voice: 'voice_scene5alt',
    voiceText: '本想独自承受风雨，却被身后的温柔叫住，这份无法拒绝的善意，让林舟心里暖暖的。'
  },
  // 场景5_alt2：路边等雨返回借伞
  scene_5_alt2: {
    id: 'scene_5_alt2',
    text: `林舟在路边等了十分钟，雨没有变小的迹象，反而越来越密，打湿了他的衣角，带来一阵凉意。他犹豫了一下，还是转身返回咖啡馆：“不好意思，能借我一把伞吗？下次来还你。”苏晚笑着点头，从吧台后拿出一把黑色的折叠伞：“不用这么客气，拿着用吧，什么时候还都可以。”`,
    image: '/images/scene_return_borrow_umbrella.png',
    imageText: '返回咖啡馆借伞',
    choices: [
      { text: '道谢后，承诺明天来还', next: 'scene_6' },
      { text: '顺便点一杯热饮，再坐会儿', next: 'scene_6_alt3' }
    ],
    audio: 'cafe_door_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5alt2',
    voiceText: '主动回头借伞，让林舟再次走进暖光，这份交集，注定要延续下去。'
  },
  // 场景6：承诺明天归还
  scene_6: {
    id: 'scene_6',
    text: `林舟握紧雨伞，郑重道谢：“谢谢你，苏晚，我明天一定来还伞。”苏晚笑着点头：“没关系，不急，路上小心。”他走进雨幕，伞柄的温度仿佛一直留在掌心，驱散了雨带来的湿冷。第二天，林舟准时来到“拾光”，推开店门时，苏晚正在擦拭吧台，看到他来，立刻露出温柔的笑容：“你来了，伞放在那边就好。”`,
    image: '/images/scene_return_umbrella.png',
    imageText: '归还雨伞，再次光顾',
    choices: [
      { text: '归还雨伞后，点一杯曼特宁', next: 'scene_7' },
      { text: '归还雨伞后，和苏晚聊几句', next: 'scene_7_alt' }
    ],
    audio: 'umbrella_close',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene6',
    voiceText: '一句承诺，让林舟再次回到“拾光”，这里渐渐成了他迷茫时光里的避风港。'
  },
  // 场景6_alt：问下次营业时间
  scene_6_alt: {
    id: 'scene_6_alt',
    text: `林舟道谢后问：“苏晚，你这家店平时都什么时候营业呀？我下次有空再来光顾。”“一般早上九点到晚上八点，周末会晚半小时关门。”苏晚笑着回应，眼里带着真诚的笑意。“好，我记下了，明天我来还伞。”他走进雨幕，心里默默记下营业时间，脚步也比来时轻快了些。`,
    image: '/images/scene_ask_business_hours.png',
    imageText: '询问营业时间后再来',
    choices: [
      { text: '明天准时来还伞、喝咖啡', next: 'scene_6' },
      { text: '明天来还伞后，坐一会儿就走', next: 'scene_6_alt4' }
    ],
    audio: 'ask_soft',
    ambient: ['rain', 'cafe_ambient', 'wind'],
    voice: 'voice_scene6alt',
    voiceText: '记下营业时间，是下意识的牵挂，林舟已经悄悄被这家小店和女孩吸引。'
  },
  // 场景6_alt2：提出买伞钱
  scene_6_alt2: {
    id: 'scene_6_alt2',
    text: `林舟接过雨伞，有些不好意思地说：“这伞多少钱？我转给你吧，不然我心里过意不去。”苏晚摆摆手，笑容依旧温柔：“不用不用，就是一把普通的伞，下次来还我就行，就当是欢迎你常来店里坐。”她的语气真诚，没有半分客套，让林舟不好再坚持。`,
    image: '/images/scene_offer_money.png',
    imageText: '提出买伞被拒',
    choices: [
      { text: '不再坚持，承诺明天来还', next: 'scene_6' },
      { text: '心里过意不去，明天带点小零食', next: 'scene_6_alt3' }
    ],
    audio: 'money_refuse',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene6alt2',
    voiceText: '真诚的拒绝，让林舟明白这份善意无关金钱，只关乎温暖与真诚。'
  },
  // 场景6_alt3：借伞后再点咖啡
  scene_6_alt3: {
    id: 'scene_6_alt3',
    text: `林舟接过雨伞：“谢谢，我再点一杯曼特宁，坐一会儿再走。”苏晚笑着点头，转身煮咖啡。他回到靠窗位坐下，看着苏晚忙碌的身影，心里格外平静。咖啡端来后，苏晚坐在对面的空位：“你好像心情不太好，是遇到什么事了吗？”林舟愣了愣，没想到她会主动关心，心里泛起一丝暖意。`,
    image: '/images/scene_order_coffee_after_borrow.png',
    imageText: '借伞后再点咖啡',
    choices: [
      { text: '简单提一句失业了', next: 'scene_7a' },
      { text: '委婉回避，说只是有点累', next: 'scene_7b' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene6alt3',
    voiceText: '主动的关心，让林舟有些意外，也让他犹豫是否要袒露自己的困境。'
  },
  // 场景6_alt4：还伞后简单聊天
  scene_6_alt4: {
    id: 'scene_6_alt4',
    text: `林舟准时来还伞，苏晚笑着接过：“谢谢。”“应该我谢谢你才对，昨天没淋到雨。”两人简单聊了几句，林舟问起店里的生意，苏晚说平时客人不算多，但都是熟客，相处起来很舒服。聊了大概十分钟，林舟看店里陆续有客人进来，便起身告辞：“不打扰你了，下次再来。”`,
    image: '/images/scene_chat_after_return.png',
    imageText: '还伞后简单聊天',
    choices: [
      { text: '之后每天都来店里坐一会儿', next: 'scene_9' },
      { text: '隔天来一次，顺便散心', next: 'scene_9_alt' }
    ],
    audio: 'chat_short',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene6alt4',
    voiceText: '简短的聊天，让两人的距离更近了些，林舟也越来越想靠近这片温暖。'
  },
  // 场景7：点曼特宁待一下午
  scene_7: {
    id: 'scene_7',
    text: `林舟点了曼特宁，坐在靠窗位，一边喝咖啡一边刷招聘软件。投了十几份简历后，他放下手机，看着苏晚忙碌的身影：磨豆、煮咖啡、接待客人，动作熟练又温柔，听着留声机里的老歌，心里的焦虑与不安便会消散许多。他下意识起身，走到墙边，帮苏晚整理散落的明信片，将歪掉的相框摆正。`,
    image: '/images/scene_help_arrange.png',
    imageText: '悄悄帮忙整理',
    choices: [
      { text: '继续帮忙擦吧台边缘的水渍', next: 'scene_8' },
      { text: '回到座位，等苏晚忙完聊天', next: 'scene_8_alt' }
    ],
    audio: 'postcard_arrange',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene7',
    voiceText: '默默的付出，是下意识的靠近，林舟已经悄悄把这里当成了可以放松的地方。'
  },
  // 场景7_alt：点新推荐咖啡
  scene_7_alt: {
    id: 'scene_7_alt',
    text: `林舟归还雨伞后，和苏晚聊起咖啡的口味，苏晚说：“今天刚到了新的咖啡豆，做了一款焦糖拿铁，要不要试试？算我请你。”“那太谢谢你了。”林舟笑着道谢。苏晚转身煮咖啡，很快就端来一杯焦糖拿铁，甜香与咖啡香交织，口感温润。“很好喝，谢谢你推荐。”`,
    image: '/images/scene_try_new_coffee.png',
    imageText: '尝试新推荐咖啡',
    choices: [
      { text: '问苏晚开店的故事', next: 'scene_8a' },
      { text: '分享自己以前加班的经历', next: 'scene_8b' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene7alt',
    voiceText: '共同的话题，让两人距离更近，林舟越来越想了解苏晚的故事。'
  },
  // 场景7a：坦诚失业的事
  scene_7a: {
    id: 'scene_7a',
    text: `林舟犹豫了一下，还是坦白：“我失业了，最近一直在找工作，有点迷茫。”苏晚眼神里闪过一丝心疼，没有多问细节，只是温柔地说：“慢慢来，总会找到合适的。这家店也不是一开始就顺利的，刚开始的时候客人很少，我也焦虑过，但坚持下来就好了。”她的话简单却治愈，让林舟心里暖了暖。`,
    image: '/images/scene_confess_unemployed.png',
    imageText: '坦诚失业的困境',
    choices: [
      { text: '在店里待一下午，投简历', next: 'scene_7' },
      { text: '聊完就走，明天再来', next: 'scene_6' }
    ],
    audio: 'comfort_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene7a',
    voiceText: '坦诚的倾诉，温柔的安慰，让林舟紧绷的心彻底放松，这里成了他倾诉的出口。'
  },
  // 场景7b：委婉回避话题
  scene_7b: {
    id: 'scene_7b',
    text: `林舟委婉回避：“没什么，就是最近找工作有点累。”苏晚没有追问，笑着转移话题：“累了就多休息，喝杯热咖啡放松一下。”她起身回到吧台，片刻后端来一块曲奇：“免费赠送的，补充点能量。”林舟接过道谢，心里泛起一丝暖意，觉得她格外体贴，也越发觉得这家小店温暖。`,
    image: '/images/scene_avoid_topic.png',
    imageText: '回避话题后收到关心',
    choices: [
      { text: '待一会儿再走，帮点小忙', next: 'scene_7' },
      { text: '吃完曲奇就走，下次再来', next: 'scene_6' }
    ],
    audio: 'cookie_crunch',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene7b',
    voiceText: '恰到好处的体贴，让林舟不想立刻离开，这份克制的关心，更显珍贵。'
  },
  // 场景8：帮忙擦吧台
  scene_8: {
    id: 'scene_8',
    text: `林舟拿起抹布，悄悄擦起吧台边缘的水渍。苏晚看到后，连忙说：“不用麻烦你，我自己来就好。”“没关系，我闲着也是闲着。”他笑着回应，动作认真细致，不放过任何一点污渍。苏晚没有再推辞，一边煮咖啡一边和他聊天，问他以前是做什么工作的，林舟简单说了自己的职场经历，从实习生到部门骨干，再到如今的失业。`,
    image: '/images/scene_clean_bar.png',
    imageText: '帮忙擦拭吧台',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'table_wipe',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8',
    voiceText: '默契在琐碎的帮忙中滋生，林舟已经习惯了每天来“拾光”的时光，也越来越依赖这份温暖。'
  },
  // 场景8_alt：等苏晚忙完聊天
  scene_8_alt: {
    id: 'scene_8_alt',
    text: `林舟坐回位置，等苏晚忙完客人。空闲时，苏晚端着一杯温水过来：“刚忙完，现在人少了。”两人聊起各地的明信片，苏晚说每张都是她旅行时收集的，有的来自大理古镇，有的来自厦门海边，每张都藏着专属的回忆。林舟听得认真，偶尔分享自己以前出差的经历，那些城市的风景与见闻。`,
    image: '/images/scene_chat_after_busy.png',
    imageText: '忙完后聊天',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'soft_talk',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene8alt',
    voiceText: '轻松的聊天，让两人越来越投缘，林舟越来越想留在这片温暖里。'
  },
  // 场景8a：问苏晚开店的故事
  scene_8a: {
    id: 'scene_8a',
    text: `“你为什么放弃大城市的工作，回来开咖啡馆呀？”林舟好奇地问道。苏晚笑着回忆：“我学的是视觉设计，以前在大城市的设计院上班，每天都很忙，压力很大，慢慢就觉得不是自己想要的生活。我一直想有个自己的小天地，能留住温暖的时光，所以就回来开了这家‘拾光’。”`,
    image: '/images/scene_ask_shop_story.png',
    imageText: '询问苏晚开店的故事',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'story_tell',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8a',
    voiceText: '了解了苏晚的坚持与梦想，林舟对她更添好感，也更想留在她身边，为她做点什么。'
  },
  // 场景8b：分享加班经历
  scene_8b: {
    id: 'scene_8b',
    text: `林舟分享以前加班的经历：“以前为了项目，经常通宵加班，桌上的咖啡渍换了又换，键盘都被磨得发亮，指尖也因长期敲击留下了薄茧。那时候觉得只要努力就能有回报，没想到最后还是被‘优化’了。”苏晚安静倾听，偶尔点头回应，眼神里带着理解：“职场确实不容易，累了就来我这里放松一下，我这里永远有热咖啡。”`,
    image: '/images/scene_share_overtime.png',
    imageText: '分享以前的加班经历',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'story_tell',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8b',
    voiceText: '分享过往的经历，让两人的心贴得更近，“拾光”也真正成了林舟的避风港。'
  },
  // 场景9：每天都来店里
  scene_9: {
    id: 'scene_9',
    text: `之后的几天，林舟每天九点准时到“拾光”。苏晚会笑着指靠窗的位置：“给你留着呢。”他有时投完十几份简历后过来放松，缓解投递后的焦虑；有时干脆在店里待上一整天，对着电脑反复修改简历，字斟句酌地打磨每一个工作经历，力求做到完美。`,
    image: '/images/scene_daily_visit.png',
    imageText: '每天都来店里报到',
    choices: [
      { text: '苏晚忙的时候，主动帮忙', next: 'scene_9a' },
      { text: '默默在一旁待着，不打扰', next: 'scene_9b' }
    ],
    audio: 'daily_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'keyboard_soft'],
    voice: 'voice_scene9',
    voiceText: '日复一日的陪伴，让两人默契渐深，林舟也越来越把这里当成自己的家。'
  },
  scene_9a: {
    id: 'scene_9a',
    text: `苏晚会习惯性地给林舟留好最新的咖啡豆，偶尔送一块刚烤好的曲奇，或是泡一杯新品咖啡让他试喝：“新品试喝，帮我提提意见。”林舟也会悄悄帮她整理散落的物料、引导客人入座、收拾空桌，两人的互动越来越自然，无需过多言语，一个眼神、一个动作，就能明白彼此的心意。`,
    image: '/images/scene_help_suwan.png',
    imageText: '主动帮忙，默契互动',
    choices: [
      { text: '第五天遇到客流高峰，全力帮忙', next: 'scene_10' },
      { text: '遇到客流高峰，先问苏晚需要什么', next: 'scene_10_alt' }
    ],
    audio: 'tacit_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene9a',
    voiceText: '这份无需言说的默契，让两人的关系越来越亲近，感情也在悄然升温。'
  },
  scene_9b: {
    id: 'scene_9b',
    text: `林舟在店里时，会默默观察苏晚的一举一动，看她认真煮咖啡的样子，看她温柔对待客人的样子，心里渐渐生出好感。苏晚也能感受到他的陪伴，会在空闲时过来和他聊几句，分享店里的趣事，或是问问他的求职进展，给予鼓励：“慢慢来，你的能力这么强，一定能找到合适的工作。”`,
    image: '/images/scene_quiet_accompany.png',
    imageText: '默默陪伴，温柔鼓励',
    choices: [
      { text: '第五天遇到客流高峰，主动帮忙', next: 'scene_10' },
      { text: '遇到客流高峰，有些犹豫要不要帮忙', next: 'scene_10_alt' }
    ],
    audio: 'quiet_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene9b',
    voiceText: '安静的陪伴，温柔的鼓励，比千言万语更有力量，林舟心里的好感也在慢慢沉淀。'
  },
  // 场景9_alt：隔天来店里
  scene_9_alt: {
    id: 'scene_9_alt',
    text: `林舟隔天来一次“拾光”，每次来都会和苏晚聊上一阵。他会分享面试的经历，不管是顺利还是碰壁，苏晚都会耐心倾听，给出温柔的鼓励。苏晚也会和他分享店里的变化，比如新到的明信片、刚学会的咖啡拉花技巧。这天他来店里时，正好遇到客流高峰，吧台前排起长队，苏晚一个人忙得不可开交，额角渗着汗珠。`,
    image: '/images/scene_peak_hour_visit.png',
    imageText: '隔天来遇到客流高峰',
    choices: [
      { text: '立刻上前，主动帮忙', next: 'scene_10' },
      { text: '等苏晚忙完一阵，再问是否需要帮忙', next: 'scene_10_alt' }
    ],
    audio: 'cafe_busy',
    ambient: ['crowd_talk', 'coffee_machine', 'vinyl_music'],
    voice: 'voice_scene9alt',
    voiceText: '恰逢小店忙碌，看着苏晚独自硬撑，林舟再也坐不住，想为这份温暖做点什么。'
  },
  // 场景10：主动帮忙应对高峰
  scene_10: {
    id: 'scene_10',
    text: `林舟立刻站起身，快步走到吧台后：“苏晚，我帮你吧！”苏晚眼里闪过惊喜，脸上露出感激的笑容：“太谢谢你了，林舟！正好忙不过来。”他以前在公司帮行政部筹备过活动，摆盘、递餐、应对客人这些事做得还算熟练。`,
    image: '/images/scene_help_busy.png',
    imageText: '默契配合应对高峰',
    choices: [
      { text: '帮忙装盘、递餐，接待客人', next: 'scene_10a' },
      { text: '帮忙收拾空桌、擦桌子，维持秩序', next: 'scene_10b' }
    ],
    audio: 'busy_soft',
    ambient: ['crowd_talk', 'coffee_machine', 'footstep'],
    voice: 'voice_scene10',
    voiceText: '一场忙碌的协作，让两人默契更进一步，也让苏晚鼓起了挽留林舟的勇气。'
  },
  scene_10a: {
    id: 'scene_10a',
    text: `林舟手脚麻利地把刚烤好的曲奇装盘，小心翼翼地端到客人桌上，还会学着苏晚的样子，温和地回应客人的问询：“小心烫口，慢慢享用。”有客人问起咖啡的口味，他答不上来，苏晚会在忙碌间隙轻声补充：“这款拿铁奶香味重，适合喜欢温和口感的客人。”`,
    image: '/images/scene_serve_guest.png',
    imageText: '帮忙接待客人',
    choices: [
      { text: '忙完后，主动收拾残局', next: 'scene_11' },
      { text: '忙完后，和苏晚一起休息聊天', next: 'scene_11_alt' }
    ],
    audio: 'guest_talk',
    ambient: ['crowd_talk', 'coffee_machine', 'soft_response'],
    voice: 'voice_scene10a',
    voiceText: '两人配合默契，眼神偶尔交汇，都会默契地笑一笑，仿佛有一股无形的力量，让原本拥挤的咖啡馆渐渐恢复有序。'
  },
  scene_10b: {
    id: 'scene_10b',
    text: `林舟拿起抹布，快速收拾客人离开后的空桌，将杯碟整齐地叠放在一起，送到吧台，还会顺手擦干净桌面的污渍，维持着店内的整洁。客人看到店内秩序井然，也都耐心等待，没有抱怨。苏晚看着他忙碌的背影，心里满是感激，手上的动作也加快了几分。`,
    image: '/images/scene_clean_table.png',
    imageText: '帮忙收拾桌子',
    choices: [
      { text: '忙完后，主动收拾残局', next: 'scene_11' },
      { text: '忙完后，和苏晚一起休息聊天', next: 'scene_11_alt' }
    ],
    audio: 'table_wipe',
    ambient: ['crowd_talk', 'coffee_machine    ', 'dish_stack'],
    voice: 'voice_scene10b',
    voiceText: '林舟的默默付出，让苏晚倍感安心，也让这场忙碌的高峰，顺利度过。'
  },
  // 场景10_alt：观望后帮忙
  scene_10_alt: {
    id: 'scene_10_alt',
    text: `林舟在位置上犹豫了几分钟，看着苏晚忙得鬓边碎发都浸湿了，脸色也泛起几分苍白，却依旧耐心回应客人，嘴角始终带着温和的笑意。他再也坐不住，站起身走到吧台边：“苏晚，需要我帮忙吗？我可以帮忙装盘、递餐，或者收拾桌子。”`,
    image: '/images/scene_help_after_hesitate.png',
    imageText: '观望后主动帮忙',
    choices: [
      { text: '苏晚让帮忙装盘、递餐', next: 'scene_10a' },
      { text: '苏晚让帮忙收拾空桌、维持秩序', next: 'scene_10b' }
    ],
    audio: 'hesitate_soft',
    ambient: ['crowd_talk', 'coffee_machine', 'breath_soft'],
    voice: 'voice_scene10alt',
    voiceText: '犹豫后的主动，更显真诚，这场忙碌让两人的关系更加亲近，默契也在悄然滋生。'
  },
  // 场景11：忙完收拾残局
  scene_11: {
    id: 'scene_11',
    text: `忙到晚上八点多，最后一批客人终于散去，咖啡馆里重新恢复了往日的安静，只剩下留声机里温柔的歌声在空气中流淌。苏晚瘫坐在角落的椅子上，长长地舒了口气，脸上带着疲惫却满足的笑容，抬手揉了揉酸痛的肩膀和手腕，指腹按压着僵硬的肌肉。`,
    image: '/images/scene_tired_after_busy.png',
    imageText: '忙完后的疲惫与满足',
    choices: [
      { text: '林舟主动收拾杯碟、清洗器具', next: 'scene_11a' },
      { text: '林舟给苏晚倒一杯温水，让她休息', next: 'scene_11b' }
    ],
    audio: 'crowd_leave',
    ambient: ['cafe_quiet', 'vinyl_music', 'sigh_soft'],
    voice: 'voice_scene11',
    voiceText: '忙碌过后的宁静，更显温馨，林舟的体贴，让苏晚心里暖暖的。'
  },
  scene_11a: {
    id: 'scene_11a',
    text: `林舟没有打扰苏晚休息，默默拿起吧台后的抹布和水桶，开始收拾散落的杯碟，将它们整齐地放进水槽，打开水龙头清洗。他洗得格外仔细，每个杯子都要反复擦拭，确保没有残留的咖啡渍，动作熟练又认真，仿佛在对待自己的物品。`,
    image: '/images/scene_clean_after_busy.png',
    imageText: '主动清洗杯碟',
    choices: [
      { text: '苏晚递来冰可乐表示感谢', next: 'scene_12' },
      { text: '苏晚起身一起收拾，聊起刚才的忙碌', next: 'scene_12_alt' }
    ],
    audio: 'dish_wash',
    ambient: ['cafe_quiet', 'vinyl_music', 'water_flow'],
    voice: 'voice_scene11a',
    voiceText: '默默的付出最是动人，林舟的细心与体贴，让苏晚越发坚定了心底的想法。'
  },
  scene_11b: {
    id: 'scene_11b',
    text: `林舟走到饮水机旁，给苏晚倒了一杯温水，轻轻放在她面前的桌上：“先喝点水休息一下，收拾的活儿我来就行。”苏晚抬起头，眼里满是感激：“谢谢你，林舟，今天真的多亏你了。”她接过水杯，抿了一口，暖意顺着喉咙滑进胃里，缓解了几分疲惫。`,
    image: '/images/scene_give_water.png',
    imageText: '递上温水让苏晚休息',
    choices: [
      { text: '林舟开始收拾残局，苏晚在一旁聊天', next: 'scene_12_alt' },
      { text: '苏晚休息片刻后，起身拿出冰可乐', next: 'scene_12' }
    ],
    audio: 'water_pour',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene11b',
    voiceText: '简单的关心，却承载着满满的暖意，两人之间的氛围越发融洽。'
  },
  // 场景11_alt：忙完后聊天
  scene_11_alt: {
    id: 'scene_11_alt',
    text: `苏晚休息了几分钟，缓过劲来，起身从冰箱里拿出两瓶冰可乐，拉开拉环后递给林舟一瓶：“喝点冰的解解乏，今天真是太谢谢你了，要是没有你，我肯定要忙到半夜，说不定还会出错。”林舟接过可乐，冰凉的气泡在舌尖炸开，瞬间驱散了一身的疲惫与燥热。`,
    image: '/images/scene_chat_after_peak.png',
    imageText: '忙完后喝可乐聊天',
    choices: [
      { text: '聊起店里的经营，苏晚透露缺帮手', next: 'scene_12' },
      { text: '聊起彼此的兴趣，气氛越发轻松', next: 'scene_12_alt3' }
    ],
    audio: 'can_open',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_laugh'],
    voice: 'voice_scene11alt',
    voiceText: '轻松的聊天，让两人距离更近，苏晚也终于鼓起勇气，想要开口邀请林舟。'
  },
  scene_12: {
    id: 'scene_12',
    text: `林舟喝着可乐，笑着说：“举手之劳而已，反正我也没事做。”苏晚看着他认真的模样，脸颊泛起淡淡的红晕，像是鼓起了很大的勇气，指尖紧张地攥着衣角，微微用力，连指节都泛白了：“林舟，我这里正好缺一个帮手，负责前场的接待、整理和简单的饮品制作。”`,
    image: '/images/scene_offer_job.png',
    imageText: '苏晚邀请林舟留下工作',
    choices: [
      { text: '苏晚继续说明工作待遇，等待回应', next: 'scene_12a' },
      { text: '林舟打断，询问具体工作细节', next: 'scene_12b' }
    ],
    audio: 'offer_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene12',
    voiceText: '一份突如其来的邀约，藏着苏晚的期待与不安，林舟站在了命运的十字路口。'
  },
  scene_12a: {
    id: 'scene_12a',
    text: `“薪资可能不如你以前的工作丰厚，没办法和你之前的薪资相比，但包两餐，工作时间也稳定，还能慢慢教你做咖啡，让你多一项技能。”苏晚语速放缓，眼神紧紧盯着林舟，满是期待，又带着一丝不安：“你要是暂时没找到合适的工作，要不要先来我这里过渡一下？”`,
    image: '/images/scene_explain_job.png',
    imageText: '说明工作待遇与前景',
    choices: [
      { text: '点头答应，决定留下', next: 'scene_13' },
      { text: '犹豫拒绝，想继续找本职工作', next: 'scene_25' }
    ],
    audio: 'nervous_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene12a',
    voiceText: '苏晚的坦诚与期待，让空气都变得紧张起来，林舟的选择，将决定两人未来的走向。'
  },
  scene_12b: {
    id: 'scene_12b',
    text: `林舟打断苏晚的话，问道：“工作时间具体是怎样的？还有，简单的饮品制作包括哪些呀？我以前没接触过咖啡，怕学不会。”苏晚连忙解释：“工作时间是早上九点到晚上八点，周末会晚半小时关门，很稳定。饮品制作我会一步步教你，从磨豆、控温开始，不难的。”`,
    image: '/images/scene_ask_job_detail.png',
    imageText: '询问工作细节',
    choices: [
      { text: '了解清楚后，答应留下', next: 'scene_13' },
      { text: '还是犹豫，想再考虑一下', next: 'scene_12c' }
    ],
    audio: 'ask_detail',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene12b',
    voiceText: '林舟的询问，让苏晚看到了希望，她耐心解释，期待着他的回应。'
  },
  scene_12c: {
    id: 'scene_12c',
    text: `“我能再考虑一晚吗？明天给你答复。”林舟有些纠结地说。苏晚笑着点头：“当然可以，不急，你慢慢想。”她没有丝毫催促，给了林舟足够的空间。离开咖啡馆后，林舟一夜辗转，一边是温暖的小店和合拍的苏晚，一边是自己坚持多年的职场目标，难以抉择。`,
    image: '/images/scene_think_over.png',
    imageText: '需要时间考虑',
    choices: [
      { text: '第二天回复，决定留下', next: 'scene_13' },
      { text: '第二天回复，选择离开', next: 'scene_25' }
    ],
    audio: 'hesitate_music',
    ambient: ['night_quiet', 'rain_light', 'clock_tick'],
    voice: 'voice_scene12c',
    voiceText: '一夜的纠结，林舟在理想与温暖之间，艰难权衡。'
  },
  // 场景12_alt：一起收拾时聊工作
  scene_12_alt: {
    id: 'scene_12_alt',
    text: `林舟一边收拾，一边和苏晚聊天：“今天客人真多，你一个人平时肯定很忙吧？”苏晚叹了口气：“是啊，尤其是周末和下班高峰期，经常忙不过来，一直想找个帮手，却没遇到合适的。”她转头看向林舟，眼神诚恳：“林舟，你觉得这家店怎么样？”`,
    image: '/images/scene_chat_about_work.png',
    imageText: '聊起店里的忙碌',
    choices: [
      { text: '林舟夸赞小店温馨，苏晚顺势邀请', next: 'scene_12a' },
      { text: '林舟说起自己的迷茫，苏晚安慰', next: 'scene_12d' }
    ],
    audio: 'chat_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'table_wipe'],
    voice: 'voice_scene12alt',
    voiceText: '看似随意的聊天，实则藏着苏晚的试探，她在等待一个合适的时机，发出邀请。'
  },
  scene_12d: {
    id: 'scene_12d',
    text: `林舟苦笑：“我现在挺迷茫的，投了很多简历都没回应，不知道未来该怎么办。”苏晚停下手里的动作，认真地说：“其实你可以先来我这里过渡，既能有份收入，也能慢慢找合适的工作，我还能教你做咖啡，多一项技能总是好的。”`,
    image: '/images/scene_comfort_and_offer.png',
    imageText: '安慰后发出邀请',
    choices: [
      { text: '被苏晚的真诚打动，答应留下', next: 'scene_13' },
      { text: '还是想坚持找本职工作，拒绝邀请', next: 'scene_25' }
    ],
    audio: 'sincere_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene12d',
    voiceText: '苏晚的真诚与体贴，像一束光，照亮了林舟的迷茫，他是否会抓住这份温暖？'
  },
  // 场景12_alt3：聊兴趣后邀请
  scene_12_alt3: {
    id: 'scene_12_alt3',
    text: `两人聊起喜欢的音乐、旅行的经历，越聊越投缘，仿佛认识了很久的朋友。苏晚看着林舟眼里的光，鼓起勇气说：“林舟，和你聊天很开心，我觉得你性格很好，也很细心。我店里正好缺个帮手，你要不要考虑来我这里工作？”`,
    image: '/images/scene_chat_hobby_offer.png',
    imageText: '聊投缘后发出邀请',
    choices: [
      { text: '觉得和苏晚合拍，答应留下', next: 'scene_13' },
      { text: '感谢认可，但还是想找本职工作', next: 'scene_25' }
    ],
    audio: 'tacit_chat',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_laugh'],
    voice: 'voice_scene12alt3',
    voiceText: '投缘的聊天，让邀请变得顺理成章，林舟是否会放下执念，拥抱这份温暖？'
  },
  // 分支一：选择留下
  scene_13: {
    id: 'scene_13',
    text: `林舟沉默片刻，目光紧紧锁在苏晚的脸上，看着她眼底藏着的一丝不易察觉的期待，像等待答案的孩子，紧张地抿着唇，连嘴角的笑意都带着几分试探。他在心里快速权衡，所有的迷茫与纠结在看到她温柔眼神的那一刻，都渐渐消散。`,
    image: '/images/scene_decide_stay.png',
    imageText: '决定留下，开启共事时光',
    choices: [
      { text: '轻轻点头，语气坚定地说“好，我留下来”', next: 'scene_13a' },
      { text: '有些激动，补充问“明天就可以开始吗”', next: 'scene_13b' }
    ],
    audio: 'decision_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'heartbeat'],
    voice: 'voice_scene13',
    voiceText: '一句“我留下”，让两颗心靠得更近，朝夕相伴的温暖时光，即将正式开启。'
  },
  scene_13a: {
    id: 'scene_13a',
    text: `“好，我留下来。”林舟的声音带着释然与不易察觉的温柔，语气坚定。苏晚的眼睛瞬间亮了起来，像点亮了一盏小小的暖灯，脸上的疲惫一扫而空，取而代之的是满满的雀跃与欣喜：“太好了！那我们明天就开始？我一点点教你做咖啡，从基础的磨豆、控温开始，慢慢教你所有技巧，保证让你学会。”`,
    image: '/images/scene_happy_agree.png',
    imageText: '苏晚的雀跃与期待',
    choices: [
      { text: '林舟点头答应，约定明天见面', next: 'scene_14' },
      { text: '林舟提出今晚可以先熟悉环境', next: 'scene_13c' }
    ],
    audio: 'joyful_music_short',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_excited'],
    voice: 'voice_scene13a',
    voiceText: '苏晚的欣喜溢于言表，她早已迫不及待，想要和林舟一起，经营好这家充满温暖的小店。'
  },
  scene_13b: {
    id: 'scene_13b',
    text: `林舟有些激动地问：“明天就可以开始吗？我需要准备些什么？”苏晚笑着摇头：“不用准备什么，明天九点来店里就行，我会给你准备好工作服。”她转身就去抽屉里翻找咖啡制作的笔记，想提前给林舟讲解要点：“你看，这是我整理的磨豆粗细对照表，不同的咖啡需要不同的粗细。”`,
    image: '/images/scene_prepare_notes.png',
    imageText: '提前讲解咖啡制作要点',
    choices: [
      { text: '林舟认真倾听，记下关键信息', next: 'scene_14' },
      { text: '林舟提出疑问，深入了解', next: 'scene_13d' }
    ],
    audio: 'note_turn',
    ambient: ['cafe_quiet', 'vinyl_music', 'paper_rustle'],
    voice: 'voice_scene13b',
    voiceText: '这份认真与期待，让林舟越发觉得，留下是一个正确的选择。'
  },
  scene_13c: {
    id: 'scene_13c',
    text: `“我今晚没什么事，不如现在就熟悉一下店里的环境和物品摆放，明天就能更快上手。”林舟提议。苏晚眼里闪过惊喜：“好呀，那我带你逛逛。”她带着林舟熟悉吧台的器具、物料的存放位置、桌椅的摆放，还给他介绍了墙上的明信片和留声机的来历，聊起爷爷的故事。`,
    image: '/images/scene_familiarize_environment.png',
    imageText: '熟悉店内环境',
    choices: [
      { text: '熟悉完后道别，约定明天见', next: 'scene_14' },
      { text: '苏晚留林舟喝杯咖啡，继续聊天', next: 'scene_13e' }
    ],
    audio: 'walk_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene13c',
    voiceText: '提前熟悉环境，让两人的默契更进一步，也让林舟更快地融入了这家小店。'
  },
  scene_13d: {
    id: 'scene_13d',
    text: `“不同的水温对咖啡口感影响很大吗？”林舟提出疑问。苏晚耐心解释：“当然啦，比如曼特宁需要92-94℃的水温，这样才能激发它的坚果香气和回甘；而拿铁的水温要稍低一些，避免苦味过重。”她一边说一边演示，林舟听得格外认真。`,
    image: '/images/scene_ask_coffee_question.png',
    imageText: '深入了解咖啡知识',
    choices: [
      { text: '聊完咖啡知识，道别离开', next: 'scene_14' },
      { text: '林舟分享自己的学习能力，让苏晚放心', next: 'scene_13e' }
    ],
    audio: 'explain_detail',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene13d',
    voiceText: '林舟的好学与认真，让苏晚更加坚信，他会是一个很好的搭档。'
  },
  scene_13e: {
    id: 'scene_13e',
    text: `苏晚给林舟泡了一杯刚调好的新品咖啡：“尝尝这个，看看口感怎么样。”林舟抿了一口，认真评价：“甜度刚好，奶香味和咖啡香融合得很好。”两人坐在窗边，继续聊天，从咖啡聊到生活，气氛轻松又温馨。不知不觉，夜色渐深。`,
    image: '/images/scene_taste_new_coffee.png',
    imageText: '品尝新品咖啡，继续聊天',
    choices: [
      { text: '夜色已晚，林舟起身道别', next: 'scene_14' },
      { text: '苏晚分享开店的趣事，聊到更晚', next: 'scene_13f' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_quiet', 'vinyl_music', 'night_ambient'],
    voice: 'voice_scene13e',
    voiceText: '温馨的夜晚，让两人的感情悄然升温，这份共事的约定，也变得更加珍贵。'
  },
  scene_13f: {
    id: 'scene_13f',
    text: `苏晚聊起开店初期的趣事：“刚开始的时候，我连拉花都不会，练坏了好多杯咖啡，还被老顾客开玩笑说‘苏老板的拉花像抽象画’。”林舟忍不住笑了起来，气氛越发轻松。“不过现在好多了，以后我慢慢教你，你肯定学得比我快。”苏晚笑着说。`,
    image: '/images/scene_share_funny_story.png',
    imageText: '分享开店趣事',
    choices: [
      { text: '聊到尽兴后道别，期待明天的相处', next: 'scene_14' },
      { text: '林舟也分享自己的职场趣事', next: 'scene_13g' }
    ],
    audio: 'laugh_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene13f',
    voiceText: '有趣的分享，让两人之间的距离彻底消失，只剩下轻松与默契。'
  },
  scene_13g: {
    id: 'scene_13g',
    text: `林舟分享以前职场上的奇葩客户、加班时的趣事，苏晚听得津津有味，偶尔发出笑声。“那时候觉得很累，但现在回想起来，也算是一段难忘的经历。”林舟感慨道。苏晚点头：“每段经历都有它的意义，就像我开店，虽然辛苦，但每天遇到不同的人，听他们的故事，也很开心。”`,
    image: '/images/scene_share_work_story.png',
    imageText: '分享职场趣事',
    choices: [
      { text: '道别离开，期待明天的共事', next: 'scene_14' },
      // { text: '约定明天早点到，提前学习', next: 'scene_14_alt' }
    ],
    audio: 'story_tell',
    ambient: ['cafe_quiet', 'vinyl_music', 'night_soft'],
    voice: 'voice_scene13g',
    voiceText: '彼此的分享，让两人更加了解对方，也让这份即将开始的共事，充满了期待。'
  },
  // 子分支一：默契搭档，感情升温
  scene_14: {
    id: 'scene_14',
    text: `林舟正式入职后，两人开启了朝夕相伴的日常。清晨六点，天还蒙蒙亮，林舟总会比苏晚早到十分钟，打开店门通风，把桌椅擦拭得一尘不染，将昨日散落的明信片按地域归位，甚至会提前烧好热水，备好磨豆机的耗材。`,
    image: '/images/scene_morning_prepare.png',
    imageText: '清晨提前到店准备',
    choices: [
      { text: '苏晚带来早餐，两人一起吃', next: 'scene_14a' },
      { text: '苏晚到店后，开始教林舟做咖啡', next: 'scene_14b' }
    ],
    audio: 'morning_quiet',
    ambient: ['cafe_prepare', 'bird_chirp', 'table_wipe'],
    voice: 'voice_scene14',
    voiceText: '朝夕相伴的日子，从清晨的准备开始，每一个细节都藏着温柔与默契。'
  },
  scene_14a: {
    id: 'scene_14a',
    text: `等苏晚带着新鲜的咖啡豆和食材赶来时，店里已经有了初步的整洁。苏晚会从包里拿出温热的早餐，有时是巷口买的豆浆油条，有时是自己烤的三明治，偶尔还会带两个豆沙包，笑着递给他：“路过巷口买的，还是热的，先垫垫肚子。”`,
    image: '/images/scene_share_breakfast.png',
    imageText: '分享早餐的温馨',
    choices: [
      { text: '吃完早餐，苏晚开始教做咖啡', next: 'scene_14b' },
      { text: '吃完早餐，一起整理店内物料', next: 'scene_14c' }
    ],
    audio: 'breakfast_ambient',
    ambient: ['cafe_quiet', 'soft_talk', 'food_unwrap'],
    voice: 'voice_scene14a',
    voiceText: '一份温热的早餐，承载着满满的关心，让清晨的时光格外温馨。'
  },
  scene_14b: {
    id: 'scene_14b',
    text: `午后客人不多时，是两人最惬意的时光，也是苏晚教林舟做咖啡的专属时间。她会先示范一遍，讲解磨豆的粗细、水温的控制、水流的速度，动作轻柔又专注：“你看，磨豆太粗的话，咖啡会偏淡；太细又容易苦涩。”`,
    image: '/images/scene_teach_make_coffee.png',
    imageText: '教做咖啡的专属时光',
    choices: [
      { text: '林舟动手尝试，苏晚在旁指导', next: 'scene_14d' },
      { text: '林舟认真记笔记，提出疑问', next: 'scene_14e' }
    ],
    audio: 'teach_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene14b',
    voiceText: '耐心的教导，认真的学习，让咖啡制作不仅是一项技能，更是两人感情升温的纽带。'
  },
  scene_14c: {
    id: 'scene_14c',
    text: `两人一起整理吧台后的物料，将咖啡豆按种类分类摆放，补充糖浆、牛奶等耗材，动作默契十足。林舟会主动帮忙搬运较重的牛奶箱，苏晚会细心地将糖浆瓶擦拭干净，贴上标签。“这些咖啡豆要尽快用完，不然风味会流失。”苏晚提醒道。`,
    image: '/images/scene_arrange_materials.png',
    imageText: '一起整理物料',
    choices: [
      { text: '整理完后，开始教做咖啡', next: 'scene_14b' },
      { text: '整理完后，客人陆续到来，一起接待', next: 'scene_14f' }
    ],
    audio: 'material_arrange',
    ambient: ['cafe_quiet', 'soft_talk', 'box_move'],
    voice: 'voice_scene14c',
    voiceText: '琐碎的工作，因彼此的陪伴而变得有趣，默契也在不知不觉中滋生。'
  },
  scene_14d: {
    id: 'scene_14d',
    text: `林舟动手尝试，刚开始总是出错，要么磨豆太粗导致咖啡味道偏淡，要么水流太快冲坏了奶泡。苏晚从不恼，会站在他身边，手指轻轻覆在他的手背上，带着微凉的温度，一点点调整他握壶的角度：“手腕稳一点，水流慢些，这样奶泡才能和咖啡更好融合。”`,
    image: '/images/scene_guide_by_hand.png',
    imageText: '手把手指导做咖啡',
    choices: [
      { text: '慢慢找到感觉，做出第一杯合格咖啡', next: 'scene_14g' },
      { text: '还是有些生疏，继续练习', next: 'scene_14h' }
    ],
    audio: 'guide_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene14d',
    voiceText: '指尖的触碰，带着淡淡的电流，让这份教学时光，多了几分暧昧与温柔。'
  },
  scene_14e: {
    id: 'scene_14e',
    text: `林舟拿出笔记本，认真记下苏晚说的要点，时不时提出疑问：“不同产地的咖啡豆，烘焙程度也不一样吗？”苏晚耐心解答：“对呀，比如埃塞俄比亚的咖啡豆偏浅烘，突出果香；巴西的咖啡豆偏深烘，口感更醇厚。”两人一问一答，气氛专注又融洽。`,
    image: '/images/scene_take_notes.png',
    imageText: '认真记笔记，提出疑问',
    choices: [
      { text: '记完笔记，动手实践操作', next: 'scene_14d' },
      { text: '客人到来，暂停学习，一起接待', next: 'scene_14f' }
    ],
    audio: 'note_write',
    ambient: ['cafe_quiet', 'vinyl_music', 'paper_rustle'],
    voice: 'voice_scene14e',
    voiceText: '认真的态度，让苏晚越发欣赏林舟，这份共事的时光，也变得格外有意义。'
  },
  scene_14f: {
    id: 'scene_14f',
    text: `客人陆续走进店里，林舟主动上前引导座位，温和地询问需求：“您好，请问几位？想喝点什么？”苏晚则在吧台后忙碌，根据林舟传递的订单制作咖啡，两人配合默契，无需过多言语，一个眼神就能明白彼此的心意。`,
    image: '/images/scene_tacit_service.png',
    imageText: '默契配合接待客人',
    choices: [
      { text: '客人离开后，继续学习做咖啡', next: 'scene_14b' },
      { text: '客人不多时，一起整理明信片', next: 'scene_14i' }
    ],
    audio: 'customer_service',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene14f',
    voiceText: '默契的配合，让接待客人变得轻松高效，也让两人的关系越发紧密。'
  },
  scene_14g: {
    id: 'scene_14g',
    text: `林舟慢慢找到感觉，手腕渐渐稳定，水流也控制得恰到好处，终于做出了第一杯合格的拿铁。他兴奋地递给苏晚：“你尝尝看！”苏晚抿了一口，眼里满是惊喜：“很好喝！比我第一次做的好多了，很有天赋嘛。”`,
    image: '/images/scene_first_qualified_coffee.png',
    imageText: '做出第一杯合格咖啡',
    choices: [
      { text: '两人一起品尝，分享喜悦', next: 'scene_14j' },
      { text: '继续尝试做拉花，挑战新技能', next: 'scene_14k' }
    ],
    audio: 'joyful_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'coffee_sip'],
    voice: 'voice_scene14g',
    voiceText: '成功的喜悦，让两人之间的气氛越发轻松，也让林舟对做咖啡更有信心。'
  },
  scene_14h: {
    id: 'scene_14h',
    text: `林舟有些沮丧：“怎么总是做不好。”苏晚笑着安慰：“别急，我当初练了好几天才熟练呢。”她拿起一杯林舟做的咖啡，尝了一口：“这次比上次好多了，就是水流快了一点，下次注意放慢就行。”她的鼓励，让林舟重新燃起信心。`,
    image: '/images/scene_encourage_after_failure.png',
    imageText: '失败后得到鼓励',
    choices: [
      { text: '再次尝试，终于做出合格咖啡', next: 'scene_14g' },
      { text: '暂时休息，一起试喝新品', next: 'scene_14j' }
    ],
    audio: 'encourage_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene14h',
    voiceText: '温柔的鼓励，是最好的动力，林舟在苏晚的陪伴下，一步步成长。'
  },
  scene_14i: {
    id: 'scene_14i',
    text: `客人不多时，两人一起整理墙面的明信片，苏晚会讲每张明信片的来历：“这张是我在大理古镇寄的，当时正好遇到彩虹；这张是老周寄的，他去海边旅行时特意给我寄来的。”林舟会帮她把歪掉的卡片重新固定，偶尔还会在客人留下的明信片上，悄悄写下一句温暖的祝福。`,
    image: '/images/scene_arrange_postcards.png',
    imageText: '一起整理明信片',
    choices: [
      { text: '整理完后，试喝新研发的咖啡', next: 'scene_14j' },
      { text: '整理完后，聊起各自的旅行经历', next: 'scene_14l' }
    ],
    audio: 'postcard_arrange',
    ambient: ['cafe_quiet', 'vinyl_music', 'pen_write'],
    voice: 'voice_scene14i',
    voiceText: '明信片里的故事，拉近了两人的距离，也让这份陪伴，变得格外温暖。'
  },
  scene_14j: {
    id: 'scene_14j',
    text: `苏晚拿出刚研发的新品咖啡，给林舟倒了一杯：“这是我刚调的蜂蜜柚子咖啡，你尝尝口感怎么样。”林舟抿了一口，认真评价：“柚子的清香和蜂蜜的甜很搭，咖啡味也没有被掩盖，很好喝。”两人一起讨论口感，调整配方，默契十足。`,
    image: '/images/scene_taste_new_product.png',
    imageText: '一起试喝新品咖啡',
    choices: [
      { text: '根据林舟的建议，调整配方', next: 'scene_14m' },
      { text: '试喝结束，准备关店收拾', next: 'scene_14n' }
    ],
    audio: 'taste_discuss',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene14j',
    voiceText: '对咖啡的共同追求，让两人有了更多的话题，也让感情在不知不觉中升温。'
  },
  scene_14k: {
    id: 'scene_14k',
    text: `林舟想挑战拉花，苏晚给她示范：“拉花要注意奶泡的厚度和水流的稳定，先慢慢注入牛奶，等到七分满时再开始拉图案。”林舟尝试了几次，拉出来的图案虽然不够精致，但已经有了雏形。苏晚笑着说：“已经很棒了，多练几次就能拉出漂亮的花了。”`,
    image: '/images/scene_try_latte_art.png',
    imageText: '尝试咖啡拉花',
    choices: [
      { text: '继续练习拉花，越练越好', next: 'scene_14o' },
      { text: '准备关店，明天再继续练习', next: 'scene_14n' }
    ],
    audio: 'latte_art_try',
    ambient: ['cafe_quiet', 'vinyl_music', 'milk_pour'],
    voice: 'voice_scene14k',
    voiceText: '新的挑战，让共事的时光充满乐趣，也让两人之间的互动越发甜蜜。'
  },
  scene_14l: {
    id: 'scene_14l',
    text: `林舟分享自己以前出差去过的城市，聊起各地的美食和风景；苏晚则聊起自己的旅行经历，说以后想一起去云南，收集更多的明信片。“等店里不忙的时候，我们可以一起去短途旅行。”苏晚笑着提议。`,
    image: '/images/scene_talk_about_travel.png',
    imageText: '聊起旅行计划',
    choices: [
      { text: '约定以后一起旅行，满心期待', next: 'scene_14j' },
      { text: '准备关店，期待下次再聊', next: 'scene_14n' }
    ],
    audio: 'travel_dream',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene14l',
    voiceText: '共同的期待，让两人之间多了一份约定，也让这份感情有了更长远的憧憬。'
  },
  scene_14m: {
    id: 'scene_14m',
    text: `根据林舟的建议，苏晚减少了蜂蜜的用量，增加了柚子的清香，重新调制了一杯：“你再尝尝，这次怎么样？”林舟尝了一口，点头称赞：“这次更好喝了，口感更清爽。”两人反复调整，直到做出彼此都满意的配方，脸上都露出了欣慰的笑容。`,
    image: '/images/scene_adjust_formula.png',
    imageText: '一起调整咖啡配方',
    choices: [
      { text: '记录配方，准备明天推出新品', next: 'scene_14n' },
      { text: '继续研发下一款新品', next: 'scene_14j' }
    ],
    audio: 'formula_adjust',
    ambient: ['cafe_quiet', 'vinyl_music', 'note_write'],
    voice: 'voice_scene14m',
    voiceText: '共同的努力，让新品咖啡更加完美，也让两人的默契与感情，都更上一层楼。'
  },
  scene_14n: {
    id: 'scene_14n',
    text: `天色渐暗，到了关店时间。林舟主动包揽了打扫后厨、清洗杯碟的活儿，他洗得格外仔细，每个杯子都要反复擦拭，确保没有残留的咖啡渍。苏晚会坐在窗边的桌子前整理账目，指尖在计算器上轻轻敲击，偶尔抬头看向他忙碌的身影，眼底满是温柔。`,
    image: '/images/scene_close_shop.png',
    imageText: '关店后分工收拾',
    choices: [
      { text: '收拾完后，泡上咖啡一起聊天', next: 'scene_14p' },
      { text: '收拾完后，道别离开', next: 'scene_15' }
    ],
    audio: 'close_shop_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'dish_wash'],
    voice: 'voice_scene14n',
    voiceText: '关店后的宁静时光，是属于两人的独处时刻，温柔与默契在空气中流淌。'
  },
  scene_14o: {
    id: 'scene_14o',
    text: `林舟继续练习拉花，在苏晚的指导下，越来越熟练，终于拉出了一朵简单的小爱心。他兴奋地递给苏晚：“你看！我成功了！”苏晚看着咖啡表面的小爱心，眼里满是惊喜与感动：“太好看了，你真的很有天赋。”`,
    image: '/images/scene_success_latte_art.png',
    imageText: '成功拉出爱心拉花',
    choices: [
      { text: '两人一起欣赏，分享成功的喜悦', next: 'scene_14p' },
      { text: '准备关店，明天继续练习更复杂的拉花', next: 'scene_14n' }
    ],
    audio: 'success_joy',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_excited'],
    voice: 'voice_scene14o',
    voiceText: '小小的成功，却带来了大大的喜悦，这朵爱心拉花，也像一颗种子，在两人心底生根发芽。'
  },
  scene_14p: {
    id: 'scene_14p',
    text: `收拾妥当后，两人泡上两杯自己做的咖啡，坐在窗边聊天。林舟会讲自己以前职场上的趣事，吐槽曾经的奇葩客户；苏晚会安静地听着，偶尔点头回应，分享咖啡馆的老客人故事——张阿姨的孙子考上了大学，特意来店里庆祝；老周退休后，每天都来坐一会儿。`,
    image: '/images/scene_chat_after_close.png',
    imageText: '关店后聊天分享',
    choices: [
      { text: '聊到尽兴后道别，期待明天的相处', next: 'scene_15' },
      { text: '留声机播放老歌，一起轻轻哼唱', next: 'scene_14q' }
    ],
    audio: 'chat_after_close',
    ambient: ['cafe_quiet', 'vinyl_music', 'coffee_sip'],
    voice: 'voice_scene14p',
    voiceText: '分享彼此的故事，让两人的心贴得更近，这份温柔的陪伴，也成了彼此最珍贵的时光。'
  },
  scene_14q: {
    id: 'scene_14q',
    text: `留声机里放着舒缓的老歌，邓丽君温柔的歌声漫在空气中。两人跟着轻轻哼唱，没有过多的言语，却格外惬意，仿佛时间都慢了下来。林舟看着苏晚认真哼唱的侧脸，被暖黄灯光勾勒出柔和的轮廓，心里悄悄泛起一丝悸动。`,
    image: '/images/scene_hum_song_together.png',
    imageText: '一起哼唱老歌',
    choices: [
      { text: '哼唱结束后道别离开', next: 'scene_15' },
      { text: '林舟主动提出送苏晚回家', next: 'scene_14r' }
    ],
    audio: 'teresa_song_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_hum'],
    voice: 'voice_scene14q',
    voiceText: '温柔的歌声，暧昧的氛围，让林舟心底的情愫，再也藏不住。'
  },
  scene_14r: {
    id: 'scene_14r',
    text: `“天色太晚了，我送你回家吧。”林舟主动提议。苏晚愣了一下，随即脸颊泛红，轻轻点头：“好，谢谢你。”两人并肩走在夜色里，街灯将他们的影子拉得很长。路上偶尔聊几句，气氛轻松又甜蜜，偶尔沉默，也不觉得尴尬，只觉得岁月静好。`,
    image: '/images/scene_send_suwan_home.png',
    imageText: '送苏晚回家',
    choices: [
      { text: '送到家门口，道别离开', next: 'scene_15' },
      { text: '送到家门口，忍不住多说几句', next: 'scene_14s' }
    ],
    audio: 'night_walk',
    ambient: ['street_quiet', 'footstep', 'wind_soft'],
    voice: 'voice_scene14r',
    voiceText: '夜色中的并肩同行，让这份感情越发清晰，林舟的主动，也让苏晚心里暖暖的。'
  },
  scene_14s: {
    id: 'scene_14s',
    text: `送到苏晚家门口，林舟看着她：“今天和你在一起很开心，谢谢你教我做咖啡。”苏晚脸颊泛红，轻声说：“我也很开心，和你共事很愉快。”两人对视一眼，都从彼此的眼里看到了一丝情愫，却都没有说破，只是默契地道别。`,
    image: '/images/scene_goodbye_at_door.png',
    imageText: '家门口的道别',
    choices: [
      { text: '转身离开，期待明天见面', next: 'scene_15' },
      { text: '林舟犹豫片刻，还是没有告白', next: 'scene_16' }
    ],
    audio: 'goodbye_soft',
    ambient: ['night_quiet', 'breath_soft', 'door_soft'],
    voice: 'voice_scene14s',
    voiceText: '未说出口的情愫，藏在温柔的道别里，两人都在等待一个合适的时机，诉说心底的心意。'
  },
  // 小分支：苏晚生日的惊喜选择
  scene_15: {
    id: 'scene_15',
    text: `日子一天天过去，两人的默契越来越深，感情也在悄然升温。转眼到了苏晚的生日，林舟提前偷偷做了准备。他记得苏晚偶尔会在明信片上给客人写留言，之前抱怨过钢笔不好用，就用攒了半个月的工资，买了一支苏晚念叨过好几次的钢笔，笔身是淡淡的米白色，和她常穿的针织衫很配。`,
    image: '/images/scene_prepare_birthday_gift.png',
    imageText: '为苏晚准备生日礼物',
    choices: [
      { text: '还偷偷学烤曲奇，准备给双重惊喜', next: 'scene_15a' },
      { text: '准备在生日当天，给苏晚一个浪漫的惊喜', next: 'scene_15b' }
    ],
    audio: 'gift_prepare',
    ambient: ['night_quiet', 'pen_touch', 'cookie_bake'],
    voice: 'voice_scene15',
    voiceText: '悄悄准备的礼物，藏着林舟满满的心意，苏晚的生日，成了他告白的最佳时机。'
  },
  scene_15a: {
    id: 'scene_15a',
    text: `为了给苏晚一个惊喜，林舟还提前几天偷偷查教程，学着烤曲奇。第一次烤糊了一整盘，第二次形状不规则，直到第三次，才做出勉强能拿出手的曲奇，虽然边缘还有点焦，形状也不够整齐，却藏着他满满的心意。生日当天，林舟特意提前到店，把钢笔和曲奇藏在吧台的抽屉里。`,
    image: '/images/scene_bake_cookies.png',
    imageText: '偷偷学烤曲奇',
    choices: [
      { text: '晚上关店后，拿出礼物告白', next: 'scene_15c' },
      { text: '白天趁客人少，给苏晚惊喜', next: 'scene_15d' }
    ],
    audio: 'cookie_bake_try',
    ambient: ['kitchen_ambient', 'oven_open', 'soft_talk'],
    voice: 'voice_scene15a',
    voiceText: '一次次的尝试，只为给苏晚最好的惊喜，这份用心，比任何昂贵的礼物都更动人。'
  },
  scene_15b: {
    id: 'scene_15b',
    text: `林舟提前和老顾客们商量好，准备在生日当天给苏晚一个浪漫的惊喜。他订了一个小小的生日蛋糕，还让老顾客们在明信片上写下祝福。生日当天，林舟像平时一样工作，心里却充满了期待，等待着晚上的惊喜时刻。`,
    image: '/images/scene_prepare_romantic_surprise.png',
    imageText: '准备浪漫惊喜',
    choices: [
      { text: '晚上关店后，和老顾客一起庆祝', next: 'scene_15e' },
      { text: '下午客人少的时候，提前庆祝', next: 'scene_15f' }
    ],
    audio: 'surprise_prepare',
    ambient: ['cafe_ambient', 'card_write', 'cake_unwrap'],
    voice: 'voice_scene15b',
    voiceText: '有老顾客的助力，这份惊喜更显温馨，林舟也期待着，在大家的祝福中，向苏晚告白。'
  },
  scene_15c: {
    id: 'scene_15c',
    text: `晚上关店后，林舟从抽屉里拿出钢笔和曲奇，递到苏晚面前：“苏晚，生日快乐！这是给你的礼物。”苏晚愣住了，眼里满是惊喜，她拿起钢笔，指尖轻轻摩挲着笔身，又尝了一口曲奇，眼眶里的泪水越积越多，却笑着说：“很好吃，比我烤的还香。”`,
    image: '/images/scene_give_gift_at_night.png',
    imageText: '关店后送礼物',
    choices: [
      { text: '林舟鼓起勇气，坦诚心意', next: 'ending_1' },
      { text: '话到嘴边又咽回，藏起情愫', next: 'scene_16' }
    ],
    audio: 'gift_give',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene15c',
    voiceText: '惊喜的礼物，感动的泪水，此刻的氛围，最适合诉说心底的爱意。'
  },
  scene_15d: {
    id: 'scene_15d',
    text: `下午客人不多时，林舟从抽屉里拿出礼物，走到苏晚面前：“苏晚，生日快乐！”苏晚正在整理物料，看到礼物后，惊喜地捂住嘴：“你还记得我的生日？太谢谢你了！”她开心地拆开礼物，拿起钢笔爱不释手，尝了曲奇后，连连称赞：“好吃！谢谢你，林舟。”`,
    image: '/images/scene_give_gift_in_afternoon.png',
    imageText: '下午送礼物',
    choices: [
      { text: '趁苏晚开心，坦诚心意', next: 'ending_1' },
      { text: '看着苏晚开心，暂时藏起情愫', next: 'scene_16' }
    ],
    audio: 'surprise_happy',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_excited'],
    voice: 'voice_scene15d',
    voiceText: '苏晚的开心，让林舟更加坚定了告白的决心，这份温暖的氛围，不容错过。'
  },
  scene_15e: {
    id: 'scene_15e',
    text: `晚上关店后，老顾客们悄悄留下来，林舟拿出生日蛋糕，点亮蜡烛，大家一起唱生日歌。苏晚被这突如其来的惊喜感动得热泪盈眶，双手合十许愿。吹灭蜡烛后，老顾客们纷纷送上写满祝福的明信片，起哄让林舟表白。`,
    image: '/images/scene_celebrate_with_customers.png',
    imageText: '和老顾客一起庆祝',
    choices: [
      { text: '在大家的起哄下，坦诚心意', next: 'ending_1' },
      { text: '有些害羞，暂时没有告白', next: 'scene_16' }
    ],
    audio: 'birthday_song',
    ambient: ['cafe_romantic', 'cheer_soft', 'candle_blow'],
    voice: 'voice_scene15e',
    voiceText: '大家的祝福与起哄，给了林舟告白的勇气，此刻，所有的心意都该说出口。'
  },
  scene_15f: {
    id: 'scene_15f',
    text: `下午客人少的时候，林舟拿出蛋糕，老顾客们也纷纷送上祝福。苏晚又惊又喜，笑着许愿吹蜡烛。“苏晚，祝你生日快乐，越来越美！”老顾客张阿姨笑着说。林舟看着苏晚幸福的笑容，心里满是悸动，觉得此刻就是告白的最佳时机。`,
    image: '/images/scene_celebrate_in_afternoon.png',
    imageText: '下午提前庆祝',
    choices: [
      { text: '在老顾客的见证下，坦诚心意', next: 'ending_1' },
      { text: '想单独告白，暂时没有说破', next: 'scene_16' }
    ],
    audio: 'happy_celebrate',
    ambient: ['cafe_romantic', 'cheer_soft', 'cake_cut'],
    voice: 'voice_scene15f',
    voiceText: '幸福的氛围，真诚的祝福，林舟是否会抓住这个机会，向苏晚诉说心底的爱意？'
  },
  // 小分支二：藏起情愫，默契陪伴
  scene_16: {
    id: 'scene_16',
    text: `林舟话到嘴边又咽了回去，看着苏晚开心的样子，觉得暂时维持现状也很好，至少能一直陪在她身边，不必担心告白失败后连朋友都做不成。他笑着转移话题：“快尝尝我烤的曲奇，别嫌弃形状不好看，我练了好几次才成功。”`,
    image: '/images/scene_hide_feelings.png',
    imageText: '藏起情愫，继续陪伴',
    choices: [
      { text: '两人继续默契搭档，感情慢慢沉淀', next: 'scene_18' },
      { text: '之后的日子里，林舟默默守护苏晚', next: 'scene_16a' }
    ],
    audio: 'hide_feelings_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'cookie_crunch'],
    voice: 'voice_scene16',
    voiceText: '选择暂时隐藏心意，是害怕失去，也是对这份感情的珍视，默契的陪伴，或许是最好的告白。'
  },
  scene_16a: {
    id: 'scene_16a',
    text: `之后的日子里，林舟会记得苏晚不喜欢吃太甜的东西，烤曲奇时特意减少糖分；苏晚会记得林舟喜欢喝曼特宁，每次都给他留着最新的咖啡豆。林舟会在苏晚生理期时，悄悄煮好红糖姜茶；苏晚会在林舟疲惫时，主动帮他按摩肩膀。`,
    image: '/images/scene_silent_care.png',
    imageText: '默默的关心与守护',
    choices: [
      { text: '感情在日常关心中日渐深厚', next: 'scene_18' },
      { text: '等待合适的时机，再坦诚心意', next: 'scene_16b' }
    ],
    audio: 'silent_care',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene16a',
    voiceText: '无需言说的关心，藏着最真挚的感情，这份默默的守护，比任何甜言蜜语都更动人。'
  },
  scene_16b: {
    id: 'scene_16b',
    text: `林舟一直在等待一个合适的时机告白，他想在两人一起旅行时，或者在某个特别的纪念日，给苏晚一个完美的告白。苏晚也能感受到林舟的心意，偶尔会主动创造机会，比如提议一起去短途旅行，或者在特殊的日子里，单独和林舟庆祝。`,
    image: '/images/scene_wait_confess_chance.png',
    imageText: '等待告白的时机',
    choices: [
      { text: '在即将到来的旅行中告白', next: 'scene_16c' },
      { text: '在咖啡馆周年纪念日告白', next: 'scene_16d' }
    ],
    audio: 'wait_chance',
    ambient: ['cafe_quiet', 'vinyl_music', 'travel_plan'],
    voice: 'voice_scene16b',
    voiceText: '彼此的试探与等待，让这份感情越发珍贵，合适的时机，也越来越近。'
  },
  scene_16c: {
    id: 'scene_16c',
    text: `两人约定一起去周边小镇旅行，收集明信片。旅行途中，风景优美，气氛浪漫。林舟看着苏晚开心的笑容，几次想开口告白，却又有些犹豫。直到旅行的最后一天，在夕阳下的湖边，林舟终于鼓起了勇气。`,
    image: '/images/scene_travel_confess.png',
    imageText: '旅行中准备告白',
    choices: [
      { text: '夕阳下坦诚心意，确定关系', next: 'ending_1' },
      { text: '还是有些胆怯，继续等待', next: 'scene_18' }
    ],
    audio: 'romantic_travel',
    ambient: ['lake_ambient', 'sunset_soft', 'footstep'],
    voice: 'voice_scene16c',
    voiceText: '浪漫的风景，为告白增添了勇气，林舟是否会抓住这个机会，诉说心底的爱意？'
  },
  scene_16d: {
    id: 'scene_16d',
    text: `咖啡馆迎来了周年纪念日，店里来了很多老顾客，大家一起庆祝。林舟提前准备了告白的话，还做了一个印有两人合照的蛋糕。庆祝活动接近尾声时，林舟看着苏晚，觉得这就是最好的时机。`,
    image: '/images/scene_anniversary_confess.png',
    imageText: '周年纪念日准备告白',
    choices: [
      { text: '在老顾客的见证下，坦诚心意', next: 'ending_1' },
      { text: '想单独告白，暂时没有说破', next: 'scene_18' }
    ],
    audio: 'anniversary_celebrate',
    ambient: ['cafe_romantic', 'cheer_soft', 'cake_show'],
    voice: 'voice_scene16d',
    voiceText: '周年纪念日的喜悦与祝福，给了林舟告白的勇气，这份感情，也该有一个圆满的开始。'
  },
  // 子分支二：观念分歧，产生隔阂
  scene_17: {
    id: 'scene_17',
    text: `相处日久，两人也逐渐暴露出观念上的分歧，这些分歧不像轰轰烈烈的争吵，而是藏在琐碎的日常里，一点点消耗着彼此的默契。苏晚注重咖啡馆的氛围与情怀，坚持手工制作每一杯咖啡，拒绝使用速溶原料、预调糖浆，哪怕周末客人排起长队，她也不肯敷衍。`,
    image: '/images/scene_idea_conflict.png',
    imageText: '经营观念产生分歧',
    choices: [
      { text: '林舟提议用预调咖啡提高效率，引发争执', next: 'scene_17a' },
      { text: '苏晚坚持手工制作，林舟虽不认同但暂时妥协', next: 'scene_17b' }
    ],
    audio: 'conflict_soft',
    ambient: ['cafe_busy', 'vinyl_music', 'talk_tense'],
    voice: 'voice_scene17',
    voiceText: '情怀与现实的碰撞，让两人之间产生了第一道裂痕，如何平衡，成了他们必须面对的问题。'
  },
  scene_17a: {
    id: 'scene_17a',
    text: `“我们可以准备一些预调咖啡，比如冰美式、拿铁，高峰时能加快速度，也能多接待几位客人，增加收入。”林舟提议。苏晚立刻反驳：“‘拾光’的意义就是用心做好每一杯咖啡，给客人带来温暖的体验，预调的没有温度，会辜负客人的期待，也辜负了这家店的名字。”`,
    image: '/images/scene_argue_about_prepare.png',
    imageText: '为预调咖啡争执',
    choices: [
      { text: '争执升级，陷入冷战', next: 'scene_17c' },
      { text: '暂时搁置争议，先应对客人', next: 'scene_17d' }
    ],
    audio: 'argument_loud',
    ambient: ['cafe_busy', 'customer_talk', 'breath_heavy'],
    voice: 'voice_scene17a',
    voiceText: '各自的坚持，让争执愈演愈烈，冷战的阴影，开始笼罩着这家温暖的小店。'
  },
  scene_17b: {
    id: 'scene_17b',
    text: `林舟虽然觉得苏晚有些固执，但看着她坚持的眼神，还是暂时妥协了：“好吧，那就听你的，暂时不用预调咖啡。”苏晚松了口气：“谢谢你理解，我知道高峰时很累，但‘拾光’的初心不能丢。”虽然暂时没有争执，但林舟心里还是觉得，效率与盈利也很重要，分歧的种子已经埋下。`,
    image: '/images/scene_temporary_compromise.png',
    imageText: '暂时妥协，埋下分歧',
    choices: [
      { text: '之后因老周赊账问题，分歧再次爆发', next: 'scene_17e' },
      { text: '林舟尝试说服苏晚，寻找折中方案', next: 'scene_17f' }
    ],
    audio: 'compromise_soft',
    ambient: ['cafe_busy', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene17b',
    voiceText: '暂时的妥协，并没有解决根本问题，分歧的种子，终将在合适的时机再次爆发。'
  },
  scene_17c: {
    id: 'scene_17c',
    text: `两人争执不下，客人都察觉到了气氛的紧张。林舟觉得苏晚太理想化，不懂经营的现实；苏晚觉得林舟太功利，忘了“拾光”的初心。争执过后，林舟气冲冲地走进后厨，苏晚也委屈地红了眼眶，两人陷入了短暂的冷战，店里的氛围变得有些压抑。`,
    image: '/images/scene_cold_war.png',
    imageText: '陷入冷战',
    choices: [
      { text: '冷战持续，互不说话', next: 'scene_17g' },
      { text: '林舟先妥协，主动化解矛盾', next: 'scene_10_1' }
    ],
    audio: 'cold_war_ambient',
    ambient: ['cafe_silent', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene17c',
    voiceText: '冷战的压抑，比争执更伤人，曾经的默契与温暖，也在一点点消失。'
  },
  scene_17d: {
    id: 'scene_17d',
    text: `两人暂时搁置争议，默契地配合接待客人，却再也没有了之前的轻松与愉快，全程几乎没有交流，只是机械地完成工作。客人离开后，店里陷入了沉默，气氛格外尴尬。“以后再聊这个话题吧。”苏晚率先打破沉默，语气带着一丝疲惫。`,
    image: '/images/scene_awkward_silence.png',
    imageText: '尴尬的沉默',
    choices: [
      { text: '之后不再提及，却心存芥蒂', next: 'scene_17g' },
      { text: '主动沟通，尝试理解彼此', next: 'scene_10_1' }
    ],
    audio: 'awkward_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene17d',
    voiceText: '沉默的背后，是彼此的不理解，若不及时沟通，这份芥蒂只会越来越深。'
  },
  scene_17e: {
    id: 'scene_17e',
    text: `老周退休后经济条件一般，偶尔会赊账，有时欠了半个月才会结清。苏晚觉得老周是常客，看着他坐在店里安静看书的样子，就想起自己的爷爷，便不忍心提醒，觉得偶尔赊账没关系。林舟则认为做生意该有规矩，频繁赊账会影响账目周转。`,
    image: '/images/scene_argue_about_credit.png',
    imageText: '为老周赊账争执',
    choices: [
      { text: '争执升级，冷战加深', next: 'scene_17g' },
      { text: '尝试寻找折中方案，兼顾人情与规矩', next: 'scene_17h' }
    ],
    audio: 'argument_about_credit',
    ambient: ['cafe_quiet', 'vinyl_music', 'talk_tense'],
    voice: 'voice_scene17e',
    voiceText: '人情与规矩的碰撞，让分歧再次爆发，这份矛盾，也让两人的关系越发紧张。'
  },
  scene_17f: {
    id: 'scene_17f',
    text: `林舟尝试说服苏晚：“我们可以在高峰时用预调咖啡，平时还是手工制作，这样既能保证效率，也不丢初心。”苏晚犹豫了一下：“可是预调的口感和手工的还是有差别，我怕客人会失望。”两人开始讨论折中方案，却始终没能达成一致。`,
    image: '/images/scene_discuss_compromise.png',
    imageText: '讨论折中方案',
    choices: [
      { text: '始终无法达成一致，心存芥蒂', next: 'scene_17g' },
      { text: '各退一步，暂时尝试折中方案', next: 'scene_17i' }
    ],
    audio: 'discuss_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'note_write'],
    voice: 'voice_scene17f',
    voiceText: '各执己见的坚持，让折中方案难以达成，这份芥蒂，也在悄悄消耗着彼此的感情。'
  },
  scene_17g: {
    id: 'scene_17g',
    text: `两人都不肯妥协，冷战的时间越来越长。林舟觉得苏晚不懂现实的残酷，现在房租、物料费用都在涨，只靠手工咖啡的慢节奏，迟早会被市场淘汰；苏晚觉得林舟不懂情怀的珍贵，失去初心的咖啡馆，哪怕赚再多钱，也不是她想要的“拾光”。`,
    image: '/images/scene_conflict_deep.png',
    imageText: '坚持己见，隔阂加深',
    choices: [
      { text: '早上不再一起吃早餐，互不打扰', next: 'scene_17j' },
      { text: '晚上关店后各自离开，不再聊天', next: 'scene_17k' }
    ],
    audio: 'cold_ambient',
    ambient: ['cafe_silent', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene17g',
    voiceText: '隔阂的加深，让曾经温馨的日常，变得冰冷而陌生，两人之间的距离，也越来越远。'
  },
  scene_17h: {
    id: 'scene_17h',
    text: `“我们可以委婉提醒老周，比如下次他来的时候，说我们最近要结算物料费，资金有点紧张，他应该能明白。”林舟提议。苏晚点头：“这个办法不错，既不破坏情谊，也能让他及时结账。”两人终于达成一致，暂时化解了矛盾，但之前的分歧，还是留下了痕迹。`,
    image: '/images/scene_compromise_credit.png',
    imageText: '达成折中方案',
    choices: [
      { text: '之后因预调咖啡问题，再次爆发矛盾', next: 'scene_17g' },
      { text: '学会沟通，慢慢理解彼此', next: 'scene_10_1' }
    ],
    audio: 'compromise_reach',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene17h',
    voiceText: '一次成功的沟通，让两人暂时化解矛盾，但要真正理解彼此，还需要更多的耐心与包容。'
  },
  scene_17i: {
    id: 'scene_17i',
    text: `两人 各退一步，约定在周末高峰时尝试预调咖啡，平时依旧坚持手工制作。尝试了两天后，有客人反馈预调咖啡的口感不如手工的醇厚，提出了质疑。苏晚有些失落：“你看，客人还是能尝出来差别，这样会辜负他们的信任。”`,
    image: '/images/scene_try_compromise_plan.png',
    imageText: '尝试折中方案后的反馈',
    choices: [
      { text: '林舟觉得是暂时的，坚持继续尝试', next: 'scene_17l' },
      { text: '林舟理解苏晚的顾虑，放弃预调咖啡', next: 'scene_10_1' }
    ],
    audio: 'feedback_ambient',
    ambient: ['cafe_ambient', 'customer_feedback', 'soft_talk'],
    voice: 'voice_scene17i',
    voiceText: '折中方案的尝试，并没有达到预期效果，客人的反馈，让两人再次面临选择。'
  },
  scene_17j: {
    id: 'scene_17j',
    text: `冷战期间，林舟不再提前到店准备早餐，苏晚也不再特意给林舟留最新的咖啡豆。早上两人各自忙碌，全程几乎没有交流，曾经温馨的早餐时光，变得格外冰冷。林舟会自己带早餐，苏晚则匆匆吃完自己准备的食物，就投入到工作中，店里的氛围压抑得让人喘不过气。`,
    image: '/images/scene_cold_breakfast.png',
    imageText: '冷战中的早餐时光',
    choices: [
      { text: '老顾客察觉异常，试图调解', next: 'scene_17m' },
      { text: '冷战持续，矛盾进一步加深', next: 'scene_18' }
    ],
    audio: 'cold_breakfast_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene17j',
    voiceText: '曾经的温馨变成如今的冰冷，细节里的疏离，比争吵更伤人。'
  },
  scene_17k: {
    id: 'scene_17k',
    text: `晚上关店后，林舟收拾完后厨就直接离开，不再和苏晚聊天分享；苏晚也不再整理账目到很晚，而是等林舟走后，独自坐在窗边发呆。留声机里的老歌依旧温柔，却再也驱散不了店里的冷清，曾经的惬意时光，变得格外孤单。`,
    image: '/images/scene_cold_night.png',
    imageText: '冷战中的关店时光',
    choices: [
      { text: '苏晚先忍不住，主动打破冷战', next: 'scene_10_1' },
      { text: '冷战持续到租金危机爆发', next: 'scene_18' }
    ],
    audio: 'cold_night_ambient',
    ambient: ['cafe_silent', 'vinyl_music', 'sigh_soft'],
    voice: 'voice_scene17k',
    voiceText: '夜晚的冷清，映照着两人的疏离，这份冷战，终究需要有人先迈出和解的一步。'
  },
  scene_17l: {
    id: 'scene_17l',
    text: `林舟坚持：“刚开始客人肯定需要适应，我们再尝试几天，慢慢调整配方，总会做好的。”苏晚却不同意：“‘拾光’的核心就是用心和温度，预调咖啡做不到这一点，就算客人适应了，也失去了小店的意义。”两人再次爆发争执，比之前更加激烈，冷战也随之升级。`,
    image: '/images/scene_conflict_upgrade.png',
    imageText: '争执升级，冷战加深',
    choices: [
      { text: '冷战持续，直到租金危机爆发', next: 'scene_18' },
      { text: '老顾客介入调解，被迫沟通', next: 'scene_17m' }
    ],
    audio: 'argument_upgrade',
    ambient: ['cafe_tense', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene17l',
    voiceText: '争执的升级，让两人的关系降到冰点，冷战的阴影，始终笼罩着这家小店。'
  },
  scene_17m: {
    id: 'scene_17m',
    text: `老顾客张阿姨察觉两人的异常，主动找他们聊天：“你们俩以前多默契啊，怎么现在都不说话了？经营小店难免有分歧，好好沟通总能解决的。”在张阿姨的劝说下，两人被迫坐下来沟通，说出了各自的顾虑与坚持。`,
    image: '/images/scene_customer_mediate.png',
    imageText: '老顾客介入调解',
    choices: [
      { text: '沟通后互相理解，化解矛盾', next: 'scene_10_1' },
      { text: '沟通无效，依旧坚持己见', next: 'scene_18' }
    ],
    audio: 'mediate_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene17m',
    voiceText: '老顾客的调解，给了两人沟通的契机，能否化解矛盾，关键在于是否愿意为彼此妥协。'
  },
  // 小分支一：主动妥协，换位思考
  scene_10_1: {
    id: 'scene_10_1',
    text: `冷战过后（或沟通后），林舟看着苏晚日渐沉默的样子，心里很不是滋味。他主动静下心来思考，想起苏晚为了这家店付出的心血，想起客人在留言本上写的“喜欢这里的手工咖啡，有温度、有人情味”，忽然意识到“拾光”的核心不是盈利，而是苏晚想要传递的温暖。`,
    image: '/images/scene_compromise.png',
    imageText: '主动妥协，换位思考',
    choices: [
      { text: '找到苏晚，诚恳道歉并和解', next: 'scene_10_1a' },
      { text: '用行动表示妥协，默默支持苏晚', next: 'scene_10_1b' }
    ],
    audio: 'reconciliation_music',
    ambient: ['cafe_quiet', 'vinyl_music', 'thought_soft'],
    voice: 'voice_scene10_1',
    voiceText: '换位思考，让林舟终于理解了苏晚的初心，主动妥协，是化解矛盾的第一步。'
  },
  scene_10_1a: {
    id: 'scene_10_1a',
    text: `林舟找到苏晚，诚恳地道歉：“对不起，苏晚，我太注重盈利了，忽略了你对这家店的心意，也忽略了客人来这里的初衷。以后我听你的，坚持手工制作，不搞预调咖啡。老周那边，我会委婉提醒，也会多留意他的情况。”`,
    image: '/images/scene_sincere_apology.png',
    imageText: '诚恳道歉',
    choices: [
      { text: '苏晚接受道歉，两人和解', next: 'scene_18' },
      { text: '苏晚也道歉，互相理解', next: 'scene_10_1c' }
    ],
    audio: 'apology_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene10_1a',
    voiceText: '诚恳的道歉，像一把钥匙，打开了彼此的心结，和解的曙光就在眼前。'
  },
  scene_10_1b: {
    id: 'scene_10_1b',
    text: `林舟没有直接道歉，而是用行动表示妥协：高峰时不再提议用预调咖啡，反而主动帮忙加快手工制作的速度；遇到老周时，会委婉提醒他及时结账，同时多送一块曲奇。苏晚看在眼里，心里的芥蒂渐渐消散，也开始主动和林舟交流。`,
    image: '/images/scene_action_compromise.png',
    imageText: '用行动表示妥协',
    choices: [
      { text: '两人默契和解，恢复往日温馨', next: 'scene_18' },
      { text: '苏晚主动回应，沟通彼此想法', next: 'scene_10_1c' }
    ],
    audio: 'action_compromise',
    ambient: ['cafe_busy', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene10_1b',
    voiceText: '行动比语言更有力量，林舟的妥协，让两人的关系慢慢回到正轨。'
  },
  scene_10_1c: {
    id: 'scene_10_1c',
    text: `苏晚也有些愧疚，低着头说：“我也有不对，没有考虑到经营的压力，只想着情怀，忽略了现实问题。以后我们有分歧，一起商量，不要冷战了，冷战太难受了。”两人坦诚沟通，解开了所有隔阂，感情在磨合中更加稳固。`,
    image: '/images/scene_mutual_understanding.png',
    imageText: '互相理解，坦诚沟通',
    choices: [
      { text: '恢复默契搭档模式，感情升温', next: 'scene_14' },
      { text: '一起优化经营，兼顾情怀与现实', next: 'scene_18' }
    ],
    audio: 'mutual_understanding',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene10_1c',
    voiceText: '互相理解与道歉，让两人的感情更加成熟，也学会了如何平衡情怀与现实。'
  },
  // 危机分支：租金上涨的考验
  scene_18: {
    id: 'scene_18',
    text: `平静的日子过了一个月，咖啡馆突然迎来了一场突如其来的危机——房东突然上门，递来一份租金调整通知，要将租金涨近一倍，还给出了一周的限期缴清最后通牒，语气强硬，没有商量的余地。`,
    image: '/images/scene_rent_crisis.png',
    imageText: '租金上涨，小店面临危机',
    choices: [
      { text: '苏晚看着通知，陷入绝望', next: 'scene_18a' },
      { text: '两人立刻商量，想办法应对', next: 'scene_18b' }
    ],
    audio: 'crisis_music',
    ambient: ['cafe_tense', 'paper_rustle', 'heartbeat'],
    voice: 'voice_scene18',
    voiceText: '突如其来的租金危机，像一块巨石压在两人心头，这场考验，将决定小店的命运，也将检验两人的感情。'
  },
  scene_18a: {
    id: 'scene_18a',
    text: `苏晚看着租金通知单，整夜难眠，眼底布满红血丝，眼底的疲惫藏都藏不住。白天强装镇定打理生意，却总是走神，连客人点单都差点记错，煮咖啡时也几次弄错了比例。林舟看出了她的不对劲，再三追问下，苏晚才红着眼眶说出了实情，语气里满是绝望与无助：“我手里的积蓄不够，还差一大笔钱，要是凑不齐租金，这家店可能就要转让了。”`,
    image: '/images/scene_suwan_desperate.png',
    imageText: '苏晚的绝望与无助',
    choices: [
      { text: '林舟坚定表示，一起凑钱共担', next: 'scene_21' },
      { text: '林舟犹豫，劝苏晚转让小店', next: 'scene_23' }
    ],
    audio: 'desperate_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene18a',
    voiceText: '苏晚的绝望，让林舟面临终极选择：是并肩作战，还是向现实妥协？'
  },
  scene_18b: {
    id: 'scene_18b',
    text: `两人看完租金通知后，立刻坐下来商量。“租金涨了一倍，我们手里的积蓄根本不够，这可怎么办？”苏晚焦急地说。林舟皱着眉：“别慌，我们一起想办法，总能度过难关的。我手里还有些积蓄，虽然不多，但能帮衬一部分。”`,
    image: '/images/scene_discuss_crisis.png',
    imageText: '立刻商量应对办法',
    choices: [
      { text: '决定一起凑钱，共渡难关', next: 'scene_21' },
      { text: '林舟觉得压力太大，劝苏晚转让', next: 'scene_23' }
    ],
    audio: 'discuss_crisis_ambient',
    ambient: ['cafe_tense', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene18b',
    voiceText: '危机面前，两人的第一反应，暴露了彼此的心意与选择。'
  },
  // 子分支一：一起凑钱共担
  scene_21: {
    id: 'scene_21',
    text: `林舟握紧苏晚的手，掌心的温度坚定地传递过去，语气坚定而沉稳，没有丝毫犹豫：“别慌，我们一起想办法。我手里还有点积蓄，虽然不多，但能帮衬一部分，剩下的我们一起找朋友借，实在不行就申请小额贷款，不管多难，我都会陪着你，绝不会让这家店消失，也不会让你的心血白费。”`,
    image: '/images/scene_raise_money.png',
    imageText: '共同凑钱，共渡难关',
    choices: [
      { text: '林舟负责找朋友借钱，苏晚负责推出充值活动', next: 'scene_21a' },
      { text: '两人一起找朋友借钱，同时寻求老顾客帮助', next: 'scene_21b' }
    ],
    audio: 'struggle_music',
    ambient: ['rain_heavy', 'cafe_tense', 'heartbeat'],
    voice: 'voice_scene21',
    voiceText: '林舟的坚定与担当，像一颗定心丸，给了苏晚莫大的勇气与力量，共患难的旅程，正式开启。'
  },
  scene_21a: {
    id: 'scene_21a',
    text: `两人分工明确：林舟放下所有面子，主动联系以前的同事和朋友借钱；苏晚推出充值优惠活动，老顾客充值多送20%，吸引大家支持。林舟每天都在为借钱奔波，有的朋友表示理解，慷慨相助，有的朋友则委婉拒绝，甚至还有人不解地劝他放弃，但他从未动摇。`,
    image: '/images/scene_divide_work.png',
    imageText: '明确分工，分头行动',
    choices: [
      { text: '借钱进展顺利，加上充值收入，很快凑齐部分资金', next: 'scene_22' },
      { text: '借钱遇到阻碍，充值收入也有限，资金缺口仍大', next: 'scene_22_alt' }
    ],
    audio: 'busy_struggle',
    ambient: ['phone_ring', 'cafe_busy', 'soft_encourage'],
    voice: 'voice_scene21a',
    voiceText: '明确的分工，让应对危机的脚步更加坚定，虽然过程艰难，但两人始终相互扶持。'
  },
  scene_21b: {
    id: 'scene_21b',
    text: `两人一起联系各自的朋友借钱，同时苏晚在店里张贴通知，告知老顾客小店的困境，希望大家能伸出援手。老顾客们得知情况后，纷纷捧场，张阿姨一次性充了两千块，说“以后每天都来，陪着你们渡过难关”；老周也主动结清了之前的欠款，还额外多充了几百块。`,
    image: '/images/scene_customer_support.png',
    imageText: '老顾客主动支持',
    choices: [
      { text: '朋友和老顾客的支持，凑齐大部分资金', next: 'scene_22' },
      { text: '仍有部分资金缺口，考虑申请小额贷款', next: 'scene_22_alt' }
    ],
    audio: 'support_ambient',
    ambient: ['cafe_busy', 'cash_register', 'soft_thank'],
    voice: 'voice_scene21b',
    voiceText: '老顾客的人情味，给了他们莫大的支持，让这场艰难的凑钱之旅，多了许多温暖。'
  },
  scene_22: {
    id: 'scene_22',
    text: `经过几天的奔波，林舟借到了一部分钱，加上苏晚推出的充值活动收入，以及老顾客们的额外支持，两人终于凑齐了大部分租金，只剩下一小部分缺口。“太好了，我们离目标越来越近了！”苏晚眼里满是希望，疲惫的脸上露出了久违的笑容。`,
    image: '/images/scene_most_money_raised.png',
    imageText: '凑齐大部分租金',
    choices: [
      { text: '林舟找亲戚借，补齐最后缺口', next: 'scene_24' },
      { text: '苏晚卖掉自己的首饰，补齐缺口', next: 'scene_24_alt' }
    ],
    audio: 'hope_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_excited'],
    voice: 'voice_scene22',
    voiceText: '曙光就在眼前，最后的缺口，让两人更加坚定了共渡难关的决心。'
  },
  scene_22_alt: {
    id: 'scene_22_alt',
    text: `借钱的过程并不顺利，很多朋友都表示周转困难，充值活动的收入也没有达到预期，资金缺口依旧很大。苏晚有些沮丧：“实在不行，我们就申请小额贷款吧，虽然要付利息，但至少能保住小店。”林舟点头：“也只能这样了，只要能保住‘拾光’，这点利息不算什么。”`,
    image: '/images/scene_apply_loan.png',
    imageText: '准备申请小额贷款',
    choices: [
      { text: '贷款申请成功，凑齐租金', next: 'scene_24' },
      { text: '贷款申请遇到阻碍，再找朋友帮忙', next: 'scene_22c' }
    ],
    audio: 'loan_prepare',
    ambient: ['cafe_tense', 'computer_click', 'breath_soft'],
    voice: 'voice_scene22_alt',
    voiceText: '即使遇到阻碍，两人也没有放弃，为了保住小店，他们愿意付出一切努力。'
  },
  scene_22c: {
    id: 'scene_22c',
    text: `贷款申请因为一些原因被暂时驳回，两人有些着急。林舟想起自己还有一个多年未联系的老同学，抱着试一试的心态联系了他。没想到老同学得知情况后，二话不说就借了钱过来，帮他们补齐了缺口。“太感谢了，真的帮了我们大忙！”林舟激动地说。`,
    image: '/images/scene_final_money_raised.png',
    imageText: '老同学帮忙补齐缺口',
    choices: [
      { text: '成功凑齐租金，保住小店', next: 'scene_24' },
      { text: '为表感谢，邀请老同学来店里做客', next: 'scene_24_alt' }
    ],
    audio: 'relief_ambient',
    ambient: ['cafe_quiet', 'phone_ring', 'soft_thank'],
    voice: 'voice_scene22c',
    voiceText: '绝境中的帮助，让两人更加珍惜这份来之不易的成果，也让“拾光”的未来更加光明。'
  },
  scene_24: {
    id: 'scene_24',
    text: `两人终于凑齐了全部租金，第一时间联系房东缴纳了费用。房东接过钱后，正式收回了租金调整通知，小店的危机终于解除。“我们成功了！我们保住‘拾光’了！”苏晚再也忍不住，扑进林舟怀里哭了起来，这是喜悦的泪水，也是释然的泪水。`,
    image: '/images/scene_rent_paid.png',
    imageText: '凑齐租金，危机解除',
    choices: [
      { text: '两人在店里庆祝，分享喜悦', next: 'scene_24a' },
      { text: '给老顾客们发通知，感谢支持', next: 'scene_24b' }
    ],
    audio: 'celebrate_ambient',
    ambient: ['cafe_romantic', 'vinyl_music', 'soft_cheer'],
    voice: 'voice_scene24',
    voiceText: '共患难后的成功，让两人的感情更加坚固，也让“拾光”的意义更加深刻。'
  },
  scene_24_alt: {
    id: 'scene_24_alt',
    text: `无论是苏晚卖掉首饰，还是贷款申请成功，两人终于凑齐了租金，保住了小店。关店后，两人坐在窗边，泡上两杯咖啡，看着彼此疲惫却满足的笑容，心里满是感慨。“这段时间真的太不容易了，幸好有你陪着我。”苏晚轻声说，眼神里满是依赖与爱意。`,
    image: '/images/scene_post_crisis_chat.png',
    imageText: '危机过后的感慨与珍惜',
    choices: [
      { text: '林舟趁机坦诚心意，确定关系', next: 'ending_1' },
      { text: '两人约定，以后一起好好经营小店', next: 'scene_24a' }
    ],
    audio: 'post_crisis_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene24_alt',
    voiceText: '危机过后，两人更加珍惜彼此的陪伴，这份共患难的情谊，也该升华为爱情了。'
  },
  scene_24a: {
    id: 'scene_24a',
    text: `两人在店里简单庆祝，林舟拿出之前准备的小蛋糕，苏晚点燃蜡烛，一起许愿。“我希望‘拾光’能一直好好的，我们也能一直这样在一起。”苏晚闭上眼睛许愿。林舟看着她的侧脸，心里满是悸动，觉得此刻就是告白的最佳时机。`,
    image: '/images/scene_celebrate_crisis_over.png',
    imageText: '简单庆祝危机解除',
    choices: [
      { text: '林舟坦诚心意，向苏晚告白', next: 'ending_1' },
      { text: '两人默契相伴，等待合适时机', next: 'scene_24c' }
    ],
    audio: 'celebrate_soft',
    ambient: ['cafe_romantic', 'vinyl_music', 'candle_blow'],
    voice: 'voice_scene24a',
    voiceText: '危机解除后的喜悦，为告白增添了浪漫的氛围，林舟是否会抓住这个机会？'
  },
  scene_24b: {
    id: 'scene_24b',
    text: `两人一起给老顾客们发通知，告知小店已经渡过难关，感谢大家的支持，并承诺会推出感恩优惠活动。老顾客们纷纷回复祝福，张阿姨说：“太好了，以后还能来喝你做的咖啡！”看到大家的祝福，两人心里满是温暖与感动。`,
    image: '/images/scene_thank_customers.png',
    imageText: '感谢老顾客的支持',
    choices: [
      { text: '推出感恩活动，回馈老顾客', next: 'scene_24c' },
      { text: '活动现场，林舟向苏晚告白', next: 'ending_1' }
    ],
    audio: 'thank_ambient',
    ambient: ['cafe_quiet', 'phone_vibrate', 'soft_thank'],
    voice: 'voice_scene24b',
    voiceText: '老顾客的支持，是“拾光”最珍贵的财富，也是两人感情升温的催化剂。'
  },
  scene_24c: {
    id: 'scene_24c',
    text: `危机过后，小店的生意越来越好，两人的默契也越来越深。半个月后，林舟的手机突然收到了一条面试邀请短信，来自一家知名的大型企业，职位与他以前的工作对口，薪资待遇甚至比之前还要好，发展前景也十分广阔。`,
    image: '/images/scene_job_offer.png',
    imageText: '收到高薪面试邀请',
    choices: [
      { text: '放弃面试，坚守小店与苏晚', next: 'ending_1' },
      { text: '犹豫后决定去面试', next: 'scene_24b' }
    ],
    audio: 'decision_music',
    ambient: ['cafe_ambient', 'phone_vibrate', 'silence_thought'],
    voice: 'voice_scene24c',
    voiceText: '梦寐以求的机会再次降临，林舟面临最终选择：是回归职场，还是坚守这份温暖与爱情？'
  },
  // 第三个选择：去面试（遗憾结局）
  scene_24b: {
    id: 'scene_24b',
    text: `林舟反复看着面试通知，心里的挣扎越来越激烈。一边是多年的职场追求，是能摆脱现状、实现自我价值的机会；一边是深爱的人与温暖的小家，是一起共患难的情谊。但想起之前两人因经营观念产生的隔阂，想起咖啡馆经营的压力，他心里的天平渐渐倾向了前者。`,
    image: '/images/scene_decide_interview.png',
    imageText: '决定去面试',
    choices: [
      { text: '告诉苏晚决定，寻求支持', next: 'scene_24d' },
      { text: '独自去面试，回来后再告知', next: 'scene_24e' }
    ],
    audio: 'struggle_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene24b',
    voiceText: '艰难的抉择，暴露了林舟内心的摇摆，这份选择，也将彻底改变两人的命运。'
  },
  scene_24d: {
    id: 'scene_24d',
    text: `林舟告诉苏晚自己想去面试的决定，语气里带着难以掩饰的挣扎与不舍：“这是我努力了很久才得到的机会，也是我一直以来的目标，我不想就这样放弃，不想让自己留下遗憾。等我稳定下来，一定常来看你，一有空就来帮你打理咖啡馆。”`,
    image: '/images/scene_tell_suwan_interview.png',
    imageText: '告知苏晚面试决定',
    choices: [
      { text: '苏晚支持他的选择，默默祝福', next: 'scene_24f' },
      { text: '苏晚有些失落，但选择理解', next: 'scene_24g' }
    ],
    audio: 'tell_decision_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene24d',
    voiceText: '林舟的决定，让苏晚心里五味杂陈，支持与失落交织，她最终选择了成全。'
  },
  scene_24e: {
    id: 'scene_24e',
    text: `林舟没有提前告诉苏晚，独自去参加了面试。凭借扎实的专业能力和丰富的工作经验，他成功拿到了offer，薪资待遇远超预期，得到了领导的高度认可。面试结束后，他才带着复杂的心情回到咖啡馆，准备告诉苏晚这个消息。`,
    image: '/images/scene_interview_success.png',
    imageText: '面试成功拿到offer',
    choices: [
      { text: '坦诚告诉苏晚结果，表达愧疚', next: 'scene_24g' },
      { text: '暂时隐瞒，先适应新工作', next: 'scene_24h' }
    ],
    audio: 'success_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene24e',
    voiceText: '面试的成功，并没有带来预期的喜悦，反而让林舟心里充满了愧疚与不舍。'
  },
  scene_24f: {
    id: 'scene_24f',
    text: `苏晚的笑容淡了淡，眼底的光芒瞬间暗了一瞬，却还是强装温柔，轻轻点头：“好，我支持你。祝你面试顺利，前程似锦。”她的声音很轻，带着一丝不易察觉的沙哑，却依旧在为他祝福。她知道，林舟有自己的追求，不能因为自己和咖啡馆，困住他的脚步。`,
    image: '/images/scene_support_silently.png',
    imageText: '默默支持与祝福',
    choices: [
      { text: '林舟面试成功，开始新工作', next: 'ending_3' },
      { text: '林舟面试前犹豫，最终放弃', next: 'ending_1' }
    ],
    audio: 'bless_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'silence_soft'],
    voice: 'voice_scene24f',
    voiceText: '苏晚的成全，带着深深的不舍，这份温柔，让林舟更加愧疚。'
  },
  scene_24g: {
    id: 'scene_24g',
    text: `苏晚得知林舟拿到offer后，脸上露出了礼貌的笑容：“恭喜你，终于实现了自己的目标。”但林舟能看出，她眼底的失落与难过。“对不起，苏晚，我知道这个决定对你很不公平。”林舟愧疚地说。“没关系，每个人都有自己的选择，我尊重你。”苏晚轻声回应。`,
    image: '/images/scene_congratulate_with_sad.png',
    imageText: '恭喜中的失落',
    choices: [
      { text: '林舟开始新工作，与苏晚渐渐疏远', next: 'ending_3' },
      { text: '林舟尝试平衡工作与感情，却力不从心', next: 'ending_3_alt' }
    ],
    audio: 'sad_congratulate',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene24g',
    voiceText: '表面的平静，掩盖不住内心的失落，两人之间的距离，从做出选择的那一刻起，就已经拉开。'
  },
  scene_24h: {
    id: 'scene_24h',
    text: `林舟暂时没有告诉苏晚面试成功的消息，依旧像以前一样来店里帮忙，却总是心不在焉。苏晚察觉到他的异常，追问之下，林舟才坦白了拿到offer的事。“你为什么要瞒着我？”苏晚有些受伤地说。林舟愧疚不已，却不知如何解释。`,
    image: '/images/scene_hide_offer.png',
    imageText: '隐瞒面试结果被发现',
    choices: [
      { text: '两人产生隔阂，关系降温', next: 'ending_3' },
      { text: '林舟道歉，尝试弥补', next: 'ending_3_alt' }
    ],
    audio: 'hurt_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene24h',
    voiceText: '隐瞒带来的伤害，比选择本身更伤人，两人之间的信任，也因此产生了裂痕。'
  },
  // 子分支二：劝苏晚转让
  scene_23: {
    id: 'scene_23',
    text: `林舟沉默了很久，眼神复杂，语气带着犹豫与现实的考量，还有一丝不易察觉的退缩：“苏晚，要不...我们还是把店转让了吧。租金涨得太多，我们就算凑齐了这次的租金，以后每个月的压力也很大，根本没有盈利空间，只会越累越难。”`,
    image: '/images/scene_persuade_transfer.png',
    imageText: '劝说苏晚转让小店',
    choices: [
      { text: '苏晚坚决反对，爆发争吵', next: 'scene_23a' },
      { text: '苏晚犹豫，开始认真考虑', next: 'scene_23b' }
    ],
    audio: 'persuade_ambient',
    ambient: ['cafe_tense', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene23',
    voiceText: '林舟的退缩，让苏晚陷入了绝望，这场关于梦想与现实的争执，一触即发。'
  },
  scene_23a: {
    id: 'scene_23a',
    text: `苏晚愣住了，眼里的光瞬间熄灭，像被泼了一盆冷水，她难以置信地看着林舟，眼神里满是震惊与失望：“转让？这是我花了两年心血打造的店，是‘拾光’啊，是我的梦想，是爷爷留给我的留声机所在的地方，你怎么能让我转让？”她的声音带着颤抖，带着难以掩饰的难过。`,
    image: '/images/scene_suwan_oppose.png',
    imageText: '苏晚坚决反对',
    choices: [
      { text: '两人爆发激烈争吵，冷战升级', next: 'scene_23c' },
      { text: '林舟坚持己见，劝说苏晚面对现实', next: 'scene_23d' }
    ],
    audio: 'argue_loud',
    ambient: ['cafe_tense', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene23a',
    voiceText: '梦想与现实的激烈碰撞，让两人之间的矛盾彻底爆发，争吵在所难免。'
  },
  scene_23b: {
    id: 'scene_23b',
    text: `苏晚陷入了沉默，眼神迷茫：“转让...我从来没想过这个问题。这是我放弃大城市工作回来的心血，我真的舍不得。”林舟连忙说：“我知道你舍不得，但现实就是这样，我们没必要困在这里承受这么大的压力。你学设计那么厉害，回设计院上班，待遇肯定比开咖啡馆好。”`,
    image: '/images/scene_suwan_hesitate.png',
    imageText: '苏晚犹豫是否转让',
    choices: [
      { text: '在林舟的劝说下，最终妥协转让', next: 'ending_4' },
      { text: '想起爷爷的话，决定坚守初心', next: 'scene_23e' }
    ],
    audio: 'hesitate_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene23b',
    voiceText: '苏晚的犹豫，让林舟看到了希望，他继续劝说，试图让她面对现实。'
  },
  scene_23c: {
    id: 'scene_23c',
    text: `“我知道这是你的梦想，可梦想不能当饭吃啊！”林舟皱着眉，语气里满是无奈。“稳定不是我想要的！”苏晚的声音带着哭腔，却依旧坚定，“我回来开咖啡馆，是想留住温暖的时光，让来这里的人感受到安心，这是爷爷教我的，做生意要有人情味！”两人爆发了第一次激烈的争吵，没有冷战的隐忍，只有直白的争执。`,
    image: '/images/scene_fierce_argue.png',
    imageText: '爆发激烈争吵',
    choices: [
      { text: '争吵后，苏晚妥协转让', next: 'ending_4' },
      { text: '争吵后，苏晚坚持坚守，林舟离开', next: 'ending_5' }
    ],
    audio: 'fierce_argue',
    ambient: ['cafe_tense', 'vinyl_music', 'voice_loud'],
    voice: 'voice_scene23c',
    voiceText: '激烈的争吵，让两人之间的裂痕彻底无法弥补，最终的选择，将决定彼此的未来。'
  },
  scene_23d: {
    id: 'scene_23d',
    text: `林舟继续劝说：“你算算，租金涨了一倍，每个月物料、水电都是开销，我们之前凑租金就已经拼尽全力，往后只会更难。你回设计院上班，不用每天起早贪黑，不用为租金发愁，这不好吗？”苏晚看着他，眼里满是失望：“你根本不懂我想要的是什么，你只看重眼前的利益。”`,
    image: '/images/scene_continue_persuade.png',
    imageText: '林舟继续劝说',
    choices: [
      { text: '苏晚被说动，同意转让', next: 'ending_4' },
      { text: '苏晚彻底失望，让林舟离开', next: 'ending_5' }
    ],
    audio: 'persuade_insist',
    ambient: ['cafe_tense', 'vinyl_music', 'breath_heavy'],
    voice: 'voice_scene23d',
    voiceText: '林舟的坚持，让苏晚彻底失望，这份“为她好”，最终变成了伤害她最深的武器。'
  },
  scene_23e: {
    id: 'scene_23e',
    text: `苏晚想起爷爷生前说的话：“做生意不是只看钱，是要有人情味，要守住自己的初心。”她擦干眼泪，眼神重新变得坚定：“我不转让，就算砸锅卖铁，我也要守住‘拾光’。”林舟看着她倔强的模样，知道再劝也没用，心里满是无力感：“你非要这样固执吗？我能陪你凑一次租金，却陪你凑不了一辈子。”`,
    image: '/images/scene_suwan_insist.png',
    imageText: '苏晚坚持坚守初心',
    choices: [
      { text: '林舟无法接受，选择离开', next: 'ending_5' },
      { text: '林舟被打动，决定一起坚守', next: 'scene_21' }
    ],
    audio: 'insist_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene23e',
    voiceText: '苏晚的倔强与坚定，让林舟面临最终选择：是留下来一起坚守，还是转身离开？'
  },
  // 分支二：选择离开
  scene_25: {
    id: 'scene_25',
    text: `林舟沉默了很久，手里的可乐瓶被攥得变了形，冰凉的水珠顺着指缝滑落，沾湿了袖口。他抬头看向苏晚，眼底满是愧疚与犹豫，语气里带着难以掩饰的挣扎：“苏晚，对不起，我……我不能留下来。”苏晚脸上的期待瞬间褪去，像被风吹散的烟火，眼底泛起一丝失落，却还是强装温柔，轻轻点了点头：“没关系，我理解。你还是想找本职工作，对吗？”`,
    image: '/images/scene_decide_leave.png',
    imageText: '决定离开，不舍告别',
    choices: [
      { text: '林舟点头确认，真诚道谢后离开', next: 'scene_25a' },
      { text: '林舟解释原因，表达不舍', next: 'scene_25b' }
    ],
    audio: 'sad_music_short',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene25',
    voiceText: '一句“对不起”，承载着太多的愧疚与不舍，林舟最终还是选择了曾经的职场追求。'
  },
  scene_25a: {
    id: 'scene_25a',
    text: `“嗯。”林舟低下头，不敢看苏晚的眼睛，心里满是自责，“我还是想试试职场的机会，不想一辈子困在小店里。这段时间谢谢你的照顾，你的咖啡很好喝，曲奇也很好吃。”他说得语无伦次，千言万语都堵在喉咙里，最终只化作一句苍白的感谢。`,
    image: '/images/scene_sincere_thank.png',
    imageText: '真诚道谢后离开',
    choices: [
      { text: '苏晚递上曲奇和雨伞，温柔送别', next: 'scene_25c' },
      { text: '林舟转身就走，没有回头', next: 'scene_25d' }
    ],
    audio: 'thank_soft',
    ambient: ['night_quiet', 'breath_soft', 'wind'],
    voice: 'voice_scene25a',
    voiceText: '苍白的感谢，无法表达内心的愧疚，林舟的离开，带着深深的不舍。'
  },
  scene_25b: {
    id: 'scene_25b',
    text: `“我不是不喜欢这里，也不是不感谢你，只是我一直以来的目标都是在职场上做出成绩，我不想因为暂时的失业，就放弃自己的追求。”林舟解释道，语气里满是挣扎，“等我找到合适的工作，一定会回来好好谢谢你，还会来喝你做的咖啡。”`,
    image: '/images/scene_explain_leave.png',
    imageText: '解释离开的原因',
    choices: [
      { text: '苏晚表示理解，温柔送别', next: 'scene_25c' },
      { text: '苏晚有些失落，但依旧祝福', next: 'scene_25e' }
    ],
    audio: 'explain_leave_soft',
    ambient: ['night_quiet', 'breath_soft', 'wind'],
    voice: 'voice_scene25b',
    voiceText: '解释虽然苍白，但林舟的真诚，让苏晚选择了理解与祝福。'
  },
  scene_25c: {
    id: 'scene_25c',
    text: `苏晚快步走到他面前，递过一个纸袋子，里面装着几块包装好的曲奇，还有那把他借走的伞：“曲奇是刚烤的，你路上吃。伞也拿着，最近天气多变，别淋感冒了。不管以后有没有找到工作，都欢迎你回‘拾光’坐一坐。”她的笑容依旧温柔，眼底却藏着不易察觉的难过。`,
    image: '/images/scene_give_gift_leave.png',
    imageText: '递上曲奇和雨伞送别',
    choices: [
      { text: '林舟接过礼物，郑重道谢后离开', next: 'scene_26' },
      { text: '林舟犹豫片刻，想拥抱苏晚告别', next: 'scene_25f' }
    ],
    audio: 'send_off_ambient',
    ambient: ['night_quiet', 'breath_soft', 'wind'],
    voice: 'voice_scene25c',
    voiceText: '温柔的送别，带着深深的不舍，这份体面的温柔，让林舟更加愧疚。'
  },
  scene_25d: {
    id: 'scene_25d',
    text: `林舟把可乐放在桌上，拿起自己的公文包，转身推开门，快步走进了夜色里，没有回头。他怕自己回头看到苏晚的眼神，会忍不住改变主意。苏晚站在门口，看着林舟的背影渐渐消失在街角，手里还残留着曲奇的温度，眼泪终于忍不住掉了下来，落在冰凉的手背上。`,
    image: '/images/scene_leave_without_looking.png',
    imageText: '转身离开没有回头',
    choices: [
      { text: '林舟面试碰壁，想起苏晚的好', next: 'scene_26' },
      { text: '林舟专注找工作，暂时放下牵挂', next: 'scene_28' }
    ],
    audio: 'leave_sad_ambient',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene25d',
    voiceText: '决绝的离开，是害怕心软，也是对自己选择的坚定，可心底的牵挂，终究无法抑制。'
  },
  scene_25e: {
    id: 'scene_25e',
    text: `苏晚轻轻点头：“我明白，每个人都有自己的追求，祝你早日找到合适的工作。”她没有递上礼物，只是站在原地，看着林舟：“有空常回来看看，‘拾光’永远欢迎你。”林舟重重地点头，转身离开，心里满是失落与愧疚。`,
    image: '/images/scene_bless_leave.png',
    imageText: '祝福后离开',
    choices: [
      { text: '林舟找工作不顺，想回‘拾光’', next: 'scene_26' },
      { text: '林舟找到工作，却时常想起苏晚', next: 'scene_27b' }
    ],
    audio: 'bless_leave_ambient',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene25e',
    voiceText: '简单的祝福，藏着深深的不舍，林舟的离开，也带走了苏晚心里的一份温暖。'
  },
  scene_25f: {
    id: 'scene_25f',
    text: `林舟犹豫片刻，张开双臂想拥抱苏晚告别，却又在半空中停下，怕过于唐突。“保重。”他最终还是只说了两个字，接过纸袋子，转身离开。苏晚看着他的背影，眼泪掉得更凶了，却始终没有开口挽留。`,
    image: '/images/scene_hesitate_hug.png',
    imageText: '犹豫后告别',
    choices: [
      { text: '林舟面试碰壁，主动回归', next: 'scene_26' },
      { text: '林舟找到工作，刻意回避', next: 'scene_28' }
    ],
    audio: 'hesitate_hug_ambient',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene25f',
    voiceText: '未完成的拥抱，像一份未说出口的情愫，藏在彼此的心底，成为遗憾。'
  },
  // 子分支一：主动回归，重拾温柔
  scene_26: {
    id: 'scene_26',
    text: `林舟离开后，依旧在忙着找工作，投出的简历依旧石沉大海，偶尔有面试邀约，也都不了了之。他每天都会想起“拾光”，想起苏晚温柔的笑容，想起咖啡的香气与曲奇的甜味，尤其是在面试碰壁、心情低落的时候，更想回到那个温暖的小天地。`,
    image: '/images/scene_job_hunt_failed.png',
    imageText: '找工作不顺，思念‘拾光’',
    choices: [
      { text: '鼓起勇气，回到‘拾光’', next: 'scene_27' },
      { text: '再坚持一段时间，找不到再回去', next: 'scene_26a' }
    ],
    audio: 'sad_job_hunt',
    ambient: ['library_ambient', 'paper_turn', 'breath_soft'],
    voice: 'voice_scene26',
    voiceText: '求职的不顺，让林舟更加思念‘拾光’的温暖，回归的念头，越来越强烈。'
  },
  scene_26a: {
    id: 'scene_26a',
    text: `林舟又坚持了半个月，依旧没有找到合适的工作，反而因为压力过大，身体也有些吃不消。一次面试失败后，他站在街头，看着人来人往，突然想起苏晚说的“累了就来我这里放松一下”，终于下定决心，回到‘拾光’。`,
    image: '/images/scene_decide_return.png',
    imageText: '下定决心回归',
    choices: [
      { text: '带着雨伞，回到‘拾光’还伞', next: 'scene_27' },
      { text: '买份小礼物，向苏晚道歉', next: 'scene_27c' }
    ],
    audio: 'decide_return_ambient',
    ambient: ['street_ambient', 'footstep', 'wind'],
    voice: 'voice_scene26a',
    voiceText: '压力与思念的双重作用，让林舟终于放下执念，选择回归那份温暖。'
  },
  scene_27: {
    id: 'scene_27',
    text: `林舟拿着那把伞，鼓起勇气走进了“拾光”。咖啡馆里依旧温暖，留声机里播放着熟悉的老歌，苏晚正在吧台后煮咖啡，看到他进来，眼里闪过一丝惊喜，随即露出温柔的笑容：“你来了。”`,
    image: '/images/scene_return_cafe.png',
    imageText: '回到‘拾光’',
    choices: [
      { text: '归还雨伞，坦诚自己的迷茫', next: 'scene_27d' },
      { text: '只是坐下点一杯咖啡，默默陪伴', next: 'scene_27e' }
    ],
    audio: 'return_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27',
    voiceText: '熟悉的场景，熟悉的笑容，让林舟紧绷的神经彻底放松，这份温暖，终究是他无法割舍的。'
  },
  scene_27c: {
    id: 'scene_27c',
    text: `林舟买了一束苏晚喜欢的小雏菊，走进‘拾光’：“苏晚，对不起，之前我太固执了。”苏晚看到他手里的花，眼里满是惊讶：“你怎么来了？”“我找工作不顺，才明白自己真正想要的是什么。”林舟诚恳地道歉，“我想回来，和你一起经营‘拾光’。”`,
    image: '/images/scene_apologize_with_flower.png',
    imageText: '带花道歉，请求回归',
    choices: [
      { text: '苏晚原谅他，欢迎他回来', next: 'ending_6' },
      { text: '苏晚犹豫，让他再考虑清楚', next: 'scene_27f' }
    ],
    audio: 'apologize_return',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27c',
    voiceText: '诚恳的道歉与回归的请求，让苏晚心里五味杂陈，她是否会选择原谅与接纳？'
  },
  scene_27d: {
    id: 'scene_27d',
    text: `林舟归还雨伞后，坐在靠窗的位置，向苏晚坦诚了自己的迷茫与焦虑：“面试了很多家，都没有合适的，我现在真的不知道该怎么办了。”苏晚安静地听着，给她泡了一杯热咖啡：“慢慢来，总会好起来的。如果你想回来，‘拾光’永远有你的位置。”`,
    image: '/images/scene_confess_confusion.png',
    imageText: '坦诚迷茫与焦虑',
    choices: [
      { text: '林舟决定留下，回归‘拾光’', next: 'ending_6' },
      { text: '林舟收到面试邀请，再次犹豫', next: 'scene_27g' }
    ],
    audio: 'confess_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27d',
    voiceText: '苏晚的包容与接纳，让林舟更加坚定了回归的决心，可命运的考验，再次降临。'
  },
  scene_27e: {
    id: 'scene_27e',
    text: `林舟点了一杯曼特宁，坐在曾经的位置上，默默看着苏晚忙碌的身影，心里满是愧疚与思念。苏晚偶尔会抬头看他，露出温柔的笑容，没有过多打扰。两人就这样，在沉默中陪伴着彼此，氛围温柔而治愈。`,
    image: '/images/scene_silent_accompany_return.png',
    imageText: '沉默的陪伴',
    choices: [
      { text: '苏晚忙完后，主动与他聊天', next: 'scene_27d' },
      { text: '林舟主动帮忙，表达回归意愿', next: 'ending_6' }
    ],
    audio: 'silent_accompany_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'coffee_sip'],
    voice: 'voice_scene27e',
    voiceText: '沉默的陪伴，比言语更有力量，这份默契，从未消失。'
  },
  scene_27f: {
    id: 'scene_27f',
    text: `苏晚犹豫了一下：“林舟，我知道你现在的心情，但选择不能草率。你再考虑清楚，是不是真的想留下来，而不是因为找工作不顺才一时冲动。”林舟坚定地说：“我已经想清楚了，我想要的不是职场的成功，而是这里的温暖与你。”`,
    image: '/images/scene_confirm_return.png',
    imageText: '坚定回归的决心',
    choices: [
      { text: '苏晚被打动，同意他留下', next: 'ending_6' },
      { text: '老顾客们劝说，欢迎他回来', next: 'ending_6' }
    ],
    audio: 'confirm_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27f',
    voiceText: '坚定的决心，打动了苏晚，这份失而复得的机会，林舟格外珍惜。'
  },
  scene_27g: {
    id: 'scene_27g',
    text: `就在林舟决定留下时，手机收到了一份面试邀请，来自一家中小型设计公司，职位对口，薪资虽不如以前，但也是一个不错的机会。他再次陷入犹豫：一边是温暖的‘拾光’与苏晚，一边是难得的职场机会。`,
    image: '/images/scene_again_hesitate.png',
    imageText: '再次陷入犹豫',
    choices: [
      { text: '放弃面试，坚定留下', next: 'ending_6' },
      { text: '去面试，尝试平衡工作与感情', next: 'scene_27a' }
    ],
    audio: 'hesitate_again_ambient',
    ambient: ['cafe_quiet', 'phone_vibrate', 'breath_heavy'],
    voice: 'voice_scene27g',
    voiceText: '命运的再次考验，林舟是否会坚守内心的选择，不再动摇？'
  },
  // 子分支二：刻意疏离，强迫放下
  scene_28: {
    id: 'scene_28',
    text: `林舟始终没有勇气回到“拾光”，那把伞被他放在玄关，渐渐积了灰尘，纸袋子里的曲奇早已过期，被他小心翼翼地扔掉，像是在扔掉一段回忆。他逼着自己不再想“拾光”，不再想苏晚，把所有精力都投入到找工作中。`,
    image: '/images/scene_force_forget.png',
    imageText: '强迫自己忘记',
    choices: [
      { text: '成功找到工作，却时常思念', next: 'scene_29' },
      { text: '找工作不顺，更加压抑自己', next: 'scene_28a' }
    ],
    audio: 'force_forget_ambient',
    ambient: ['library_ambient', 'paper_turn', 'silence_lonely'],
    voice: 'voice_scene28',
    voiceText: '刻意的压抑，终究无法真正忘记，那份温暖，早已刻在心底。'
  },
  scene_28a: {
    id: 'scene_28a',
    text: `林舟找工作不顺，心情越发低落，却依旧不肯回到“拾光”，只是把自己关在出租屋里，用游戏和工作麻痹自己。朋友劝他：“你那么想念‘拾光’，为什么不回去看看？”他却固执地说：“我已经做出了选择，就不能回头。”`,
    image: '/images/scene_depressed_force.png',
    imageText: '压抑后的低落',
    choices: [
      { text: '偶然路过‘拾光’，忍不住观望', next: 'scene_29a' },
      { text: '被朋友拉去‘拾光’，被迫重逢', next: 'scene_29b' }
    ],
    audio: 'depressed_ambient',
    ambient: ['room_quiet', 'game_sound', 'breath_heavy'],
    voice: 'voice_scene28a',
    voiceText: '固执的坚持，让自己陷入了痛苦的循环，回头，或许才是最好的选择。'
  },
  scene_29: {
    id: 'scene_29',
    text: `林舟终于拿到了一家大型企业的offer，薪资待遇优厚，发展前景广阔。他立刻收拾行李，搬到了公司附近的公寓，离“拾光”很远，刻意避开所有可能遇到苏晚的地方。入职后，他拼命工作，每天加班到深夜，用忙碌麻痹自己。`,
    image: '/images/scene_work_force.png',
    imageText: '用工作麻痹自己',
    choices: [
      { text: '加班深夜，下意识想找‘拾光’', next: 'scene_29c' },
      { text: '公司团建，偶然路过‘拾光’', next: 'scene_29d' }
    ],
    audio: 'work_force_ambient',
    ambient: ['office_late', 'keyboard_quick', 'silence_lonely'],
    voice: 'voice_scene29',
    voiceText: '忙碌的工作，无法填补心里的空缺，那份对‘拾光’的思念，在深夜格外强烈。'
  },
  scene_29a: {
    id: 'scene_29a',
    text: `林舟偶然路过街角，远远地看到“拾光”的暖灯依旧明亮，苏晚正在店里忙碌，脸上带着温柔的笑容，比以前更从容、更有光芒。他没有进去，只是站在远处看了很久，心里满是思念与遗憾，转身默默离开。`,
    image: '/images/scene_watch_from_far.png',
    imageText: '远远观望后离开',
    choices: [
      { text: '之后经常偷偷观望，无法放下', next: 'scene_29e' },
      { text: '彻底断联，强迫自己放下', next: 'ending_9' }
    ],
    audio: 'watch_from_far_ambient',
    ambient: ['street_quiet', 'footstep', 'wind'],
    voice: 'voice_scene29a',
    voiceText: '远远的观望，藏着深深的牵挂，却没有勇气上前，这份遗憾，越来越深。'
  },
  scene_29b: {
    id: 'scene_29b',
    text: `朋友拉着林舟去‘拾光’喝咖啡，他推脱不过，只能硬着头皮进去。苏晚看到他，眼里闪过一丝惊讶，随即恢复平静，温柔地问：“您好，要点什么？”两人像普通的店主与客人一样，客气而疏离。`,
    image: '/images/scene_forced_reunion.png',
    imageText: '被迫重逢',
    choices: [
      { text: '聊起近况，旧情复燃', next: 'ending_8' },
      { text: '客气寒暄后离开，终身遗憾', next: 'ending_9' }
    ],
    audio: 'forced_reunion_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene29b',
    voiceText: '被迫的重逢，让所有的思念与遗憾都涌上心头，林舟是否会抓住这次机会？'
  },
  scene_29c: {
    id: 'scene_29c',
    text: `加班到深夜，林舟拖着疲惫的身体，下意识想找一家原木风咖啡馆，想点一杯曼特宁，却发现再也找不到像“拾光”这样温暖的地方。他忍不住绕路来到“拾光”附近，看着门口的暖灯，心里满是失落与后悔。`,
    image: '/images/scene_midnight_miss.png',
    imageText: '深夜思念‘拾光’',
    choices: [
      { text: '鼓起勇气，走进‘拾光’', next: 'ending_8' },
      { text: '默默离开，继续压抑自己', next: 'ending_9' }
    ],
    audio: 'midnight_miss_ambient',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene29c',
    voiceText: '深夜的思念，最是难以抑制，林舟是否会鼓起勇气，再次走进那片暖光？'
  },
  scene_29d: {
    id: 'scene_29d',
    text: `公司团建路过‘拾光’，同事提议进去喝咖啡。林舟心里挣扎，最终还是跟着进去了。苏晚正在文创市集的摊位上忙碌，摆着印着“拾光”LOGO的帆布包和曲奇。四目相对的瞬间，两人都愣了愣，苏晚先开口：“好久不见。”`,
    image: '/images/scene_market_reunion.png',
    imageText: '市集上重逢',
    choices: [
      { text: '坦诚心意，请求重新开始', next: 'ending_8' },
      { text: '客气寒暄后离开，终身遗憾', next: 'ending_9' }
    ],
    audio: 'market_reunion_ambient',
    ambient: ['market_ambient', 'street_lamp', 'soft_talk'],
    voice: 'voice_scene29d',
    voiceText: '命运的重逢，给了林舟最后一次机会，他是否会珍惜？'
  },
  scene_29e: {
    id: 'scene_29e',
    text: `林舟经常会绕路来到‘拾光’附近，偷偷观望苏晚的身影，看着她和老顾客们谈笑风生，看着小店生意越来越好，心里满是复杂的情绪。他知道自己错过了，却始终没有勇气上前，只能在远处默默守护。`,
    image: '/images/scene_silent_guard.png',
    imageText: '默默守护',
    choices: [
      { text: '得知苏晚要结婚，终身遗憾', next: 'ending_9' },
      { text: '在苏晚遇到困难时，主动帮忙', next: 'ending_8' }
    ],
    audio: 'silent_guard_ambient',
    ambient: ['street_quiet', 'footstep', 'wind'],
    voice: 'voice_scene29e',
    voiceText: '默默的守护，无法弥补错过的遗憾，有些机会，一旦失去，就再也回不来了。'
  },
  // 结局1：圆满结局（坦诚心意+放弃面试）
  ending_1: {
    id: 'ending_1',
    text: `林舟握紧苏晚的手，掌心的温度紧紧贴合，语气坚定而认真，眼神里满是笃定：“我不去了。以前我以为，职场成功、薪资丰厚就是人生的全部，所以拼命往前跑，却忘了停下来看看生活本身。可这段时间和你在一起，尤其是一起熬过凑租金的难关后，我才明白，我想要的不是冰冷的业绩和高薪，而是这样安稳温暖的生活。这里有你，有‘拾光’，有我们一起打拼的回忆，这才是我真正想要的归宿。”`,
    image: '/images/ending_perfect.png',
    imageText: '圆满结局：相守拾光，余生是你',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'happy_ending_music',
    ambient: ['cafe_romantic', 'vinyl_music', 'applause_soft'],
    voice: 'voice_ending1',
    voiceText: '坦诚心意，坚守温暖，林舟与苏晚在“拾光”收获了爱情与幸福。往后余生，他们将一起守护这家小店，把每一个平凡的日子都过成诗。'
  },
  // 结局2：遗憾圆满结局（藏起情愫+放弃面试）
  ending_2: {
    id: 'ending_2',
    text: `林舟把面试通知放在桌上，看着苏晚认真打理咖啡馆的身影——她正弯腰给老周递咖啡，脸上带着温柔的笑容，阳光落在她的发梢，温暖而美好。他走到苏晚身边，轻声说：“那个面试，我不去了。”苏晚愣了一下，抬头看向他：“为什么？这不是你一直想要的机会吗？”林舟笑了笑，伸手轻轻拂去她发间的碎发，第一次坦诚心意：“以前是想要，但现在，我更想留在这儿，留在你身边。苏晚，我喜欢你很久了，从第一次你给我递曲奇开始，我就喜欢上你了。比起高薪工作，我更想和你一起守着这家小店，过安稳的日子。”苏晚的脸颊瞬间泛红，眼里满是惊喜与感动，轻轻“嗯”了一声，主动握住了他的手。`,
    image: '/images/ending_regret_perfect.png',
    imageText: '遗憾圆满结局：迟来的告白',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'warm_ending_music',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_laugh'],
    voice: 'voice_ending2',
    voiceText: '藏在心底的情愫终被说出口，没有轰轰烈烈的告白，却在平淡的选择中确定了心意。往后的日子，他们将守着“拾光”，把每一份温柔都藏在琐碎的日常里。'
  },
  // 结局3：遗憾结局（去面试+疏远）
  ending_3: {
    id: 'ending_3',
    text: `新的工作很忙，林舟每天朝九晚五，还要经常加班到深夜，职场的竞争与压力再次笼罩了他，让他喘不过气。他再也不能像以前那样，和苏晚一起迎接清晨的阳光，一起在关店后分享曲奇。偶尔下班后来到咖啡馆，却只能坐十几分钟，就被源源不断的工作消息催促着离开。两人聊天的时间越来越少，话题也渐渐变得生疏，只剩下客套的寒暄——“最近工作忙吗？”“店里生意还好吗？”再也没有了往日的温馨与默契。后来，林舟因为工作表现出色，被调去了总公司，要搬到另一个城市。临走前，他特意去咖啡馆和苏晚告别，苏晚依旧是温柔的样子，递给她一瓶可乐：“照顾好自己，有空回来看看。”火车开动时，林舟看着窗外渐渐远去的城市，手里的可乐还带着余温，却再也暖不了他冰凉的心。他知道，他和苏晚，和这家温暖的咖啡馆，终究是错过了。`,
    image: '/images/ending_regret.png',
    imageText: '遗憾结局：错过的温暖',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'sad_ending_music', ambient: ['train_move', 'wind', 'silence_regret'],
    voice: 'voice_ending3',
    voiceText: ' 追逐了曾经的梦想，却弄丢了身边的温暖。有些错过，一旦发生，就再也无法弥补，只能成为心底永远的遗憾。'

  },
  // 结局 3_alt：力不从心的遗憾
  ending_3_alt: {
    id: 'ending_3_alt',
    text: '林舟尝试平衡工作与感情，却越来越力不从心。职场的压力越来越大，他加班的次数越来越多，有时甚至一个星期都去不了一次咖啡馆。苏晚渐渐习惯了一个人打理小店，不再期待他的到来。一次，苏晚生病发烧，却还是坚持开店，老周看到后给林舟打了电话，可林舟正在开重要会议，无法及时赶来。等他深夜赶到咖啡馆时，店已经关了，只有门口的暖光灯还亮着，像在无声地等待。他站在门口，心里满是愧疚与后悔，却再也回不到从前。后来，两人渐渐断了联系，林舟虽然在职场上取得了成功，却总觉得心里少了一块，那份温暖与遗憾，伴随了他一生',
    image: '/images/ending_regret_alt.png',
    imageText: ' 遗憾结局：力不从心 ',
    choices: [{ text: ' 重新开始故事 ', next: 'start' }],
    audio: 'regret_music',
    ambient: ['night_quiet', 'rain_light', 'heartbreak_soft'],
    voice: 'voice_ending3alt',
    voiceText: '想要的太多，能抓住的太少。林舟既想追求职场成功，又想留住温暖，最终却两手空空，只留下无尽的遗憾。'
  },
  //  结局 4：妥协转让，渐行渐远
  ending_4: {
    id: 'ending_4',
    text: '苏晚最终还是妥协了。在房东上门催款的前一天，她看着满店的回忆，摸了摸爷爷留下的留声机，哭了一整晚。第二天，她红着眼眶对林舟说：“好，我转让。”林舟陪着她对接中介，整理店里的东西，每打包一件物品，苏晚的眼神就黯淡一分。打包留声机那天，苏晚小心翼翼地把唱针取下来，用软布轻轻擦拭机身，眼泪滴落在留声机上，晕开一小片水渍：“爷爷，对不起，我没守住它。”小店转让很顺利，接手的是一对年轻情侣，答应会保留店里的装修和大部分物件，只换了招牌。拿到转让费后，两人还清了所有欠款，苏晚找了一家文创工作室做设计，再也没提过开咖啡馆的事；林舟也重新回到了职场。他们偶尔会见面，却再也没有了以前的默契与温柔，聊天只剩下客套的寒暄，那份感情，也随着“拾光”的转让，悄悄走到了尽头。',
    image: '/images/ending_transfer.png',
    imageText: ' 结局：妥协转让，渐行渐远 ',
    choices: [{ text: ' 重新开始故事 ', next: 'start' }],
    audio: 'sorrow_ending_music',
    ambient: ['packing_box', 'distant_talk', 'silence_sad'],
    voice: 'voice_ending4',
    voiceText: '向现实妥协，放弃了梦想与爱情。“拾光” 不在了，两人之间的联系也断了，只留下一段藏在街角的回忆，和一份无法弥补的遗憾。'
  },
  // 结局 5：坚守初心，独自前行
  ending_5: {
    id: 'ending_5',
    text: '苏晚没有妥协，她擦干眼泪，眼神重新变得坚定：“我不转让，就算砸锅卖铁，我也要守住‘拾光’。”林舟看着她倔强的模样，知道再劝也没用，心里满是无力感：“你非要这样固执吗？我能陪你凑一次租金，却陪你凑不了一辈子，你早晚会后悔的。”“我不会后悔。”苏晚看着他，眼神决绝，“如果你觉得累了，想走，我不拦你。”林舟沉默了很久，最终还是转身离开了咖啡馆，推开门的那一刻，冷风裹着寒意扑面而来，却比不上心里的冰凉。之后，苏晚卖掉了自己的首饰、相机，又向爷爷的老朋友们借了钱，勉强凑够了租金。她一个人扛起了所有，每天凌晨五点就起床备料，晚上十点才关店，累得倒头就睡，却从来没有想过放弃。老顾客们都主动帮忙，张阿姨每天来帮她收拾桌子，老周会帮她搬物料，熟客们也会主动介绍朋友来店里，用自己的方式陪着她坚守。半年后，林舟偶然从朋友口中得知，苏晚保住了“拾光”，小店的生意渐渐好起来，还推出了手工曲奇礼盒，很受客人欢迎。他忍不住绕路去了街角，远远地看着咖啡馆的招牌，暖黄色的灯光依旧明亮，门口站着几个谈笑风生的客人，苏晚穿着米白色的针织衫，正在给客人递咖啡，脸上带着温柔的笑容，眼底满是坚定与从容，比以前更有光芒。林舟没有进去，只是站在远处看了很久，然后转身离开。他知道，苏晚找到了属于自己的路，守住了她的梦想，而他也回到了自己的轨道，只是两人终究是错过了。',
    image: '/images/ending_insist.png',
    imageText: ' 结局：坚守初心，各自安好 ',
    choices: [{ text: ' 重新开始故事 ', next: 'start' }],
    audio: 'insist_music',
    ambient: ['cafe_ambient', 'busy_soft', 'wind'],
    voice: 'voice_ending5',
    voiceText: '苏晚守住了梦想，却失去了爱情；林舟选择了现实，却错过了温暖。他们都走上了自己选择的路，各自安好，却也满是遗憾。'
  },
  // 结局 6：主动回归，重拾幸福
  ending_6: {
    id: 'ending_6',
    text: '林舟递交了辞职申请，重新回到了“拾光”。这一次，他没有再纠结于职场的追逐，而是安心陪着苏晚经营小店，学着更懂她的情怀，也学着直面自己的心意。两人一起备店、煮咖啡、整理明信片，默契比以前更甚。林舟发挥自己的职场经验，帮苏晚优化了账目管理，设计了简单的宣传文案，让小店的生意越来越好。闲暇时，他们会一起旅行，收集各地的明信片，回来贴在咖啡馆的墙上；晚上关店后，他们会坐在窗边，泡上咖啡，聊着一天的趣事。没有轰轰烈烈的告白，却在重逢后的琐碎日常里，慢慢确定了心意。后来，他们在咖啡馆里举办了小型的婚礼，邀请了所有老顾客，张阿姨笑着说：“早就知道你们会在一起。”暖黄色的灯光下，两人相视而笑，眼里满是失而复得的幸福',
    image: '/images/ending_return_happy.png',
    imageText: ' 结局：主动回归，重拾幸福 ',
    choices: [{ text: ' 重新开始故事 ', next: 'start' }],
    audio: 'return_happy_music',
    ambient: ['cafe_romantic', 'vinyl_music', 'cheer_soft'],
    voice: 'voice_ending6',
    voiceText: '兜兜转转，林舟终于明白自己真正想要的是什么。主动回归，重拾温暖，他与苏晚在 “拾光” 收获了迟到却圆满的幸福。'
  },
}