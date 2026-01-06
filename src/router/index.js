import { createRouter, createWebHashHistory } from 'vue-router'
import store from '../store'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/components/Game/GameStart.vue'),
    meta: {
      title: '街角的暖光 - 主菜单',
      requiresAudio: true
    }
  },
  {
    path: '/game',
    name: 'Game',
    component: () => import('@/components/Game/GameScene.vue'),
    meta: {
      title: '街角的暖光 - 游戏进行中',
      requiresAudio: true,
      gameMode: true
    }
  },
  {
    path: '/credits',
    name: 'Credits',
    component: () => import('@/components/Game/Credits.vue'),
    meta: {
      title: '街角的暖光 - 制作人员',
      requiresAudio: false
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/components/Game/Settings.vue'),
    meta: {
      title: '街角的暖光 - 游戏设置',
      requiresAudio: false
    }
  },
  // 通配符路由 - 放在最后
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 使用hash模式，便于部署
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    } else {
      return { top: 0 }
    }
  }
})

// 全局路由守卫
router.beforeEach(async (to, from, next) => {
  // 显示加载状态
  document.body.classList.add('page-loading')
  
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  try {
    // 如果需要音频，先初始化音频系统
    if (to.meta.requiresAudio) {
      const audioState = store.state.audio
      if (!audioState.isInitialized) {
        console.log('路由切换时初始化音频系统')
        await store.dispatch('audio/initialize')
      }
    }
    
    // 游戏模式检查和自动跳转
    if (to.name === 'Home' || to.name === 'Game') {
      const gameState = store.state.game
      
      // 如果在主页且游戏已开始，自动跳转到游戏页面
      if (to.name === 'Home' && gameState.currentScreen === 'game' && gameState.currentSceneId) {
        console.log('检测到游戏已开始，自动跳转到游戏页面')
        next('/game')
        return
      }
      
      // 如果在游戏页面但游戏未开始，重定向到主页
      if (to.name === 'Game') {
        if (!gameState.currentSceneId || gameState.currentScreen !== 'game') {
          console.log('没有游戏状态，重定向到主页')
          next('/')
          return
        }
      }
    }
    
    next()
  } catch (error) {
    console.error('路由守卫错误:', error)
    next('/')
  }
})

router.afterEach((to, from) => {
  // 隐藏加载状态
  setTimeout(() => {
    document.body.classList.remove('page-loading')
  }, 300)
  
  // 页面切换时的动画处理
  if (to.name !== from.name) {
    // 可以在这里添加页面切换动画
    console.log(`页面切换: ${from.name} -> ${to.name}`)
  }
})

// 路由错误处理
router.onError((error) => {
  console.error('路由错误:', error)
})

export default router