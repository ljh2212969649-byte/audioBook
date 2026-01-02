export const storyData = {
  start: {
    id: 'start',
    text: `深夜咖啡馆静静地矗立在街角，温暖的灯光从窗户中透射而出，
    驱散了雨夜的寒意。你站在门前，深深吸了一口气。
    推开门吧，里面可能有你一直在寻找的答案...`,
    image: '/images/生成深夜咖啡馆入口图片.png',
    imageText: '深夜咖啡馆入口',
    choices: [
      { text: '推开门，进入咖啡馆', next: '1' },
      { text: '再观察一会儿', next: '2' }
    ],
    audio: 'door',
    ambient: ['jazz'],
    voice: 'start_voice',
    voiceText: '欢迎来到深夜咖啡馆'
  },

  1: {
    id: 1,
    text: `咖啡馆内的氛围让你感到意外的安心。
    昏黄的灯光，舒缓的爵士乐，还有那淡淡的咖啡香味。
    你注意到角落里坐着一个戴着眼镜的男子，正在专心致志地写着什么。`,
    image: '/images/雨夜窗景.png',
    imageText: '咖啡馆内部',
    choices: [
      { text: '走向柜台', next: '3' },
      { text: '找座位坐下', next: '4' }
    ],
    audio: 'coffee',
    ambient: ['jazz', 'rain']
  },

  2: {
    id: 2,
    text: `透过窗户，你看到咖啡馆里的客人们都在做着各自的事情。
    那个戴眼镜的男子似乎在记录着什么重要的事情。
    你决定不再犹豫，推开了门。`,
    image: '/images/生成深夜咖啡馆入口图片.png',
    imageText: '观察咖啡馆',
    choices: [
      { text: '进入咖啡馆', next: '1' }
    ]
  },

  3: {
    id: 3,
    text: `你走向柜台，年轻的咖啡师微笑着说：
    "欢迎光临！今晚想喝点什么？"
    菜单上写着一些奇怪的名字，看起来不像普通的咖啡。`,
    image: '/images/雨夜窗景.png',
    imageText: '咖啡馆柜台',
    choices: [
      { text: '点一杯普通咖啡', next: '5' },
      { text: '询问特色饮品', next: '6' },
      { text: '询问那个写东西的男子', next: '7' }
    ],
    addItem: '咖啡馆地图'
  },

  4: {
    id: 4,
    text: `你找了一个靠窗的位置坐下。
    从这里可以清楚地看到那个戴眼镜的男子。
    他似乎察觉到了你的目光，抬起头对你点了点头。`,
    image: '/images/雨夜窗景.png',
    imageText: '靠窗座位',
    choices: [
      { text: '走向那个男子', next: '7' },
      { text: '继续观察', next: '8' }
    ]
  },

  5: {
    id: 5,
    text: `"好的，一杯经典咖啡。"
    咖啡师开始为你调制咖啡，但你总觉得他的动作有些奇怪，
    像是在按照某种仪式在进行。`,
    image: '/images/雨夜窗景.png',
    imageText: '调制咖啡',
    choices: [
      { text: '询问咖啡的特别之处', next: '6' },
      { text: '观察周围的环境', next: '9' }
    ]
  },

  6: {
    id: 6,
    text: `咖啡师神秘地笑了笑：
    "我们这里有很多特别的饮品，每一种都有不同的效果。
    比如'回忆拿铁'可以让你看到过去，
    '梦想卡布奇诺'可以预见未来..."`,
    image: '/images/雨夜窗景.png',
    imageText: '特色饮品',
    choices: [
      { text: '点一杯回忆拿铁', next: '10' },
      { text: '点一杯梦想卡布奇诺', next: '11' },
      { text: '觉得太奇怪，改为普通咖啡', next: '5' }
    ]
  },

  7: {
    id: 7,
    text: `你走向那个戴眼镜的男子。
    他抬起头，温和地说："你好，我是这里的常客，也是记录员。
    我在记录每一个来到这里的客人的故事。"`,
    image: '/images/雨夜窗景.png',
    imageText: '与记录员对话',
    choices: [
      { text: '询问记录的目的', next: '12' },
      { text: '询问咖啡馆的秘密', next: '13' },
      { text: '让他为你占卜', next: '14' }
    ]
  },

  8: {
    id: 8,
    text: `你继续观察了十分钟，那个身影没有再出现。
    但咖啡馆的钟突然倒着走了一分钟。`,
    image: '/images/雨夜窗景.png',
    imageText: '奇怪的现象',
    choices: [
      { text: '这太奇怪了，离开', next: '7' },
      { text: '问问有没有人看到', next: '39' }
    ]
  },

  9: {
    id: 9,
    text: `在柜台下找到了一个老式望远镜。
    透过它看对面，你发现那个窗户里似乎堆满了书籍。`,
    image: '/images/雨夜窗景.png',
    imageText: '发现望远镜',
    choices: [
      { text: '去对面查看', next: '7' },
      { text: '用望远镜看其他地方', next: '40' }
    ]
  },

  10: {
    id: 10,
    text: `你点了一杯回忆拿铁。
    咖啡师在一个精致的杯子里倒入咖啡，然后用勺子轻轻搅拌。
    随着搅拌，你看到了杯子中浮现的画面...`,
    image: '/images/雨夜窗景.png',
    imageText: '回忆拿铁',
    choices: [
      { text: '仔细观察画面', next: '15' },
      { text: '询问画面中的内容', next: '16' }
    ],
    voice: 'memory_voice',
    voiceText: '这杯咖啡将带你回到过去的某个重要时刻'
  },

  11: {
    id: 11,
    text: `你点了一杯梦想卡布奇诺。
    咖啡师在咖啡表面挤出了白色的奶泡，看起来像是星座图案。
    "现在，闭上眼睛许个愿，然后喝下去。"`,
    image: '/images/雨夜窗景.png',
    imageText: '梦想卡布奇诺',
    choices: [
      { text: '许愿并喝下咖啡', next: '17' },
      { text: '质疑这个咖啡的效果', next: '18' }
    ]
  },

  12: {
    id: 12,
    text: `记录员推了推眼镜：
    "这个咖啡馆连接着不同的时空和维度。
    我记录下每个客人的选择和故事，
    这样可以帮助其他人找到他们需要的答案。"`,
    image: '/images/雨夜窗景.png',
    imageText: '记录的目的',
    choices: [
      { text: '询问如何帮助他人', next: '19' },
      { text: '询问自己的使命', next: '20' }
    ]
  },

  13: {
    id: 13,
    text: `记录员环顾四周，压低声音说：
    "这个咖啡馆的老板是一个古老的守护者。
    他创造这个地方是为了帮助迷失的灵魂找到方向。
    但是只有真正需要帮助的人才能找到这里。"`,
    image: '/images/雨夜窗景.png',
    imageText: '咖啡馆的秘密',
    choices: [
      { text: '询问如何成为守护者', next: '21' },
      { text: '询问自己的命运', next: '22' }
    ]
  },

  14: {
    id: 14,
    text: `记录员放下笔，专注地看着你：
    "从你的眼神中，我看到了困惑和渴望。
    你在寻找什么重要的东西，对吗？
    让我为你占卜一下..."`,
    image: '../images/雨夜窗景.png',
    imageText: '占卜',
    choices: [
      { text: '接受占卜', next: '23' },
      { text: '拒绝占卜', next: '24' }
    ]
  },

  15: {
    id: 15,
    text: `画面逐渐清晰：你看到一个年轻的女孩坐在图书馆里，
    认真地阅读着一本关于时间旅行的书。
    她的眼中充满了好奇和梦想...`,
    image: '/images/雨夜窗景.png',
    imageText: '过去的画面',
    choices: [
      { text: '继续观看', next: '25' },
      { text: '伸手触碰画面', next: '26' }
    ]
  },

  // ... 更多场景数据
  // 为了简洁，这里只展示部分场景，实际项目中应该包含所有44个场景

  44: {
    id: 44,
    text: `经过一系列的探索和选择，你终于理解了深夜咖啡馆的真正意义。
    这里不仅是一个休息的地方，更是一个连接过去、现在和未来的枢纽。
    你可以选择成为新的守护者，或者带着这份智慧回到原来的世界...`,
    image: '/images/雨夜窗景.png',
    imageText: '最终选择',
    choices: [
      { text: '成为守护者', next: 'ending1' },
      { text: '回到原来世界', next: 'ending2' }
    ],
    isEnding: true,
    audio: 'revelation',
    voice: 'final_voice',
    voiceText: '恭喜你完成了深夜咖啡馆的探索之旅'
  },

  ending1: {
    id: 'ending1',
    text: `你选择成为守护者。
    咖啡馆的老板出现了，他是一个看起来很温和的老人。
    "欢迎加入我们，你将帮助更多迷失的灵魂找到方向。"
    从此，你成为了深夜咖啡馆的新守护者。`,
    image: '/images/雨夜窗景.png',
    imageText: '成为守护者结局',
    isEnding: true,
    audio: 'magic',
    choices: [
      { text: '重新开始游戏', next: 'start' }
    ]
  },

  ending2: {
    id: 'ending2',
    text: `你选择回到原来的世界。
    老板点了点头："带着这份经历回去吧，
    记住，深夜咖啡馆永远为你敞开大门。"
    你推开门，发现自己回到了雨夜的街道上，
    但心中已经有了答案。`,
    image: '/images/雨夜窗景.png',
    imageText: '回到现实结局',
    isEnding: true,
    audio: 'door',
    choices: [
      { text: '重新开始游戏', next: 'start' }
    ]
  }
}