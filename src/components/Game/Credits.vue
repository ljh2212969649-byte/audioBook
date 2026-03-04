<template>
  <div class="credits-container">
    <div class="credits-content">
      <h1 class="credits-title">制作人员</h1>
      
      <div class="credits-section">
        <h2>拾光咖啡馆</h2>
        <p class="subtitle">一个充满神秘与温馨的互动故事</p>
      </div>
      
      <div class="credits-section">
        <h3>开发团队</h3>
        <div class="credits-grid">
          <div class="credit-item">
            <h4>策划设计</h4>
            <p>游戏创意与故事设计</p>
          </div>
          <div class="credit-item">
            <h4>程序开发</h4>
            <p>Vue.js 应用程序开发</p>
          </div>
          <div class="credit-item">
            <h4>UI/UX设计</h4>
            <p>用户界面与交互设计</p>
          </div>
        </div>
      </div>
      
      <div class="credits-section">
        <h3>技术栈</h3>
        <ul class="tech-list">
          <li>Vue.js 3 - 前端框架</li>
          <li>Vuex - 状态管理</li>
          <li>Vue Router - 路由管理</li>
          <li>Web Audio API - 音频处理</li>
          <li>CSS3 - 样式设计</li>
        </ul>
      </div>
      
      <div class="credits-section">
        <h3>特别鸣谢</h3>
        <p>感谢所有为这个项目贡献灵感和支持的朋友们</p>
      </div>
      
      <div class="back-button-container">
        <button @click="goHome" class="back-button">
          返回主菜单
        </button>
      </div>
    </div>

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
import { mapActions } from 'vuex'

export default {
  name: 'Credits',
  methods: {
    ...mapActions(['goToHome']),
    goHome() {
      this.goToHome()
    }
  }
}
</script>

<style scoped>
.credits-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #ffffff;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.credits-content {
  max-width: 800px;
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.credits-title {
  font-size: 3rem;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #4cc9f0, #f72585);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(76, 201, 240, 0.5);
}

.subtitle {
  font-size: 1.2rem;
  color: #e0e0e0;
  margin-bottom: 3rem;
  font-style: italic;
}

.credits-section {
  margin-bottom: 3rem;
}

.credits-section h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #4cc9f0;
}

.credits-section h3 {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #f72585;
  border-bottom: 2px solid rgba(247, 37, 133, 0.3);
  padding-bottom: 0.5rem;
}

.credits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.credit-item {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.credit-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.credit-item h4 {
  color: #4cc9f0;
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.tech-list {
  list-style: none;
  padding: 0;
  max-width: 500px;
  margin: 0 auto;
}

.tech-list li {
  padding: 0.8rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 1.1rem;
  transition: color 0.3s ease;
}

.tech-list li:hover {
  color: #4cc9f0;
}

.back-button-container {
  margin-top: 3rem;
}

.back-button {
  background: linear-gradient(45deg, #4cc9f0, #f72585);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(76, 201, 240, 0.4);
}

.back-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(76, 201, 240, 0.6);
}

@media (max-width: 768px) {
  .credits-container {
    padding: 1rem;
  }
  
  .credits-content {
    padding: 2rem;
  }
  
  .credits-title {
    font-size: 2rem;
  }
  
  .credits-section h2 {
    font-size: 1.8rem;
  }
  
  .credits-section h3 {
    font-size: 1.4rem;
  }
  
  .credits-grid {
    grid-template-columns: 1fr;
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