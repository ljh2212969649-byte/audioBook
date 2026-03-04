<template>
  <div class="game-scene" @click="onUserInteraction">
    <!-- 场景图片 -->
    <div v-if="currentScene" class="scene-image-container">
      <img
        v-if="currentScene.image"
        :src="currentScene.image"
        :alt="currentScene.title"
        class="scene-image"
        @load="onImageLoad"
        loading="lazy"
      />

      <div class="image-overlay">
        <!-- 页头标题区域 -->
        <div class="header-title">
          <div class="cafe-logo">
            <span class="logo-icon">☕</span>
            <h1 class="cafe-name">拾光咖啡馆</h1>
            <span class="logo-icon">☕</span>
          </div>
        
        </div>
        
        <!-- 主要内容区域 -->
        <div class="content-area">
          <!-- 场景描述 -->
          <div
            class="scene-description"
            ref="sceneDescription"
          >
            <div 
              v-if="currentScene?.text" 
              class="typewriter-text"
            >
              <span 
                v-for="(char, index) in currentScene.text" 
                :key="index"
                class="typewriter-char"
                :class="{ 'visible': index < displayedTextLength }"
              >
                {{ char }}
              </span>
            </div>
          </div>



          <!-- 选择按钮 -->
          <div class="choices">
            <button
              v-for="choice in currentScene.choices"
              :key="choice.id"
              @click="makeChoice(choice)"
              :disabled="selectedChoice === choice.id || isProcessingChoice"
              :class="[
                'choice-btn',
                { selected: selectedChoice === choice.id },
                { processing: isProcessingChoice },
              ]"
            >
              <span class="choice-text">{{ choice.text }}</span>
              <span v-if="choice.addItem" class="choice-effect">
                +{{ choice.addItem.icon }} {{ choice.addItem.name }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-else class="game-loading">
      <div class="loading-spinner">加载游戏场景中...</div>
    </div>

    <!-- 游戏控制面板 -->
    <div class="game-controls">
      <button @click="showSettings = true" class="control-btn">
        <span>⚙️</span>
        设置
      </button>
      <button @click="backToMenu" class="control-btn back-home-btn">
        <span>🏠</span>
        返回首页
      </button>
    </div>

    <!-- 结束场景特殊处理 -->
    <div v-if="isFinalScene" class="final-scene-actions">
      <button @click="restartGame" class="restart-btn">🔄 重新开始</button>
      <button @click="backToMenu" class="back-btn">🏠 返回主菜单</button>
      <button @click="showSceneHistory" class="history-btn">
        📖 查看探索历史
      </button>
    </div>
    
    <!-- 侧边旁白面板 -->
    <div v-if="currentScene.voiceText && settings.voiceEnabled" class="voice-panel-container">
      <!-- 切换按钮 -->
      <button 
        @click="toggleVoicePanel" 
        class="voice-toggle-btn"
        :class="{ 'open': isVoicePanelOpen }"
        :title="isVoicePanelOpen ? '收起旁白' : '显示旁白'"
      >
        💬
      </button>
      
      <!-- 旁白内容面板 -->
      <div 
        class="voice-content-panel"
        :class="{ 'open': isVoicePanelOpen }"
      >
        <div class="voice-panel-header">
          <h3>旁白</h3>
          <button @click="toggleVoicePanel" class="voice-panel-close">×</button>
        </div>
        <div class="voice-panel-body">
          <div class="voice-text-content">
            <span class="voice-text-value">{{ currentScene.voiceText }}</span>
            <button 
              @click="toggleVoice" 
              class="voice-control-btn"
              :class="{ 'voice-playing-btn': isPlayingVoice }"
              :title="isPlayingVoice ? '停止朗读' : '播放语音'"
            >
              <span v-if="!isPlayingVoice">🔊</span>
              <span v-else>🔇</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 物品详情模态框 -->
    <div
      v-if="showItemModal"
      class="modal-overlay"
      @click="showItemModal = false"
    >
      <div class="modal-content" @click.stop>
        <h3>{{ selectedItem?.name }}</h3>
        <div class="item-details">
          <div class="item-icon-large">{{ selectedItem?.icon }}</div>
          <p>{{ selectedItem?.description }}</p>
          <div v-if="selectedItem?.effects" class="item-effects">
            <h4>效果:</h4>
            <ul>
              <li v-for="effect in selectedItem.effects" :key="effect">
                {{ effect }}
              </li>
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
    
    <!-- 设置弹窗 -->
    <Settings v-model:visible="showSettings" />

    <!-- 页脚 -->
    <!-- <footer class="footer">
      <div class="footer-content">
        <p class="copyright">© 2026 拾光咖啡馆</p>
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          class="icp"
        >
          京ICP备2026006925号
        </a>
      </div>
    </footer> -->
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import Settings from './Settings.vue';

export default {
  components: {
    Settings
  },
  name: "GameScene",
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
        newItems: new Set(),
        displayedTextLength: 0,
        typewriterTimer: null,
        isVoicePanelOpen: false, // 控制旁白面板显示/隐藏
        audioUnlocked: false, // 跟踪音频是否已解锁（针对移动端）
        showSettings: false, // 控制设置弹窗显示/隐藏
      };
    },
  computed: {
    ...mapState("game", [
      "currentSceneId",
      "inventory",
      "visitedScenes",
      "gameState",
    ]),
    ...mapState("settings", ["gameSettings"]),
    ...mapGetters("game", ["isFinalScene"]),
    ...mapGetters("audio", ["volumes"]),

    // 正确获取当前场景
    currentScene() {
      return this.$store.getters["game/currentScene"];
    },

    // 音量设置从设置模块加载，确保与首页同步
    settings() {
      const settings = this.gameSettings || {};
      return {
        masterVolume: settings.masterVolume ?? 70,
        musicVolume: settings.musicVolume ?? 70,
        sfxVolume: settings.sfxVolume ?? 70,
        voiceVolume: settings.voiceVolume ?? 100,
        voiceEnabled: settings.voiceEnabled ?? true,
        showHints: settings.showHints ?? true,
        saveProgress: settings.saveProgress ?? true,
        textSpeed: settings.textSpeed ?? 3,
      };
    },

    progressPercent() {
      const visited = this.visitedScenes.length;
      const total = this.totalScenes;
      return total > 0 ? (visited / total) * 100 : 0;
    },

    totalScenes() {
      // 从缓存获取总场景数，避免重复计算
      return this.$store.state.game.totalScenes || 44;
    },
  },
  methods: {
    ...mapActions("game", [
      "loadScene",
      "makeChoice",
      "addToInventory",
      "saveGame",
    ]),
    ...mapActions("settings", ["updateSetting"]),
    ...mapActions("audio", ["updateVolume", "playVoice", "stopAllVoices", "playSceneAudio"]),

    checkAudioSystemStatus() {
      this.$log("🔍 检查音频系统状态...");
      this.$log("音频模块状态:", {
        isInitialized: this.$store.getters["audio/isInitialized"],
        volumes: this.$store.getters["audio/volumes"],
        audioManager: this.$store.getters["audio/audioManager"],
      });

      this.$log("设置模块状态:", {
        masterVolume: this.settings?.masterVolume,
        sfxVolume: this.settings?.sfxVolume,
        voiceVolume: this.settings?.voiceVolume,
      });
    },

    async onImageLoad() {
      this.imageLoaded = true;
    },

    async makeChoice(choice) {
      if (this.isProcessingChoice) return;

      this.selectedChoice = choice.id;
      this.isProcessingChoice = true;

      try {
        if (choice.effect) {
          await this.executeChoiceEffect(choice);
        }

        setTimeout(async () => {
          await this.loadScene(choice.next);
          this.selectedChoice = null;
          this.isProcessingChoice = false;

          if (this.settings.saveProgress) {
            this.autoSave();
          }
        }, 500);
      } catch (error) {
        console.error("选择处理失败:", error);
        this.isProcessingChoice = false;
        this.selectedChoice = null;
      }
    },

    async executeChoiceEffect(choice) {
      if (choice.addItem) {
        const item = choice.addItem;
        this.addToInventory(item);
        this.newItems.add(item);
        this.showMessage(`获得物品: ${item}`, "success");

        setTimeout(() => {
          this.newItems.delete(item);
        }, 3000);
      }

      if (choice.specialEffect) {
        await this.handleSpecialEffect(choice.specialEffect);
      }
    },

    async handleSpecialEffect(effect) {
      switch (effect.type) {
        case "fadeTransition":
          await this.fadeTransition();
          break;
        case "revealText":
          await this.revealText();
          break;
        default:
          console.warn("未知特殊效果:", effect);
      }
    },

    async fadeTransition() {
      return new Promise((resolve) => {
        const overlay = document.createElement("div");
        overlay.className = "fade-overlay";
        document.body.appendChild(overlay);

        requestAnimationFrame(() => {
          overlay.style.opacity = "1";
          setTimeout(() => {
            document.body.removeChild(overlay);
            resolve();
          }, 800);
        });
      });
    },

    // 打字机效果显示文本
    typewriterText() {
      // 清除之前的定时器
      if (this.typewriterTimer) {
        clearTimeout(this.typewriterTimer);
        this.typewriterTimer = null;
      }

      if (!this.currentScene?.text) {
        this.displayedTextLength = 0;
        return;
      }

      const fullText = this.currentScene.text;
      let index = 0;
      this.displayedTextLength = 0;

      // 根据textSpeed设置计算打字速度（单位：毫秒/字符）
      const speedMap = {
        1: 200, // 最慢
        2: 100,
        3: 50,  // 正常
        4: 30,
        5: 15   // 最快
      };

      const speed = speedMap[this.settings.textSpeed] || speedMap[3];

      // 使用 setTimeout 优化打字机效果（减少CPU占用）
      const typewriterLoop = () => {
        if (index < fullText.length) {
          this.displayedTextLength++;
          index++;
          this.typewriterTimer = setTimeout(typewriterLoop, speed);
        } else {
          // 文本显示完成
          this.typewriterTimer = null;
        }
      };

      this.typewriterTimer = setTimeout(typewriterLoop, speed);
    },

    async revealText() {
      this.typewriterText();
    },

    toggleVoice() {
      if (this.isPlayingVoice) {
        this.stopAllVoices();
        this.isPlayingVoice = false;
      } else {
        if (this.settings.voiceEnabled && this.currentScene?.voiceText) {
          const voiceKey = this.getVoiceKeyForScene();
          this.$log('🎤 开始播放语音:', voiceKey);
          this.playVoice({ key: voiceKey });
          this.isPlayingVoice = true;
        }
      }
    },

    getVoiceKeyForScene() {
      if (this.currentScene && this.currentScene.voice) {
        return this.currentScene.voice;
      }
      
      const sceneId = this.currentSceneId;
      
      if (sceneId === 'start') {
        return 'voice_start';
      }
      
      if (sceneId && !isNaN(parseInt(sceneId))) {
        return 'voice_start';
      }
      
      return 'voice_start';
    },

    showItemDetails(item) {
      const itemData = this.getItemData(item);
      if (itemData) {
        this.selectedItem = itemData;
        this.showItemModal = true;
      }
    },

    getItemData(itemName) {
      const items = {
        咖啡豆: {
          name: "咖啡豆",
          icon: "🫘",
          description: "新鲜烘焙的咖啡豆，散发着诱人的香气。",
          effects: ["可用于制作咖啡", "提升精神"],
        },
        牛奶: {
          name: "牛奶",
          icon: "🥛",
          description: "新鲜的牛奶，质地醇厚。",
          effects: ["可用于制作拿铁", "增加口感"],
        },
        糖: {
          name: "糖",
          icon: "🍬",
          description: "细腻的白糖。",
          effects: ["可调节甜度", "增加风味"],
        },
      };
      return items[itemName] || null;
    },

    getItemIcon(item) {
      const itemData = this.getItemData(item);
      return itemData?.icon || "📦";
    },

    showMessage(text, type = "info") {
      this.message = { text, type };
      setTimeout(() => {
        this.message = null;
      }, 3000);
    },

    autoSave() {
      try {
        this.saveGame();
        this.$log("✅ 自动保存成功");
      } catch (error) {
          this.$error("自动保存失败:", error);
      }
    },

    restartGame() {
      this.$store.dispatch("game/restartGame");
      this.showMessage("游戏已重新开始", "info");
    },

    backToMenu() {
      this.$log("🏠 返回首页...");
      this.$store.dispatch("audio/cleanup");
      this.$store.dispatch("game/backToMenu");
      this.$router.push("/");
    },

    showSceneHistory() {
      const history = this.visitedScenes
        .map((id) => {
          const scene = this.$store.getters["game/getSceneById"](id);
          return scene?.title || id;
        })
        .join(" → ");

      alert(`你的探索路径:\n${history}`);
    },

    // 重置场景描述滚动位置到顶部
    resetScrollPosition() {
      if (this.$refs.sceneDescription) {
        this.$refs.sceneDescription.scrollTop = 0;
      }
    },

    // 自动播放语音
    playVoiceAutomatically() {
      if (this.settings.voiceEnabled && this.currentScene?.voiceText) {
        const voiceKey = this.getVoiceKeyForScene();
        this.$log('🎤 自动播放语音:', voiceKey);
        this.playVoice({ key: voiceKey });
        this.isPlayingVoice = true;
      }
    },
    
    // 切换旁白面板显示/隐藏
    toggleVoicePanel() {
      this.isVoicePanelOpen = !this.isVoicePanelOpen;
    },
    
    // 用户交互处理（针对移动端音频自动播放限制）
    onUserInteraction() {
      if (!this.audioUnlocked) {
        this.$log('🔓 用户首次交互，尝试解锁音频上下文...');
        this.$store.dispatch('audio/unlockAudioContext');
        this.audioUnlocked = true;
      }
    },
  },

  watch: {
    currentSceneId(newVal, oldVal) {
      if (newVal !== oldVal) {
        // 场景切换时停止当前播放的语音
        this.stopAllVoices();
        this.isPlayingVoice = false;
        
        // 停止打字机效果
        if (this.typewriterTimer) {
          clearTimeout(this.typewriterTimer);
          this.typewriterTimer = null;
        }
        
        // 场景切换时停止当前环境音效
        this.$store.dispatch('audio/stopAllAmbient');
        
        // 场景切换时播放当前场景的环境音
        this.$nextTick(() => {
          this.playSceneAudio(this.currentScene);
          this.resetScrollPosition();
          this.typewriterText();
          this.playVoiceAutomatically();
        });
      }
    },
},

  mounted() {
    this.checkAudioSystemStatus();
    this.typewriterText();
    this.playSceneAudio(this.currentScene);
    this.playVoiceAutomatically();
  },

  beforeUnmount() {
    console.log('🎮 GameScene 组件正在卸载...');
    
    // 停止所有音频
    if (this.isPlayingVoice) {
      this.stopAllVoices();
    }
    
    // 停止打字机效果
    if (this.typewriterTimer) {
      clearTimeout(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    
    // 清理翻页动画
    if (this.flipAnimation) {
      this.flipAnimation.pause();
      this.flipAnimation = null;
    }
    
    // 清理音频资源
    this.$store.dispatch('audio/cleanup');
    
    console.log('✅ GameScene 组件卸载完成');
  },
};
</script>

<style scoped>
/* 全局样式变量 */
:root {
  --primary-color: #4cc9f0;
  --secondary-color: #2a8bb8;
  --accent-color: #f72585;
  --bg-dark: rgba(17, 24, 39, 0.95);
  --bg-light: rgba(30, 41, 59, 0.9);
  --text-primary: #f9fafb;
  --text-secondary: #e5e7eb;
  --border-color: rgba(76, 201, 240, 0.3);
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.6);
  --shadow-glow: 0 0 20px rgba(76, 201, 240, 0.4);
  /* 咖啡主题颜色 */
  --coffee-dark: #4a3728;
  --coffee-medium: #8b5a2b;
  --coffee-light: #d2b48c;
  --coffee-accent: #f4a460;
}

.game-scene {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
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
  filter: brightness(0.7);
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
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.2) 0%,
    rgba(0, 0, 0, 0.4) 50%,
    rgba(0, 0, 0, 0.9) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  color: var(--text-primary);
}

/* 页头标题样式 */
.header-title {
  text-align: center;
  margin-bottom: 20px;
  animation: fadeInDown 0.8s ease-out;
}

.cafe-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 8px;
}

.cafe-name {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--coffee-light);
  text-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.8),
    0 0 20px rgba(210, 180, 140, 0.5);
  font-family: 'Georgia', serif;
  letter-spacing: 2px;
  margin: 0;
}

.cafe-slogan {
  font-size: 1.2rem;
  color: var(--text-secondary);
  font-style: italic;
  margin: 0;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
}

.logo-icon {
  font-size: 2.8rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes fadeInDown {
  0% {
    opacity: 0;
    transform: translateY(-30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* 主要内容区域 */
.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  padding-top: 20px;
  align-items: center;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  min-height: 0;
  gap: 25px;
}

/* 场景描述 - 增强版 */
.scene-description {
  max-width: 850px;
  text-align: center;
  font-size: 1.35rem;
  line-height: 2.0;
  background: var(--bg-dark);
  padding: 30px 40px;
  border-radius: 15px;
  border: 2px solid var(--border-color);
  backdrop-filter: blur(5px);
  max-height: 40vh;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: var(--shadow-lg), var(--shadow-glow);
  word-wrap: break-word;
  position: relative;
  transition: all 0.3s ease;
}



/* 打字机文本容器 */
.typewriter-text {
  display: inline-block;
  text-align: center;
  white-space: pre-wrap;
  line-height: 2.0;
  font-size: 1.35rem;
  color: var(--text-primary);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

/* 打字机字符样式 */
.typewriter-char {
  opacity: 0;
  transition: opacity 0.1s ease;
  color: var(--text-primary);
}

/* 可见字符样式 */
.typewriter-char.visible {
  opacity: 1;
  animation: textGlow 0.5s ease;
}

@keyframes textGlow {
  0% {
    text-shadow: 0 0 5px var(--primary-color);
  }
  100% {
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  }
}

/* 语音文本（旁白）样式 */
.voice-text {
  background: var(--bg-light);
  border: 2px solid var(--border-color);
  border-radius: 12px;
  padding: 20px 25px;
  margin-bottom: 10px;
  max-width: 800px;
  text-align: center;
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-md);
  animation: fadeInUp 0.6s ease;
  position: relative;
  overflow: hidden;
}

.voice-text::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
}

.voice-text.voice-playing {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md), 0 0 20px rgba(76, 201, 240, 0.3);
  animation: pulseVoice 2s ease-in-out infinite;
}

.voice-text-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.voice-label {
  font-size: 1.5rem;
  color: var(--primary-color);
  animation: float 3s ease-in-out infinite;
}

.voice-text-value {
  font-size: 1.15rem;
  color: var(--text-secondary);
  line-height: 1.7;
  font-style: italic;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  flex: 1;
  text-align: left;
}

.voice-control-btn {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border: none;
  border-radius: 50%;
  color: white;
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
  box-shadow: var(--shadow-md);
  font-size: 1.2rem;
}

.voice-control-btn:hover {
  transform: scale(1.1) rotate(15deg);
  box-shadow: var(--shadow-lg), 0 0 15px rgba(76, 201, 240, 0.5);
}

.voice-control-btn.voice-playing-btn {
  animation: pulse 1.5s ease-in-out infinite;
}

/* 侧边旁白面板样式 */
.voice-panel-container {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  z-index: 1000;
  display: flex;
  align-items: center;
}

/* 旁白切换按钮 */
.voice-toggle-btn {
  width: 60px;
  height: 60px;
  border-radius: 50% 0 0 50%;
  background: var(--primary-color);
  border: 2px solid var(--border-color);
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md), var(--shadow-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.voice-toggle-btn:hover {
  background: var(--secondary-color);
  transform: translateX(-5px);
  box-shadow: var(--shadow-lg), 0 0 20px rgba(76, 201, 240, 0.6);
}

.voice-toggle-btn.open {
  background: var(--accent-color);
  border-radius: 50%;
  transform: translateX(-280px);
}

/* 旁白内容面板 */
.voice-content-panel {
  position: fixed;
  top: 50%;
  right: -300px;
  transform: translateY(-50%);
  width: 300px;
  max-height: 80vh;
  background: var(--bg-dark);
  border: 2px solid var(--border-color);
  border-radius: 15px 0 0 15px;
  backdrop-filter: blur(20px);
  box-shadow: var(--shadow-lg), var(--shadow-glow);
  transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.voice-content-panel.open {
  right: 0;
}

/* 旁白面板头部 */
.voice-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
  border-bottom: 2px solid var(--border-color);
}

.voice-panel-header h3 {
  margin: 0;
  color: white;
  font-size: 1.3rem;
  font-weight: bold;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

/* 旁白面板关闭按钮 */
.voice-panel-close {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.voice-panel-close:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

/* 旁白面板内容 */
.voice-panel-body {
  padding: 20px;
  max-height: calc(80vh - 70px);
  overflow-y: auto;
}

/* 旁白文本内容 */
.voice-text-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
  text-align: center;
}

.voice-text-value {
  font-size: 1.1rem;
  color: var(--text-primary);
  line-height: 1.8;
  text-align: justify;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  word-wrap: break-word;
}

/* 选择按钮容器 */
.choices {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 650px;
  max-height: 35vh;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 15px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  border: 1px solid rgba(76, 201, 240, 0.2);
  backdrop-filter: blur(10px);
  align-items: center;
  margin: 0 auto;
}

/* 选择按钮 - 增强版 */
.choice-btn {
  width: 100%;
  max-width: 550px;
  background: linear-gradient(135deg, var(--bg-dark), var(--bg-light));
  border: 3px solid var(--border-color);
  color: var(--text-primary);
  padding: 20px 30px;
  font-size: 1.15rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  word-wrap: break-word;
  white-space: normal;
  line-height: 1.6;
  box-shadow: var(--shadow-sm);
}

.choice-btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(76, 201, 240, 0.2), transparent);
  transition: all 0.6s ease;
}

.choice-btn:hover {
  background: linear-gradient(135deg, var(--bg-light), var(--bg-dark));
  border-color: var(--primary-color);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md), var(--shadow-glow);
  font-size: 1.2rem;
}

.choice-btn:hover::before {
  left: 100%;
}

.choice-btn.selected {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-color: var(--primary-color);
  transform: scale(1.05);
  box-shadow: var(--shadow-lg), 0 0 25px rgba(76, 201, 240, 0.5);
}

.choice-btn.processing {
  opacity: 0.8;
  cursor: wait;
  animation: buttonPulse 1.5s ease-in-out infinite;
}

.choice-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  filter: grayscale(70%);
}

.choice-text {
  display: block;
  width: 100%;
  word-wrap: break-word;
  white-space: normal;
  line-height: 1.6;
  z-index: 1;
  position: relative;
}

.choice-effect {
  position: absolute;
  top: -10px;
  right: -10px;
  transform: translateY(-50%);
  font-size: 0.9rem;
  color: var(--accent-color);
  background: rgba(255, 255, 255, 0.1);
  padding: 5px 10px;
  border-radius: 20px;
  border: 1px solid var(--accent-color);
  z-index: 2;
  pointer-events: none;
  flex-shrink: 0;
  animation: float 2s ease-in-out infinite;
  font-weight: bold;
}

/* 游戏控制 - 增强版 */
.game-controls {
  display: flex;
  gap: 15px;
  padding: 20px 30px;
  background: var(--bg-dark);
  border-top: 2px solid var(--border-color);
  flex-wrap: wrap;
  position: sticky;
  bottom: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
  box-shadow: 0 -5px 30px rgba(0, 0, 0, 0.8);
  justify-content: center;
}

.control-btn {
  background: linear-gradient(135deg, var(--bg-light), var(--bg-dark));
  border: 2px solid var(--border-color);
  color: var(--primary-color);
  padding: 12px 25px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.05rem;
  font-weight: 600;
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(10px);
}

.control-btn:hover {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-color: var(--primary-color);
  color: white;
  transform: translateY(-2px);
  box-shadow: var(--shadow-md), var(--shadow-glow);
}

.control-btn.active {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-color: var(--primary-color);
  color: white;
}

/* 结束场景特殊处理 */
.final-scene-actions {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--bg-dark);
  padding: 40px;
  border-radius: 20px;
  border: 3px solid var(--primary-color);
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 1000;
  box-shadow: var(--shadow-lg), 0 0 40px rgba(76, 201, 240, 0.6);
  backdrop-filter: blur(20px);
  min-width: 300px;
  max-width: 500px;
  width: 90%;
}

.restart-btn,
.back-btn,
.history-btn {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border: none;
  color: white;
  padding: 15px 25px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.restart-btn:hover,
.back-btn:hover,
.history-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: var(--shadow-lg), 0 0 20px rgba(76, 201, 240, 0.5);
  border-radius: 15px;
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(10px);
}

.modal-content {
  background: linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-light) 100%);
  padding: 40px;
  border-radius: 20px;
  border: 2px solid var(--border-color);
  max-width: 550px;
  width: 95%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: var(--shadow-lg), var(--shadow-glow);
  animation: modalSlideIn 0.5s ease;
}

.modal-content h3 {
  color: var(--primary-color);
  text-align: center;
  margin-bottom: 25px;
  font-size: 1.8rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.item-details {
  text-align: center;
}

.item-icon-large {
  font-size: 5rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

.item-effects {
  margin-top: 20px;
}

.item-effects h4 {
  color: var(--primary-color);
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.item-effects ul {
  list-style: none;
  padding: 0;
}

.item-effects li {
  color: var(--text-secondary);
  margin-bottom: 10px;
  font-size: 1.05rem;
  position: relative;
  padding-left: 25px;
}

.item-effects li::before {
  content: "✨";
  position: absolute;
  left: 0;
  top: 2px;
}

.close-btn {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border: none;
  color: white;
  padding: 12px 25px;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 25px;
  width: 100%;
  transition: all 0.3s ease;
  font-size: 1.05rem;
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

.close-btn:hover {
  background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
  transform: translateY(-2px);
  box-shadow: var(--shadow-md), var(--shadow-glow);
}

/* 游戏消息 */
.game-message {
  position: fixed;
  top: 25px;
  right: 25px;
  padding: 20px 25px;
  border-radius: 12px;
  color: white;
  font-weight: bold;
  z-index: 3000;
  animation: messageSlideIn 0.4s ease;
  backdrop-filter: blur(15px);
  border: 2px solid transparent;
  box-shadow: var(--shadow-lg);
  max-width: 350px;
}

.game-message.success {
  background: rgba(76, 175, 80, 0.95);
  border-color: rgba(76, 175, 80, 0.8);
}

.game-message.error {
  background: rgba(244, 67, 54, 0.95);
  border-color: rgba(244, 67, 54, 0.8);
}

.game-message.info {
  background: rgba(33, 150, 243, 0.95);
  border-color: rgba(33, 150, 243, 0.8);
}

/* 加载状态 */
.game-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: var(--primary-color);
  font-size: 1.5rem;
}

.loading-spinner {
  text-align: center;
  animation: loadingPulse 1.5s ease-in-out infinite;
  padding: 30px;
  border: 3px solid var(--border-color);
  border-radius: 15px;
  box-shadow: var(--shadow-lg);
}

/* 滚动条样式 */
.scene-description::-webkit-scrollbar,
.choices::-webkit-scrollbar {
  width: 8px;
}

.scene-description::-webkit-scrollbar-track,
.choices::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
}

.scene-description::-webkit-scrollbar-thumb,
.choices::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--primary-color), var(--secondary-color));
  border-radius: 10px;
  border: 2px solid rgba(0, 0, 0, 0.3);
}

/* 动画效果 */
@keyframes glow {
  from {
    text-shadow: 0 0 20px var(--primary-color);
  }
  to {
    text-shadow: 0 0 30px var(--primary-color),
      0 0 40px var(--secondary-color);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 10px var(--primary-color);
  }
  50% {
    box-shadow: 0 0 25px var(--primary-color), 0 0 40px var(--secondary-color);
  }
  100% {
    box-shadow: 0 0 10px var(--primary-color);
  }
}

@keyframes pulseVoice {
  0% {
    border-color: var(--border-color);
    box-shadow: var(--shadow-lg);
  }
  50% {
    border-color: var(--primary-color);
    box-shadow: var(--shadow-lg), 0 0 30px rgba(76, 201, 240, 0.5);
  }
  100% {
    border-color: var(--border-color);
    box-shadow: var(--shadow-lg);
  }
}

@keyframes buttonPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes messageSlideIn {
  from {
    transform: translateX(120%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes modalSlideIn {
  from {
    transform: translate(-50%, -50%) scale(0.7);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

@keyframes loadingPulse {
  0%, 100% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .scene-image-container {
    min-height: 35%;
  }
  
  .image-overlay {
    padding: 15px;
    justify-content: flex-end;
  }

  /* 移动端页头优化 */
  .header-title {
    margin-top: 15px;
    margin-bottom: 15px;
  }

  .cafe-name {
    font-size: 2rem;
    letter-spacing: 1px;
  }

  .cafe-slogan {
    font-size: 1rem;
  }

  .logo-icon {
    font-size: 2.2rem;
  }

  .cafe-logo {
    gap: 10px;
  }

  .content-area {
    gap: 20px;
  }

  /* 移动端文本区域 */
  .scene-description {
    font-size: 1.2rem;
    padding: 25px 20px;
    max-height: 40vh;
    line-height: 1.8;
  }

  .scene-description::before {
    font-size: 1.5rem;
    top: -10px;
  }

  .typewriter-text {
    font-size: 1.2rem;
    line-height: 1.8;
  }

  /* 移动端旁白面板调整 - 保持与PC端一致的侧边位置 */
  .voice-panel-container {
    position: fixed;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
    z-index: 1000;
    display: flex;
    align-items: center;
  }
  
  /* 旁白切换按钮 */
  .voice-toggle-btn {
    width: 55px;
    height: 55px;
    border-radius: 50% 0 0 50%;
    background: var(--primary-color);
    border: 2px solid var(--border-color);
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: var(--shadow-md), var(--shadow-glow);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  
  .voice-toggle-btn:hover {
    background: var(--secondary-color);
    transform: translateX(-5px);
    box-shadow: var(--shadow-lg), 0 0 20px rgba(76, 201, 240, 0.6);
  }
  
  .voice-toggle-btn.open {
    background: var(--accent-color);
    border-radius: 50%;
    transform: translateX(-280px);
  }
  
  /* 旁白内容面板 - 移动端侧边弹出 */
  .voice-content-panel {
    position: fixed;
    top: 50%;
    right: -300px;
    transform: translateY(-50%);
    width: 280px;
    max-height: 70vh;
    background: var(--bg-dark);
    border: 2px solid var(--border-color);
    border-radius: 15px 0 0 15px;
    backdrop-filter: blur(20px);
    box-shadow: var(--shadow-lg), var(--shadow-glow);
    transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
  }
  
  .voice-content-panel.open {
    right: 0;
    transform: translateY(-50%);
  }
  
  /* 调整面板头部 */
  .voice-panel-header {
    padding: 12px 15px;
  }
  
  .voice-panel-header h3 {
    font-size: 1.2rem;
  }
  
  .voice-panel-close {
    width: 28px;
    height: 28px;
    font-size: 1.1rem;
  }
  
  /* 调整面板内容 */
  .voice-panel-body {
    padding: 15px;
  }
  
  .voice-text-value {
    font-size: 1.1rem;
    line-height: 1.7;
  }
  
  .voice-control-btn {
    width: 45px;
    height: 45px;
    font-size: 1.2rem;
    margin: 0 auto;
  }
  
  /* 确保关闭按钮在面板内部 */
  .voice-panel-close {
    position: relative;
    z-index: 10;
  }

  .choices {
    gap: 12px;
    max-height: 30vh;
    padding: 12px;
    width: 95%;
  }

  .choice-btn {
    padding: 18px 20px;
    font-size: 1.05rem;
  }

  .game-controls {
    padding: 15px 20px;
    gap: 10px;
  }

  .control-btn {
    padding: 10px 18px;
    font-size: 0.95rem;
  }

  .final-scene-actions {
    padding: 25px;
    gap: 15px;
    width: 95%;
  }

  .modal-content {
    padding: 25px;
    margin: 20px;
  }

  .game-message {
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    max-width: 90%;
  }
}

@media (max-width: 480px) {
  .image-overlay {
    padding: 10px;
  }
  
  /* 小屏手机旁白面板优化 - 保持侧边位置 */
  .voice-content-panel {
    width: 260px;
    max-height: 75vh;
    right: -270px;
  }
  
  .voice-content-panel.open {
    right: 0;
  }
  
  .voice-toggle-btn {
    width: 50px;
    height: 50px;
    font-size: 1.4rem;
  }
  
  .voice-toggle-btn.open {
    transform: translateX(-260px);
  }
  
  /* 调整面板内部样式 */
  .voice-panel-header {
    padding: 10px 12px;
  }
  
  .voice-panel-header h3 {
    font-size: 1.1rem;
  }
  
  .voice-panel-body {
    padding: 12px;
  }
  
  .voice-text-value {
    font-size: 1.05rem;
    line-height: 1.6;
  }

  /* 小屏手机页头优化 */
  .header-title {
    margin-bottom: 12px;
  }

  .cafe-name {
    font-size: 1.6rem;
    letter-spacing: 0.5px;
  }

  .cafe-slogan {
    font-size: 0.9rem;
  }

  .logo-icon {
    font-size: 1.8rem;
  }

  .cafe-logo {
    gap: 8px;
  }

  .scene-description {
    font-size: 1.1rem;
    padding: 20px 15px;
    max-height: 40vh;
    line-height: 1.7;
  }

  .scene-description::before {
    font-size: 1.2rem;
    top: -8px;
    left: 15px;
  }

  .voice-text {
    padding: 15px 18px;
    margin-bottom: 12px;
  }

  .voice-text-value {
    font-size: 1rem;
  }

  .choices {
    gap: 10px;
    max-height: 25vh;
    padding: 10px;
  }

  .choice-btn {
    padding: 15px 18px;
    font-size: 1rem;
  }

  .choice-btn:hover {
    font-size: 1.05rem;
  }

  .game-controls {
    padding: 12px 15px;
    gap: 8px;
  }

  .control-btn {
    padding: 8px 15px;
    font-size: 0.9rem;
    gap: 6px;
  }

  .final-scene-actions {
    padding: 20px;
    gap: 12px;
  }

  .modal-content {
    padding: 20px;
    margin: 15px;
  }

  .game-message {
    top: 15px;
    right: 15px;
    padding: 12px 18px;
  }
}

/* 页脚样式 */
.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px 0;
  background: rgba(15, 52, 96, 0.3);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(76, 201, 240, 0.1);
  z-index: 1;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.copyright {
  color: rgba(230, 230, 230, 0.6);
  font-size: 0.9rem;
  margin: 0;
}

.icp {
  color: rgba(230, 230, 230, 0.5);
  font-size: 0.8rem;
  margin: 0;
  text-decoration: none;
  transition: color 0.3s ease;
}

.icp:hover {
  color: rgba(76, 201, 240, 0.8);
}

/* 页脚响应式设计 */
@media (max-width: 768px) {
  .footer {
    padding: 15px 0;
  }
  
  .copyright {
    font-size: 0.8rem;
  }
  
  .icp {
    font-size: 0.7rem;
  }
}
</style>