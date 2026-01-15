import VueAudioManager from '../../utils/audio'

const state = () => ({
  audioManager: null,
  isInitialized: false,
  isMuted: false,
  volumes: {
    master: 1.0,
    music: 0.7,
    sfx: 0.8,
    voice: 1.0
  }
})

const mutations = {
  SET_AUDIO_MANAGER(state, manager) {
    state.audioManager = manager
  },

  SET_INITIALIZED(state, initialized) {
    state.isInitialized = initialized
  },

  SET_MUTED(state, muted) {
    state.isMuted = muted
  },

  SET_VOLUMES(state, volumes) {
    state.volumes = { ...state.volumes, ...volumes }
  }
}

const actions = {
  async initialize({ commit, dispatch }) {
    try {
      console.log('🔧 开始初始化音频系统...')

      const audioManager = new VueAudioManager()
      console.log('🎵 VueAudioManager实例已创建:', audioManager)

      await audioManager.initialize()
      console.log('✅ VueAudioManager初始化完成')

      commit('SET_AUDIO_MANAGER', audioManager)
      commit('SET_INITIALIZED', true)

      // 音频初始化完成后，从设置模块同步音量
      console.log('🔄 音频初始化完成，从设置模块同步音量...')
      const settings = JSON.parse(localStorage.getItem('cafe_game_settings') || '{}')
      const volumes = {}
      if (settings.masterVolume !== undefined) {
        volumes.master = parseInt(settings.masterVolume) / 100
      }
      if (settings.musicVolume !== undefined) {
        volumes.music = parseInt(settings.musicVolume) / 100
      }
      if (settings.sfxVolume !== undefined) {
        volumes.sfx = parseInt(settings.sfxVolume) / 100
      }
      if (settings.voiceVolume !== undefined) {
        volumes.voice = parseInt(settings.voiceVolume) / 100
      }
      if (Object.keys(volumes).length > 0) {
        await dispatch('setVolumes', volumes)
      }

      // 注册音量变化同步回调 - 关键修复！
      const syncVolumeToSettings = (type, volume) => {
        const settingsMap = {
          'master': 'masterVolume',
          'music': 'musicVolume', // 添加music映射
          'sfx': 'sfxVolume',
          'voice': 'voiceVolume'
        }

        const settingsKey = settingsMap[type]
        if (settingsKey) {
          const settingsValue = Math.round(volume * 100)
          dispatch('settings/updateSetting', {
            key: settingsKey,
            value: settingsValue
          }, { root: true })
          console.log(`🔄 音频变化实时同步到设置: ${settingsKey} = ${settingsValue}`)
        }
      }

      audioManager.onVolumeChange(syncVolumeToSettings)

      // 不设置默认音量，而是从游戏设置中获取当前音量
      console.log('🔊 音频系统初始化完成，准备从游戏设置获取音量...')

      console.log('✅ 音频系统初始化完成')

      // 验证初始化结果
      if (audioManager && typeof audioManager.setVolume === 'function') {
        console.log('✅ 音频管理器方法验证通过')
      } else {
        console.error('❌ 音频管理器方法验证失败')
      }

    } catch (error) {
      console.error('❌ 音频系统初始化失败:', error)
      // 即使初始化失败，也标记为已初始化，避免重复初始化
      commit('SET_INITIALIZED', false)
      throw error
    }
  },

  async playSound({ state }, { key, options = {} }) {
    if (state.audioManager) {
      return await state.audioManager.playSound(key, options)
    }
  },

  async playVoice({ state }, { key, onProgress }) {
    if (state.audioManager) {
      return await state.audioManager.playVoice(key, onProgress)
    }
  },

  async unlockAudioContext({ state }) {
    if (state.audioManager) {
      return await state.audioManager.unlockAudioContext()
    }
  },

  stopAllVoices({ state }) {
    if (state.audioManager) {
      state.audioManager.stopAllVoices()
    }
  },

  stopAllSounds({ state }) {
    if (state.audioManager) {
      state.audioManager.stopAllSounds()
    }
  },

  pauseAll({ state }) {
    if (state.audioManager && state.audioManager.pauseAudioContext) {
      state.audioManager.pauseAudioContext()
    }
  },
  setVolumes({ state, commit, dispatch }, volumes) {
    if (state.audioManager) {
      Object.entries(volumes).forEach(([type, value]) => {
        state.audioManager.setVolume(type, value)
      })
    }

    commit('SET_VOLUMES', volumes)
  },

  toggleMute({ state, commit }) {
    if (state.audioManager) {
      const isMuted = state.audioManager.toggleMute()
      commit('SET_MUTED', isMuted)
      return isMuted
    }
    return false
  },

  async playSceneAudio({ state, dispatch }, scene) {
    if (state.audioManager) {
      await state.audioManager.playSceneAudio(scene)
    }
  },

  // 添加缺少的actions
  cleanup({ state }) {
    if (state.audioManager) {
      state.audioManager.stopAllSounds()
      state.audioManager.stopAllVoices()
    }
  },

  resumeAll({ state }) {
    if (state.audioManager && state.audioManager.resumeAudioContext) {
      state.audioManager.resumeAudioContext()
    }
  },

  // 修复的updateVolume action，确保与音频管理器同步
  updateVolume({ state, commit, dispatch }, { type, volume }) {
    console.log(`实时更新音频: ${type} = ${volume}`)

    // 确保音量值在 0-1 范围内
    const normalizedVolume = Math.max(0, Math.min(1, volume))

    // 立即更新音频管理器
    if (state.audioManager && typeof state.audioManager.setVolume === 'function') {
      state.audioManager.setVolume(type, normalizedVolume)
    }

    // 更新本地状态
    const volumes = { [type]: normalizedVolume }
    commit('SET_VOLUMES', volumes)

    // 转换并同步到设置模块（0-100 范围）
    const settingsMap = {
      'master': 'masterVolume',
      'music': 'musicVolume',
      'sfx': 'sfxVolume',
      'voice': 'voiceVolume'
    }

    const settingsKey = settingsMap[type]
    if (settingsKey) {
      const settingsValue = Math.round(normalizedVolume * 100)
      console.log(`同步到设置: ${settingsKey} = ${settingsValue}`)

      // 直接更新设置模块，但不触发保存（避免循环）
      commit('settings/SET_GAME_SETTINGS', {
        [settingsKey]: settingsValue
      }, { root: true })
    }

    return volumes
  }
}

const getters = {
  audioManager: (state) => state.audioManager,

  isInitialized: (state) => state.isInitialized,

  isMuted: (state) => state.isMuted,

  volumes: (state) => state.volumes,

  masterVolume: (state) => state.volumes.master,

  musicVolume: (state) => state.volumes.music, // 添加musicVolume getter

  sfxVolume: (state) => state.volumes.sfx,

  voiceVolume: (state) => state.volumes.voice
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}