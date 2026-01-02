export const storageService = {
  // 保存游戏数据
  saveGame(gameData, slotId = null) {
    try {
      const key = slotId ? `cafe_save_${slotId}` : 'cafe_current_game'
      localStorage.setItem(key, JSON.stringify(gameData))
      return true
    } catch (error) {
      console.error('保存游戏失败:', error)
      return false
    }
  },

  // 加载游戏数据
  loadGame(slotId = null) {
    try {
      const key = slotId ? `cafe_save_${slotId}` : 'cafe_current_game'
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('加载游戏失败:', error)
      return null
    }
  },

  // 检查是否有游戏存档
  hasGameSave() {
    return !!localStorage.getItem('cafe_current_game')
  },

  // 删除存档
  deleteGame(slotId = null) {
    try {
      const key = slotId ? `cafe_save_${slotId}` : 'cafe_current_game'
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error('删除存档失败:', error)
      return false
    }
  },

  // 获取所有存档列表
  getAllSaves() {
    const saves = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key.startsWith('cafe_save_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key))
          saves.push({
            slotId: key.replace('cafe_save_', ''),
            data,
            key
          })
        } catch (error) {
          console.warn(`存档损坏: ${key}`)
        }
      }
    }
    return saves.sort((a, b) => (b.data.timestamp || 0) - (a.data.timestamp || 0))
  },

  // 保存游戏设置
  saveGameSettings(settings) {
    try {
      localStorage.setItem('cafe_game_settings', JSON.stringify(settings))
      return true
    } catch (error) {
      console.error('保存设置失败:', error)
      return false
    }
  },

  // 加载游戏设置
  loadGameSettings() {
    try {
      const data = localStorage.getItem('cafe_game_settings')
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('加载设置失败:', error)
      return null
    }
  },

  // 保存音频设置
  saveAudioSettings(settings) {
    try {
      localStorage.setItem('cafe_audio_settings', JSON.stringify(settings))
      return true
    } catch (error) {
      console.error('保存音频设置失败:', error)
      return false
    }
  },

  // 加载音频设置
  loadAudioSettings() {
    try {
      const data = localStorage.getItem('cafe_audio_settings')
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('加载音频设置失败:', error)
      return null
    }
  },

  // 清除所有数据
  clearAll() {
    try {
      const keysToRemove = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key.startsWith('cafe_')) {
          keysToRemove.push(key)
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key))
      return true
    } catch (error) {
      console.error('清除数据失败:', error)
      return false
    }
  }
}