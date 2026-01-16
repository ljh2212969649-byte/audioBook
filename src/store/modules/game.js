import { storyData } from '../../data/storyData'
import { storageService } from '../../utils/storage'

const state = () => ({
  currentScreen: 'start', // start, game, settings, credits
  currentSceneId: 'start',
  inventory: ['咖啡馆地图'],
  visitedScenes: ['start'],
  isGameInitialized: false,
  isLoading: false,
  error: null,
  totalScenes: Object.keys(storyData).length
})

const mutations = {
  SET_CURRENT_SCREEN(state, screen) {
    state.currentScreen = screen
  },
  
  SET_CURRENT_SCENE(state, sceneId) {
    state.currentSceneId = sceneId
  },
  
  ADD_TO_INVENTORY(state, item) {
    if (!state.inventory.includes(item)) {
      state.inventory.push(item)
    }
  },
  
  ADD_VISITED_SCENE(state, sceneId) {
    if (!state.visitedScenes.includes(sceneId)) {
      state.visitedScenes.push(sceneId)
    }
  },
  
  SET_INVENTORY(state, inventory) {
    state.inventory = inventory
  },
  
  SET_VISITED_SCENES(state, scenes) {
    state.visitedScenes = scenes
  },
  
  SET_LOADING(state, loading) {
    state.isLoading = loading
  },
  
  SET_ERROR(state, error) {
    state.error = error
  },
  
  SET_GAME_INITIALIZED(state, initialized) {
    state.isGameInitialized = initialized
  }
}

const actions = {
  async initializeGame({ commit, dispatch }) {
    try {
      commit('SET_LOADING', true)
      
      // 音频系统已在main.js中初始化，此处不再重复初始化
      
      // 加载游戏设置
      await dispatch('settings/loadSettings', null, { root: true })
      
      // 检查是否有存档
      const hasSave = storageService.hasGameSave()
      if (hasSave) {
        commit('SET_CURRENT_SCREEN', 'start')
      }
      
      commit('SET_GAME_INITIALIZED', true)
      commit('SET_LOADING', false)
    } catch (error) {
      console.error('游戏初始化失败:', error)
      commit('SET_ERROR', error.message)
      commit('SET_LOADING', false)
    }
  },
  
  startNewGame({ commit, dispatch }) {
    commit('SET_CURRENT_SCENE', 'start')
    commit('SET_INVENTORY', ['咖啡馆地图'])
    commit('SET_VISITED_SCENES', ['start'])
    commit('SET_CURRENT_SCREEN', 'game')
    
    // 加载开始场景
    dispatch('loadScene', 'start')
  },
  
  continueGame({ commit, dispatch }) {
    const saveData = storageService.loadGame()
    if (saveData) {
      commit('SET_CURRENT_SCENE', saveData.currentSceneId)
      commit('SET_INVENTORY', saveData.inventory)
      commit('SET_VISITED_SCENES', saveData.visitedScenes)
      commit('SET_CURRENT_SCREEN', 'game')
      
      dispatch('loadScene', saveData.currentSceneId)
    }
  },
  
  async loadScene({ commit, dispatch, state }, sceneId) {
    try {
      const scene = storyData[sceneId]
      if (!scene) {
        throw new Error(`场景 ${sceneId} 不存在`)
      }
      
      // 更新当前场景
      commit('SET_CURRENT_SCENE', sceneId)
      commit('ADD_VISITED_SCENE', sceneId)
      
      // 播放场景音效
      await dispatch('audio/playSceneAudio', scene, { root: true })
      
      // 自动保存
      if (state.settings && state.settings.gameSettings && state.settings.gameSettings.saveProgress) {
        dispatch('saveGame')
      }
    } catch (error) {
      console.error('加载场景失败:', error)
      commit('SET_ERROR', error.message)
    }
  },
  
  addToInventory({ commit }, item) {
    commit('ADD_TO_INVENTORY', item)
  },
  
  makeChoice({ commit, dispatch, state }, choice) {
    // 添加物品到物品栏
    if (choice.addItem) {
      commit('ADD_TO_INVENTORY', choice.addItem)
    }
    
    // 加载下一场景
    dispatch('loadScene', choice.next)
  },
  
  saveGame({ state }) {
    const gameData = {
      currentSceneId: state.currentSceneId,
      inventory: state.inventory,
      visitedScenes: state.visitedScenes,
      timestamp: Date.now()
    }
    storageService.saveGame(gameData)
  },
  
  restartGame({ commit }) {
    commit('SET_CURRENT_SCENE', 'start')
    commit('SET_INVENTORY', ['咖啡馆地图'])
    commit('SET_VISITED_SCENES', ['start'])
    commit('SET_CURRENT_SCREEN', 'start')
  },
  
  backToMenu({ commit }) {
    commit('SET_CURRENT_SCREEN', 'start')
  },
  
  loadGameFromSave({ commit, dispatch }, saveData) {
    commit('SET_CURRENT_SCENE', saveData.currentSceneId)
    commit('SET_INVENTORY', saveData.inventory)
    commit('SET_VISITED_SCENES', saveData.visitedScenes)
    commit('SET_CURRENT_SCREEN', 'game')
    
    dispatch('loadScene', saveData.currentSceneId)
  },
  
  showMessage({ commit }, message) {
    // 这里可以集成消息提示系统
    console.log('消息:', message)
  },
  
  // 添加loadGameData action
  async loadGameData({ commit, dispatch }) {
    try {
      // 加载游戏数据，这是一个通用的初始化action
      await dispatch('initializeGame')
    } catch (error) {
      console.error('加载游戏数据失败:', error)
      throw error
    }
  },
  
  // 管理员功能：直接跳转到指定场景
  adminJumpToScene({ commit, dispatch }, sceneId) {
    try {
      const scene = storyData[sceneId]
      if (!scene) {
        throw new Error(`场景 ${sceneId} 不存在`)
      }
      
      // 设置场景数据并跳转
      commit('SET_CURRENT_SCENE', sceneId)
      commit('SET_INVENTORY', ['咖啡馆地图']) // 重置物品栏
      commit('SET_VISITED_SCENES', ['start', sceneId]) // 添加访问记录
      commit('SET_CURRENT_SCREEN', 'game')
      
      dispatch('loadScene', sceneId)
      
      return { success: true, message: `成功跳转到场景 ${sceneId}` }
    } catch (error) {
      console.error('管理员跳转失败:', error)
      return { success: false, message: error.message }
    }
  }
}

const getters = {
  currentScene: (state) => storyData[state.currentSceneId],
  
  allScenes: () => storyData,
  
  isSceneVisited: (state) => (sceneId) => state.visitedScenes.includes(sceneId),
  
  progress: (state, getters) => {
    const visitedCount = state.visitedScenes.length
    const allScenes = getters.allScenes
    const totalScenes = allScenes ? Object.keys(allScenes).length : 44
    return {
      visited: visitedCount,
      total: totalScenes,
      percentage: Math.round((visitedCount / totalScenes) * 100)
    }
  },
  
  isFinalScene: (state, getters, rootState, rootGetters) => {
    // 获取当前场景数据
    const currentSceneData = getters.currentScene
    return currentSceneData && currentSceneData.isEnding === true
  },
  
  hasGameSave: () => storageService.hasGameSave()
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}