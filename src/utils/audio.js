import soundFiles from '@/data/soundFiles'

class VueAudioManager {
  constructor() {
    this.audioContext = null
    this.sounds = new Map()
    this.currentSounds = new Set()
    this.isVoicePlaying = false
    this.isInitialized = false
    this.isMuted = false
    this.volumes = {
      master: 1.0,
      music: 0.7,
      sfx: 0.8,
      voice: 1.0
    }
    this.onVolumeChangeCallbacks = []
    this.pendingMusicRestore = [] // 新增：待恢复的背景音乐列表
    this.currentAmbient = [] // 新增：当前播放的环境音效
    this.currentSceneAudio = null // 新增：当前播放的场景主音效
    
    // 音效文件映射（从外部文件引入）
    this.soundFiles = soundFiles
  }

  async initialize() {
    try {
      // 创建音频上下文
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      // 预加载音效
      await this.preloadSounds()
      
      // 加载音量设置
      this.loadVolumeSettings()
      
      console.log('✅ 音频系统初始化成功')
      console.log('🔊 注意：移动端需要用户交互才能播放音频')
    } catch (error) {
      console.error('音频系统初始化失败:', error)
      throw error
    }
  }
  
  // 解锁音频上下文（针对移动端自动播放限制）
  async unlockAudioContext() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        console.log('🔓 尝试解锁音频上下文...')
        await this.audioContext.resume()
        console.log('✅ 音频上下文已解锁')
        return true
      } catch (error) {
        console.error('❌ 解锁音频上下文失败:', error)
        return false
      }
    }
    return true
  }

  async preloadSounds() {
    console.log('🎵 初始化音效系统，不预加载所有音效（采用懒加载策略）');
    
    // 1. 只创建必要的音频对象但不加载资源
    // 这样可以确保音效键存在，但不会立即加载所有音频文件
    Object.keys(this.soundFiles).forEach(key => {
      const audio = new Audio()
      audio.preload = 'none' // 设置为不预加载
      this.sounds.set(key, audio)
    })
    
    console.log('✅ 音效系统初始化完成，共注册', this.sounds.size, '个音效键');
    console.log('🔍 可用音效键:', Array.from(this.sounds.keys()));
    
    return Promise.resolve()
  }

  async playSound(key, options = {}) {
    if (this.isMuted) return

    const audio = this.sounds.get(key)
    if (!audio) {
      console.warn(`音效不存在: ${key}`)
      return
    }

    try {
      // 检查音频是否需要懒加载
      if (!audio.src && this.soundFiles[key]) {
        console.log(`🔄 懒加载音效: ${key} -> ${this.soundFiles[key]}`)
        
        // 设置音频源
        audio.src = this.soundFiles[key]
        audio.preload = 'auto'
        
        // 等待音频加载完成
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            console.warn(`⏰ 音效加载超时: ${key}`)
            reject(new Error(`加载超时: ${key}`))
          }, 5000)
          
          audio.addEventListener('canplaythrough', () => {
            clearTimeout(timeout)
            console.log(`✅ 音效加载成功: ${key}`)
            resolve()
          })
          audio.addEventListener('error', (error) => {
            clearTimeout(timeout)
            console.error(`❌ 音效加载失败: ${key}`, error)
            reject(error)
          })
        })
      }
      
      // 重置音频
      audio.currentTime = 0
      
      // 设置音量 - 根据指定类型或自动检测应用相应的音量
      const volumeType = options.volumeType || this.getAudioType(key)
      const volume = (options.volume || 1) * this.getEffectiveVolume(volumeType)
      audio.volume = Math.min(volume, 1)
      
      // 设置循环
      // 【配置项】从options传入，默认不循环
      // options.loop = true  → 循环播放
      // options.loop = false → 播放一次（默认）
      audio.loop = options.loop || false
      // 播放音频
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        await playPromise
      }
      
      // 添加到当前播放列表
      if (!options.loop) {
        this.currentSounds.add(audio)
        // 先移除旧的监听器
        audio.removeEventListener('ended', audio._endedHandler)
        // 定义新的事件处理器
        audio._endedHandler = () => {
          this.currentSounds.delete(audio)
          audio.removeEventListener('ended', audio._endedHandler)
        }
        audio.addEventListener('ended', audio._endedHandler)
      }
      
      return audio
    } catch (error) {
      console.error(`播放音效失败: ${key}`, error)
    }
  }

  async playVoice(voiceKey, onProgress) {
    console.log('🎤 音频管理器开始播放语音:', voiceKey);
    
    if (this.isMuted || this.isVoicePlaying) {
      console.log('⚠️ 语音播放被阻止:', { isMuted: this.isMuted, isVoicePlaying: this.isVoicePlaying });
      return;
    }

    try {
      this.isVoicePlaying = true
      
      console.log('🔍 检查可用语音文件:', Array.from(this.sounds.keys()));
      
      // 获取语音音频文件
      const voiceAudio = this.sounds.get(voiceKey)
      if (!voiceAudio) {
        console.error(`❌ 语音文件不存在: ${voiceKey}`);
        console.log('可用的语音文件:', Array.from(this.sounds.keys()));
        this.isVoicePlaying = false
        return
      }
      
      console.log('✅ 找到语音文件:', voiceKey, voiceAudio);

      // 检查音频是否需要懒加载
      if (!voiceAudio.src && this.soundFiles[voiceKey]) {
        console.log(`🔄 懒加载语音: ${voiceKey} -> ${this.soundFiles[voiceKey]}`)
        
        // 设置音频源
        voiceAudio.src = this.soundFiles[voiceKey]
        voiceAudio.preload = 'auto'
        
        // 等待音频加载完成
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            console.warn(`⏰ 语音加载超时: ${voiceKey}`)
            reject(new Error(`加载超时: ${voiceKey}`))
          }, 5000)
          
          voiceAudio.addEventListener('canplaythrough', () => {
            clearTimeout(timeout)
            console.log(`✅ 语音加载成功: ${voiceKey}`)
            resolve()
          })
          voiceAudio.addEventListener('error', (error) => {
            clearTimeout(timeout)
            console.error(`❌ 语音加载失败: ${voiceKey}`, error)
            reject(error)
          })
        })
      }

      // 设置语音音量
      const voiceVolume = this.getEffectiveVolume('voice');
      console.log('🔊 设置语音音量:', voiceVolume);
      voiceAudio.volume = voiceVolume;
      
      // 针对移动端：先尝试解锁音频上下文
      console.log('🔓 针对移动端：尝试解锁音频上下文...');
      await this.unlockAudioContext();
      
      // 播放语音文件
      console.log('▶️ 开始播放语音文件...');
      const playPromise = voiceAudio.play()
      if (playPromise !== undefined) {
        await playPromise
        console.log('✅ 语音播放成功启动');
      }
      
      // 先移除旧的监听器，避免内存泄漏
      voiceAudio.removeEventListener('ended', voiceAudio._endedHandler)
      voiceAudio.removeEventListener('error', voiceAudio._errorHandler)
      
      // 定义新的事件处理器
      voiceAudio._endedHandler = () => {
        console.log('🎵 语音播放结束');
        this.isVoicePlaying = false
        if (onProgress) onProgress(100)
        // 清理监听器
        voiceAudio.removeEventListener('ended', voiceAudio._endedHandler)
        voiceAudio.removeEventListener('error', voiceAudio._errorHandler)
      }
      
      voiceAudio._errorHandler = (error) => {
        console.error('❌ 语音播放错误:', error);
        this.isVoicePlaying = false;
        // 清理监听器
        voiceAudio.removeEventListener('ended', voiceAudio._endedHandler)
        voiceAudio.removeEventListener('error', voiceAudio._errorHandler)
      }
      
      // 添加新的监听器
      voiceAudio.addEventListener('ended', voiceAudio._endedHandler)
      voiceAudio.addEventListener('error', voiceAudio._errorHandler);
      
      // 如果有进度回调，也模拟进度更新
      if (onProgress && voiceAudio.duration) {
        const interval = setInterval(() => {
          const progress = (voiceAudio.currentTime / voiceAudio.duration) * 100
          if (onProgress) onProgress(Math.min(progress, 100))
          
          if (voiceAudio.ended || progress >= 100) {
            clearInterval(interval)
          }
        }, 250)
      }
      
    } catch (error) {
      console.error('❌ 播放语音失败:', error)
      this.isVoicePlaying = false
    }
  }

  stopAllVoices() {
    this.isVoicePlaying = false
    // 实际停止所有正在播放的语音文件
    this.sounds.forEach((audio, key) => {
      if (key.startsWith('voice_')) {
        audio.pause()
        audio.currentTime = 0
      }
    })
  }

  stopAllSounds() {
    // 停止场景主音效
    if (this.currentSceneAudio) {
      this.currentSceneAudio.pause()
      this.currentSceneAudio.currentTime = 0
      this.currentSceneAudio = null
    }
    
    // 停止所有当前播放的非循环音效
    this.currentSounds.forEach(audio => {
      audio.pause()
      audio.currentTime = 0
    })
    this.currentSounds.clear()
    
    // 停止所有环境音效
    this.currentAmbient.forEach(soundKey => {
      const audio = this.sounds.get(soundKey)
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
    })
    this.currentAmbient = []
  }

  setVolume(type, value) {
    console.log(`音频管理器设置音量: ${type} = ${value}`)
    if (this.volumes.hasOwnProperty(type)) {
      const previousValue = this.volumes[type]
      this.volumes[type] = Math.max(0, Math.min(1, value))
      console.log(`音量已更新到: ${this.volumes}`)
      this.saveVolumeSettings()
      
      // 触发同步回调 - 实时更新settings模块
      this.onVolumeChangeCallbacks.forEach(callback => {
        try {
          callback(type, value)
        } catch (error) {
          console.warn('同步回调执行失败:', error)
        }
      })
      
      // 如果音量设置为0，立即停止相关音频
      if (value === 0) {
        this.stopAudioForType(type)
      } else if (previousValue === 0 && value > 0) {
        // 如果是从0恢复音量，重新播放之前被停止的音频
        this.restoreAudioForType(type)
      } else {
        // 音量不是从0恢复，只更新音量不重新播放
        this.refreshAllAudioVolumes()
      }
    } else {
      console.warn(`未知的音量类型: ${type}`)
    }
  }
  
  // 恢复指定类型的音频
  restoreAudioForType(type) {
    // 检查是否有待恢复的音频
    if (this.pendingMusicRestore && this.pendingMusicRestore.length > 0) {
      // 过滤出需要恢复的音频类型
      const audioToRestore = this.pendingMusicRestore.filter(({ key, volumeType: savedVolumeType }) => {
        if (type === 'master') return true;
        // 使用保存的volumeType，如果没有则使用当前类型
        return savedVolumeType === type || this.getAudioType(key) === type;
      });
      
      // 重新开始播放
      audioToRestore.forEach(({ key, audio, volumeType: savedVolumeType }) => {
        try {
          // 重新设置音量 - 优先使用保存的volumeType
          const volumeType = savedVolumeType || this.getAudioType(key);
          const effectiveVolume = this.getEffectiveVolume(volumeType);
          audio.volume = effectiveVolume;
          
          // 重新开始播放
          audio.currentTime = 0;
          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise.then(() => {
              console.log(`已恢复音频: ${key} (类型: ${volumeType})`);
            }).catch(error => {
              console.warn(`恢复音频失败: ${key}`, error);
            });
          }
          
          // 如果是环境音效，确保它在currentAmbient列表中
          if (this.currentAmbient.includes(key)) {
            // 环境音效需要循环播放
            audio.loop = false;
          }
        } catch (error) {
          console.warn(`恢复音频失败: ${key}`, error);
        }
      });
      
      // 从待恢复列表中移除已恢复的音频
      this.pendingMusicRestore = this.pendingMusicRestore.filter(
        item => !audioToRestore.includes(item)
      );
    }
  }
  
  // 停止指定类型的音频
  stopAudioForType(type) {
    // 记录当前正在播放的音频，以便恢复
    const previouslyPlaying = []
    
    if (type === 'master') {
      // 如果是主音量，停止所有音频
      this.stopAllSounds()
      this.stopAllVoices()
      // 记录所有正在播放的音频
      this.sounds.forEach((audio, key) => {
        if (!audio.paused && audio.currentTime > 0) {
          // 对于环境音效，使用'sfx'类型
          const volumeType = this.currentAmbient.includes(key) ? 'sfx' : this.getAudioType(key);
          previouslyPlaying.push({ key, audio, volumeType })
        }
      })
    } else if (type === 'music') {
      // 停止音乐类型的音频并记录状态
      this.sounds.forEach((audio, key) => {
        if (this.getAudioType(key) === 'music' && !audio.paused) {
          audio.pause()
          audio.currentTime = 0
          previouslyPlaying.push({ key, audio, volumeType: 'music' })
        }
      })
    } else if (type === 'sfx') {
      // 停止音效类型的音频并记录状态（包括环境音效）
      this.sounds.forEach((audio, key) => {
        // 环境音效属于sfx类型，无论getAudioType返回什么
        const isAmbient = this.currentAmbient.includes(key);
        const audioType = this.getAudioType(key);
        if ((audioType === 'sfx' || isAmbient) && !audio.paused) {
          audio.pause()
          audio.currentTime = 0
          previouslyPlaying.push({ key, audio, volumeType: 'sfx' })
        }
      })
    } else if (type === 'voice') {
      // 停止语音
      this.stopAllVoices()
    }
    
    // 存储播放状态以便恢复
    if (previouslyPlaying.length > 0) {
      this.pendingMusicRestore = [...this.pendingMusicRestore, ...previouslyPlaying]
    }
    
    console.log(`已停止 ${type} 类型的所有音频`)
    console.log(`待恢复的音频列表:`, this.pendingMusicRestore.map(item => item.key))
  }
  
  // 注册同步回调
  onVolumeChange(callback) {
    this.onVolumeChangeCallbacks.push(callback)
  }
  
  // 取消同步回调
  offVolumeChange(callback) {
    const index = this.onVolumeChangeCallbacks.indexOf(callback)
    if (index > -1) {
      this.onVolumeChangeCallbacks.splice(index, 1)
    }
  }
  
  refreshAllAudioVolumes() {
    // 刷新所有音频对象的音量设置
    this.currentSounds.forEach(audio => {
      if (audio && audio.volume !== undefined) {
        // 找出音频对应的键
        let foundKey = null;
        for (let [key, value] of this.sounds.entries()) {
          if (value === audio) {
            foundKey = key;
            break;
          }
        }
        // 根据音频类型计算有效音量
        const volumeType = foundKey ? this.getAudioType(foundKey) : 'sfx';
        const effectiveVolume = this.getEffectiveVolume(volumeType);
        audio.volume = effectiveVolume;
      }
    })
    
    // 强制刷新所有音频的音量，包括当前环境音效列表中的音频
    this.sounds.forEach((audio, key) => {
      // 检查是否是当前环境音效
      const isAmbient = this.currentAmbient.includes(key);
      // 更新音量，不管是否暂停（暂停的音频在恢复时会使用新音量）
      const volumeType = this.getAudioType(key);
      const effectiveVolume = this.getEffectiveVolume(volumeType);
      audio.volume = effectiveVolume;
      // 只在控制台显示环境音效和正在播放的音频
      if (isAmbient || (!audio.paused && audio.currentTime > 0)) {
        console.log(`强制刷新音频音量: ${key} = ${effectiveVolume}`);
      }
    })
  }

  getAudioType(soundKey) {
    // 根据音效键确定音频类型
    if (soundKey.startsWith('voice_')) {
      return 'voice'
    }
    return 'sfx'
  }

  getEffectiveVolume(type) {
    return this.volumes[type] * this.volumes.master
  }

  toggleMute() {
    this.isMuted = !this.isMuted
    
    if (this.isMuted) {
      this.stopAllSounds()
      this.stopAllVoices()
    }
    
    return this.isMuted
  }

  fadeOutAmbient(duration = 1000, keepSounds = []) {
    this.currentSounds.forEach(audio => {
      // 只对环境音效执行淡出操作
      let isAmbient = false;
      for (let [key, value] of this.sounds.entries()) {
        if (value === audio && this.currentAmbient.includes(key)) {
          isAmbient = true;
          break;
        }
      }
      
      if (isAmbient && !keepSounds.includes(audio)) {
        const fadeOut = setInterval(() => {
          if (audio.volume > 0.1) {
            audio.volume -= 0.1
          } else {
            audio.pause()
            audio.currentTime = 0
            this.currentSounds.delete(audio)
            clearInterval(fadeOut)
          }
        }, duration / 10)
      }
    })
  }

  async playSceneAudio(scene) {
    // 延迟播放新场景音效
    setTimeout(async () => {
      // 检查环境音效是否需要切换
      if (scene.ambient) {
        // 检查新场景的环境音效与当前播放的差异
        const ambientChanges = this.getAmbientChanges(scene.ambient);
        
        // 如果有需要停止的音效，先停止
        if (ambientChanges.toStop.length > 0) {
          this.fadeOutSpecificAmbient(ambientChanges.toStop, 500);
        }
        
        // 等待500ms后开始播放新的环境音效
        setTimeout(() => {
          // 播放新的环境音效，明确指定为sfx类型
          // 【配置项】控制环境音效是否循环播放
          // scene.ambientLoop = true  → 循环播放
          // scene.ambientLoop = false → 播放一次（默认）
          const ambientLoop = scene.ambientLoop !== undefined ? scene.ambientLoop : false;
          
          ambientChanges.toPlay.forEach(soundKey => {
            this.playSound(soundKey, { loop: ambientLoop, volume: 0.3, volumeType: 'sfx' });
          });
          
          // 更新当前环境音效记录
          this.currentAmbient = [...scene.ambient];
        }, 500);
      } else {
        // 【重要】新场景没有环境音效（ambient为空或false），停止当前播放的环境音效
        if (this.currentAmbient.length > 0) {
          console.log(`🎵 场景没有环境音效，停止之前的环境音`);
          this.fadeOutAmbient(500);
          this.currentAmbient = [];
        }
      }
      
      // 播放场景主音效，明确指定为music类型
      if (scene.audio) {
        setTimeout(async () => {
          // 检查当前是否正在播放相同的场景音效
          const isSameAudio = this.currentSceneAudio && 
                              this.currentSceneAudio.src && 
                              this.currentSceneAudio.src.includes(scene.audio);
          
          // 如果是相同的音效且正在播放，不重新播放
          if (isSameAudio && !this.currentSceneAudio.paused) {
            console.log(`🎵 继续播放相同的场景音效: ${scene.audio}`);
            return;
          }
          
          // 停止之前的场景主音效
          if (this.currentSceneAudio) {
            this.currentSceneAudio.pause();
            this.currentSceneAudio.currentTime = 0;
            this.currentSceneAudio = null;
          }
          
          // 【配置项】控制场景主音效是否循环播放
          // scene.audioLoop = true  → 循环播放（默认）
          // scene.audioLoop = false → 播放一次
          const audioLoop = scene.audioLoop !== undefined ? scene.audioLoop : true;
          
          // 播放新的场景主音效并跟踪
          this.currentSceneAudio = await this.playSound(scene.audio, { 
            volume: 0.8, 
            volumeType: 'music',
            loop: audioLoop  // 传递循环参数
          });
        }, 500)
      } else {
        // 【重要】如果场景没有主音效（audio为空或false），停止之前的场景主音效
        if (this.currentSceneAudio) {
          console.log(`🎵 场景没有主音效，停止之前的音频`);
          this.currentSceneAudio.pause();
          this.currentSceneAudio.currentTime = 0;
          this.currentSceneAudio = null;
        }
      }
    }, 300)
  }
  
  // 获取需要变更的环境音效
  getAmbientChanges(newAmbient) {
    const result = {
      toPlay: [], // 需要新播放的环境音效
      toStop: []  // 需要停止的环境音效
    };
    
    // 如果当前没有播放环境音效，需要播放所有新环境音效
    if (!this.currentAmbient || this.currentAmbient.length === 0) {
      result.toPlay = [...newAmbient];
      return result;
    }
    
    // 如果新场景没有环境音效，需要停止所有当前播放的环境音效
    if (!newAmbient || newAmbient.length === 0) {
      result.toStop = [...this.currentAmbient];
      return result;
    }
    
    // 找出需要停止的环境音效（当前播放但新场景不需要的）
    for (let sound of this.currentAmbient) {
      if (!newAmbient.includes(sound)) {
        result.toStop.push(sound);
      }
    }
    
    // 找出需要播放的新环境音效（新场景需要但当前没有播放的）
    for (let sound of newAmbient) {
      if (!this.currentAmbient.includes(sound)) {
        result.toPlay.push(sound);
      }
    }
    
    return result;
  }
  
  // 停止特定的环境音效
  fadeOutSpecificAmbient(soundsToStop, duration = 1000) {
    // 检查并停止循环播放的环境音（这些不会在currentSounds中）
    for (let soundKey of soundsToStop) {
      const audio = this.sounds.get(soundKey);
      if (audio) {
        const fadeOut = setInterval(() => {
          if (audio.volume > 0.1) {
            audio.volume -= 0.1
          } else {
            audio.pause()
            audio.currentTime = 0
            clearInterval(fadeOut)
            // 从当前环境音效列表中移除
            const index = this.currentAmbient.indexOf(soundKey);
            if (index > -1) {
              this.currentAmbient.splice(index, 1);
            }
          }
        }, duration / 10)
      }
    }
    
    // 检查并停止在currentSounds中的音频
    this.currentSounds.forEach(audio => {
      // 检查当前音效是否在需要停止的列表中
      let isTargetSound = false;
      let soundKey = null;
      for (let key of soundsToStop) {
        const soundAudio = this.sounds.get(key);
        if (soundAudio === audio) {
          isTargetSound = true;
          soundKey = key;
          break;
        }
      }
      
      if (isTargetSound) {
        const fadeOut = setInterval(() => {
          if (audio.volume > 0.1) {
            audio.volume -= 0.1
          } else {
            audio.pause()
            audio.currentTime = 0
            this.currentSounds.delete(audio)
            clearInterval(fadeOut)
            // 从当前环境音效列表中移除
            const index = this.currentAmbient.indexOf(soundKey);
            if (index > -1) {
              this.currentAmbient.splice(index, 1);
            }
          }
        }, duration / 10)
      }
    })
  }

  pauseAudioContext() {
    if (this.audioContext && this.audioContext.state === 'running') {
      this.audioContext.suspend()
    }
  }

  resumeAudioContext() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume()
    }
  }

  saveVolumeSettings() {
    const settings = {
      volumes: this.volumes,
      isMuted: this.isMuted
    }
    localStorage.setItem('cafe_audio_settings', JSON.stringify(settings))
  }

  loadVolumeSettings() {
    // 1. 优先从游戏设置加载音量（0-100范围）
    try {
      const gameSettings = localStorage.getItem('cafe_game_settings')
      if (gameSettings) {
        const settings = JSON.parse(gameSettings)
        if (settings.masterVolume !== undefined) {
          this.volumes.master = parseInt(settings.masterVolume) / 100
        }
        if (settings.musicVolume !== undefined) {
          this.volumes.music = parseInt(settings.musicVolume) / 100
        }
        if (settings.sfxVolume !== undefined) {
          this.volumes.sfx = parseInt(settings.sfxVolume) / 100
        }
        if (settings.voiceVolume !== undefined) {
          this.volumes.voice = parseInt(settings.voiceVolume) / 100
        }
        console.log('🎮 从游戏设置加载音量:', this.volumes)
        return
      }
    } catch (error) {
      console.warn('从游戏设置加载音量失败:', error)
    }
    
    // 2. 回退到音频设置
    const saved = localStorage.getItem('cafe_audio_settings')
    if (saved) {
      try {
        const settings = JSON.parse(saved)
        this.volumes = { ...this.volumes, ...settings.volumes }
        this.isMuted = settings.isMuted || false
        console.log('🔊 从音频设置加载音量:', this.volumes)
      } catch (error) {
        console.warn('加载音量设置失败:', error)
      }
    } else {
      console.log('📊 使用默认音量设置:', this.volumes)
    }
  }
}

export default VueAudioManager