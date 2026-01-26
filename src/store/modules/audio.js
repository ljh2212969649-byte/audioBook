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
  async initialize({ commit, dispatch, state }) {
    try {
      // 检查是否已初始化
      if (state.isInitialized) {
        return
      }

      const audioManager = new VueAudioManager()

      await audioManager.initialize()

      commit('SET_AUDIO_MANAGER', audioManager)
      commit('SET_INITIALIZED', true)

      // 注册音量变化同步回调 - 关键修复！
      const syncVolumeToSettings = (type, volume) => {
        const settingsMap = {
          'master': 'masterVolume',
          'music': 'musicVolume',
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
        }
      }

      audioManager.onVolumeChange(syncVolumeToSettings)

    } catch (error) {
      // 已移除console.error以优化性能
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
      
      // 播放环境音效
      if (scene.ambient) {
        // 检查是否有ambientLoop参数，默认不循环
        const options = scene.ambientLoop ? { loop: scene.ambientLoop } : {}
        await state.audioManager.playAmbient(scene.ambient, options)
      }
    }
  },

  async playAmbient({ state }, ambientKeys) {
    if (state.audioManager) {
      await state.audioManager.playAmbient(ambientKeys)
    }
  },

  stopAllAmbient({ state }) {
    if (state.audioManager) {
      state.audioManager.stopAllAmbient()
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
    // 确保音量值在 0-1 范围内
    const normalizedVolume = Math.max(0, Math.min(1, volume))

    // 直接设置gainNode的值，不触发回调（避免循环）
    if (state.audioManager && state.audioManager.gainNodes && state.audioManager.gainNodes[type]) {
      state.audioManager.gainNodes[type].gain.value = normalizedVolume
      state.audioManager.volumes[type] = normalizedVolume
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

      // 直接更新设置模块，但不触发保存（避免循环）
      commit('settings/SET_GAME_SETTINGS', {
        [settingsKey]: settingsValue
      }, { root: true })
    }

    return volumes
  },

  // 销毁音频管理器（用于页面卸载时清理）
  destroyAudioManager({ state }) {
    if (state.audioManager) {
      state.audioManager.destroy()
      state.audioManager = null
    }
  },

  // 清理音频缓冲区（释放内存）
  clearAudioBuffers({ state }, keepRecent) {
    if (state.audioManager) {
      state.audioManager.clearAudioBuffers(keepRecent)
    }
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