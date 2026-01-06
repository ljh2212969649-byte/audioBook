export const storyData = {
  // 初始节点：离职街头遇暖光
  start: {
    id: 'start',
    text: `初冬的风裹着湿冷气息，像细小冰粒砸在林舟的羽绒服上。他攥着离职通知书，在落尽叶子的街道上走了快一小时，招聘软件满屏“已读不回”，房东催租信息更让他喘不过气。三年职场付出，最终成了“优化结构”的牺牲品，满肚子委屈无处倾诉。`,
    image: '/images/scene_start_new.png',
    imageText: '雨夜街头与拾光咖啡馆',
    choices: [
      { text: '被暖光吸引，推开门进咖啡馆', next: 'scene_1' },
      { text: '在门口徘徊，观察环境再决定', next: 'scene_1_alt' }
    ],
    audio: 'rain_wind',
    ambient: ['rain', 'city_distant', 'wind'],
    voice: 'voice_start',
    voiceText: '初冬寒夜，离职的林舟揣着满心委屈与茫然，直到“拾光”咖啡馆的暖光，照亮了他迷茫的脚步...'
  },
  // 选择1：直接走进咖啡馆
  scene_1: {
    id: 'scene_1',
    text: `推开门的瞬间，暖黄灯光裹挟着咖啡香与曲奇香扑面而来。复古原木风的小店不大，墙面挂着旧唱片与明信片，老式留声机正播放邓丽君的歌。吧台后，穿米白色针织衫的女孩眉眼弯弯，笑容干净温暖，像盛着揉碎的星光。`,
    image: '/images/scene_enter_cafe.png',
    imageText: '拾光咖啡馆内景',
    choices: [
      { text: '径直走向吧台，直接点单', next: 'scene_2' },
      { text: '先找靠窗位坐下，平复心情', next: 'scene_2_alt' }
    ],
    audio: 'cafe_door_open',
    ambient: ['cafe_ambient', 'vinyl_music', 'coffee_machine'],
    voice: 'voice_scene1',
    voiceText: '暖光与香气交织的小天地，让林舟紧绷的神经稍稍松弛，吧台后温柔的身影更像一道暖流。'
  },
  // 选择1_alt：门口徘徊后走进咖啡馆
  scene_1_alt: {
    id: 'scene_1_alt',
    text: `林舟在门口徘徊半分钟，玻璃门映出自己憔悴的模样：眼底红血丝、冒尖的胡茬，满是狼狈。“拾光”的木质招牌被风拂得轻晃，暖黄灯光在湿地上投下柔光晕。深吸一口气推开门，咖啡香与曲奇香瞬间驱散寒意，吧台后女孩的笑容不带半分敷衍。`,
    image: '/images/scene_linger_enter.png',
    imageText: '徘徊后走进咖啡馆',
    choices: [
      { text: '走向吧台，轻声点单', next: 'scene_2' },
      { text: '找个角落坐下，先缓一缓', next: 'scene_2_alt' }
    ],
    audio: 'cafe_door_open',
    ambient: ['cafe_ambient', 'vinyl_music', 'wind_chime'],
    voice: 'voice_scene1alt',
    voiceText: '犹豫再三踏入暖光，咖啡馆的一切都透着温柔，仿佛能抚平所有疲惫。'
  },
  // 场景2：走向吧台点单
  scene_2: {
    id: 'scene_2',
    text: `走到吧台前，女孩温柔的声音传来：“您好，要点什么？”像春日融雪的溪水。林舟喉结滚动，声音沙哑：“一杯手冲曼特宁，谢谢。”他不懂咖啡，只记得以前同事总点这个提神。女孩点头，目光掠过他泛白的指节，转身开始磨豆。`,
    image: '/images/scene_order_coffee.png',
    imageText: '点单与递上曲奇',
    choices: [
      { text: '安静等待，观察她做咖啡', next: 'scene_2a' },
      { text: '试着搭话，问咖啡的种类', next: 'scene_2b' }
    ],
    audio: 'coffee_grind',
    ambient: ['cafe_ambient', 'vinyl_music', 'water_pour'],
    voice: 'voice_scene2',
    voiceText: '陌生的温柔最是治愈，一杯曼特宁，即将开启一段温暖的交集。'
  },
  // 场景2a：安静等待咖啡
  scene_2a: {
    id: 'scene_2a',
    text: `林舟安静看着女孩操作：磨豆机低沉嗡鸣，热水顺着细口壶嘴缓缓注入滤杯，发出轻柔“沙沙”声。她动作轻柔专注，像在对待珍贵宝物。片刻后，咖啡端到面前，女孩还递来一块热曲奇：“刚烤好的，中和曼特宁的苦味。”`,
    image: '/images/scene_wait_coffee.png',
    imageText: '等待咖啡时的温柔',
    choices: [
      { text: '接过道谢，收下曲奇', next: 'scene_3' },
      { text: '婉拒曲奇，只接咖啡', next: 'scene_3_alt' }
    ],
    audio: 'coffee_pour',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_heat'],
    voice: 'voice_scene2a',
    voiceText: '沉默的观察里，藏着细微的暖意，一块热曲奇，是不期而遇的温柔。'
  },
  // 场景2b：搭话问咖啡种类
  scene_2b: {
    id: 'scene_2b',
    text: `“除了曼特宁，店里还有其他推荐吗？”林舟试着搭话。女孩笑着回应：“喜欢偏甜的可以选拿铁，喜欢清爽的推荐美式，还有季节限定的桂花拿铁。”她一边说一边煮咖啡，语气耐心。咖啡端来后，她还是递上曲奇：“尝尝看，配咖啡刚好。”`,
    image: '/images/scene_chat_coffee.png',
    imageText: '搭话了解咖啡',
    choices: [
      { text: '接过道谢，收下曲奇', next: 'scene_3' },
      { text: '婉拒曲奇，只接咖啡', next: 'scene_3_alt' }
    ],
    audio: 'coffee_pour',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene2b',
    voiceText: '简单的搭话，拉近距离，女孩的耐心与温柔，让林舟紧绷的心渐渐放松。'
  },
  // 场景2_alt：先找位置坐下再点单
  scene_2_alt: {
    id: 'scene_2_alt',
    text: `林舟找了靠窗位坐下，看着窗外行色匆匆的路人，每个人都有明确方向，反观自己只剩迷茫。口袋里的手机安静躺着，满屏“已读不回”和催租信息像石头压心。他抬手揉了揉眉心，越想越烦躁。`,
    image: '/images/scene_sit_first.png',
    imageText: '先找位置平复心情',
    choices: [
      { text: '叫住女孩，点手冲曼特宁', next: 'scene_2' },
      { text: '再坐会儿，看看店里的明信片', next: 'scene_2_alt2' }
    ],
    audio: 'chair_move',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene2alt',
    voiceText: '靠窗的位置能看见街景，却看不清未来，小店的细节里藏着治愈的力量。'
  },
  // 场景2_alt2：看明信片后点单
  scene_2_alt2: {
    id: 'scene_2_alt2',
    text: `林舟起身走到墙面，看着满墙泛黄的明信片：有的写着青涩告白，有的记着日常琐事，还有对未来的期许。留声机的歌声温柔缱绻，抚平了些许躁动。他深吸一口气走向吧台，女孩立刻露出笑容：“现在要点单吗？”“一杯手冲曼特宁，谢谢。”`,
    image: '/images/scene_look_postcard.png',
    imageText: '看明信片后点单',
    choices: [
      { text: '安静等待咖啡', next: 'scene_2a' },
      { text: '搭话问咖啡故事', next: 'scene_2b' }
    ],
    audio: 'page_turn_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene2alt2',
    voiceText: '明信片里的细碎故事，让林舟找回片刻平静，此刻他只想一杯热咖啡温暖自己。'
  },
  // 场景3：接受曲奇，品尝咖啡
  scene_3: {
    id: 'scene_3',
    text: `林舟接过咖啡和曲奇，轻声道谢。指尖触到温热杯壁，暖意顺着指尖蔓延。抿一口曼特宁，醇厚苦味带着坚果香气，回甘绵长，暖意滑进胃里。吃完曲奇，黄油香甜而不腻，软化了心底的坚硬。`,
    image: '/images/scene_taste_coffee.png',
    imageText: '品尝咖啡与曲奇',
    choices: [
      { text: '主动和女孩搭话聊天', next: 'scene_3a' },
      { text: '独自看着窗外发呆', next: 'scene_3b' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'cookie_crunch'],
    voice: 'voice_scene3',
    voiceText: '咖啡的暖与曲奇的甜，交织成片刻的治愈，林舟是否会主动拉近与女孩的距离？'
  },
  // 场景3a：和女孩搭话聊天
  scene_3a: {
    id: 'scene_3a',
    text: `“这家店叫‘拾光’，有什么特别含义吗？”林舟主动搭话。女孩笑着回应：“想留住那些温暖的时光，也希望客人能在这里拾起好心情。”她介绍自己叫苏晚，这家店开了快两年。两人有一搭没一搭聊着，从老唱片聊到明信片，林舟紧绷的神经彻底放松。`,
    image: '/images/scene_chat_suwan.png',
    imageText: '与苏晚搭话聊天',
    choices: [
      { text: '在店里待到傍晚再离开', next: 'scene_4' },
      { text: '坐一小时就走，下次再来', next: 'scene_4_alt' }
    ],
    audio: 'soft_talk',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene3a',
    voiceText: '简单的聊天，让两颗心慢慢靠近，林舟渐渐依赖上这份无需防备的温暖。'
  },
  // 场景3b：独自看着窗外发呆
  scene_3b: {
    id: 'scene_3b',
    text: `林舟独自看着窗外，思绪混乱：职场失意、房租压力，未来一片迷茫。苏晚没有打扰，只是偶尔过来添水，动作轻柔。阳光慢慢西斜，咖啡馆里的客人来了又走，留声机的歌声一直没停，空气中的香气始终包裹着他，让他暂时忘了烦恼。`,
    image: '/images/scene_stare_outside.png',
    imageText: '独自发呆放空',
    choices: [
      { text: '在店里待到傍晚再离开', next: 'scene_4' },
      { text: '坐一小时就走，下次再来', next: 'scene_4_alt' }
    ],
    audio: 'silence_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene3b',
    voiceText: '安静的陪伴有时更治愈，苏晚的不打扰，给了林舟整理情绪的空间。'
  },
  // 场景3_alt：婉拒曲奇，品尝咖啡
  scene_3_alt: {
    id: 'scene_3_alt',
    text: `林舟连忙摆手：“谢谢，我不用了。”他习惯与陌生人保持距离。苏晚笑了笑没勉强，转身回到吧台看书。抿一口咖啡，醇厚苦味带着回甘，暖意驱散些许寒意。看着窗外行人，心里满是迷茫，职场失意与房租压力让他呼吸沉重。`,
    image: '/images/scene_refuse_cookie.png',
    imageText: '婉拒曲奇后品尝咖啡',
    choices: [
      { text: '默默喝完咖啡就离开', next: 'scene_4_alt' },
      { text: '喝完咖啡后，再坐一会儿', next: 'scene_3c' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'page_turn'],
    voice: 'voice_scene3alt',
    voiceText: '习惯了防备与疏离，林舟婉拒了额外的温柔，但小店的安静还是让他不想立刻离开。'
  },
  // 场景3c：婉拒后继续停留
  scene_3c: {
    id: 'scene_3c',
    text: `林舟喝完咖啡，没有立刻离开，依旧坐在靠窗位。苏晚煮好新的咖啡，给他端来一杯温水：“喝太多咖啡对胃不好，喝点温水暖暖。”她的声音温柔，没有过多打扰。林舟接过水杯，轻声道谢，心里泛起一丝暖意，紧绷的防备悄悄松动。`,
    image: '/images/scene_stay_after_refuse.png',
    imageText: '婉拒后仍停留',
    choices: [
      { text: '待到傍晚再离开', next: 'scene_4' },
      { text: '再坐半小时就走', next: 'scene_4_alt' }
    ],
    audio: 'water_pour',
    ambient: ['cafe_ambient', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene3c',
    voiceText: '不经意的关心，悄悄融化防备，林舟在这份克制的温柔里，渐渐放松下来。'
  },
  // 场景4：待到傍晚遇雨
  scene_4: {
    id: 'scene_4',
    text: `林舟在店里待到傍晚，暮色四合，街灯次第亮起。起身准备离开时，发现外面下起淅淅沥沥的小雨，雨丝细密如针，带着湿冷凉意。他站在门口犹豫，手里的公文包只有简历和离职通知书，没有雨伞，不知该不该冒雨冲回。`,
    image: '/images/scene_rain_leave.png',
    imageText: '雨天离开遇赠伞',
    choices: [
      { text: '等苏晚主动递伞', next: 'scene_5' },
      { text: '硬着头皮准备冲出去', next: 'scene_5_alt' }
    ],
    audio: 'rain_light',
    ambient: ['rain', 'cafe_ambient', 'street_lamp'],
    voice: 'voice_scene4',
    voiceText: '午后到黄昏，咖啡馆的温暖包裹着林舟，可离开时的雨幕，又将他拉回冰冷的现实。'
  },
  // 场景4_alt：坐一小时后离开
  scene_4_alt: {
    id: 'scene_4_alt',
    text: `林舟坐了一小时，起身准备离开。苏晚抬头笑着说：“欢迎下次再来。”他点点头道谢，推开门走进街景。刚走几步，天空突然飘起小雨，雨丝越来越密，很快就变得淅淅沥沥。他停下脚步，看着雨幕，没有雨伞的他只能在路边避雨。`,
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
    text: `林舟在门口犹豫时，苏晚从吧台后拿出一把黑色折叠伞：“拿着吧，雨一时停不了，别淋感冒。”伞面印着简单条纹，干净素雅。她的语气带着不容拒绝的温柔，眼神清澈真诚。林舟愣了愣，伸手接伞时，指尖不小心触到她微凉的掌心，伞柄残留着她的温度。`,
    image: '/images/scene_receive_umbrella.png',
    imageText: '接过雨伞，约定再见',
    choices: [
      { text: '郑重道谢，承诺明天归还', next: 'scene_6' },
      { text: '道谢后，顺便问下次营业时', next: 'scene_6_alt' }
    ],
    audio: 'umbrella_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5',
    voiceText: '一把雨伞，一份约定，让林舟与“拾光”、与苏晚的联系变得紧密。'
  },
  // 场景5_alt：冲雨时被叫住递伞
  scene_5_alt: {
    id: 'scene_5_alt',
    text: `林舟咬咬牙拉紧衣领，准备冲进雨幕，身后突然传来苏晚的声音：“等一下！”他回头，看见她拿着雨伞快步走来：“拿着伞，别淋感冒了。”“不用了，我跑回去很快。”他推辞。“雨这么密，跑回去也会湿透。”苏晚把伞塞进他手里，“下次来还我就行。”`,
    image: '/images/scene_run_rain_called.png',
    imageText: '冒雨时被叫住赠伞',
    choices: [
      { text: '接过道谢，承诺明天归还', next: 'scene_6' },
      { text: '不好意思，提出买伞钱', next: 'scene_6_alt2' }
    ],
    audio: 'rain_rush',
    ambient: ['rain', 'footstep', 'cafe_ambient'],
    voice: 'voice_scene5alt',
    voiceText: '本想独自承受风雨，却被身后的温柔叫住，一把雨伞，让林舟无法拒绝这份善意。'
  },
  // 场景5_alt2：路边等雨返回借伞
  scene_5_alt2: {
    id: 'scene_5_alt2',
    text: `林舟在路边等了十分钟，雨没有变小的迹象，反而越来越密。他犹豫了一下，还是转身返回咖啡馆：“不好意思，能借我一把伞吗？下次来还你。”苏晚笑着点头，从吧台后拿出一把黑色折叠伞：“不用这么客气，拿着用吧，什么时候还都可以。”`,
    image: '/images/scene_return_borrow_umbrella.png',
    imageText: '返回咖啡馆借伞',
    choices: [
      { text: '道谢后，承诺明天来还', next: 'scene_6' },
      { text: '顺便点一杯咖啡，再坐会儿', next: 'scene_6_alt3' }
    ],
    audio: 'cafe_door_open',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene5alt2',
    voiceText: '主动回头借伞，让林舟再次走进暖光，这份交集，注定要延续下去。'
  },
  // 场景6：承诺明天归还
  scene_6: {
    id: 'scene_6',
    text: `林舟握紧雨伞，郑重道谢：“谢谢你，我明天一定来还伞。”苏晚笑着点头：“没关系，不急。”他走进雨幕，伞柄的温度仿佛一直留在掌心。第二天，林舟准时来到“拾光”，归还雨伞后，没有立刻离开，找了个靠窗的位置坐下。苏晚看到他来，笑着打招呼：“今天要点什么？”`,
    image: '/images/scene_return_umbrella.png',
    imageText: '归还雨伞，再次光顾',
    choices: [
      { text: '点一杯曼特宁，待一下午', next: 'scene_7' },
      { text: '点一杯新推荐，试试口味', next: 'scene_7_alt' }
    ],
    audio: 'umbrella_close',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene6',
    voiceText: '一句承诺，让林舟再次回到“拾光”，这里渐渐成了他迷茫时光里的避风港。'
  },
  // 场景6_alt：问下次营业时间
  scene_6_alt: {
    id: 'scene_6_alt',
    text: `林舟道谢后问：“你这家店平时都什么时候营业呀？”“一般早上九点到晚上八点，周末会晚半小时关门。”苏晚笑着回应。“好，我下次有空再来。”他走进雨幕，心里默默记下营业时间。第二天，他特意在九点准时到店，归还雨伞：“我来还伞，再点一杯曼特宁。”`,
    image: '/images/scene_ask_business_hours.png',
    imageText: '询问营业时间后再来',
    choices: [
      { text: '待一下午，顺便投简历', next: 'scene_7' },
      { text: '坐一小时，聊聊咖啡', next: 'scene_7_alt' }
    ],
    audio: 'umbrella_close',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene6alt',
    voiceText: '记下营业时间，是下意识的牵挂，林舟已经悄悄被这家小店和女孩吸引。'
  },
  // 场景6_alt2：提出买伞钱
  scene_6_alt2: {
    id: 'scene_6_alt2',
    text: `林舟接过雨伞，有些不好意思：“这伞多少钱？我转给你吧。”苏晚摆摆手：“不用不用，就是一把普通的伞，下次来还我就行，就当是欢迎你常来。”她的语气真诚，没有半分客套。林舟只好作罢：“那我明天来还伞，再点一杯咖啡。”苏晚笑着点头：“好呀，欢迎。”`,
    image: '/images/scene_offer_money.png',
    imageText: '提出买伞被拒',
    choices: [
      { text: '明天准时来还伞、喝咖啡', next: 'scene_6' },
      { text: '明天来的时候，带点小零食', next: 'scene_6_alt3' }
    ],
    audio: 'money_refuse',
    ambient: ['rain', 'cafe_ambient', 'soft_talk'],
    voice: 'voice_scene6alt2',
    voiceText: '真诚的拒绝，让林舟明白这份善意无关金钱，只关乎温暖。'
  },
  // 场景6_alt3：借伞后再点咖啡
  scene_6_alt3: {
    id: 'scene_6_alt3',
    text: `林舟接过雨伞：“谢谢，我再点一杯曼特宁，坐一会儿。”苏晚笑着点头，转身煮咖啡。他回到靠窗位坐下，看着苏晚忙碌的身影，心里格外平静。咖啡端来后，苏晚坐在对面的空位：“你好像心情不太好，是遇到什么事了吗？”林舟愣了愣，没想到她会主动关心。`,
    image: '/images/scene_order_coffee_after_borrow.png',
    imageText: '借伞后再点咖啡',
    choices: [
      { text: '简单提一句失业了', next: 'scene_7a' },
      { text: '委婉回避，说只是累了', next: 'scene_7b' }
    ],
    audio: 'coffee_sip',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene6alt3',
    voiceText: '主动的关心，让林舟有些意外，也让他犹豫是否要袒露自己的困境。'
  },
  // 场景7：点曼特宁待一下午
  scene_7: {
    id: 'scene_7',
    text: `林舟点了曼特宁，坐在靠窗位，一边喝咖啡一边刷招聘软件。投了十几份简历后，他放下手机，看着苏晚忙碌的身影：磨豆、煮咖啡、接待客人，动作熟练温柔。他悄悄起身，帮苏晚整理散落的明信片，将歪掉的相框摆正。苏晚回头看到，笑着说了声“谢谢”。`,
    image: '/images/scene_help_arrange.png',
    imageText: '悄悄帮忙整理',
    choices: [
      { text: '继续留下，帮着擦吧台', next: 'scene_8' },
      { text: '坐回位置，等苏晚忙完聊天', next: 'scene_8_alt' }
    ],
    audio: 'postcard_arrange',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene7',
    voiceText: '默默的付出，是下意识的靠近，林舟已经悄悄把这里当成了可以放松的地方。'
  },
  // 场景7_alt：点新推荐咖啡
  scene_7_alt: {
    id: 'scene_7_alt',
    text: `林舟听从苏晚推荐，点了一杯桂花拿铁。清甜的桂花香气混合着咖啡香，口感温润。“很好喝，谢谢你推荐。”他笑着说。苏晚回应：“喜欢就好，这是季节限定的。”两人聊起咖啡的口味，又说到老唱片，苏晚说留声机是爷爷传下来的，里面都是爷爷喜欢的歌。`,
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
    text: `林舟犹豫了一下，还是坦白：“我失业了，最近一直在找工作，有点迷茫。”苏晚眼神里闪过一丝心疼，没有多问细节，只是说：“慢慢来，总会找到合适的。这家店也不是一开始就顺利的，坚持下来就好了。”她的话简单却治愈，让林舟心里暖了暖。`,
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
    text: `林舟委婉回避：“没什么，就是最近找工作有点累。”苏晚没有追问，笑着转移话题：“累了就多休息，喝杯热咖啡放松一下。”她起身回到吧台，给林舟端来一块曲奇：“免费赠送的，补充点能量。”林舟接过道谢，心里泛起一丝暖意，觉得她格外体贴。`,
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
    text: `林舟拿起抹布，悄悄擦起吧台边缘的水渍。苏晚看到后，连忙说：“不用麻烦你，我自己来就好。”“没关系，我闲着也是闲着。”他笑着回应，动作认真细致。苏晚没有再推辞，一边煮咖啡一边和他聊天，问他以前是做什么工作的，林舟简单说了自己的职场经历。`,
    image: '/images/scene_clean_bar.png',
    imageText: '帮忙擦拭吧台',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'table_wipe',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8',
    voiceText: '默契在琐碎的帮忙中滋生，林舟已经习惯了每天来“拾光”的时光。'
  },
  // 场景8_alt：等苏晚忙完聊天
  scene_8_alt: {
    id: 'scene_8_alt',
    text: `林舟坐回位置，等苏晚忙完客人。空闲时，苏晚端着一杯温水过来：“刚忙完，现在人少了。”两人聊起各地的明信片，苏晚说每张都是她旅行时收集的，有的来自大理，有的来自厦门。林舟听得认真，偶尔分享自己以前出差的经历。`,
    image: '/images/scene_chat_after_busy.png',
    imageText: '忙完后聊天',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'soft_talk',
    ambient: ['cafe_ambient', 'vinyl_music', 'distant_talk'],
    voice: 'voice_scene8alt',
    voiceText: '轻松的聊天，让两人越来越投缘，林舟越来越依赖这份温暖的陪伴。'
  },
  // 场景8a：问苏晚开店的故事
  scene_8a: {
    id: 'scene_8a',
    text: `“你为什么放弃大城市的工作，回来开咖啡馆呀？”林舟好奇问道。苏晚笑着说：“我学的是视觉设计，以前在设计院上班太累了，还是想有个自己的小天地，能留住温暖的时光。”她说起开店的不易，从选址到装修，全是自己一手打理，眼里却闪着光。`,
    image: '/images/scene_ask_shop_story.png',
    imageText: '询问苏晚开店的故事',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'story_tell',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8a',
    voiceText: '了解了苏晚的坚持与梦想，林舟对她更添好感，也更想留在她身边。'
  },
  // 场景8b：分享加班经历
  scene_8b: {
    id: 'scene_8b',
    text: `林舟分享以前加班的经历：“以前为了项目，经常通宵，桌上的咖啡渍换了又换，键盘都被磨亮了。”苏晚安静倾听，偶尔点头：“职场确实不容易，累了就来我这里放松一下，我这里永远有热咖啡。”她的话像定心丸，让林舟心里格外踏实。`,
    image: '/images/scene_share_overtime.png',
    imageText: '分享以前的加班经历',
    choices: [
      { text: '之后每天都来店里待着', next: 'scene_9' },
      { text: '隔天来一次，顺便还能散心', next: 'scene_9_alt' }
    ],
    audio: 'story_tell',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene8b',
    voiceText: '分享过往的经历，让两人的心贴得更近，“拾光”成了林舟的避风港。'
  },
  // 场景9：每天都来店里
  scene_9: {
    id: 'scene_9',
    text: `之后的几天，林舟每天九点准时到“拾光”。苏晚会笑着指靠窗的位置：“给你留着呢。”他有时投完简历过来放松，有时在店里修改简历。苏晚会习惯性送一块曲奇，或泡一杯新品让他试喝：“帮我提提意见。”林舟也会悄悄帮忙整理物料、引导客人，两人互动越来越自然。`,
    image: '/images/scene_daily_visit.png',
    imageText: '每天都来店里报到',
    choices: [
      { text: '第五天遇到客流高峰，主动帮忙', next: 'scene_10' },
      { text: '第五天遇到客流高峰，观望后帮忙', next: 'scene_10_alt' }
    ],
    audio: 'daily_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene9',
    voiceText: '日复一日的陪伴，让两人默契渐深，当小店陷入忙碌，林舟自然想为苏晚分担。'
  },
  // 场景9_alt：隔天来店里
  scene_9_alt: {
    id: 'scene_9_alt',
    text: `林舟隔天来一次“拾光”，每次来都会和苏晚聊上一阵。他会分享面试的经历，苏晚会耐心倾听，给出鼓励。这天他来店里时，正好遇到客流高峰，吧台前排起长队，苏晚一个人忙得不可开交，额角渗着汗珠。`,
    image: '/images/scene_peak_hour_visit.png',
    imageText: '隔天来遇到客流高峰',
    choices: [
      { text: '立刻上前，主动帮忙', next: 'scene_10' },
      { text: '等苏晚招呼后，再帮忙', next: 'scene_10_alt' }
    ],
    audio: 'cafe_busy',
    ambient: ['crowd_talk', 'coffee_machine', 'vinyl_music'],
    voice: 'voice_scene9alt',
    voiceText: '恰逢小店忙碌，看着苏晚独自硬撑，林舟再也坐不住，想为这份温暖做点什么。'
  },
  // 场景10：主动帮忙应对高峰
  scene_10: {
    id: 'scene_10',
    text: `林舟立刻站起身，快步走到吧台后：“我帮你吧。”苏晚眼里闪过惊喜：“太谢谢你了！”他以前帮行政部筹备过活动，摆盘、递餐都熟练。手脚麻利地把曲奇装盘，端到客人桌上，温和回应问询。有客人问咖啡口味，他答不上来，苏晚会在间隙轻声补充。`,
    image: '/images/scene_help_busy.png',
    imageText: '默契配合应对高峰',
    choices: [
      { text: '忙完后，主动收拾残局', next: 'scene_11' },
      { text: '忙完后，和苏晚一起休息聊天', next: 'scene_11_alt' }
    ],
    audio: 'busy_soft',
    ambient: ['crowd_talk', 'coffee_machine', 'footstep'],
    voice: 'voice_scene10',
    voiceText: '一场忙碌的协作，让两人默契更进一步，也让苏晚鼓起了挽留林舟的勇气。'
  },
  // 场景10_alt：观望后帮忙
  scene_10_alt: {
    id: 'scene_10_alt',
    text: `林舟在位置上观望了几分钟，看着苏晚忙得鬓边碎发都浸湿了，还是站起身走过去：“需要帮忙吗？我可以帮忙装盘、递餐。”苏晚如释重负：“太好了，那麻烦你帮我把曲奇装一下盘。”林舟点头，认真地帮忙，动作虽然生疏但格外仔细，慢慢跟上苏晚的节奏。`,
    image: '/images/scene_help_after_hesitate.png',
    imageText: '观望后主动帮忙',
    choices: [
      { text: '忙完后，主动收拾残局', next: 'scene_11' },
      { text: '忙完后，和苏晚一起休息聊天', next: 'scene_11_alt' }
    ],
    audio: 'busy_soft',
    ambient: ['crowd_talk', 'coffee_machine', 'footstep'],
    voice: 'voice_scene10alt',
    voiceText: '犹豫后的主动，更显真诚，这场忙碌让两人的关系更加亲近。'
  },
  // 场景11：忙完收拾残局
  scene_11: {
    id: 'scene_11',
    text: `忙到晚上八点，最后一批客人散去。林舟主动拿起抹布，擦拭桌面污渍，收拾散落的杯碟，清洗吧台。苏晚坐在角落休息，看着他认真的背影，眼底满是感激。等林舟收拾完，苏晚递来一瓶冰可乐：“今天真是太谢谢你了，没有你我肯定要忙到半夜。”`,
    image: '/images/scene_clean_after_busy.png',
    imageText: '忙完后收拾残局',
    choices: [
      { text: '接过可乐，笑着说举手之劳', next: 'scene_12' },
      { text: '接过可乐，顺便问能否长期帮忙', next: 'scene_12_alt' }
    ],
    audio: 'can_open',
    ambient: ['cafe_quiet', 'vinyl_music', 'dish_wash'],
    voice: 'voice_scene11',
    voiceText: '默默的付出，让苏晚更加确定心意，她终于要开口邀请林舟留下。'
  },
  // 场景11_alt：忙完后聊天
  scene_11_alt: {
    id: 'scene_11_alt',
    text: `忙到晚上八点，客人终于散去。两人坐在窗边休息，苏晚递来冰可乐：“今天多亏你了，不然我真的应付不来。”林舟接过可乐：“不客气，我也没帮什么大忙。”两人聊起刚才忙碌的趣事，又说到平时的经营，苏晚说自己偶尔会忙不过来，一直想找个帮手。`,
    image: '/images/scene_chat_after_peak.png',
    imageText: '忙完后聊天',
    choices: [
      { text: '听苏晚说缺帮手，主动提出留下', next: 'scene_12_alt' },
      { text: '等待苏晚是否会正式邀请', next: 'scene_12' }
    ],
    audio: 'can_open',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene11alt',
    voiceText: '聊天中透露的需求，让气氛变得微妙，林舟也在期待苏晚的邀请。'
  },
  // 场景12：苏晚邀请林舟留下
  scene_12: {
    id: 'scene_12',
    text: `林舟笑着说“举手之劳”，苏晚看着他，鼓起勇气开口：“林舟，我这里正好缺一个帮手，负责前场接待、整理和简单饮品制作。薪资不如你以前，但包两餐，工作时间稳定，还能教你做咖啡。你暂时没找到合适的工作，要不要先来过渡？”`,
    image: '/images/scene_offer_job.png',
    imageText: '苏晚邀请林舟留下工作',
    choices: [
      { text: '点头答应，决定留下', next: 'scene_13' },
      { text: '犹豫拒绝，想继续找本职工作', next: 'scene_25' }
    ],
    audio: 'offer_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene12',
    voiceText: '一份突如其来的邀约，一份藏在眼底的期待，林舟站在了选择的十字路口。'
  },
  // 场景12_alt：林舟主动提出留下
  scene_12_alt: {
    id: 'scene_12_alt',
    text: `林舟听苏晚说缺帮手，主动开口：“如果你不嫌弃，我可以来帮你。我暂时没找到合适的工作，也想多学点东西。”苏晚眼睛瞬间亮了起来，满是惊喜：“真的吗？太好了！薪资虽然不高，但我会包两餐，还会教你做咖啡，从基础的磨豆开始。”`,
    image: '/images/scene_offer_help.png',
    imageText: '林舟主动提出留下',
    choices: [
      { text: '确定留下，第二天开始上班', next: 'scene_13' },
      { text: '先试用几天，再正式决定', next: 'scene_13_alt' }
    ],
    audio: 'joyful_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_laugh'],
    voice: 'voice_scene12alt',
    voiceText: '主动的提议，让两人的心意不谋而合，温暖的共事时光即将开启。'
  },
  // 分支一：选择留下
  scene_13: {
    id: 'scene_13',
    text: `林舟点头答应：“好，我留下来。”苏晚脸上的疲惫一扫而空，满是雀跃：“太好了！明天就开始，我一点点教你做咖啡。”正式入职后，林舟每天早到十分钟，开门通风、擦拭桌椅、归置明信片。苏晚赶来时，会递上温热的早餐：“路过巷口买的，还热着。”`,
    image: '/images/scene_decide_stay.png',
    imageText: '决定留下，开启共事时光',
    choices: [
      { text: '认真学做咖啡，默契搭档', next: 'scene_14' },
      { text: '工作中，与苏晚产生观念分歧', next: 'scene_17' }
    ],
    audio: 'joyful_music_short',
    ambient: ['morning_quiet', 'cafe_prepare', 'bird_chirp'],
    voice: 'voice_scene13',
    voiceText: '一句“我留下”，让两颗心靠得更近，朝夕相伴的日子里，有温柔也可能有碰撞。'
  },
  // 场景13_alt：先试用几天
  scene_13_alt: {
    id: 'scene_13_alt',
    text: `林舟说：“我先试用几天，你看看合适不合适。”苏晚笑着点头：“好呀，我们互相适应一下。”试用期间，林舟学得很认真，苏晚教得也耐心。他每天帮忙接待客人、整理店面，偶尔尝试做简单的咖啡。几天下来，两人配合越来越默契，客人都以为他们认识很久了。`,
    image: '/images/scene_try_work.png',
    imageText: '试用期间的默契',
    choices: [
      { text: '试用满意，正式留下', next: 'scene_14' },
      { text: '试用中发现分歧，犹豫是否留下', next: 'scene_17' }
    ],
    audio: 'adapt_ambient',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene13alt',
    voiceText: '试用的日子里，默契在磨合中滋生，林舟是否会正式留下，开启这段温暖的旅程？'
  },
  // 子分支一：默契搭档，感情升温
  scene_14: {
    id: 'scene_14',
    text: `苏晚教得细心，林舟学得认真。午后客人不多时，就是学咖啡的专属时间。苏晚会示范磨豆粗细、水温控制，再让林舟尝试。他出错时，苏晚会握着他的手调整握壶角度：“手腕稳一点，水流慢些。”闲暇时，两人一起整理明信片，苏晚讲每张卡片的来历。`,
    image: '/images/scene_tacit_partner.png',
    imageText: '默契搭档，感情升温',
    choices: [
      { text: '苏晚生日，准备礼物坦诚心意', next: 'scene_15' },
      { text: '苏晚生日，准备礼物藏起情愫', next: 'scene_16' }
    ],
    audio: 'warm_ambient',
    ambient: ['cafe_quiet', 'vinyl_music', 'coffee_pour'],
    voice: 'voice_scene14',
    voiceText: '默契在朝夕相处中滋生，感情在温柔陪伴中升温，苏晚的生日成了重要契机。'
  },
  // 场景15：坦诚心意，确定关系
  scene_15: {
    id: 'scene_15',
    text: `苏晚生日那天，林舟拿出准备好的米白色钢笔和亲手烤的曲奇：“生日快乐。”苏晚感动得眼眶发红：“太谢谢你了，我很喜欢。”林舟深吸一口气：“苏晚，和你在一起的日子我很开心，我喜欢你，想和你一起守着这家小店。”苏晚愣了愣，脸颊泛红，轻轻点头：“我也是。”`,
    image: '/images/scene_confess_love.png',
    imageText: '坦诚心意，确定恋爱关系',
    choices: [
      { text: '甜蜜相处，共同经营小店', next: 'scene_18' },
      { text: '相处中偶尔产生小摩擦', next: 'scene_19' }
    ],
    audio: 'love_confess_soft',
    ambient: ['cafe_romantic', 'vinyl_music', 'breath_soft'],
    voice: 'voice_scene15',
    voiceText: '坦诚的心意，让感情开花结果，甜蜜的日常里，既有温柔也可能有小考验。'
  },
  // 场景16：藏起情愫，默契陪伴
  scene_16: {
    id: 'scene_16',
    text: `苏晚生日那天，林舟递上钢笔和曲奇：“生日快乐，练了好几次才烤好曲奇。”苏晚笑着品尝：“很好吃，以后你负责烤曲奇，我负责做咖啡。”林舟把告白的话咽了回去，怕失败连朋友都做不成。之后两人依旧默契，林舟烤曲奇会减少糖分，苏晚会留最新的曼特宁给他，感情在陪伴中沉淀。`,
    image: '/images/scene_hide_feelings.png',
    imageText: '藏起情愫，默契陪伴',
    choices: [
      { text: '继续默契相处，等待告白契机', next: 'scene_18' },
      { text: '相处中偶尔产生小摩擦', next: 'scene_19' }
    ],
    audio: 'warm_quiet_music',
    ambient: ['cafe_quiet', 'vinyl_music', 'cookie_crunch'],
    voice: 'voice_scene16',
    voiceText: '未说出口的情愫，藏在默契细节里，他们像最亲密的朋友，等待着合适的时机。'
  },
  // 子分支二：观念分歧，产生隔阂
  scene_17: {
    id: 'scene_17',
    text: `相处日久，两人观念分歧逐渐暴露。苏晚坚持手工做咖啡，拒绝预调糖浆：“‘拾光’的意义是用心，预调的没有温度。”林舟却觉得：“高峰时用预调能加快速度，多接待客人。”老周频繁赊账，苏晚觉得没关系，林舟却认为影响账目周转，两人为此争执。`,
    image: '/images/scene_idea_conflict.png',
    imageText: '经营观念产生分歧',
    choices: [
      { text: '主动妥协，换位思考化解隔阂', next: 'scene_18' },
      { text: '坚持己见，让隔阂逐渐加深', next: 'scene_20' }
    ],
    audio: 'tense_music_short',
    ambient: ['cafe_tense', 'vinyl_music', 'silence_heavy'],
    voice: 'voice_scene17',
    voiceText: '情怀与现实的碰撞，让两人产生隔阂，是包容化解还是坚持己见？'
  },
  // 场景18：甜蜜/默契经营，迎接挑战
  scene_18: {
    id: 'scene_18',
    text: `不管是甜蜜相恋还是默契陪伴，两人都用心经营着“拾光”。林舟发挥职场经验，帮苏晚优化账目、设计宣传文案，小店生意越来越好。老顾客们都喜欢这对搭档，张阿姨常来送自家做的点心，老周也会帮忙招呼客人。平静的日子过了一个月，房东突然上门，递来租金调整通知。`,
    image: '/images/scene_rent_notice.png',
    imageText: '收到租金调整通知',
    choices: [
      { text: '租金涨近一倍，一起凑钱共担', next: 'scene_21' },
      { text: '觉得压力太大，劝苏晚转让', next: 'scene_23' }
    ],
    audio: 'crisis_music_short',
    ambient: ['cafe_tense', 'paper_rustle', 'breath_heavy'],
    voice: 'voice_scene18',
    voiceText: '突如其来的租金危机，像一块巨石压在两人心头，是并肩作战还是向现实妥协？'
  },
  // 场景19：相处中的小摩擦
  scene_19: {
    id: 'scene_19',
    text: `一次，林舟想增加外卖服务吸引顾客，苏晚不同意：“外卖会让咖啡失去温度，辜负‘拾光’的意义。”两人争论几句，陷入冷战。半天后，林舟先妥协：“对不起，我太想盈利了，忽略了你的心意。”苏晚也道歉：“我也没考虑经营压力。”和解后，两人更懂换位思考，感情愈发稳固。`,
    image: '/images/scene_love_friction.png',
    imageText: '相处中的小摩擦与和解',
    choices: [
      { text: '和解后继续用心经营', next: 'scene_18' },
      { text: '摩擦后仍有小分歧，慢慢磨合', next: 'scene_20' }
    ],
    audio: 'argument_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene19',
    voiceText: '感情里没有完美契合，只有互相包容，小摩擦让他们的关系更坚韧。'
  },
  // 场景20：隔阂加深，冷战持续
  scene_20: {
    id: 'scene_20',
    text: `两人不肯妥协，冷战越来越久。林舟觉得苏晚不懂现实残酷，房租物料上涨，慢节奏迟早被淘汰；苏晚觉得林舟不懂情怀珍贵，失去初心的小店没有意义。店里氛围冰冷，早上不再一起吃早餐，晚上关店后各自沉默收拾，曾经的默契消失殆尽。`,
    image: '/images/scene_conflict_deep.png',
    imageText: '坚持己见，隔阂加深',
    choices: [
      { text: '租金危机出现，尝试共同面对', next: 'scene_21' },
      { text: '租金危机出现，矛盾彻底爆发', next: 'scene_23' }
    ],
    audio: 'cold_ambient',
    ambient: ['cafe_silent', 'vinyl_music', 'clock_tick'],
    voice: 'voice_scene20',
    voiceText: '冰冷的氛围笼罩着小店，即将到来的租金危机，将成为考验他们的终极难题。'
  },
  // 危机分支：一起凑钱共担
  scene_21: {
    id: 'scene_21',
    text: `房东要求租金涨近一倍，限期一周缴清。苏晚红着眼眶说：“我积蓄不够，凑不齐就要转让小店了。”林舟握紧她的手：“别慌，我们一起想办法。我有积蓄，剩下的找朋友借，实在不行就申请小额贷款。”苏晚看着他坚定的眼神，心里有了底气。`,
    image: '/images/scene_raise_money.png',
    imageText: '共同凑钱，共渡难关',
    choices: [
      { text: '林舟主动找朋友借钱', next: 'scene_22' },
      { text: '苏晚推出充值优惠，老客支持', next: 'scene_22_alt' }
    ],
    audio: 'struggle_music_short',
    ambient: ['rain_heavy', 'cafe_tense', 'heartbeat'],
    voice: 'voice_scene21',
    voiceText: '共患难的决心，给了彼此勇气，他们分头行动，为保住“拾光”拼尽全力。'
  },
  // 场景22：林舟找朋友借钱
  scene_22: {
    id: 'scene_22',
    text: `林舟放下面子联系朋友借钱，有的慷慨相助，有的委婉拒绝，甚至有人劝他放弃：“不值得为一家小咖啡馆付出这么多。”但他从未动摇，每天晚上都和苏晚分享借钱进展：“今天借到五千，又近了一步。”苏晚心疼他受委屈，给他煮热牛奶：“实在不行，我们再想别的办法。”`,
    image: '/images/scene_borrow_money.png',
    imageText: '林舟找朋友借钱',
    choices: [
      { text: '结合苏晚的充值活动，凑齐租金', next: 'scene_24' },
      { text: '借钱不够，申请小额贷款补齐', next: 'scene_24_alt' }
    ],
    audio: 'phone_ring',
    ambient: ['cafe_quiet', 'soft_encourage', 'breath_soft'],
    voice: 'voice_scene22',
    voiceText: '放下骄傲的坚持，是对这份感情与小店最深的珍视，每一笔借款都藏着希望。'
  },
  // 场景22_alt：苏晚推出充值优惠
  scene_22_alt: {
    id: 'scene_22_alt',
    text: `苏晚推出充值优惠：充200送50，充500送150。老顾客们纷纷捧场，张阿姨一次性充了两千：“陪着你们渡过难关。”老周结清欠款还多充了几百，熟客们主动帮忙宣传，介绍朋友来消费。苏晚每天都能收到惊喜，把进展告诉林舟：“今天又多了几个新客人！”`,
    image: '/images/scene_top_up_activity.png',
    imageText: '老顾客支持充值活动',
    choices: [
      { text: '结合林舟借的钱，凑齐租金', next: 'scene_24' },
      { text: '充值金额不够，林舟再找朋友借', next: 'scene_24_alt' }
    ],
    audio: 'customer_talk',
    ambient: ['cafe_busy', 'cash_register', 'soft_thank'],
    voice: 'voice_scene22alt',
    voiceText: '温暖的人情味，是“拾光”最珍贵的财富，老顾客们的支持，给了他们坚持的力量。'
  },
  // 场景23：劝苏晚转让小店
  scene_23: {
    id: 'scene_23',
    text: `林舟沉默很久：“苏晚，把店转让吧。就算凑齐这次租金，以后压力也大，没有盈利空间。你设计能力强，找份高薪工作不难，我也能继续找本职工作，没必要困在这里。”苏晚难以置信：“这是我的梦想，是爷爷留的留声机所在的地方，你怎么能让我转让？”`,
    image: '/images/scene_persuade_transfer.png',
    imageText: '劝说苏晚转让小店',
    choices: [
      { text: '苏晚妥协转让，两人渐行渐远', next: 'ending_4' },
      { text: '苏晚坚守初心，独自前行', next: 'ending_5' }
    ],
    audio: 'quarrel_music_short',
    ambient: ['cafe_tense', 'vinyl_music', 'argument_loud'],
    voice: 'voice_scene23',
    voiceText: '现实与梦想的激烈碰撞，让两人的感情走到十字路口，苏晚的选择将决定一切。'
  },
  // 场景24：凑齐租金，保住小店
  scene_24: {
    id: 'scene_24',
    text: `半个月后，林舟借的钱加上苏晚充值活动的收入，终于凑齐了租金！两人拿着钱去交房租，房东收下后，他们松了一口气，相视而笑。回到咖啡馆，他们煮了一壶咖啡，庆祝难关度过。“太好了，我们保住‘拾光’了！”苏晚眼里闪着泪光，林舟轻轻拥抱她。`,
    image: '/images/scene_rent_paid.png',
    imageText: '凑齐租金，保住小店',
    choices: [
      { text: '收到高薪面试邀请，放弃面试', next: 'scene_24a' },
      { text: '收到高薪面试邀请，选择去面试', next: 'scene_24b' }
    ],
    audio: 'celebrate_soft',
    ambient: ['cafe_romantic', 'vinyl_music', 'cheer_soft'],
    voice: 'voice_scene24',
    voiceText: '共患难的日子让感情坚不可摧，小店保住了，可命运又给林舟出了一道难题。'
  },
  // 场景24_alt：贷款/借钱补齐租金
  scene_24_alt: {
    id: 'scene_24_alt',
    text: `林舟申请了小额贷款，或者又找几个朋友借了钱，终于补齐了租金差额。交完房租后，两人回到咖啡馆，虽然未来要偿还贷款/欠款，但至少保住了“拾光”。“以后我们一起努力，慢慢还。”林舟看着苏晚说，苏晚用力点头：“嗯，我们一起加油。”`,
    image: '/images/scene_loan_to_pay.png',
    imageText: '贷款/借钱补齐租金',
    choices: [
      { text: '收到高薪面试邀请，放弃面试', next: 'scene_24a' },
      { text: '收到高薪面试邀请，选择去面试', next: 'scene_24b' }
    ],
    audio: 'relief_soft',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene24alt',
    voiceText: '虽然背负了压力，但保住了小店与感情，新的考验却在不经意间到来。'
  },
  // 第三个选择：放弃面试
  scene_24a: {
    id: 'scene_24a',
    text: `凑齐租金后半个月，林舟收到知名企业的面试邀请，职位对口，薪资比以前还好。他拿着通知犹豫：一边是梦寐以求的高薪，能改善生活；一边是携手共患难的苏晚，是满是回忆的“拾光”。看着苏晚忙碌的身影，想起一起凑钱的艰难，他做出了决定。`,
    image: '/images/scene_job_offer.png',
    imageText: '收到高薪面试邀请',
    choices: [
      { text: '坦诚心意后放弃，坚守小店', next: 'ending_1' },
      { text: '未告白，放弃面试留在身边', next: 'ending_2' }
    ],
    audio: 'decision_music',
    ambient: ['cafe_ambient', 'phone_vibrate', 'silence_thought'],
    voice: 'voice_scene24a',
    voiceText: '一边是曾经的梦想，一边是现在的挚爱，林舟最终选择了温暖的生活。'
  },
  // 第三个选择：去面试
  scene_24b: {
    id: 'scene_24b',
    text: `林舟收到知名企业的面试邀请，薪资待遇优厚。想起之前的经营分歧与压力，他决定去试试：“这是我努力很久的机会，不想留下遗憾。”苏晚眼底光芒暗了一瞬，却还是温柔点头：“好，我支持你，祝你面试顺利。”面试很顺利，他成功拿到offer，入职后每天加班，职场压力再次笼罩他。`,
    image: '/images/scene_accept_interview.png',
    imageText: '选择去面试，开启新职场',
    choices: [
      { text: '工作忙碌，与苏晚渐渐疏远', next: 'ending_3' },
      { text: '试图平衡工作与感情，力不从心', next: 'ending_3_alt' }
    ],
    audio: 'career_music',
    ambient: ['office_ambient', 'keyboard_quick', 'meeting_talk'],
    voice: 'voice_scene24b',
    voiceText: '选择了曾经的职场梦想，却渐渐远离了温暖的港湾，现实与理想之间总有距离。'
  },
  // 分支二：选择离开
  scene_25: {
    id: 'scene_25',
    text: `林舟沉默很久，语气带着挣扎：“苏晚，对不起，我不能留下来。我还是想试试职场的机会，不想困在小店里。”苏晚脸上的期待褪去，却依旧温柔：“没关系，我理解。”她递来纸袋子，里面有曲奇和雨伞：“曲奇路上吃，伞拿着，欢迎你随时回来。”`,
    image: '/images/scene_decide_leave.png',
    imageText: '决定离开，不舍告别',
    choices: [
      { text: '面试碰壁后，主动回归', next: 'scene_26' },
      { text: '强迫自己放下，刻意疏离', next: 'scene_28' }
    ],
    audio: 'sad_music_short',
    ambient: ['night_quiet', 'footstep', 'wind'],
    voice: 'voice_scene25',
    voiceText: '一句“对不起”，让他选择了曾经的追求，却辜负了眼前的温暖。'
  },
  // 子分支一：主动回归
  scene_26: {
    id: 'scene_26',
    text: `林舟离开后，投出的简历依旧石沉大海，面试也屡屡碰壁。他每天都想起“拾光”，想起苏晚的笑容与咖啡香，尤其是失意时，更想回到那个温暖的小天地。半个月后，他收到中小型设计公司的面试邀约，职位对口，薪资虽不高，但有机会。`,
    image: '/images/scene_interview_invite.png',
    imageText: '面试前的挣扎',
    choices: [
      { text: '面试前，回“拾光”看看', next: 'scene_27' },
      { text: '面试前，专注准备，不回头', next: 'scene_27_alt' }
    ],
    audio: 'hope_music_short',
    ambient: ['library_ambient', 'paper_turn', 'breath_soft'],
    voice: 'voice_scene26',
    voiceText: '兜兜转转，林舟还是放不下那份温暖，面试前的回头，是否会改变他的选择？'
  },
  // 场景27：面试前回“拾光”
  scene_27: {
    id: 'scene_27',
    text: `林舟拿着雨伞，鼓起勇气走进“拾光”。苏晚看到他，眼里闪过惊喜：“你来了。”两人聊了很久，林舟说起面试的焦虑，苏晚安静倾听，递上温热的咖啡：“慢慢来，总会好起来的。”熟悉的氛围与温柔，让他紧绷的神经放松，忽然明白自己真正想要的是什么。`,
    image: '/images/scene_return_cafe.png',
    imageText: '面试前主动回归',
    choices: [
      { text: '面试成功后，放弃工作回小店', next: 'ending_6' },
      { text: '面试成功后，尝试平衡工作与感情', next: 'scene_27a' }
    ],
    audio: 'hope_music',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27',
    voiceText: '回到暖光里，林舟终于看清自己的心意，面试成功的机会，是否还能让他动摇？'
  },
  // 场景27a：平衡工作与感情
  scene_27a: {
    id: 'scene_27a',
    text: `林舟面试成功，每天下班后都尽量赶到“拾光”帮忙。可工作并不轻松，偶尔加班到深夜，常常来得很晚，坐不了多久就被工作消息催促离开。苏晚虽然理解，却难免失落，两人聊天的时间越来越少。一次，林舟因紧急项目加班，没能赴约，苏晚一直等到关店。`,
    image: '/images/scene_balance_work_love.png',
    imageText: '尝试平衡工作与感情',
    choices: [
      { text: '辞职回归咖啡馆，专注感情', next: 'ending_6' },
      { text: '继续坚持，却渐渐力不从心', next: 'ending_7' }
    ],
    audio: 'balance_music',
    ambient: ['office_ambient', 'cafe_quiet', 'phone_ring'],
    voice: 'voice_scene27a',
    voiceText: '兼顾的日子充满疲惫，距离与忙碌渐渐消磨着感情，林舟必须做出最终抉择'
  },
  // 场景27_alt：面试前专注准备
  scene_27_alt: {
    id: 'scene_27_alt',
    text: `林舟强迫自己专注准备面试，不去想“拾光”和苏晚。他泡在图书馆查资料、练面试题，累到倒头就睡，不敢有丝毫松懈。面试很顺利，他拿到了offer，入职后拼命工作，想靠忙碌麻痹自己。可深夜加班结束后，他总会下意识想起曼特宁的味道和苏晚的笑容。`,
    image: '/images/scene_focus_prepare.png',
    imageText: '专注面试，刻意压抑牵挂',
    choices: [
      { text: '工作稳定后，忍不住回“拾光”', next: 'scene_27b' },
      { text: '彻底断联，强迫自己放下', next: 'scene_28' }
    ],
    audio: 'work_hard',
    ambient: ['office_ambient', 'keyboard_quick', 'silence_lonely'],
    voice: 'voice_scene27alt',
    voiceText: '刻意的压抑，终究藏不住心底的牵挂，林舟是否会再次回头？'
  },
  // 场景27b：工作稳定后回“拾光”
  scene_27b: {
    id: 'scene_27b',
    text: `林舟工作稳定后，忍不住绕路来到“拾光”。推开门，熟悉的咖啡香扑面而来，苏晚正在吧台后忙碌，看到他进来，眼里闪过惊讶，随即露出温和的笑容：“好久不见。”他点了一杯曼特宁，坐在曾经的靠窗位，两人聊起近况，气氛却多了几分生疏。`,
    image: '/images/scene_return_after_work.png',
    imageText: '工作稳定后回归',
    choices: [
      { text: '频繁光顾，尝试重新靠近', next: 'ending_8' },
      { text: '只来一次，之后刻意回避', next: 'ending_9' }
    ],
    audio: 'nostalgia_soft',
    ambient: ['cafe_ambient', 'vinyl_music', 'soft_talk'],
    voice: 'voice_scene27b',
    voiceText: '久别后的重逢，带着些许生疏，林舟是否能重新追回那份错过的温暖？'
  },
  // 子分支二：刻意疏离，强迫放下
  scene_28: {
    id: 'scene_28',
    text: `林舟拿到大型企业offer后，立刻搬到公司附近的公寓，离“拾光”很远。他换了手机号，删掉苏晚的联系方式，每天加班到深夜，用忙碌麻痹自己。可某个深夜，加班结束后，他下意识走进一家原木风咖啡馆，点了一杯曼特宁，却发现味道始终不对——没有“拾光”的香气，也没有那份温暖。`,
    image: '/images/scene_forget_force.png',
    imageText: '刻意疏离，强迫放下',
    choices: [
      { text: '偶然在文创市集遇到苏晚', next: 'scene_29' },
      { text: '刻意避开所有可能相遇的地方', next: 'scene_30' }
    ],
    audio: 'lonely_music_short',
    ambient: ['office_late', 'street_quiet', 'coffee_sip'],
    voice: 'voice_scene28',
    voiceText: '用忙碌掩盖牵挂，用距离隔绝回忆，可有些温暖早已刻在心底。'
  },
  // 场景29：文创市集偶遇苏晚
  scene_29: {
    id: 'scene_29',
    text: `半年后的周末，林舟去市中心文创街区对接项目，一阵熟悉的咖啡香飘来。转过街角，他看到苏晚的原木色摊位，摆着“拾光”LOGO的帆布包和曲奇，她正低头给客人包装，依旧温柔。四目相对的瞬间，两人都愣了愣，苏晚先开口：“好久不见。”`,
    image: '/images/scene_market_reunion.png',
    imageText: '文创市集偶遇',
    choices: [
      { text: '主动道歉，请求重新开始', next: 'ending_8' },
      { text: '礼貌寒暄后，转身离开', next: 'ending_9' }
    ],
    audio: 'reunion_music_short',
    ambient: ['market_ambient', 'street_lamp', 'soft_talk'],
    voice: 'voice_scene29',
    voiceText: '命运的重逢，给了林舟一次弥补的机会，他会抓住吗？'
  },
  // 场景30：刻意避开，终身遗憾
  scene_30: {
    id: 'scene_30',
    text: `林舟刻意避开所有可能遇到苏晚的地方：商场、文创街区、那条通往“拾光”的街道。他升职加薪，买了房子，过上了曾经向往的“成功生活”，身边也有示好的人，却始终无法动心。他的心，早已被“拾光”的暖光填满，再也容不下别人。`,
    image: '/images/scene_avoid_forever.png',
    imageText: '刻意避开，孤独成功',
    choices: [
      { text: '三年后得知苏晚结婚，默默祝福', next: 'ending_9' },
      { text: '偶尔路过“拾光”，远远观望', next: 'ending_9_alt' }
    ],
    audio: 'success_lonely',
    ambient: ['car_engine', 'city_ambient', 'silence_regret'],
    voice: 'voice_scene30',
    voiceText: '得到了世俗的成功，却失去了最珍贵的温暖，遗憾早已注定。'
  },
  // 结局1：圆满结局（坦诚心意+放弃面试）
  ending_1: {
    id: 'ending_1',
    text: `林舟握紧苏晚的手：“我不去面试了。以前我以为职场成功就是全部，可和你一起熬过难关后，我才明白，我想要的是和你守着‘拾光’，过安稳温暖的日子。”苏晚含泪抱住他。后来，他们增加了照片墙、定制咖啡和小书架，小店成了城市里最暖的角落。第二年初冬，林舟用拉花玫瑰搭配戒指求婚：“往后余生，我想和你共度每一个春夏秋冬。”`,
    image: '/images/ending_perfect.png',
    imageText: '圆满结局：相守拾光，余生是你',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'happy_ending_music',
    ambient: ['cafe_romantic', 'vinyl_music', 'applause_soft'],
    voice: 'voice_ending1',
    voiceText: '坦诚心意，坚守温暖，林舟与苏晚在“拾光”收获了爱情与幸福。'
  },
  // 结局2：遗憾圆满结局（藏起情愫+放弃面试）
  ending_2: {
    id: 'ending_2',
    text: `林舟把面试通知放在桌上：“我不去了，我想留在这儿。”苏晚愣住：“为什么？这不是你一直想要的机会吗？”林舟伸手拂去她发间碎发，坦诚心意：“苏晚，我喜欢你很久了，比起高薪，我更想和你守着小店过安稳日子。”苏晚脸颊泛红，主动握住他的手：“我也是。”没有轰轰烈烈的告白，却在平淡中确定了心意。`,
    image: '/images/ending_regret_perfect.png',
    imageText: '遗憾圆满结局：迟来的告白',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'warm_ending_music',
    ambient: ['cafe_quiet', 'vinyl_music', 'soft_laugh'],
    voice: 'voice_ending2',
    voiceText: '藏在心底的情愫终被说出口，放弃高薪，选择陪伴，平淡日子也格外珍贵。'
  },
  // 结局3：遗憾结局（去面试+疏远）
  ending_3: {
    id: 'ending_3',
    text: `林舟入职后每天加班，职场压力让他喘不过气。偶尔下班去“拾光”，也只能坐十几分钟就被工作消息催走。两人聊天只剩客套寒暄，苏晚的眼神里再也没有了当初的光芒。后来，林舟被调去总公司，临走前告别，苏晚递给他一瓶可乐：“照顾好自己。”火车开动时，他看着远去的街角，才明白自己弄丢了最珍贵的温暖。`,
    image: '/images/ending_regret.png',
    imageText: '遗憾结局：错过的温暖',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'sad_ending_music',
    ambient: ['train_move', 'wind', 'silence_regret'],
    voice: 'voice_ending3',
    voiceText: '追逐了曾经的梦想，却弄丢了身边的温暖，有些错过，终身无法弥补。'
  },
  // 结局3_alt：力不从心的遗憾
  ending_3_alt: {
    id: 'ending_3_alt',
    text: `林舟试图平衡工作与感情，却越来越力不从心。一次苏晚生病发烧，他因重要会议无法赶来，等他深夜赶到时，店已关门，只有暖光灯还亮着。他站在门口，满是愧疚与后悔，却再也回不到从前。后来两人渐渐断联，林舟在职场取得成功，心里却始终空着一块，那份温暖成了终身遗憾。`,
    image: '/images/ending_regret_alt.png',
    imageText: '遗憾结局：力不从心',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'regret_music',
    ambient: ['night_quiet', 'rain_light', 'heartbreak_soft'],
    voice: 'voice_ending3alt',
    voiceText: '想要的太多，能抓住的太少，最终两手空空，只留下无尽遗憾。'
  },
  // 结局4：妥协转让，渐行渐远
  ending_4: {
    id: 'ending_4',
    text: `苏晚哭了一整晚，最终妥协转让小店。打包留声机时，她眼泪滴落在机身上：“爷爷，对不起，我没守住它。”小店转让后，两人还清欠款，苏晚去了文创工作室，林舟回到职场。偶尔见面，只剩客套寒暄，那份感情随着“拾光”的转让，悄悄走到了尽头。`,
    image: '/images/ending_transfer.png',
    imageText: '结局：妥协转让，渐行渐远',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'sorrow_ending_music',
    ambient: ['packing_box', 'distant_talk', 'silence_sad'],
    voice: 'voice_ending4',
    voiceText: '向现实妥协，放弃了梦想与爱情，只留下一段藏在街角的回忆。'
  },
  // 结局5：坚守初心，独自前行
  ending_5: {
    id: 'ending_5',
    text: `苏晚擦干眼泪：“我不转让，就算砸锅卖铁也要守住‘拾光’。”林舟沉默后转身离开。苏晚卖掉首饰和相机，向爷爷的老朋友借钱，勉强凑齐租金。她一个人扛起所有，老顾客们主动帮忙，小店生意渐渐好转。半年后，林舟路过街角，看到“拾光”的暖灯依旧明亮，苏晚笑容从容，他知道，她守住了梦想，而他们，终究错过了。`,
    image: '/images/ending_insist.png',
    imageText: '结局：坚守初心，各自安好',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'insist_music',
    ambient: ['cafe_ambient', 'busy_soft', 'wind'],
    voice: 'voice_ending5',
    voiceText: '苏晚守住了梦想，林舟选择了现实，各自安好，却也满是遗憾。'
  },
  // 结局6：主动回归，重拾幸福
  ending_6: {
    id: 'ending_6',
    text: `林舟递交辞职申请，重新回到“拾光”。他帮苏晚优化账目、设计宣传文案，小店生意越来越好。闲暇时，他们一起旅行收集明信片，晚上关店后泡着咖啡聊天。后来，他们在咖啡馆举办小型婚礼，邀请了所有老顾客。暖黄灯光下，两人相视而笑，眼里满是失而复得的幸福。`,
    image: '/images/ending_return_happy.png',
    imageText: '结局：主动回归，重拾幸福',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'return_happy_music',
    ambient: ['cafe_romantic', 'vinyl_music', 'cheer_soft'],
    voice: 'voice_ending6',
    voiceText: '兜兜转转，林舟终于明白心意，主动回归，收获了迟到却圆满的幸福。'
  },
  // 结局7：力不从心，再次错过
  ending_7: {
    id: 'ending_7',
    text: `林舟继续坚持平衡工作与感情，却越来越力不从心。咖啡馆周年活动当天，他因临时加班没能赶来，苏晚一个人忙到深夜。林舟赶到时，活动已结束，店里一片狼藉。苏晚眼里满是失望：“我需要你在身边，可你总有更重要的事。”后来，林舟因工作调动离开，两人在街角告别，没有拥抱，只有一句“再见”，再次错过。`,
    image: '/images/ending_miss_again.png',
    imageText: '结局：力不从心，再次错过',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'miss_again_music',
    ambient: ['cafe_empty', 'night_quiet', 'sigh_soft'],
    voice: 'voice_ending7',
    voiceText: '再次错过，源于无法平衡的选择，温暖终究消散在街角的暖光里。'
  },
  // 结局8：偶然相遇，旧情复燃
  ending_8: {
    id: 'ending_8',
    text: `林舟主动道歉：“当初我不告而别，对不起。我总会想起‘拾光’，想起你，我们还有重新开始的可能吗？”苏晚看着他：“我以为你不会再回来了。如果你还愿意留在‘拾光’，我很欢迎。”林舟递交辞职申请，回到“拾光”。两人慢慢找回曾经的默契，这份失而复得的感情，比初见时更显珍贵。`,
    image: '/images/ending_reunion.png',
    imageText: '结局：偶然相遇，旧情复燃',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'reunion_music',
    ambient: ['market_ambient', 'street_lamp', 'soft_talk'],
    voice: 'voice_ending8',
    voiceText: '命运的重逢，让错过的人再次相遇，遗憾最终变成了圆满。'
  },
  // 结局9：刻意回避，终身遗憾
  ending_9: {
    id: 'ending_9',
    text: `林舟得知苏晚要在“拾光”举办婚礼，没有去，只托朋友送了礼金和那把从未归还的伞。婚礼当天，他开车绕到咖啡馆附近，远远看着门口的喜字和宾客的欢声笑语，心里满是落寞。他得到了世俗的成功，却永远失去了那份能温暖他一生的光，这份遗憾，将伴随他直到永远。`,
    image: '/images/ending_lifelong_regret.png',
    imageText: '结局：刻意回避，终身遗憾',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'lifelong_regret_music',
    ambient: ['mall_ambient', 'wedding_music_distant', 'car_engine'],
    voice: 'voice_ending9',
    voiceText: '刻意的回避，终究变成了终身的遗憾，有些温暖，错过了就再也回不来。'
  },
  // 结局9_alt：远远观望的遗憾
  ending_9_alt: {
    id: 'ending_9_alt',
    text: `林舟偶尔路过“拾光”，会在远处停车观望。看到苏晚和老顾客们谈笑风生，小店依旧温暖，他心里满是复杂的情绪。他没有勇气进去，只是默默看着，然后开车离开。日子一天天过去，他始终单身，心里的那个角落，永远为“拾光”和苏晚留着，却再也无法触及。`,
    image: '/images/ending_watch_from_far.png',
    imageText: '结局：远远观望，终身牵挂',
    choices: [
      { text: '重新开始故事', next: 'start' }
    ],
    audio: 'watch_regret_music',
    ambient: ['car_idle', 'cafe_ambient', 'silence_longing'],
    voice: 'voice_ending9alt',
    voiceText: '远远的观望，深深的牵挂，却没有勇气回头，这份遗憾，成了一生的执念。'
  }
};