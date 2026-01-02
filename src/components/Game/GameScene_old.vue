<template>
  <div class="game-scene" v-if="currentScene">
    <!-- 场景图片 -->
    <div class="scene-image-container">
      <img 
        :src="currentScene.image" 
        :alt="currentScene.id"
        class="scene-image"
        @load="onImageLoad"
      />
      <div class="image-overlay" v-if="!imageLoaded">
        <div class="loading-spinner">加载中...</div>
      </div>
    </div>

    <!-- 场景文本 -->
    <div class="scene-text" :class="{ 'voice-playing': isPlayingVoice }">
      <h2 class="scene-title">{{ currentScene.title }}</h2>
      <p class="scene-description" v-html="formattedDescription"></p>
      
      <!-- 语音播放按钮 -->
      <button 
        v-if="currentScene.voice && settings.voiceEnabled"
        @click="toggleVoice"
        class="voice-btn"
        :class="{ 'playing': isPlayingVoice }"
      >
        <span v-if="!isPlayingVoice">🔊</span>
        <span v-else>⏸</span>
        {{ isPlayingVoice ? '暂停朗读' : '语音播放' }}
      </button>
    </div>

    <!-- 选择按钮 -->
    <div class="scene-choices">
      <button
        v-for="choice in currentScene.choices"
        :key="choice.id"
        @click="makeChoice(choice)"
        class="choice-btn"
        :class="{ 'choice-selected': selectedChoice === choice.id }"
        :disabled="isProcessingChoice"
      >
        {{ choice.text }}
        <!-- 选择效果指示 -->
        <span v-if="choice.effect" class="choice-effect">
          {{ choice.effect }}
        </span>
      </button>
    </div>

    <!-- 物品栏 -->
    <div v-if="showInventory && inventory.length > 0" class="inventory-section">
      <h3 class="inventory-title">物品栏</h3>
      <div class="inventory-items">
        <div
          v-for="item in inventory"
          :key="item.id"
          class="inventory-item"
          :class="{ 'item-new': isNewItem(item.id) }"
          @click="inspectItem(item)"
        >
          <span class="item-icon">{{ item.icon }}</span>
          <span class="item-name">{{ item.name }}</span>
          <span class="item-description" v-if="showItemDescription(item)">
            {{ item.description }}
          </span>
        </div>
      </div>
    </div>

    <!-- 游戏控制栏 -->
    <div class="game-controls">
      <button @click="saveGame" class="control-btn">
        💾 保存
      </button>
      <button @click="showInventory = !showInventory" class="control-btn">
        🎒 {{ showInventory ? '隐藏' : '显示' }}物品栏
      </button>
      <button @click="showSettings = true" class="control-btn">
        ⚙️ 设置
      </button>
      <button @click="backToMenu" class="control-btn danger">
        🏠 主菜单
      </button>
    </div>

    <!-- 进度指示器 -->
    <div class="progress-indicator" v-if="!isFinalScene">
      <div class="progress-bar">
        <div 
          class="progress-fill" 
          :style="{ width: progressPercent + '%' }"
        ></div>
      </div>
      <span class="progress-text">
        进度: {{ visitedScenes.length }}/{{ totalScenes }} 场景
      </span>
    </div>

    <!-- 结束场景特殊处理 -->
    <div v-if="isFinalScene" class="final-scene-actions">
      <button @click="restartGame" class="restart-btn">
        🔄 重新开始
      </button>
      <button @click="backToMenu" class="back-btn">
        🏠 返回主菜单
      </button>
      <button @click="showSceneHistory" class="history-btn">
        📖 查看探索历史
      </button>
    </div>

    <!-- 物品详情模态框 -->
    <div v-if="showItemModal" class="modal-overlay" @click="showItemModal = false">
      <div class="modal-content" @click.stop>
        <h3>{{ selectedItem?.name }}</h3>
        <div class="item-details">
          <div class="item-icon-large">{{ selectedItem?.icon }}</div>
          <p>{{ selectedItem?.description }}</p>
          <div v-if="selectedItem?.effects" class="item-effects">
            <h4>效果:</h4>
            <ul>
              <li v-for="effect in selectedItem.effects" :key="effect">{{ effect }}</li>
            </ul>
          </div>
        </div>
        <button @click="showItemModal = false" class="close-btn">关闭</button>
      </div>
    </div>

    <!-- 提示消息 -->
    <div v-if="message" class="game-message" :class="message.type">
      {{ message.text }}
    </div>
  </div>

  <!-- 加载状态 -->
  <div v-else class="game-loading">
    <div class="loading-spinner">加载游戏场景中...</div>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex'

export default {
  name: 'GameScene',
  data() {
    return {
      isPlayingVoice: false,
      imageLoaded: false,
      showInventory: true,
      showItemModal: false,
      selectedItem: null,
      selectedChoice: null,
      isProcessingChoice: false,
      message: null,
      newItems: new Set()
      // 移除了volumeSettings，使用设置模块直接绑定
    }
  },
  computed: {
    ...mapState('game', ['currentScene', 'inventory', 'visitedScenes', 'gameState']),
    ...mapState('settings', ['gameSettings']),
    ...mapGetters('game', ['currentScene', 'isFinalScene', 'progress']),
    ...mapGetters('audio', ['volumes']),
    
    // 音量设置从设置模块加载，确保与首页同步
    settings() {
      // 确保返回设置模块的对象，并包含默认值
      const settings = this.gameSettings || {}
      return {
        masterVolume: settings.masterVolume ?? 70,
        musicVolume: settings.musicVolume ?? 70, // 添加musicVolume默认值
        sfxVolume: settings.sfxVolume ?? 70,
        voiceVolume: settings.voiceVolume ?? 100,
        voiceEnabled: settings.voiceEnabled ?? true,
        showHints: settings.showHints ?? true,
        saveProgress: settings.saveProgress ?? true
      }
    },
    
    formattedDescription() {
      if (!this.currentScene?.description) return ''
      return this.currentScene.description.replace(/\n/g, '<br>')
    },
    
    progressPercent() {
      return this.visitedScenes.length / 44 * 100 // 44个场景
    },
    
    totalScenes() {
      return 44
    }
  },
  methods: {
    ...mapActions('game', ['loadScene', 'makeChoice', 'addToInventory', 'saveGame']),
    ...mapActions('settings', ['updateSetting']),
    ...mapActions('audio', ['updateVolume', 'playVoice', 'stopAllVoices']),
    
    async onImageLoad() {
      this.imageLoaded = true
    },
    
    async makeChoice(choice) {
      if (this.isProcessingChoice) return
      
      this.selectedChoice = choice.id
      this.isProcessingChoice = true
      
      try {
        // 播放选择音效
        // await this.playSound('choice')
        
        // 执行选择效果
        if (choice.effect) {
          await this.executeChoiceEffect(choice)
        }
        
        // 延迟加载新场景，提供视觉反馈
        setTimeout(async () => {
          await this.loadScene(choice.next)
          this.selectedChoice = null
          this.isProcessingChoice = false
          
          // 自动保存（如果启用）
          if (this.settings.saveProgress) {
            this.autoSave()
          }
        }, 500)
        
      } catch (error) {
        console.error('选择处理失败:', error)
        this.isProcessingChoice = false
        this.selectedChoice = null
      }
    },
    
    async executeChoiceEffect(choice) {
      // 处理获得物品
      if (choice.addItem) {
        const item = choice.addItem
        this.addToInventory(item)
        this.newItems.add(item)
        this.showMessage(`获得物品: ${item}`, 'success')
        
        // 清除新物品标记
        setTimeout(() => {
          this.newItems.delete(item)
        }, 3000)
      }
      
      // 处理特殊效果
      if (choice.specialEffect) {
        await this.handleSpecialEffect(choice.specialEffect)
      }
    },
    
    async handleSpecialEffect(effect) {
      switch (effect.type) {
        case 'fadeTransition':
          // 淡出淡入过渡效果
          await this.fadeTransition()
          break
        case 'revealText':
          // 逐字显示文本
          await this.revealText()
          break
        default:
          console.warn('未知特殊效果:', effect)
      }
    },
    
    async fadeTransition() {
      return new Promise(resolve => {
        const overlay = document.createElement('div')
        overlay.className = 'fade-overlay'
        document.body.appendChild(overlay)
        
        requestAnimationFrame(() => {
          overlay.style.opacity = '1'
          setTimeout(() => {
            document.body.removeChild(overlay)
            resolve()
          }, 800)
        })
      })
    },
    
    async revealText() {
      // 文本逐字显示逻辑
      const textElement = this.$el.querySelector('.scene-description')
      if (!textElement) return
      
      const text = textElement.innerHTML
      textElement.innerHTML = ''
      textElement.style.opacity = '1'
      
      // 这里可以实现逐字显示动画
      textElement.innerHTML = text
    },
    
    toggleVoice() {
      if (this.isPlayingVoice) {
        this.stopAllVoices()
        this.isPlayingVoice = false
      } else {
        if (this.currentScene?.voice) {
          this.playVoice(this.currentScene.voice)
          this.isPlayingVoice = true
        }
      }
    },
    
    inspectItem(item) {
      this.selectedItem = item
      this.showItemModal = true
    },
    
    showItemDescription(item) {
      return this.showInventory && this.settings.showHints
    },
    
    isNewItem(itemId) {
      return this.newItems.has(itemId)
    },
    
    showMessage(text, type = 'info') {
      this.message = { text, type }
      setTimeout(() => {
        this.message = null
      }, 3000)
    },
    
    autoSave() {
      if (this.settings.saveProgress) {
        this.saveGame()
      }
    },
    
    // 保存并应用所有设置 - 确保音量实时生效
    saveAllSettingsAndClose() {
      console.log('💾 游戏内保存并应用所有设置...')
      
      // 强制更新所有音频设置
      const masterVolume = this.settings.masterVolume || 70
      const musicVolume = this.settings.musicVolume || 70
      const sfxVolume = this.settings.sfxVolume || 70
      
      console.log(`🎵 应用音量设置: 主音量=${masterVolume}%, 背景音乐=${musicVolume}%, 音效=${sfxVolume}%`)
      
      // 逐个更新音频设置，确保音频管理器同步
      this.updateMasterVolume()
      this.updateMusicVolume()
      this.updateSfxVolume()
      
      // 强制同步其他设置
      Object.entries(this.settings).forEach(([key, value]) => {
        if (!key.includes('Volume')) {
          this.updateSetting({ key, value })
        }
      })
      
      // 显示成功提示
      this.showMessage('✅ 设置已保存并应用到游戏中！', 'success')
      
      console.log('✅ 游戏内所有设置已保存并应用')
      
      // 延迟关闭设置弹窗，让用户看到成功提示
      setTimeout(() => {
        this.showSettings = false
      }, 1500)
      
      // 验证最终状态
      this.$nextTick(() => {
        console.log('🔄 验证最终设置状态:', {
          masterVolume: this.settings.masterVolume,
          musicVolume: this.settings.musicVolume,
          sfxVolume: this.settings.sfxVolume,
          audioManager: this.$store.state.audio.audioManager ? '已初始化' : '未初始化'
        })
      })
    },
    
    handleCheckboxChange(key, value) {
      console.log(`复选框变化: ${key} = ${value}`)
      
      // 强制同步本地状态
      if (key === 'voiceEnabled') {
        this.settings.voiceEnabled = value
      } else if (key === 'showHints') {
        this.settings.showHints = value
      } else if (key === 'saveProgress') {
        this.settings.saveProgress = value
      }
      
      // 更新Vuex状态
      this.$store.dispatch('settings/updateSetting', { key, value })
      
      // 强制刷新UI
      this.$nextTick(() => {
        console.log('更新后的设置:', this.settings)
        this.$forceUpdate()
      })
      
      // 显示用户反馈
      this.showMessage(`设置已更新: ${key} = ${value}`, 'success')
    },
    
    restartGame() {
      this.$store.dispatch('game/restartGame')
      this.showMessage('游戏已重新开始', 'info')
    },
    
    backToMenu() {
      this.$store.dispatch('game/backToMenu')
    },
    
    showSceneHistory() {
      // 显示探索历史
      const history = this.visitedScenes.map(id => {
        const scene = this.$store.getters['game/getSceneById'](id)
        return scene?.title || id
      }).join(' → ')
      
      alert(`你的探索路径:\n${history}`)
    },
    // 音频设置方法 - 与GameStart.vue保持一致
    updateMasterVolume() {
      const volumeValue = (this.settings.masterVolume || 70) / 100
      console.log(`🎵 游戏内主音量调整: ${this.settings.masterVolume}% -> ${volumeValue}`)
      
      // 直接更新settings模块
      this.updateSetting({ key: 'masterVolume', value: this.settings.masterVolume })
      
      // 直接更新音频管理器
      if (this.$store.state.audio.audioManager) {
        this.$store.state.audio.audioManager.setVolume('master', volumeValue)
      }
      
      console.log(`✅ 游戏内主音量更新完成`)
    },
    
    updateMusicVolume() {
      const volumeValue = (this.settings.musicVolume || 70) / 100
      console.log(`🎵 游戏内背景音乐调整: ${this.settings.musicVolume}% -> ${volumeValue}`)
      
      // 直接更新settings模块
      this.updateSetting({ key: 'musicVolume', value: this.settings.musicVolume })
      
      // 直接更新音频管理器
      if (this.$store.state.audio.audioManager) {
        this.$store.state.audio.audioManager.setVolume('music', volumeValue)
      }
      
      console.log(`✅ 游戏内背景音乐更新完成`)
    },
    
    updateSfxVolume() {
      const volumeValue = (this.settings.sfxVolume || 70) / 100
      console.log(`🎵 游戏内音效调整: ${this.settings.sfxVolume}% -> ${volumeValue}`)
      
      // 直接更新settings模块
      this.updateSetting({ key: 'sfxVolume', value: this.settings.sfxVolume })
      
      // 直接更新音频管理器
      if (this.$store.state.audio.audioManager) {
        this.$store.state.audio.audioManager.setVolume('sfx', volumeValue)
      }
      
      console.log(`✅ 游戏内音效更新完成`)
    },
  },
  
  mounted() {
    // 检查音频系统状态
    this.checkAudioSystemStatus()
  },
  
  // 添加检查音频系统状态的方法
  checkAudioSystemStatus() {
    console.log('🔍 检查音频系统状态...')
    console.log('音频模块状态:', {
      isInitialized: this.$store.getters['audio/isInitialized'],
      volumes: this.$store.getters['audio/volumes'],
      audioManager: this.$store.getters['audio/audioManager']
    })
    
    console.log('设置模块状态:', {
      masterVolume: this.settings?.masterVolume,
      sfxVolume: this.settings?.sfxVolume,
      voiceVolume: this.settings?.voiceVolume
    })
  },
  
  // 清理了不再需要的syncVolumeSettings方法，现在滑块直接绑定到设置模块
  beforeUnmount() {
    // 清理语音播放
    if (this.isPlayingVoice) {
      this.stopAllVoices()
    }
  }
}
</script>

<style scoped>
.game-scene {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* 场景图片 */
.scene-image-container {
  position: relative;
  flex: 1;
  min-height: 40%;
  overflow: hidden;
}

.scene-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.scene-image:hover {
  transform: scale(1.02);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-spinner {
  color: #4cc9f0;
  font-size: 1.2rem;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* 场景文本 */
.scene-text {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9));
  padding: 20px;
  color: #e6e6e6;
  position: relative;
}

.scene-text.voice-playing {
  border-left: 4px solid #4cc9f0;
}

.scene-title {
  color: #4cc9f0;
  font-size: 1.8rem;
  margin-bottom: 15px;
  text-shadow: 0 0 10px rgba(76, 201, 240, 0.3);
}

.scene-description {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 15px;
  text-align: justify;
}

.voice-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.voice-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(76, 201, 240, 0.4);
}

.voice-btn.playing {
  background: linear-gradient(45deg, #f093fb, #f5576c);
}

/* 选择按钮 */
.scene-choices {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.7);
}

.choice-btn {
  background: linear-gradient(45deg, rgba(76, 201, 240, 0.1), rgba(42, 139, 184, 0.1));
  color: #e6e6e6;
  border: 2px solid rgba(76, 201, 240, 0.3);
  padding: 15px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  text-align: left;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.choice-btn:hover:not(:disabled) {
  background: linear-gradient(45deg, rgba(76, 201, 240, 0.2), rgba(42, 139, 184, 0.2));
  border-color: #4cc9f0;
  transform: translateX(5px);
}

.choice-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.choice-btn.choice-selected {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  border-color: #4cc9f0;
}

.choice-effect {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  font-size: 0.8rem;
  color: #4cc9f0;
  opacity: 0.7;
}

/* 物品栏 */
.inventory-section {
  background: rgba(0, 0, 0, 0.8);
  padding: 15px 20px;
  border-top: 2px solid rgba(76, 201, 240, 0.3);
}

.inventory-title {
  color: #4cc9f0;
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.inventory-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.inventory-item {
  background: rgba(76, 201, 240, 0.1);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.inventory-item:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
}

.inventory-item.item-new::after {
  content: '新';
  position: absolute;
  top: -5px;
  right: -5px;
  background: #f5576c;
  color: white;
  font-size: 0.7rem;
  padding: 2px 5px;
  border-radius: 3px;
}

.item-icon {
  font-size: 1.2rem;
}

.item-name {
  color: #e6e6e6;
  font-size: 0.9rem;
}

/* 游戏控制 */
.game-controls {
  display: flex;
  gap: 10px;
  padding: 15px 20px;
  background: rgba(0, 0, 0, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-wrap: wrap;
}

.control-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.control-btn.danger {
  background: rgba(245, 87, 108, 0.2);
  border-color: rgba(245, 87, 108, 0.5);
}

.control-btn.danger:hover {
  background: rgba(245, 87, 108, 0.3);
}

/* 进度指示器 */
.progress-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.8);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4cc9f0, #2a8bb8);
  transition: width 0.5s ease;
}

.progress-text {
  color: #a9a9b8;
  font-size: 0.8rem;
  white-space: nowrap;
}

/* 结束场景 */
.final-scene-actions {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.9);
  justify-content: center;
  flex-wrap: wrap;
}

.restart-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
}

.back-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.history-btn {
  background: rgba(240, 147, 251, 0.2);
  color: #e6e6e6;
  border: 1px solid rgba(240, 147, 251, 0.5);
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.restart-btn:hover,
.back-btn:hover,
.history-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background: linear-gradient(to bottom, rgba(22, 33, 62, 0.95), rgba(15, 52, 96, 0.95));
  border-radius: 15px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  border: 2px solid #4cc9f0;
}

.modal-content h3 {
  color: #4cc9f0;
  margin-bottom: 20px;
  text-align: center;
}

.setting-group {
  margin-bottom: 25px;
}

/* 设置弹窗样式 */
.setting-group h4 {
  color: #4cc9f0;
  font-size: 1.3rem;
  margin-bottom: 15px;
  text-shadow: 0 0 10px rgba(76, 201, 240, 0.3);
}

/* 修复音频设置滑块样式和数值显示 */
.setting-item {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.setting-item label {
  color: #e6e6e6;
  font-weight: 500;
  min-width: 80px;
  margin: 0;
}

.setting-item .volume-slider {
  flex: 1;
  position: relative;
}

/* Ant Design Vue滑块样式覆盖 - 增强版 */
.setting-item :deep(.ant-slider) {
  margin: 0;
  padding: 0;
}

.setting-item :deep(.ant-slider-track) {
  background: linear-gradient(90deg, #4cc9f0, #2a8bb8);
  height: 6px;
  border-radius: 3px;
}

.setting-item :deep(.ant-slider-rail) {
  background: rgba(255, 255, 255, 0.2);
  height: 6px;
  border-radius: 3px;
}

.setting-item :deep(.ant-slider-handle) {
  background: #4cc9f0;
  border: 2px solid #ffffff;
  width: 18px;
  height: 18px;
  margin-top: -6px;
  box-shadow: 0 2px 8px rgba(76, 201, 240, 0.4);
  transition: all 0.3s ease;
}

.setting-item :deep(.ant-slider-handle:hover) {
  background: #2a8bb8;
  box-shadow: 0 4px 12px rgba(76, 201, 240, 0.6);
  transform: scale(1.2);
}

.setting-item :deep(.ant-slider-handle:focus) {
  box-shadow: 0 0 0 5px rgba(76, 201, 240, 0.2);
}

.setting-item :deep(.ant-slider-tooltip) {
  z-index: 1000;
}

.setting-item :deep(.ant-slider-tooltip-inner) {
  background: #1a1a2e;
  border: 1px solid #4cc9f0;
  color: #4cc9f0;
  border-radius: 4px;
  font-weight: bold;
  padding: 4px 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.setting-item :deep(.ant-slider-tooltip-arrow) {
  border-top-color: #4cc9f0;
}

/* 音量值显示 - 确保正确更新 */
.volume-value {
  color: #4cc9f0;
  font-weight: bold;
  font-size: 0.95rem;
  text-align: right;
  min-width: 50px;
  padding: 4px 8px;
  background: rgba(76, 201, 240, 0.1);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 4px;
  transition: all 0.3s ease;
  font-family: 'Courier New', monospace;
}

.volume-value:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  box-shadow: 0 2px 8px rgba(76, 201, 240, 0.2);
}

.volume-value.zero {
  color: #ff6b6b;
  background: rgba(255, 107, 107, 0.1);
  border-color: rgba(255, 107, 107, 0.3);
  animation: pulse-red 1s infinite;
}

@keyframes pulse-red {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.choice-effect {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  font-size: 0.8rem;
  color: #4cc9f0;
  opacity: 0.7;
}

/* 物品栏 */
.inventory-section {
  background: rgba(0, 0, 0, 0.8);
  padding: 15px 20px;
  border-top: 2px solid rgba(76, 201, 240, 0.3);
}

.inventory-title {
  color: #4cc9f0;
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.inventory-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.inventory-item {
  background: rgba(76, 201, 240, 0.1);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.inventory-item:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
}

.inventory-item.item-new::after {
  content: '新';
  position: absolute;
  top: -5px;
  right: -5px;
  background: #f5576c;
  color: white;
  font-size: 0.7rem;
  padding: 2px 5px;
  border-radius: 3px;
}

.item-icon {
  font-size: 1.2rem;
}

.item-name {
  color: #e6e6e6;
  font-size: 0.9rem;
}

/* 游戏控制 */
.game-controls {
  display: flex;
  gap: 10px;
  padding: 15px 20px;
  background: rgba(0, 0, 0, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-wrap: wrap;
}

.control-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.control-btn.danger {
  background: rgba(245, 87, 108, 0.2);
  border-color: rgba(245, 87, 108, 0.5);
}

.control-btn.danger:hover {
  background: rgba(245, 87, 108, 0.3);
}

/* 进度指示器 */
.progress-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.8);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4cc9f0, #2a8bb8);
  transition: width 0.5s ease;
}

.progress-text {
  color: #a9a9b8;
  font-size: 0.8rem;
  white-space: nowrap;
}

/* 结束场景 */
.final-scene-actions {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.9);
  justify-content: center;
  flex-wrap: wrap;
}

.restart-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s ease;
}

.back-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.history-btn {
  background: rgba(240, 147, 251, 0.2);
  color: #e6e6e6;
  border: 1px solid rgba(240, 147, 251, 0.5);
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.restart-btn:hover,
.back-btn:hover,
.history-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: linear-gradient(to bottom, rgba(22, 33, 62, 0.95), rgba(15, 52, 96, 0.95));
  border-radius: 15px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  border: 2px solid #4cc9f0;
}

.modal-content h3 {
  color: #4cc9f0;
  margin-bottom: 20px;
  text-align: center;
}

.setting-group {
  margin-bottom: 25px;
}

/* 设置弹窗样式 */
.setting-group h4 {
  color: #4cc9f0;
  font-size: 1.3rem;
  margin-bottom: 15px;
  text-shadow: 0 0 10px rgba(76, 201, 240, 0.3);
}

.setting-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(76, 201, 240, 0.2);
}

.setting-item span:first-child {
  color: #e6e6e6;
  font-weight: 500;
  font-size: 1rem;
}

/* Ant Design Vue 滑块样式覆盖 */
.setting-item :deep(.ant-slider) {
  margin: 10px 0;
}

.setting-item :deep(.ant-slider-track) {
  background: linear-gradient(90deg, #4cc9f0, #2a8bb8);
}

.setting-item :deep(.ant-slider-handle) {
  border: 2px solid #4cc9f0;
  background: #fff;
}

.setting-item :deep(.ant-slider-handle:hover) {
  border-color: #2a8bb8;
}

.setting-item :deep(.ant-slider-rail) {
  background: rgba(255, 255, 255, 0.1);
}

.setting-item :deep(.ant-slider-tooltip-inner) {
  background: #1a1a2e;
  border: 1px solid #4cc9f0;
  color: #4cc9f0;
}

.volume-value {
  color: #4cc9f0;
  font-weight: bold;
  font-size: 0.9rem;
  text-align: right;
}

/* 模态框操作按钮 */
.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  padding-top: 20px;
  border-top: 1px solid rgba(76, 201, 240, 0.2);
}

.modal-actions .save-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-actions .save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(76, 201, 240, 0.4);
  background: linear-gradient(45deg, #2a8bb8, #1a5a7a);
}

.modal-actions .close-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #e6e6e6;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.modal-actions .close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

/* Ant Design Vue 按钮样式覆盖 */
.modal-actions :deep(.ant-btn) {
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.modal-actions :deep(.ant-btn-primary) {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  border: none;
  box-shadow: 0 4px 12px rgba(76, 201, 240, 0.3);
}

.modal-actions :deep(.ant-btn-primary:hover) {
  background: linear-gradient(45deg, #2a8bb8, #1a5a7a);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(76, 201, 240, 0.4);
}

.modal-actions :deep(.ant-btn:not(.ant-btn-primary)) {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #e6e6e6;
}

.modal-actions :deep(.ant-btn:not(.ant-btn-primary):hover) {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

/* 提示消息样式 */
.game-message {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 20px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  z-index: 1000;
  animation: slideDown 0.3s ease-out;
  max-width: 80%;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.game-message.success {
  background: linear-gradient(45deg, #4caf50, #45a049);
  border-left: 4px solid #2e7d32;
}

.game-message.error {
  background: linear-gradient(45deg, #f44336, #d32f2f);
  border-left: 4px solid #b71c1c;
}

.game-message.info {
  background: linear-gradient(45deg, #2196f3, #1976d2);
  border-left: 4px solid #0d47a1;
}

@keyframes slideDown {
  from {
    transform: translateX(-50%) translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}

/* 模态框整体样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border: 2px solid rgba(76, 201, 240, 0.3);
  border-radius: 12px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
  animation: modalSlideIn 0.3s ease-out;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}

@keyframes modalSlideIn {
  from {
    transform: scale(0.8) translateY(-50px);
    opacity: 0;
  }
  to {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

.modal-content h3 {
  color: #4cc9f0;
  font-size: 1.5rem;
  margin-bottom: 20px;
  text-align: center;
  text-shadow: 0 0 10px rgba(76, 201, 240, 0.3);
}

/* 复选框样式 */
.setting-item input[type="checkbox"] {
  margin-right: 10px;
  transform: scale(1.2);
}

.setting-item input[type="checkbox"]:checked {
  accent-color: #4cc9f0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .modal-content {
    padding: 20px;
    margin: 20px;
  }
  
  .setting-item {
    padding: 12px;
  }
  
  .modal-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .modal-actions :deep(.ant-btn) {
    width: 100%;
    justify-content: center;
  }
}
</style>

    <!-- 游戏控制面板 -->
    <div class="game-controls">
      <button @click="toggleInventory" class="control-btn" :class="{'active': showInventory}">
        <span>🎒</span>
        物品栏 ({{ inventory.length }})
      </button>
      <button @click="$router.push('/settings')" class="control-btn">
        <span>⚙️</span>
        设置
      </button>
      <button @click="showMessage('开发中...', 'info')" class="control-btn">
        <span>📖</span>
        查看探索历史
      </button>
    </div>

    <!-- 结束场景特殊处理 -->
    <div v-if="isFinalScene" class="final-scene-actions">
      <button @click="restartGame" class="restart-btn">
        🔄 重新开始
      </button>
      <button @click="backToMenu" class="back-btn">
        🏠 返回主菜单
      </button>
      <button @click="showSceneHistory" class="history-btn">
        📖 查看探索历史
      </button>
    </div>

    <!-- 设置模态框 -->
    <div v-if="showSettings" class="modal-overlay" @click="showSettings = false">
      <div class="modal-content" @click.stop>
        <h3>游戏设置</h3>
        
        <div class="setting-group">
          <h4>游戏设置</h4>
          <label class="setting-item">
            <input type="checkbox" :checked="settings.voiceEnabled" @change="handleCheckboxChange('voiceEnabled', $event.target.checked)">
            <span>自动播放语音旁白</span>
          </label>
          <label class="setting-item">
            <input type="checkbox" :checked="settings.showHints" @change="handleCheckboxChange('showHints', $event.target.checked)">
            <span>显示游戏提示</span>
          </label>
          <label class="setting-item">
            <input type="checkbox" :checked="settings.saveProgress" @change="handleCheckboxChange('saveProgress', $event.target.checked)">
            <span>自动保存进度</span>
          </label>
        </div>

        <div class="setting-group">
          <h4>音频设置</h4>
          <label class="setting-item">
            <span>主音量</span>
            <div class="volume-slider">
              <a-slider v-model.number="settings.masterVolume" @change="updateMasterVolume" :min="0" :max="100" :tooltip-visible="true" />
            </div>
            <span class="volume-value" :class="{'zero': settings.masterVolume === 0}">{{ settings.masterVolume }}%</span>
          </label>
          <label class="setting-item">
            <span>背景音乐</span>
            <div class="volume-slider">
              <a-slider v-model.number="settings.musicVolume" @change="updateMusicVolume" :min="0" :max="100" :tooltip-visible="true" />
            </div>
            <span class="volume-value" :class="{'zero': settings.musicVolume === 0}">{{ settings.musicVolume }}%</span>
          </label>
          <label class="setting-item">
            <span>音效</span>
            <div class="volume-slider">
              <a-slider v-model.number="settings.sfxVolume" @change="updateSfxVolume" :min="0" :max="100" :tooltip-visible="true" />
            </div>
            <span class="volume-value" :class="{'zero': settings.sfxVolume === 0}">{{ settings.sfxVolume }}%</span>
          </label>
        </div>

        <div class="modal-actions">
          <a-button type="primary" @click="saveAllSettingsAndClose" class="save-btn">
            <template #icon>
              <span>💾</span>
            </template>
            保存并应用
          </a-button>
          <a-button @click="showSettings = false" class="close-btn">关闭</a-button>
        </div>
      </div>
    </div>