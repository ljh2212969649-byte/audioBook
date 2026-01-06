<template>
  <div class="settings-container">
    <div class="settings-content">
      <h1 class="settings-title">游戏设置</h1>
      
      <!-- 音频设置 -->
      <div class="settings-section">
        <h2>🔊 音频设置</h2>
        
        <div class="setting-item">
          <label for="master-volume">主音量</label>
          <div class="slider-control">
            <input
              id="master-volume"
              type="range"
              min="0"
              max="100"
              v-model="settings.masterVolume"
              @input="updateSetting('masterVolume', $event.target.value)"
              class="custom-slider"
            />
            <div class="slider-value">{{ settings.masterVolume }}%</div>
          </div>
        </div>
        
        <div class="setting-item">
          <label for="music-volume">背景音乐</label>
          <div class="slider-control">
            <input
              id="music-volume"
              type="range"
              min="0"
              max="100"
              v-model="settings.musicVolume"
              @input="updateSetting('musicVolume', $event.target.value)"
              class="custom-slider"
            />
            <div class="slider-value">{{ settings.musicVolume }}%</div>
          </div>
        </div>
        
        <div class="setting-item">
          <label for="sfx-volume">音效</label>
          <div class="slider-control">
            <input
              id="sfx-volume"
              type="range"
              min="0"
              max="100"
              v-model="settings.sfxVolume"
              @input="updateSetting('sfxVolume', $event.target.value)"
              class="custom-slider"
            />
            <div class="slider-value">{{ settings.sfxVolume }}%</div>
          </div>
        </div>
        
        <!-- 新增：语音音量控制 -->
        <div class="setting-item" v-if="settings.voiceVolume !== undefined">
          <label for="voice-volume">语音音量</label>
          <div class="slider-control">
            <input
              id="voice-volume"
              type="range"
              min="0"
              max="100"
              v-model="settings.voiceVolume"
              @input="updateSetting('voiceVolume', $event.target.value)"
              class="custom-slider"
            />
            <div class="slider-value">{{ settings.voiceVolume }}%</div>
          </div>
        </div>
        
        <div class="setting-item">
          <label class="checkbox-label">
            <input
              type="checkbox"
              v-model="settings.voiceEnabled"
              @change="updateSetting('voiceEnabled', $event.target.checked)"
              class="checkbox"
            />
            启用语音
          </label>
        </div>
        
        <div class="setting-item">
          <label class="checkbox-label">
            <input
              type="checkbox"
              v-model="settings.autoPlay"
              @change="updateSetting('autoPlay', $event.target.checked)"
              class="checkbox"
            />
            自动播放语音
          </label>
        </div>
      </div>
      
      <!-- 游戏设置 -->
      <div class="settings-section">
        <h2>🎮 游戏设置</h2>
        
        <!-- <div class="setting-item">
          <label class="checkbox-label">
            <input
              type="checkbox"
              v-model="settings.showHints"
              @change="updateSetting('showHints', $event.target.checked)"
              class="checkbox"
            />
            显示提示
          </label>
        </div> -->
        
        <div class="setting-item">
          <label class="checkbox-label">
            <input
              type="checkbox"
              v-model="settings.saveProgress"
              @change="updateSetting('saveProgress', $event.target.checked)"
              class="checkbox"
            />
            自动保存进度
          </label>
        </div>
        
        <div class="setting-item">
          <label for="text-speed">文本显示速度</label>
          <div class="speed-control">
            <input
              id="text-speed"
              type="range"
              min="1"
              max="5"
              v-model="settings.textSpeed"
              @input="updateSetting('textSpeed', $event.target.value)"
              class="custom-slider"
            />
            <div class="speed-labels">
              <span>慢</span>
              <span>正常</span>
              <span>快</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- <div class="settings-section">
        <h2>💾 数据管理</h2>
        
        <div class="setting-item">
          <button @click="exportData" class="action-button export-button">
            导出游戏数据
          </button>
        </div>
        
        <div class="setting-item">
          <button @click="importData" class="action-button import-button">
            导入游戏数据
          </button>
        </div>
        
        <div class="setting-item">
          <button @click="clearAllData" class="action-button clear-button">
            清除所有数据
          </button>
        </div>
      </div> -->
      
      <div class="back-button-container">
        <button @click="saveAllSettings" class="save-button">
          💾 保存所有设置
        </button>
        <button @click="goHome" class="back-button">
          返回主菜单
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'Settings',
  data() {
    return {
      localSettings: {} // 用于临时存储当前编辑的设置
    }
  },
  computed: {
    ...mapState('settings', {
      vuexSettings: 'gameSettings' // 从 Vuex 获取设置
    }),
    settings() {
      // 合并 Vuex 设置和本地设置
      return { ...this.vuexSettings, ...this.localSettings }
    }
  },
  created() {
    // 初始化时从 Vuex 加载设置到本地
    this.localSettings = { ...this.vuexSettings }
    
    // 确保音频系统在设置页面可用
    this.ensureAudioInitialized()
  },
  watch: {
    vuexSettings: {
      handler(newSettings) {
        // 当 Vuex 设置变化时，更新本地设置
        this.localSettings = { ...newSettings }
      },
      deep: true
    }
  },
  methods: {
    ...mapActions('settings', ['updateSetting', 'saveSettings']),
    ...mapActions('audio', ['updateVolume', 'initialize']),
    
    // 确保音频系统已初始化
    async ensureAudioInitialized() {
      try {
        // 检查音频系统是否已初始化
        const isInitialized = this.$store.getters['audio/isInitialized']
        if (!isInitialized) {
          console.log('🔧 在设置页面初始化音频系统...')
          await this.initialize()
        }
      } catch (error) {
        console.error('音频系统初始化失败:', error)
      }
    },
    
    // 统一的设置更新方法
    async updateSetting(key, value) {
      // 更新本地状态
      this.localSettings[key] = value
      
      // 如果是音量设置，需要同步到音频模块
      if (key.includes('Volume')) {
        const volumeType = this.getVolumeType(key)
        const volumeValue = parseInt(value) / 100 // 转换为 0-1 范围
        
        console.log(`实时更新音频: ${volumeType} = ${volumeValue}`)
        
        // 确保音频系统已初始化
        await this.ensureAudioInitialized()
        
        // 更新音频模块（实时生效）
        await this.updateVolume({
          type: volumeType,
          volume: volumeValue
        })
      }
      
      // 更新设置模块
      await this.$store.dispatch('settings/updateSetting', { key, value })
      
      // 立即保存到 localStorage
      await this.saveSettings()
      
      // 显示实时生效提示
      if (key.includes('Volume')) {
        // this.showMessage(`音量设置已实时生效: ${value}%`)
      }
    },
    
    // 映射设置键名到音频类型
    getVolumeType(key) {
      const mapping = {
        'masterVolume': 'master',
        'musicVolume': 'music',
        'sfxVolume': 'sfx',
        'voiceVolume': 'voice'
      }
      return mapping[key] || key
    },
    
    exportData() {
      const data = {
        settings: this.settings,
        timestamp: new Date().toISOString()
      }
      
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
      })
      
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `game-settings-${Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
      
      this.showMessage('设置已导出')
    },
    
    importData() {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.json'
      
      input.onchange = async (event) => {
        const file = event.target.files[0]
        if (file) {
          const reader = new FileReader()
          reader.onload = async (e) => {
            try {
              const data = JSON.parse(e.target.result)
              if (data.settings) {
                // 批量更新所有设置
                for (const [key, value] of Object.entries(data.settings)) {
                  await this.updateSetting(key, value)
                }
                this.showMessage('设置已导入')
              }
            } catch (error) {
              this.showMessage('导入失败：文件格式不正确')
            }
          }
          reader.readAsText(file)
        }
      }
      
      input.click()
    },
    
    clearAllData() {
      if (confirm('确定要清除所有数据吗？这个操作不可恢复。')) {
        localStorage.clear()
        this.$store.commit('settings/SET_GAME_SETTINGS', {
          masterVolume: 80,
          musicVolume: 70,
          sfxVolume: 70,
          voiceVolume: 100,
          voiceEnabled: true,
          autoPlay: true,
          showHints: true,
          saveProgress: true,
          textSpeed: 3
        })
        this.saveSettings()
        this.showMessage('所有数据已清除')
      }
    },
    
    goHome() {
      this.$router.push('/')
    },
    
    async saveAllSettings() {
      try {
        // 保存所有当前设置到 localStorage
        await this.saveSettings()
        
        // 如果有音频变化，确保同步到音频系统
        for (const [key, value] of Object.entries(this.localSettings)) {
          if (key.includes('Volume')) {
            const volumeType = this.getVolumeType(key)
            const volumeValue = parseInt(value) / 100
            
            await this.updateVolume({
              type: volumeType,
              volume: volumeValue
            })
          }
        }
        
        this.showMessage('所有设置已保存并立即生效！')
      } catch (error) {
        console.error('保存设置失败:', error)
        this.showMessage('保存失败，请重试')
      }
    },
    
    showMessage(message) {
      const toast = document.createElement('div')
      toast.className = 'toast-message'
      toast.textContent = message
      document.body.appendChild(toast)
      
      setTimeout(() => {
        toast.classList.add('show')
      }, 100)
      
      setTimeout(() => {
        toast.classList.remove('show')
        setTimeout(() => {
          document.body.removeChild(toast)
        }, 300)
      }, 3000)
    }
  }
}
</script>

<style scoped>
.settings-container {
  min-height: 100vh;
  background: linear-gradient(to bottom, #0f3460, #16213e, #1a1a2e);
  color: #e6e6e6;
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.settings-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 80%, rgba(76, 201, 240, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.05) 0%, transparent 50%);
  pointer-events: none;
}

.settings-content {
  max-width: 500px;
  width: 90%;
  background: rgba(22, 33, 62, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 3rem 2.5rem;
  border: 1px solid rgba(76, 201, 240, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
  max-height: 90vh;
  overflow-y: auto;
}

/* 自定义滚动条样式 */
.settings-content::-webkit-scrollbar {
  width: 8px;
}

.settings-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.settings-content::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  border-radius: 4px;
}

.settings-content::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #2a8bb8, #4cc9f0);
}

.settings-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2.5rem;
  background: linear-gradient(45deg, #4cc9f0, #a8dadc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: bold;
  text-shadow: 0 0 30px rgba(76, 201, 240, 0.3);
}

.settings-section {
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(76, 201, 240, 0.1);
}

.settings-section:last-of-type {
  border-bottom: none;
  margin-bottom: 2rem;
}

.settings-section h2 {
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: #4cc9f0;
  font-weight: 600;
}

.setting-item {
  margin-bottom: 1.5rem;
}

.setting-item label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #e6e6e6;
}

.slider-control {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 8px 0;
}

.slider-value {
  min-width: 50px;
  text-align: right;
  font-weight: bold;
  color: #4cc9f0;
  font-size: 1.1rem;
  transition: color 0.3s ease;
}

.slider-value.zero {
  color: #ff6b6b;
}

.volume-control {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 8px 0;
}

.speed-control {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

/* 自定义滑块样式 */
.custom-slider {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(to right, 
    rgba(76, 201, 240, 0.3) 0%,
    rgba(255, 255, 255, 0.1) 100%
  );
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: background 0.3s ease;
}

.custom-slider:hover {
  background: linear-gradient(to right, 
    rgba(76, 201, 240, 0.4) 0%,
    rgba(255, 255, 255, 0.15) 100%
  );
}

.custom-slider::-webkit-slider-thumb {
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4cc9f0, #2a8bb8);
  cursor: pointer;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.custom-slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4cc9f0, #2a8bb8);
  cursor: pointer;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.custom-slider:hover::-webkit-slider-thumb {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(76, 201, 240, 0.5);
}

.custom-slider:hover::-moz-range-thumb {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(76, 201, 240, 0.5);
}

.volume-value {
  min-width: 50px;
  text-align: right;
  font-weight: bold;
  color: #4cc9f0;
  font-size: 1.1rem;
  transition: color 0.3s ease;
}

.volume-value.zero {
  color: #ff6b6b;
}

.speed-labels {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #a9a9b8;
}

.checkbox-label {
  display: flex !important;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
}

.checkbox {
  width: 20px;
  height: 20px;
  accent-color: #4cc9f0;
  cursor: pointer;
}

.action-button {
  width: 100%;
  padding: 0.8rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 0.5rem;
  color: white;
}

.export-button {
  background: linear-gradient(45deg, #28a745, #20c997);
  box-shadow: 0 6px 20px rgba(40, 167, 69, 0.3);
}

.import-button {
  background: linear-gradient(45deg, #007bff, #6610f2);
  box-shadow: 0 6px 20px rgba(0, 123, 255, 0.3);
}

.clear-button {
  background: linear-gradient(45deg, #dc3545, #fd7e14);
  box-shadow: 0 6px 20px rgba(220, 53, 69, 0.3);
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

.back-button-container {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.save-button {
  background: linear-gradient(45deg, #28a745, #20c997);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.save-button:hover {
  background: linear-gradient(45deg, #20c997, #28a745);
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(40, 167, 69, 0.4);
}

.back-button {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(76, 201, 240, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.back-button:hover {
  background: linear-gradient(45deg, #2a8bb8, #4cc9f0);
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(76, 201, 240, 0.4);
}

/* Toast Message */
.toast-message {
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(22, 33, 62, 0.9);
  color: white;
  padding: 1rem 2rem;
  border-radius: 10px;
  border: 1px solid rgba(76, 201, 240, 0.3);
  transform: translateX(400px);
  transition: transform 0.3s ease;
  z-index: 10000;
  backdrop-filter: blur(10px);
}

.toast-message.show {
  transform: translateX(0);
}

@media (max-width: 768px) {
  .settings-container {
    padding: 1rem;
  }
  
  .settings-content {
    padding: 2rem 1.5rem;
  }
  
  .settings-title {
    font-size: 2rem;
  }
  
  .volume-control {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }
  
  .volume-value {
    text-align: left;
  }
  
  .back-button {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
  }
}
</style>