# 深夜咖啡馆 - Vue.js版本

一个沉浸式的互动故事游戏，采用Vue.js 3重构版本。

## 项目概述

深夜咖啡馆是一个基于Web的单页面互动故事游戏，玩家可以在深夜的咖啡馆中体验不同的故事分支。Vue.js版本保持了原有的游戏体验，同时提升了代码结构和可维护性。

## 核心特性

- 🎮 **沉浸式故事体验** - 多分支故事情节，支持多种结局
- 🎵 **丰富音频系统** - 背景音乐、音效和语音支持
- 💾 **智能存档系统** - 自动保存和手动存档功能
- ⚙️ **灵活游戏设置** - 语音播放、提示显示、进度保存等自定义选项
- 📱 **响应式设计** - 支持桌面端和移动端设备
- 🔊 **音频管理** - 智能音量控制和静音功能
- 🎨 **现代化UI** - 基于CSS变量的响应式设计

## 技术栈

- **前端框架**: Vue.js 3 (Composition API)
- **状态管理**: Vuex 4
- **路由管理**: Vue Router 4
- **构建工具**: Vue CLI 5
- **CSS预处理**: SCSS
- **音频处理**: Web Audio API + HTML5 Audio
- **PWA支持**: Service Worker + Web App Manifest

## 项目结构

```
cafe-vue/
├── public/
│   └── index.html          # HTML模板
├── src/
│   ├── components/
│   │   └── Game/           # 游戏相关组件
│   │       ├── GameScene.vue      # 游戏场景组件
│   │       ├── GameStart.vue      # 游戏开始界面
│   │       └── Settings.vue       # 游戏设置组件
│   ├── store/
│   │   ├── modules/        # Vuex模块
│   │   │   ├── game.js     # 游戏状态管理
│   │   │   ├── audio.js    # 音频状态管理
│   │   │   └── settings.js # 设置状态管理
│   │   └── index.js        # Vuex根store
│   ├── utils/
│   │   ├── audio.js        # 音频管理器
│   │   └── storage.js      # 数据存储服务
│   ├── styles/
│   │   └── globals.scss    # 全局样式
│   ├── router/
│   │   └── index.js        # 路由配置
│   ├── App.vue             # 根组件
│   └── main.js             # 应用入口
├── package.json            # 项目配置
├── vue.config.js           # Vue CLI配置
├── babel.config.js         # Babel配置
└── README.md              # 项目文档
```

## 快速开始

### 安装依赖

```bash
cd cafe-vue
npm install
```

### 开发环境运行

```bash
npm run serve
```

应用将在 http://localhost:8080 启动

### 生产环境构建

```bash
npm run build
```

构建产物将生成在 `dist/` 目录中

### 代码检查

```bash
npm run lint
```

## 核心组件说明

### GameScene.vue
游戏核心场景组件，负责：
- 渲染当前游戏场景
- 处理用户选择和交互
- 管理物品栏和游戏进度
- 集成音频播放功能

### GameStart.vue
游戏开始界面组件，负责：
- 显示游戏标题和介绍
- 提供开始新游戏/继续游戏选项
- 管理存档加载界面
- 游戏设置入口

### Settings.vue
游戏设置组件，负责：
- 音频设置（音量、静音）
- 游戏偏好设置（自动播放语音、显示提示等）
- 存档管理（删除、查看存档信息）

## 状态管理

### game模块
管理游戏的核心状态：
- `currentScene` - 当前场景数据
- `inventory` - 玩家物品栏
- `visitedScenes` - 已访问场景记录
- `gameHistory` - 游戏历史记录

### audio模块
管理音频系统状态：
- `isInitialized` - 音频系统初始化状态
- `isMuted` - 全局静音状态
- `volumes` - 各类音频音量设置
- `currentBackgroundMusic` - 当前背景音乐

### settings模块
管理用户设置：
- `autoPlayVoice` - 自动播放语音
- `showHints` - 显示提示信息
- `saveProgress` - 自动保存进度

## 音频系统

Vue.js版本中的音频系统包含：

- **背景音乐管理** - 支持场景切换时的音乐过渡
- **音效播放** - 按钮点击、场景转换等音效
- **语音播放** - 角色对话语音支持
- **音量控制** - 独立的音量调节和静音功能
- **音频预加载** - 智能预加载音频资源

## 数据存储

### 本地存储
游戏数据通过localStorage持久化：
- 游戏进度和状态
- 用户设置和偏好
- 存档数据
- 音频设置

### 存储格式
```javascript
// 游戏存档
{
  id: 'save_1',
  timestamp: Date.now(),
  sceneId: 'scene_01',
  inventory: ['item1', 'item2'],
  visitedScenes: ['scene_01', 'scene_02'],
  choices: { ... },
  metadata: { ... }
}

// 游戏设置
{
  autoPlayVoice: true,
  showHints: false,
  saveProgress: true,
  audio: {
    master: 0.8,
    music: 0.6,
    sfx: 0.7,
    voice: 0.9,
    muted: false
  }
}
```

## 开发指南

### 添加新场景
1. 在故事数据中添加场景定义
2. 更新游戏状态管理逻辑
3. 确保音频和视觉效果正确

### 自定义音频
1. 将音频文件放置在合适目录
2. 在音频管理器中注册音频资源
3. 在组件中通过Vuex访问音频功能

### 扩展设置项
1. 在settings模块中添加新的状态
2. 更新Settings组件UI
3. 在应用初始化时加载设置

## 性能优化

- **代码分割** - 路由级别的懒加载
- **音频预加载** - 智能音频资源管理
- **CSS优化** - SCSS变量和工具类
- **构建优化** - Vue CLI的生产环境配置
- **PWA支持** - 离线缓存和快速启动

## 浏览器兼容性

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 贡献指南

1. Fork项目仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开Pull Request

## 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目链接: [GitHub Repository]
- 问题反馈: [GitHub Issues]
- 邮箱: developer@example.com

## 更新日志

### v1.0.0 (2024-01-XX)
- 🎉 初始Vue.js版本发布
- ✨ 完整的游戏功能迁移
- 🎵 增强的音频管理系统
- 📱 响应式设计优化
- ⚡ 性能优化和代码重构

---

**注意**: 这是一个游戏项目，包含了完整的互动故事体验。请确保在使用前已经获得了相应的故事内容和音频资源的授权。