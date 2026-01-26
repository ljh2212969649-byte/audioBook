import { createApp } from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'

// 全局样式
import './styles/globals.scss'

// Ant Design Vue
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

// Vue Audio Manager
import VueAudioManager from './utils/audio'

// Logger
import logger from './utils/logger'

// 性能优化工具
import { MemoryMonitor, cleanupOldLocalStorageData } from './utils/performance'

// 初始化内存监控（仅开发环境）
let memoryMonitor = null
if (process.env.NODE_ENV === 'development') {
  memoryMonitor = new MemoryMonitor(0.8, 30000)
  memoryMonitor.start()
}

// 清理旧的 localStorage 数据（应用启动时）
cleanupOldLocalStorageData()

// 全局错误处理
const errorHandler = (error, instance, info) => {
  logger.error('Vue错误:', error)
  logger.error('组件实例:', instance)
  logger.error('错误信息:', info)
  
  // 发送错误到错误报告服务（可选）
  if (process.env.NODE_ENV === 'production') {
    // 这里可以集成错误报告服务，如Sentry
    logger.error('生产环境错误已记录:', {
      error: error.message,
      stack: error.stack,
      info,
      timestamp: new Date().toISOString()
    })
  }
}

// 创建Vue应用实例
const app = createApp(App)

// 配置全局错误处理
app.config.errorHandler = errorHandler

// 配置开发工具支持
if (process.env.NODE_ENV === 'development') {
  app.config.devtools = true
}

// 配置性能监控
app.config.performance = process.env.NODE_ENV === 'development'

// 全局属性
app.config.globalProperties.$log = (message, data = null) => {
  if (data !== null) {
    logger.log(`[${new Date().toLocaleTimeString()}] ${message}`, data)
  } else {
    logger.log(`[${new Date().toLocaleTimeString()}] ${message}`)
  }
}

app.config.globalProperties.$warn = (message, data = null) => {
  if (data !== null) {
    logger.warn(`[${new Date().toLocaleTimeString()}] ${message}`, data)
  } else {
    logger.warn(`[${new Date().toLocaleTimeString()}] ${message}`)
  }
}

app.config.globalProperties.$error = (message, error = null) => {
  if (error !== null) {
    logger.error(`[${new Date().toLocaleTimeString()}] ${message}`, error)
  } else {
    logger.error(`[${new Date().toLocaleTimeString()}] ${message}`)
  }
}

// 初始化音频管理器
const initAudioManager = async () => {
  try {
    // 直接通过store初始化音频系统，不需要传递参数
    await store.dispatch('audio/initialize')
    
    logger.log('音频管理器初始化成功')
  } catch (error) {
    logger.error('音频管理器初始化失败:', error)
  }
}

// 应用初始化
const initializeApp = async () => {
  try {
    // 显示加载状态
    document.body.classList.add('app-loading')
    
    // 安装Vuex store
    app.use(store)
    
    // 安装Vue Router
    app.use(router)
    
    // 安装Ant Design Vue
    app.use(Antd)
    
    // 初始化音频管理器
    await initAudioManager()
    
    // 加载用户设置并同步到音频
    await store.dispatch('settings/loadSettings')
    
    // 加载游戏数据
    await store.dispatch('game/loadGameData')
    
    // 挂载应用
    app.mount('#app')
    
    // 移除加载状态
    setTimeout(() => {
      document.body.classList.remove('app-loading')
      document.body.classList.add('app-ready')
    }, 100)
    
    logger.log('Vue应用初始化完成')
  } catch (error) {
    logger.error('应用初始化失败:', error)
    
    // 显示错误状态
    const errorDiv = document.createElement('div')
    errorDiv.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(to bottom, #0a0a1a, #1a1a2e);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #e6e6e6;
        font-family: 'Noto Sans SC', sans-serif;
        z-index: 9999;
      ">
        <h1 style="color: #ff6b6b; margin-bottom: 20px;">应用启动失败</h1>
        <p style="margin-bottom: 20px; text-align: center; max-width: 400px;">
          很抱歉，应用启动时遇到了问题。请刷新页面重试，或联系技术支持。
        </p>
        <button onclick="location.reload()" style="
          background: #4cc9f0;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          transition: background 0.3s ease;
        " onmouseover="this.style.background='#2a8bb8'" onmouseout="this.style.background='#4cc9f0'">
          重新加载
        </button>
      </div>
    `
    document.body.appendChild(errorDiv)
  }
}

// 页面可见性变化处理
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // 页面隐藏时暂停音频
    store.dispatch('audio/pauseAll')
  } else {
    // 页面显示时恢复音频
    store.dispatch('audio/resumeAll')
  }
});

// 页面卸载前清理
window.addEventListener('beforeunload', () => {
  // 保存当前游戏状态
  store.dispatch('game/saveGame')
  
  // 保存用户设置
  store.dispatch('settings/saveSettings')
  
  // 清理音频资源
  store.dispatch('audio/cleanup')
})

// 启动应用
initializeApp()

// 开发环境下的全局调试对象
if (process.env.NODE_ENV === 'development') {
  window.__VUE_APP__ = {
    app,
    store,
    audio: app.config.globalProperties.$audio,
    log: (message, data) => app.config.globalProperties.$log(message, data),
    error: (message, error) => app.config.globalProperties.$error(message, error)
  }
  
  logger.log('开发调试对象已挂载到 window.__VUE_APP__')
}

// 导出应用实例供其他模块使用
export { app, store }