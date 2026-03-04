<template>
  <div class="game-start">
    <!-- 欢迎弹窗 -->
    <div v-if="showWelcomeModal" class="modal-overlay welcome-overlay" @click="closeWelcomeModal">
      <div class="modal-content welcome-content" @click.stop>
        <div class="welcome-header">
          <div class="welcome-icon">✨</div>
          <h3>感谢你打开这个故事</h3>
        </div>
        <div class="welcome-body">
          <p>这里面的每一个字句、每一段声音，都像在深夜精心打磨的星星。</p>
          <p>为了能让这样的星星继续被点亮，为它找到真正的归宿——如果你喜欢这个故事，有个小小的不情之请：</p>
          <p class="highlight-text">请不要分享这个apk。真正的魔法，值得在最初的地方被完整地遇见。</p>
          <!-- <p>请你，也邀请未来的朋友们，移步到我的官方小站支持它。在那里，你会获得最新的更新、完整的体验以及与我交流的机会。</p> -->
          <p>你的每一次直接支持，都是我继续创作下一个世界的全部动力。</p>
          <p class="tip-text">💡 提示：在完整体验完前请尽量不要清除应用数据，这会导致您的进度丢失</p>
        </div>
        <div class="welcome-footer">
          <label class="checkbox-label">
            <input type="checkbox" v-model="dontShowAgain" />
            <span class="checkmark"></span>
            不再显示此提示
          </label>
          <button @click="closeWelcomeModal" class="confirm-btn welcome-confirm-btn">我知道了</button>
        </div>
      </div>
    </div>

    <div class="start-container">
      <div class="start-header">
        <h1 class="start-title">拾光咖啡馆</h1>
        <p class="start-subtitle"></p>
        <div class="title-decoration">
          <div class="coffee-cup">☕</div>
          <div class="time-symbol">🕛</div>
          <div class="book-symbol">📖</div>
        </div>
      </div>

      <div class="start-buttons">
        <button @click="handleStartNewGame" class="start-btn">
          <span class="btn-icon">🚪</span>
          进入故事
        </button>
        <button v-if="hasGameSave" @click="handleContinueGame" class="continue-btn">
          <span class="btn-icon">▶</span>
          继续故事
        </button>
        <!-- <button @click="showLoadModal = true" class="secondary-btn">
          <span class="btn-icon">📂</span>
          加载存档
        </button> -->
        <button @click="showCredits = true" class="secondary-btn">制作人员</button>
        <button @click="showSettings = true" class="secondary-btn">设置</button>
        <!-- 管理员入口 -->
        <!-- <button @click="showAdminModal = true" class="secondary-btn" style="opacity: 0.7;">
          <span class="btn-icon">🔧</span>
          管理员入口
        </button> -->
      </div>
    </div>

    <!-- 加载存档模态框 -->
    <div v-if="showLoadModal" class="modal-overlay" @click="showLoadModal = false">
      <div class="modal-content" @click.stop>
        <h3>加载存档</h3>
        <div class="save-slots">
          <div v-for="slot in saveSlots" :key="slot.id" class="save-slot" @click="loadGame(slot)">
            <div class="slot-info">
              <strong>存档位 {{ slot.id }}</strong>
              <span v-if="slot.data">场景: {{ slot.data.currentSceneId }}</span>
              <span v-if="slot.data">时间: {{ formatTime(slot.data.timestamp) }}</span>
              <span v-else class="empty-slot">空存档位</span>
            </div>
          </div>
        </div>
        <button @click="showLoadModal = false" class="close-btn">关闭</button>
      </div>
    </div>
    <!-- 设置弹窗 -->
    <Settings v-model:visible="showSettings" />
    
    <!-- 制作人员弹窗 -->
    <div v-if="showCredits" class="modal-overlay" @click="showCredits = false">
      <div class="modal-content" @click.stop>
        <h3>制作人员</h3>
        <div class="credits-content">
          <p><strong>策划 & 编程:</strong> 翎雪、AI</p>
          <p><strong>美术设计:</strong> 翎雪、AI</p>
          <p><strong>音效制作:</strong> 翎雪、AI、开源音频库</p>
          <p><strong>问题 & 建议:</strong> 2212969649@qq.com</p>
        </div>
        <button @click="showCredits = false" class="close-btn">关闭</button>
      </div>
    </div>

    <!-- 管理员入口 -->
    <div v-if="showAdminModal" class="modal-overlay" @click="showAdminModal = false">
      <div class="modal-content" @click.stop>
        <h3>管理员入口</h3>
        <div class="admin-content">
          <p>请输入场景ID (例如: A1, A10, A22):</p>
          <input 
            v-model="adminSceneId" 
            type="text" 
            class="admin-input"
            placeholder="输入场景ID"
            maxlength="10"
            @keyup.enter="handleAdminJump"
          />
          <div class="error-message" v-if="adminError">{{ adminError }}</div>
        </div>
        <div class="admin-buttons">
          <button @click="handleAdminJump" class="confirm-btn">跳转</button>
          <button @click="showAdminModal = false; clearAdminForm()" class="cancel-btn">取消</button>
        </div>
      </div>
    </div>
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
import { mapGetters, mapActions } from 'vuex'
import Settings from './Settings.vue'

export default {
  components: {
    Settings
  },
  name: 'GameStart',
  data() {
    return {
      showLoadModal: false,
      showCredits: false,
      showSettings: false,
      showAdminModal: false,
      showWelcomeModal: false,
      dontShowAgain: false,
      adminSceneId: '',
      adminError: '',
      saveSlots: [
        { id: 1, data: null },
        { id: 2, data: null },
        { id: 3, data: null }
      ]
    }
  },
  computed: {
    ...mapGetters('game', ['hasGameSave'])
  },
  methods: {
    ...mapActions('game', ['startNewGame', 'continueGame', 'loadGameFromSave', 'adminJumpToScene']),
    
    async handleStartNewGame() {
      await this.startNewGame()
      // 路由跳转到游戏页面
      this.$router.push('/game')
    },
    
    async handleContinueGame() {
      await this.continueGame()
      // 路由跳转到游戏页面
      this.$router.push('/game')
    },
    
    async loadGame(slot) {
      if (slot.data) {
        await this.loadGameFromSave(slot.data)
        this.$router.push('/game')
        this.showLoadModal = false
      }
    },
    
    formatTime(timestamp) {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    
    // 管理员跳转处理
    async handleAdminJump() {
      this.adminError = ''
      const sceneId = this.adminSceneId.trim().toUpperCase()
      
      // 验证输入
      if (!sceneId) {
        this.adminError = '请输入场景ID'
        return
      }
      
      if (!/^[A-Za-z0-9]+$/.test(sceneId)) {
        this.adminError = '场景ID只能包含字母和数字'
        return
      }
      
      // 调用Vuex action进行跳转
      const result = await this.adminJumpToScene(sceneId)
      
      if (result.success) {
        // 跳转到游戏页面
        this.$router.push('/game')
        this.showAdminModal = false
        this.clearAdminForm()
      } else {
        this.adminError = result.message
      }
    },
    
    // 清空管理员表单
    clearAdminForm() {
      this.adminSceneId = ''
      this.adminError = ''
    },

    // 关闭欢迎弹窗
    closeWelcomeModal() {
      if (this.dontShowAgain) {
        localStorage.setItem('cafe_game_welcome_shown', 'true')
      }
      this.showWelcomeModal = false
    }
  },
  
  async mounted() {
    // 检查是否需要显示欢迎弹窗
    const hasSeenWelcome = localStorage.getItem('cafe_game_welcome_shown')
    if (!hasSeenWelcome) {
      // 延迟显示，让页面先加载完成
      setTimeout(() => {
        this.showWelcomeModal = true
      }, 500)
    }

    // 加载存档槽信息
    for (let i = 0; i < 3; i++) {
      const saveData = localStorage.getItem(`cafe_game_save_${i + 1}`)
      if (saveData) {
        this.saveSlots[i].data = JSON.parse(saveData)
      }
    }
  }
}
</script>

<style scoped>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(to bottom, #0f3460, #16213e, #1a1a2e);
  color: #e6e6e6;
  min-height: 100vh;
  overflow-x: hidden;
}

/* 游戏开始页面容器 */
.game-start {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(to bottom, #0f3460, #16213e, #1a1a2e);
}

.game-start::before {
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

/* 主容器 */
.start-container {
  text-align: center;
  background: rgba(22, 33, 62, 0.8);
  border-radius: 20px;
  padding: 60px 40px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(76, 201, 240, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 90%;
  position: relative;
  z-index: 1;
}

/* 标题区域 */
.start-header {
  margin-bottom: 50px;
}

.start-title {
  font-size: 3.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #4cc9f0, #a8dadc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 10px;
  text-shadow: 0 0 30px rgba(76, 201, 240, 0.3);
}

.start-subtitle {
  font-size: 1.2rem;
  color: #a9a9b8;
  margin-bottom: 30px;
  font-weight: 300;
}

/* 装饰元素 */
.title-decoration {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.coffee-cup, .time-symbol, .book-symbol {
  font-size: 2rem;
  animation: float 3s ease-in-out infinite;
  opacity: 0.8;
}

.time-symbol {
  animation-delay: -1s;
}

.book-symbol {
  animation-delay: -2s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* 按钮区域 */
.start-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.start-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  border: none;
  padding: 18px 30px;
  border-radius: 12px;
  font-size: 1.3rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(76, 201, 240, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.start-btn:hover {
  background: linear-gradient(45deg, #2a8bb8, #4cc9f0);
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(76, 201, 240, 0.4);
}

.continue-btn {
  background: linear-gradient(45deg, #ff6b6b, #ee5a52);
  color: white;
  border: none;
  padding: 16px 30px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.continue-btn:hover {
  background: linear-gradient(45deg, #ee5a52, #ff6b6b);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(255, 107, 107, 0.4);
}

.secondary-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(76, 201, 240, 0.3);
  padding: 14px 25px;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.secondary-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(76, 201, 240, 0.3);
}

.btn-icon {
  font-size: 1.2rem;
}

/* 模态框样式 */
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
  backdrop-filter: blur(5px);
}

.modal-content {
  background: linear-gradient(to bottom, rgba(22, 33, 62, 0.95), rgba(15, 52, 96, 0.95));
  border-radius: 15px;
  padding: 30px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  border: 2px solid #4cc9f0;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}

.modal-content h3 {
  color: #4cc9f0;
  margin-bottom: 25px;
  text-align: center;
  font-size: 1.8rem;
  font-weight: bold;
}

.save-slots {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.save-slot {
  padding: 15px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(76, 201, 240, 0.2);
}

.save-slot:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-2px);
}

.slot-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.slot-info strong {
  color: #4cc9f0;
  font-size: 1.1rem;
}

.slot-info span {
  color: #a9a9b8;
  font-size: 0.9rem;
}

.empty-slot {
  color: #666 !important;
  font-style: italic;
}

.credits-content p {
  margin: 15px 0;
  color: #e6e6e6;
  line-height: 1.6;
}

.credits-content strong {
  color: #4cc9f0;
}

.close-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e6e6e6;
  border: 1px solid rgba(76, 201, 240, 0.3);
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 20px;
}

.close-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-2px);
}

/* 管理员弹窗样式 */
.admin-content {
  margin-bottom: 25px;
}

.admin-content p {
  margin-bottom: 15px;
  font-size: 1.1rem;
  color: #e6e6e6;
}

.admin-input {
  width: 100%;
  padding: 15px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(76, 201, 240, 0.3);
  border-radius: 8px;
  color: white;
  font-size: 1.2rem;
  margin-bottom: 15px;
  outline: none;
  transition: all 0.3s ease;
}

.admin-input:focus {
  border-color: #4cc9f0;
  box-shadow: 0 0 15px rgba(76, 201, 240, 0.3);
  background: rgba(0, 0, 0, 0.4);
}

.admin-input::placeholder {
  color: rgba(230, 230, 230, 0.5);
}

.error-message {
  color: #ff6b6b;
  font-size: 0.9rem;
  margin-top: -10px;
  margin-bottom: 15px;
}

.admin-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.confirm-btn, .cancel-btn {
  flex: 1;
  padding: 12px 25px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
}

.confirm-btn {
  background: linear-gradient(45deg, #4cc9f0, #2a8bb8);
  color: white;
  box-shadow: 0 4px 15px rgba(76, 201, 240, 0.3);
}

.confirm-btn:hover {
  background: linear-gradient(45deg, #2a8bb8, #4cc9f0);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(76, 201, 240, 0.4);
}

.cancel-btn {
  background: rgba(0, 0, 0, 0.3);
  color: #e6e6e6;
  border: 1px solid rgba(76, 201, 240, 0.3);
  backdrop-filter: blur(5px);
}

.cancel-btn:hover {
  background: rgba(76, 201, 240, 0.2);
  border-color: #4cc9f0;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(76, 201, 240, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .start-container {
    padding: 40px 20px;
    margin: 20px;
  }
  
  .start-title {
    font-size: 2.5rem;
  }
  
  .title-decoration {
    gap: 15px;
  }
  
  .coffee-cup, .time-symbol, .book-symbol {
    font-size: 1.5rem;
  }
  
  .start-btn {
    font-size: 1.1rem;
    padding: 15px 25px;
  }
  
  .modal-content {
    padding: 20px;
    margin: 20px;
  }
  
  .admin-buttons {
    flex-direction: column;
  }
  
  .confirm-btn, .cancel-btn {
    width: 100%;
  }
}

/* 欢迎弹窗样式 */
.welcome-overlay {
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.welcome-content {
  max-width: 700px;
  background: linear-gradient(135deg, rgba(22, 33, 62, 0.98), rgba(15, 52, 96, 0.98));
  border: 2px solid #4cc9f0;
  border-radius: 20px;
  padding: 40px;
  animation: slideUp 0.4s ease;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(76, 201, 240, 0.2),
    inset 0 0 60px rgba(76, 201, 240, 0.05);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.welcome-header {
  text-align: center;
  margin-bottom: 30px;
}

.welcome-icon {
  font-size: 3rem;
  margin-bottom: 15px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.welcome-header h3 {
  color: #4cc9f0;
  font-size: 2rem;
  margin: 0;
  text-shadow: 0 0 20px rgba(76, 201, 240, 0.5);
}

.welcome-body {
  line-height: 2.0;
  margin-bottom: 30px;
}

.welcome-body p {
  color: #e6e6e6;
  font-size: 1.1rem;
  margin-bottom: 20px;
  text-align: justify;
  text-indent: 2em;
}

.welcome-body .highlight-text {
  background: linear-gradient(135deg, rgba(76, 201, 240, 0.2), rgba(247, 37, 133, 0.2));
  padding: 15px 20px;
  border-radius: 10px;
  border-left: 4px solid #4cc9f0;
  border-right: 4px solid #f72585;
  font-weight: bold;
  font-size: 1.15rem;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(76, 201, 240, 0.5);
  text-indent: 0;
  text-align: center;
}

.welcome-body .tip-text {
  background: rgba(255, 215, 0, 0.1);
  padding: 12px 18px;
  border-radius: 8px;
  border: 1px solid rgba(255, 215, 0, 0.3);
  color: #ffd700;
  font-size: 1rem;
  text-indent: 0;
  text-align: center;
}

.welcome-footer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #b8b8b8;
  font-size: 0.95rem;
  user-select: none;
}

.checkbox-label input[type="checkbox"] {
  display: none;
}

.checkmark {
  width: 22px;
  height: 22px;
  border: 2px solid #4cc9f0;
  border-radius: 5px;
  position: relative;
  transition: all 0.3s ease;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark {
  background: #4cc9f0;
  border-color: #4cc9f0;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.checkbox-label:hover .checkmark {
  border-color: #f72585;
  box-shadow: 0 0 10px rgba(247, 37, 133, 0.3);
}

.welcome-confirm-btn {
  padding: 15px 50px;
  font-size: 1.15rem;
  font-weight: bold;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #4cc9f0, #2a8bb8);
  color: white;
  box-shadow: 0 8px 25px rgba(76, 201, 240, 0.4);
}

.welcome-confirm-btn:hover {
  background: linear-gradient(135deg, #2a8bb8, #4cc9f0);
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 12px 35px rgba(76, 201, 240, 0.5);
}

.welcome-confirm-btn:active {
  transform: translateY(-1px) scale(1);
}

/* 欢迎弹窗响应式设计 */
@media (max-width: 768px) {
  .welcome-content {
    margin: 20px;
    padding: 30px 20px;
  }
  
  .welcome-header h3 {
    font-size: 1.5rem;
  }
  
  .welcome-body p {
    font-size: 1rem;
  }
  
  .welcome-body .highlight-text {
    font-size: 1rem;
  }
}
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