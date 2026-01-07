<template>
  <div class="game-scene">
    <!-- 场景图片 -->
    <div v-if="currentScene" class="scene-image-container">
      <img
        v-if="currentScene.image"
        :src="currentScene.image"
        :alt="currentScene.title"
        class="scene-image"
        @load="onImageLoad"
      />

      <div class="image-overlay">
        <!-- 场景标题和进度 -->
        <!-- <div class="scene-title">
          <h2>{{ currentScene.title }}</h2>
          <div class="progress-bar">
            <div
              class="progress-fill"
              :style="{ width: progressPercent + '%' }"
            ></div>
          </div>
          <div class="progress-text">
            {{ visitedScenes.length }} / {{ totalScenes }} 场景已探索
          </div>
        </div> -->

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

          <!-- 语音文本（旁白）显示区域 -->
          <div
            v-if="currentScene.voiceText && settings.voiceEnabled"
            class="voice-text"
            :class="{ 'voice-playing': isPlayingVoice }"
          >
            <div class="voice-text-content">
              <span class="voice-label">💬</span>
              <span class="voice-text-value">{{ currentScene.voiceText }}</span>
              <button 
                v-if="settings.voiceEnabled" 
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

    <!-- 物品栏 -->
    <!-- <div v-if="showInventory" class="inventory-section">
      <div class="inventory-title">🎒 物品栏 ({{ inventory.length }})</div>
      <div class="inventory-items">
        <div 
          v-for="item in inventory" 
          :key="item"
          @click="showItemDetails(item)"
          class="inventory-item"
          :class="{'item-new': newItems.has(item)}"
        >
          <span class="item-icon">{{ getItemIcon(item) }}</span>
          <span class="item-name">{{ item }}</span>
        </div>
      </div>
    </div> -->

    <!-- 游戏控制面板 -->
    <div class="game-controls">
      <!-- <button @click="toggleInventory" class="control-btn" :class="{'active': showInventory}">
        <span>🎒</span>
        物品栏 ({{ inventory.length }})
      </button> -->
      <button @click="$router.push('/settings')" class="control-btn">
        <span>⚙️</span>
        设置
      </button>
      <!-- <button @click="showMessage('开发中...', 'info')" class="control-btn">
        <span>📖</span>
        查看探索历史
      </button> -->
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
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";

export default {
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
        autoPlay: settings.autoPlay ?? true,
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
      // 动态计算storyData中的总场景数
      // 包括start、所有数字场景和ending场景
      const scenes = this.$store.getters["game/allScenes"];
      return scenes ? Object.keys(scenes).length : 44;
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
      console.log("🔍 检查音频系统状态...");
      console.log("音频模块状态:", {
        isInitialized: this.$store.getters["audio/isInitialized"],
        volumes: this.$store.getters["audio/volumes"],
        audioManager: this.$store.getters["audio/audioManager"],
      });

      console.log("设置模块状态:", {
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
        clearInterval(this.typewriterTimer);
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
      // textSpeed范围是1-5，速度1最慢，速度5最快
      const speedMap = {
        1: 200, // 最慢
        2: 100,
        3: 50,  // 正常
        4: 30,
        5: 15   // 最快
      };

      const speed = speedMap[this.settings.textSpeed] || speedMap[3];

      // 开始打字机效果
      this.typewriterTimer = setInterval(() => {
        if (index < fullText.length) {
          this.displayedTextLength++;
          index++;
        } else {
          // 文本显示完成，清除定时器
          clearInterval(this.typewriterTimer);
          this.typewriterTimer = null;
        }
      }, speed);
    },

    async revealText() {
      // 使用打字机效果代替原来的直接显示
      this.typewriterText();
    },

    toggleVoice() {
      if (this.isPlayingVoice) {
        this.stopAllVoices();
        this.isPlayingVoice = false;
      } else {
        if (this.settings.voiceEnabled && this.currentScene?.voiceText) {
          // 根据场景ID或文本特征选择对应的语音文件
          const voiceKey = this.getVoiceKeyForScene();
          console.log('🎤 开始播放语音:', voiceKey);
          this.playVoice({ key: voiceKey });
          this.isPlayingVoice = true;
        }
      }
    },

    getVoiceKeyForScene() {
      // 优先使用场景数据中指定的voice字段
      if (this.currentScene && this.currentScene.voice) {
        console.log('✅ 使用场景数据中指定的语音文件:', this.currentScene.voice);
        return this.currentScene.voice;
      }
      
      // 根据场景ID或文本内容选择对应的语音文件
      const sceneId = this.currentSceneId;
      console.log('🔍 获取语音文件，场景ID:', sceneId);
      
      // 如果是开始场景，使用voice_start
      if (sceneId === 'start') {
        console.log('✅ 使用开始场景语音文件');
        return 'voice_start';
      }
      
      // 如果是数字场景，可以根据数字范围映射不同语音文件
      if (sceneId && !isNaN(parseInt(sceneId))) {
        console.log('✅ 使用数字场景语音文件');
        return 'voice_start';
      }
      
      // 默认使用voice_start
      console.log('✅ 使用默认语音文件');
      return 'voice_start';
    },

    toggleInventory() {
      this.showInventory = !this.showInventory;
    },

    showItemDetails(item) {
      const itemData = this.getItemData(item);
      if (itemData) {
        this.selectedItem = itemData;
        this.showItemModal = true;
      }
    },

    getItemData(itemName) {
      // 简单的物品数据映射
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
        console.log("✅ 自动保存成功");
      } catch (error) {
        console.error("自动保存失败:", error);
      }
    },

    restartGame() {
      this.$store.dispatch("game/restartGame");
      this.showMessage("游戏已重新开始", "info");
    },

    backToMenu() {
      console.log("🏠 返回首页...");
      // 停止所有音频
      this.$store.dispatch("audio/cleanup");
      // 先更新Vuex状态
      this.$store.dispatch("game/backToMenu");
      // 然后跳转到主页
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
      if (this.settings.autoPlay && this.settings.voiceEnabled && this.currentScene?.voiceText) {
        // 根据场景ID或文本特征选择对应的语音文件
        const voiceKey = this.getVoiceKeyForScene();
        console.log('🎤 自动播放语音:', voiceKey);
        this.playVoice({ key: voiceKey });
        this.isPlayingVoice = true;
      }
    },
  },

  watch: {
    currentSceneId(newVal, oldVal) {
      if (newVal !== oldVal) {
        // 场景切换时停止当前播放的语音
        this.stopAllVoices();
        this.isPlayingVoice = false;
        // 场景切换时播放当前场景的环境音
        this.$nextTick(() => {
          this.playSceneAudio(this.currentScene);
          this.resetScrollPosition();
          // 使用打字机效果显示新场景的文本
          this.typewriterText();
          // 自动播放新场景的语音（如果有）
          this.playVoiceAutomatically();
        });
      }
    },
  },

  mounted() {
    this.checkAudioSystemStatus();
    // 使用打字机效果显示初始场景的文本
    this.typewriterText();
    // 进入游戏时播放初始场景的环境音
    this.playSceneAudio(this.currentScene);
    // 进入游戏时自动播放语音
    this.playVoiceAutomatically();
  },

  beforeUnmount() {
    if (this.isPlayingVoice) {
      this.stopAllVoices();
    }
  },
};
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
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.3) 50%,
    rgba(0, 0, 0, 0.8) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: 20px;
  color: white;
}

/* 主要内容区域 */
.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  height: calc(100vh - 200px);
  max-height: calc(100vh - 200px);
}

/* PC端布局 */
.desktop-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  justify-content: center;
}

/* 移动端布局 */
.mobile-layout {
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

/* 场景标题 */
.scene-title {
  text-align: center;
  margin-bottom: 20px;
}

/* 场景标题和进度 */
.scene-title {
  text-align: center;
  margin-bottom: 30px;
}

.scene-title h2 {
  font-size: 2.5rem;
  color: #4cc9f0;
  text-shadow: 0 0 20px rgba(76, 201, 240, 0.5);
  margin-bottom: 20px;
  animation: glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
  from {
    text-shadow: 0 0 20px rgba(76, 201, 240, 0.5);
  }
  to {
    text-shadow: 0 0 30px rgba(76, 201, 240, 0.8),
      0 0 40px rgba(76, 201, 240, 0.3);
  }
}

.progress-bar {
  width: 300px;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
  margin: 0 auto 10px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4cc9f0, #2a8bb8);
  transition: width 0.5s ease;
  border-radius: 4px;
}

.progress-text {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

/* PC端场景描述 */
.scene-description {
  max-width: 800px;
  text-align: center;
  font-size: 1.3rem;
  line-height: 1.8;
  margin-bottom: 20px;
  background: rgba(0, 0, 0, 0.3);
  padding: 20px;
  border-radius: 10px;
  border: 1px solid rgba(76, 201, 240, 0.3);
  backdrop-filter: blur(10px);
  max-height: 40vh;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: rgba(76, 201, 240, 0.5) rgba(0, 0, 0, 0.3);
  word-wrap: break-word;
}

/* 打字机文本容器 */
.typewriter-text {
  display: inline-block;
  text-align: center;
  white-space: pre-wrap;
  line-height: 1.8;
  font-size: 1.3rem;
}

/* 打字机字符样式 */
.typewriter-char {
  opacity: 0;
  transition: opacity 0.1s ease;
}

/* 可见字符样式 */
.typewriter-char.visible {
  opacity: 1;
}

/* 语音文本（旁白）样式 */
.voice-text {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 10px;
  padding: 15px 20px;
  margin-bottom: 20px;
  max-width: 800px;
  text-align: center;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.5s ease-in;
}

.voice-text.voice-playing {
  border-color: #4cc9f0;
  box-shadow: 0 0 20px rgba(76, 201, 240, 0.3);
  animation: pulse 1.5s ease-in-out infinite;
}

.voice-text-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.voice-label {
  font-size: 1.2rem;
  color: #4cc9f0;
}

.voice-text-value {
  font-size: 1.1rem;
  color: #e6e6e6;
  line-height: 1.6;
  font-style: italic;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  flex: 1;
  text-align: left;
}

.voice-control-btn {
  background: rgba(76, 201, 240, 0.1);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 5px;
  color: #4cc9f0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.voice-control-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: scale(1.05);
}

.voice-control-btn.voice-playing-btn {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 10px rgba(76, 201, 240, 0.2);
  }
  50% {
    box-shadow: 0 0 25px rgba(76, 201, 240, 0.4);
  }
  100% {
    box-shadow: 0 0 10px rgba(76, 201, 240, 0.2);
  }
}

/* 选择按钮 */
.choices {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 35vh;
  overflow-y: auto;
  overflow-x: hidden;
  padding-bottom: 20px;
  align-items: center;
  margin: 0 auto;
  flex-shrink: 0;
}

.choice-btn {
  width: 100%;
  max-width: 500px;
}

.choice-btn {
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid rgba(76, 201, 240, 0.5);
  color: white;
  padding: 15px 25px;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(5px);
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  text-align: left;
  word-wrap: break-word;
  white-space: normal;
  line-height: 1.4;
}

.choice-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-1px);
  box-shadow: 0 8px 25px rgba(76, 201, 240, 0.3);
}

.choice-btn.selected {
  background: rgba(76, 201, 240, 0.3);
  border-color: #4cc9f0;
  transform: scale(1.02);
}

.choice-btn.processing {
  opacity: 0.7;
  cursor: wait;
}

.choice-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.choice-text {
  display: block;
  width: 100%;
  word-wrap: break-word;
  white-space: normal;
  line-height: 1.4;
}

.choice-effect {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  font-size: 0.8rem;
  color: #4cc9f0;
  opacity: 0.7;
  z-index: 2;
  pointer-events: none;
  flex-shrink: 0;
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
  content: "新";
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
  background: rgba(76, 201, 240, 0.1);
  border: 1px solid rgba(76, 201, 240, 0.3);
  color: #4cc9f0;
  padding: 10px 15px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
}

.control-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-1px);
}

.control-btn.active {
  background: rgba(76, 201, 240, 0.3);
  border-color: #4cc9f0;
}

/* 结束场景特殊处理 */
.final-scene-actions {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.9);
  padding: 30px;
  border-radius: 15px;
  border: 2px solid #4cc9f0;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 1000;
  box-shadow: 0 0 30px rgba(76, 201, 240, 0.3);
}

.restart-btn,
.back-btn,
.history-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  border: none;
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.restart-btn:hover,
.back-btn:hover,
.history-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(76, 201, 240, 0.4);
}

/* 模态框 */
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
  z-index: 2000;
  backdrop-filter: blur(5px);
}

.modal-content {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 30px;
  border-radius: 15px;
  border: 1px solid rgba(76, 201, 240, 0.3);
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 0 30px rgba(76, 201, 240, 0.2);
}

.modal-content h3 {
  color: #4cc9f0;
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.item-details {
  text-align: center;
}

.item-icon-large {
  font-size: 4rem;
  margin-bottom: 15px;
}

.item-effects {
  margin-top: 15px;
}

.item-effects h4 {
  color: #4cc9f0;
  margin-bottom: 10px;
}

.item-effects ul {
  list-style: none;
  padding: 0;
}

.item-effects li {
  color: #e6e6e6;
  margin-bottom: 5px;
}

.close-btn {
  background: rgba(76, 201, 240, 0.2);
  border: 1px solid rgba(76, 201, 240, 0.5);
  color: #4cc9f0;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 20px;
  width: 100%;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(76, 201, 240, 0.3);
  border-color: #4cc9f0;
}

/* 游戏消息 */
.game-message {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 20px;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  z-index: 3000;
  animation: slideIn 0.3s ease;
  backdrop-filter: blur(10px);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.game-message.success {
  background: rgba(76, 175, 80, 0.9);
  border: 1px solid rgba(76, 175, 80, 0.5);
}

.game-message.error {
  background: rgba(244, 67, 54, 0.9);
  border: 1px solid rgba(244, 67, 54, 0.5);
}

.game-message.info {
  background: rgba(33, 150, 243, 0.9);
  border: 1px solid rgba(33, 150, 243, 0.5);
}

/* 加载状态 */
.game-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #4cc9f0;
  font-size: 1.2rem;
}

.loading-spinner {
  text-align: center;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .scene-image-container {
    min-height: 30%;
  }
  .image-overlay {
    padding: 15px;
  }

  .scene-title h2 {
    font-size: 1.8rem;
  }

  .scene-description {
    font-size: 1.1rem;
    padding: 15px;
    max-height: 35vh;
  }

  /* 移动端语音文本样式 */
  .voice-text {
    padding: 12px 15px;
    margin-bottom: 15px;
  }

  .voice-text-value {
    font-size: 1rem;
  }

  .choices {
    gap: 830;
    max-height: 25vh;
    padding-bottom: 15px;
  }

  .choice-btn {
    padding: 12px 18px;
    font-size: 0.95rem;
    text-align: left;
  }

  .game-controls {
    padding: 8px 12px;
    gap: 8px;
  }

  .control-btn {
    padding: 8px 10px;
    font-size: 0.85rem;
  }

  .final-scene-actions {
    padding: 15px;
    gap: 8px;
    width: 90%;
  }

  .modal-content {
    padding: 15px;
    margin: 15px;
  }

  .progress-bar {
    width: 250px;
  }
}

@media (max-width: 480px) {
  .image-overlay {
    padding: 10px;
  }

  .scene-title h2 {
    font-size: 1.5rem;
  }

  .scene-description {
    font-size: 1rem;
    padding: 12px;
    max-height: 30vh;
  }

  /* 小屏设备语音文本样式 */
  .voice-text {
    padding: 10px 12px;
    margin-bottom: 12px;
  }

  .voice-text-value {
    font-size: 0.95rem;
  }

  .choices {
    gap: 6px;
    /* max-height: 20vh; */
  }

  .choice-btn {
    padding: 10px 15px;
    font-size: 0.9rem;
    min-height: 45px;
    text-align: left;
  }

  .progress-bar {
    width: 200px;
  }

  .game-controls {
    padding: 14px 10px;
  }

  .control-btn {
    padding: 6px 8px;
    font-size: 0.8rem;
  }
}
</style>