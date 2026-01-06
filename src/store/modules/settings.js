const state = () => ({
  gameSettings: {
    // 音频相关设置
    masterVolume: 70,
    musicVolume: 50,
    sfxVolume: 70,
    voiceVolume: 100,
    voiceEnabled: true,
    autoPlay: true,
    // 游戏相关设置
    showHints: true,
    saveProgress: true,
    textSpeed: 3
  }
})

const mutations = {
  SET_GAME_SETTINGS(state, settings) {
    state.gameSettings = { ...state.gameSettings, ...settings }
  },

  // 音频设置
  SET_MASTERVOLUME(state, volume) {
    state.gameSettings.masterVolume = volume
  },

  SET_MUSICVOLUME(state, volume) {
    state.gameSettings.musicVolume = volume
  },

  SET_SFXVOLUME(state, volume) {
    state.gameSettings.sfxVolume = volume
  },

  SET_VOICEVOLUME(state, volume) {
    state.gameSettings.voiceVolume = volume
  },

  SET_VOICEENABLED(state, enabled) {
    state.gameSettings.voiceEnabled = enabled
  },

  SET_AUTOPLAY(state, enabled) {
    state.gameSettings.autoPlay = enabled
  },

  // 游戏设置
  SET_SHOWHINTS(state, enabled) {
    state.gameSettings.showHints = enabled
  },

  SET_SAVEPROGRESS(state, enabled) {
    state.gameSettings.saveProgress = enabled
  },
  
  SET_TEXTSPEED(state, speed) {
    state.gameSettings.textSpeed = speed
  }
}

const actions = {
  async loadSettings({ commit, dispatch }) {
    try {
      const saved = localStorage.getItem('cafe_game_settings')
      if (saved) {
        const settings = JSON.parse(saved)
        commit('SET_GAME_SETTINGS', settings)

        // 同步音频模块的音量设置（转换为 0-1）
        const volumes = {}
        if (settings.masterVolume !== undefined) {
          volumes.master = settings.masterVolume / 100
        }
        if (settings.musicVolume !== undefined) {
          volumes.music = settings.musicVolume / 100
        }
        if (settings.sfxVolume !== undefined) {
          volumes.sfx = settings.sfxVolume / 100
        }
        if (settings.voiceVolume !== undefined) {
          volumes.voice = settings.voiceVolume / 100
        }

        // 批量更新音频音量
        if (Object.keys(volumes).length > 0) {
          console.log('加载设置时同步音频:', volumes)
          await dispatch('audio/setVolumes', volumes, { root: true })
        }
      }
    } catch (error) {
      console.warn('加载设置失败:', error)
    }
  },

  async saveSettings({ state }) {
    try {
      localStorage.setItem('cafe_game_settings', JSON.stringify(state.gameSettings))
    } catch (error) {
      console.error('保存设置失败:', error)
    }
  },

  updateSetting({ commit, dispatch }, payload) {
    let key, value;

    // 支持对象格式和分离参数格式
    if (typeof payload === 'object' && payload !== null) {
      ({ key, value } = payload);
    } else {
      key = payload;
      value = arguments[2]; // 处理 updateSetting('key', value) 的情况
    }

    if (!key) {
      console.warn('updateSetting: key is required')
      return
    }

    // 映射旧键名到新键名
    const keyMapping = {
      'autoPlayVoice': 'voiceEnabled',
      'autoplayvoice': 'voiceEnabled'
    }

    const normalizedKey = keyMapping[key] || key
    const mutationName = `SET_${normalizedKey.toUpperCase()}`

    console.log(`更新设置: ${key} = ${value} -> mutation: ${mutationName}`)

    commit(mutationName, value)
    dispatch('saveSettings')
  }
}

const getters = {
  // 音频相关
  masterVolume: (state) => state.gameSettings.masterVolume,
  musicVolume: (state) => state.gameSettings.musicVolume,
  sfxVolume: (state) => state.gameSettings.sfxVolume,
  voiceVolume: (state) => state.gameSettings.voiceVolume,
  voiceEnabled: (state) => state.gameSettings.voiceEnabled,
  autoPlay: (state) => state.gameSettings.autoPlay,
  // 游戏相关
  showHints: (state) => state.gameSettings.showHints,
  saveProgress: (state) => state.gameSettings.saveProgress,
  textSpeed: (state) => state.gameSettings.textSpeed,
  // 全部设置
  allSettings: (state) => state.gameSettings
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}