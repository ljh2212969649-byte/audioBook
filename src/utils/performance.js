/**
 * 性能优化工具函数
 * 用于减少移动端发热和内存泄露
 */

/**
 * 防抖函数
 * 用于限制频繁触发的函数（如保存游戏、更新设置等）
 * 
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, wait = 1000, immediate = false) {
  let timeout;
  let args;
  let context;
  let timestamp;
  let result;

  const later = function() {
    const last = Date.now() - timestamp;

    if (last < wait && last >= 0) {
      timeout = setTimeout(later, wait - last);
    } else {
      timeout = null;
      if (!immediate) {
        result = func.apply(context, args);
        if (!timeout) context = args = null;
      }
    }
  };

  return function(...args) {
    context = this;
    timestamp = Date.now();
    const callNow = immediate && !timeout;
    if (!timeout) timeout = setTimeout(later, wait);
    if (callNow) {
      result = func.apply(context, args);
      context = args = null;
    }

    return result;
  };
}

/**
 * 节流函数
 * 用于限制高频事件（如滚动、拖拽等）
 * 
 * @param {Function} func - 要节流的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} 节流后的函数
 */
export function throttle(func, wait = 100) {
  let timeout;
  let previous = 0;

  return function(...args) {
    const context = this;
    const now = Date.now();
    const remaining = wait - (now - previous);

    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(context, args);
    } else if (!timeout) {
      timeout = setTimeout(() => {
        previous = Date.now();
        timeout = null;
        func.apply(context, args);
      }, remaining);
    }
  };
}

/**
 * 安全的 localStorage 操作
 * 自动处理存储空间满的情况
 * 
 * @param {string} key - 存储键
 * @param {any} value - 存储值
 * @param {boolean} compress - 是否压缩（使用JSON.stringify）
 * @returns {boolean} 是否成功
 */
export function safeLocalStorageSet(key, value, compress = true) {
  try {
    const serialized = compress ? JSON.stringify(value) : value;
    
    // 检查存储空间
    const estimate = navigator.storage && navigator.storage.estimate;
    if (estimate) {
      estimate().then(usage => {
        if (usage.usage / usage.quota > 0.9) {
          console.warn('⚠️ localStorage 存储空间即将满');
          cleanupOldLocalStorageData();
        }
      }).catch(() => {
        // 忽略错误
      });
    }
    
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      console.warn('⚠️ localStorage 存储空间已满，正在清理旧数据...');
      cleanupOldLocalStorageData();
      
      // 再次尝试
      try {
        const serialized = compress ? JSON.stringify(value) : value;
        localStorage.setItem(key, serialized);
        return true;
      } catch (e) {
        console.error('❌ 保存失败，存储空间不足:', e);
        return false;
      }
    } else {
      console.error('❌ localStorage 操作失败:', error);
      return false;
    }
  }
}

/**
 * 清理旧的 localStorage 数据
 * 删除30天前的数据
 */
export function cleanupOldLocalStorageData() {
  const now = Date.now();
  const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;
  
  let cleanedCount = 0;
  
  // 遍历所有键
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    
    // 跳过游戏存档和重要设置
    if (key.includes('cafe_game_save') || 
        key.includes('gameSettings') || 
        key.includes('audioVolumes')) {
      continue;
    }
    
    try {
      const value = localStorage.getItem(key);
      const parsed = JSON.parse(value);
      
      // 如果有 timestamp 字段，检查是否过期
      if (parsed && parsed.timestamp && parsed.timestamp < thirtyDaysAgo) {
        localStorage.removeItem(key);
        cleanedCount++;
        i--; // 调整索引
      }
    } catch (error) {
      // 无法解析，跳过
      continue;
    }
  }
  
  if (cleanedCount > 0) {
    console.log(`🗑️  清理了 ${cleanedCount} 条旧数据`);
  }
}

/**
 * 限制函数调用频率
 * 用于控制某些资源密集型操作
 * 
 * @param {Function} func - 要限制的函数
 * @param {number} maxCalls - 最大调用次数
 * @param {number} timeWindow - 时间窗口（毫秒）
 * @returns {Function} 限制后的函数
 */
export function rateLimit(func, maxCalls = 10, timeWindow = 1000) {
  const callTimes = [];

  return function(...args) {
    const now = Date.now();
    const context = this;
    
    // 移除时间窗口外的调用记录
    while (callTimes.length > 0 && callTimes[0] < now - timeWindow) {
      callTimes.shift();
    }
    
    // 检查是否超过限制
    if (callTimes.length >= maxCalls) {
      console.warn(`⚠️  函数调用频率超过限制: ${maxCalls}/${timeWindow}ms`);
      return null;
    }
    
    callTimes.push(now);
    return func.apply(context, args);
  };
}

/**
 * 内存使用监控
 * 定期检查内存使用情况
 */
export class MemoryMonitor {
  constructor(threshold = 0.8, interval = 30000) {
    this.threshold = threshold; // 80% 阈值
    this.interval = interval; // 30秒检查一次
    this.checkInterval = null;
  }

  start() {
    if (this.checkInterval) return;
    
    this.checkInterval = setInterval(() => {
      this.checkMemoryUsage();
    }, this.interval);
    
    console.log('📊 内存监控已启动');
  }

  stop() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
      console.log('📊 内存监控已停止');
    }
  }

  async checkMemoryUsage() {
    if (!navigator.storage || !navigator.storage.estimate) {
      return;
    }
    
    try {
      const usage = await navigator.storage.estimate();
      const usagePercent = (usage.usage / usage.quota) * 100;
      
      console.log(`💾 内存使用: ${usagePercent.toFixed(2)}%`);
      
      if (usagePercent > this.threshold * 100) {
        console.warn(`⚠️  内存使用过高: ${usagePercent.toFixed(2)}%`);
        // 可以在这里触发清理操作
      }
    } catch (error) {
      console.error('❌ 内存检查失败:', error);
    }
  }
}

/**
 * 图片预加载器
 * 用于提前加载图片资源
 */
export class ImagePreloader {
  constructor() {
    this.loadedImages = new Map();
  }

  async preloadImage(src) {
    if (this.loadedImages.has(src)) {
      return this.loadedImages.get(src);
    }
    
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = src;
      
      img.onload = () => {
        this.loadedImages.set(src, img);
        resolve(img);
      };
      
      img.onerror = (error) => {
        console.error('❌ 图片加载失败:', src, error);
        reject(error);
      };
    });
  }

  async preloadImages(sources) {
    const promises = sources.map(src => this.preloadImage(src));
    return Promise.all(promises);
  }

  clear() {
    this.loadedImages.clear();
    console.log('🗑️  图片预加载缓存已清空');
  }
}

/**
 * 性能监控工具
 * 用于监控关键函数的执行时间
 */
export function performanceMonitor(label) {
  const startTime = performance.now();
  
  return {
    end: () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (duration > 100) {
        console.warn(`⚠️  ${label} 执行时间过长: ${duration.toFixed(2)}ms`);
      } else {
        console.log(`✅ ${label} 执行时间: ${duration.toFixed(2)}ms`);
      }
      
      return duration;
    }
  };
}

export default {
  debounce,
  throttle,
  safeLocalStorageSet,
  cleanupOldLocalStorageData,
  rateLimit,
  MemoryMonitor,
  ImagePreloader,
  performanceMonitor
};
