import soundFiles from '@/data/soundFiles'
import logger from './logger'

class VueAudioManager {
  constructor() {
    this.audioContext = null
    this.isInitialized = false
    this.isMuted = false
    this.isVoicePlaying = false
    
    this.volumes = {
      master: 1.0,
      music: 0.7,
      sfx: 0.8,
      voice: 1.0
    }
    
    this.onVolumeChangeCallbacks = []
    
    this.audioBuffers = new Map()
    this.activeSources = new Map()
    this.gainNodes = {
      master: null,
      music: null,
      sfx: null,
      voice: null
    }
    
    this.currentMusicSource = null
    this.currentMusicBuffer = null
    this.currentMusicLoop = false
    this.currentMusicKey = null // 记录当前播放的音乐key
    
    this.pendingVoiceQueue = []
    
    this.soundFiles = soundFiles
  }
  
  async initialize() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      this.initializeAudioGraph()
      
      this.loadVolumeSettings()
      
      this.isInitialized = true
    } catch (error) {
      logger.error('音频系统初始化失败:', error)
      throw error
    }
  }
  
  initializeAudioGraph() {
    this.gainNodes.master = this.audioContext.createGain()
    this.gainNodes.master.connect(this.audioContext.destination)
    this.gainNodes.master.gain.value = this.volumes.master
    
    this.gainNodes.music = this.audioContext.createGain()
    this.gainNodes.music.connect(this.gainNodes.master)
    this.gainNodes.music.gain.value = this.volumes.music
    
    this.gainNodes.sfx = this.audioContext.createGain()
    this.gainNodes.sfx.connect(this.gainNodes.master)
    this.gainNodes.sfx.gain.value = this.volumes.sfx
    
    this.gainNodes.voice = this.audioContext.createGain()
    this.gainNodes.voice.connect(this.gainNodes.master)
    this.gainNodes.voice.gain.value = this.volumes.voice
  }
  
  async unlockAudioContext() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume()
        return true
      } catch (error) {
        logger.error('❌ 解锁AudioContext失败:', error)
        return false
      }
    }
    return true
  }
  
  async loadAudioBuffer(key) {
    if (this.audioBuffers.has(key)) {
      return this.audioBuffers.get(key)
    }
    
    const filePath = this.soundFiles[key]
    if (!filePath) {
      logger.error(`❌ 音频文件不存在: ${key}`)
      return null
    }
    
    try {
      // 检测是否在Android WebView环境中
      const isAndroidWebView = /file:\/\//.test(filePath) || navigator.userAgent.includes('WebView') || navigator.userAgent.includes('Android')
      
      let arrayBuffer
      
      if (isAndroidWebView) {
        // 在Android WebView中使用XMLHttpRequest
        arrayBuffer = await this.loadAudioWithXHR(filePath)
      } else {
        // 在其他环境中使用Fetch API
        const response = await fetch(filePath)
        arrayBuffer = await response.arrayBuffer()
      }
      
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer)
      
      this.audioBuffers.set(key, audioBuffer)
      
      return audioBuffer
    } catch (error) {
      logger.error(`❌ 音频加载失败: ${key}`, error)
      return null
    }
  }
  
  // 使用XMLHttpRequest加载音频文件（支持file://协议）
  loadAudioWithXHR(filePath) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open('GET', filePath, true)
      xhr.responseType = 'arraybuffer'
      
      xhr.onload = () => {
        if (xhr.status === 200 || xhr.status === 0) { // status 0 for file:// URLs
          resolve(xhr.response)
        } else {
          reject(new Error(`XMLHttpRequest error: ${xhr.status}`))
        }
      }
      
      xhr.onerror = () => {
        reject(new Error('XMLHttpRequest network error'))
      }
      
      xhr.send()
    })
  }
  
  playSource(buffer, gainNode, options = {}) {
    const source = this.audioContext.createBufferSource()
    source.buffer = buffer
    source.loop = options.loop || false
    
    source.connect(gainNode)
    
    const startTime = options.startTime || this.audioContext.currentTime
    const offset = options.offset || 0
    const duration = options.duration || buffer.duration - offset
    
    source.start(startTime, offset, duration)
    
    if (!options.loop) {
      source.onended = () => {
        this.activeSources.delete(source)
        if (options.onEnded) {
          options.onEnded()
        }
      }
    }
    
    this.activeSources.set(source, { type: options.type || 'sfx', key: options.key })
    
    return source
  }
  
  stopSource(source) {
    if (source) {
      try {
        source.stop()
      } catch (error) {
        logger.warn('⚠️ 停止音频源时出错:', error.message)
      }
      this.activeSources.delete(source)
      
      // 清理进度更新interval
      if (this.progressIntervals && this.progressIntervals.has(source)) {
        clearInterval(this.progressIntervals.get(source))
        this.progressIntervals.delete(source)
      }
    }
  }
  
  async playSound(key, options = {}) {
    if (this.isMuted) return
    
    await this.unlockAudioContext()
    
    const buffer = await this.loadAudioBuffer(key)
    if (!buffer) return
    
    const volumeType = options.volumeType || this.getAudioType(key)
    const gainNode = this.gainNodes[volumeType] || this.gainNodes.sfx
    
    const source = this.playSource(buffer, gainNode, {
      loop: options.loop || false,
      type: volumeType,
      key: key
    })
    
    return source
  }
  
  async playVoice(voiceKey, onProgress) {
    if (this.isMuted || this.isVoicePlaying) {
      return
    }
    
    try {
      this.isVoicePlaying = true
      
      await this.unlockAudioContext()
      
      const buffer = await this.loadAudioBuffer(voiceKey)
      if (!buffer) {
        this.isVoicePlaying = false
        this.processPendingQueue()
        return
      }
      
      const source = this.playSource(buffer, this.gainNodes.voice, {
        loop: false,
        type: 'voice',
        key: voiceKey,
        onEnded: () => {
          this.isVoicePlaying = false
          if (onProgress) onProgress(100)
          this.processPendingQueue()
        }
      })
      
          // 进度更新（可选）- 使用setInterval减少CPU占用
        if (onProgress) {
          const duration = buffer.duration
          const startTime = this.audioContext.currentTime
          const updateInterval = 100 // 每100ms更新一次
          
          const progressInterval = setInterval(() => {
            if (source.playbackState === 'finished') {
              clearInterval(progressInterval)
              return
            }
            
            const elapsed = this.audioContext.currentTime - startTime
            const progress = Math.min((elapsed / duration) * 100, 100)
            if (onProgress) onProgress(progress)
            
            if (progress >= 100) {
              clearInterval(progressInterval)
            }
          }, updateInterval)
          
          // 保存interval ID以便清理
          if (this.progressIntervals) {
            this.progressIntervals.set(source, progressInterval)
          } else {
            this.progressIntervals = new Map([[source, progressInterval]])
          }
        }
      
    } catch (error) {
      logger.error('❌ 播放语音失败:', error)
      this.isVoicePlaying = false
      this.processPendingQueue()
    }
  }
  
  processPendingQueue() {
    if (this.pendingVoiceQueue.length > 0 && !this.isVoicePlaying) {
      const nextTask = this.pendingVoiceQueue.shift()
      nextTask()
    }
  }
  
  async playMusic(musicKey, options = {}) {
    if (this.isMuted) return
    
    await this.unlockAudioContext()
    
    if (this.currentMusicSource) {
      this.stopSource(this.currentMusicSource)
      this.currentMusicSource = null
    }
    
    const buffer = await this.loadAudioBuffer(musicKey)
    if (!buffer) return
    
    this.currentMusicBuffer = buffer
    this.currentMusicLoop = options.loop || false
    
    const playMusicLoop = () => {
      this.currentMusicSource = this.playSource(buffer, this.gainNodes.music, {
        loop: false,
        type: 'music',
        key: musicKey,
        onEnded: () => {
          if (this.currentMusicLoop) {
            playMusicLoop()
          } else {
            this.currentMusicSource = null
          }
        }
      })
    }
    
    playMusicLoop()
    
    return this.currentMusicSource
  }
  
  stopMusic() {
    this.stopAllMusic()
  }

  async playSceneAudio(scene) {
    if (!scene || !scene.audio) {
      return
    }

    await this.unlockAudioContext()
    
    // 如果相邻场景的audio相同，不重复播放
    if (this.currentMusicKey === scene.audio) {
      return
    }

    // 立即停止当前背景音乐（包括所有音乐源）
    this.stopAllMusic()

    // 加载并播放新的背景音乐
    const buffer = await this.loadAudioBuffer(scene.audio)
    if (!buffer) {
      return
    }

    this.currentMusicBuffer = buffer
    this.currentMusicLoop = true
    this.currentMusicKey = scene.audio // 记录当前播放的音乐key

    // 直接播放循环音乐
    this.currentMusicSource = this.playSource(buffer, this.gainNodes.music, {
      loop: true,
      type: 'music',
      key: scene.audio
    })
  }

  stopAllMusic() {
    // 停止当前音乐源
    if (this.currentMusicSource) {
      try {
        this.currentMusicSource.stop()
      } catch (error) {
        // 忽略错误（可能已经停止）
      }
      this.activeSources.delete(this.currentMusicSource)
      this.currentMusicSource = null
    }
    
    // 停止所有音乐类型的有源节点
    const musicSources = Array.from(this.activeSources.entries())
      .filter(([source, data]) => data.type === 'music')
    
    musicSources.forEach(([source, data]) => {
      try {
        source.stop()
      } catch (error) {
        // 忽略错误
      }
      this.activeSources.delete(source)
    })
    
    this.currentMusicBuffer = null
    this.currentMusicLoop = false
    this.currentMusicKey = null // 清空当前播放的音乐key
  }

  async playAmbient(ambientKeys, options = {}) {
    if (!ambientKeys || ambientKeys.length === 0) {
      return
    }

    await this.unlockAudioContext()

    // 默认不循环，可通过参数控制
    const loop = options.loop || false

    for (const key of ambientKeys) {
      const buffer = await this.loadAudioBuffer(key)
      if (!buffer) continue

      // 环境音效播放
      this.playSource(buffer, this.gainNodes.sfx, {
        loop: loop,
        type: 'sfx',
        key: key
      })
    }
  }

  stopAllAmbient() {
    // 停止所有环境音效类型的有源节点
    const ambientSources = Array.from(this.activeSources.entries())
      .filter(([source, data]) => data.type === 'sfx' && data.key && !data.key.startsWith('voice_'))
    
    ambientSources.forEach(([source, data]) => {
      try {
        source.stop()
      } catch (error) {
        // 忽略错误
      }
      this.activeSources.delete(source)
    })
  }
  
  pauseMusic() {
    if (this.currentMusicSource) {
      this.stopSource(this.currentMusicSource)
      this.currentMusicSource = null
    }
  }
  
  resumeMusic() {
    if (this.currentMusicBuffer && !this.currentMusicSource) {
      const playMusicLoop = () => {
        this.currentMusicSource = this.playSource(this.currentMusicBuffer, this.gainNodes.music, {
          loop: false,
          type: 'music',
          onEnded: () => {
            if (this.currentMusicLoop) {
              playMusicLoop()
            } else {
              this.currentMusicSource = null
            }
          }
        })
      }
      
      playMusicLoop()
      logger.log('▶️ 恢复背景音乐')
    }
  }
  
  stopAllVoices() {
    this.isVoicePlaying = false
    this.activeSources.forEach((data, source) => {
      if (data.type === 'voice') {
        this.stopSource(source)
      }
    })
    this.pendingVoiceQueue = []
  }
  
  stopAllSounds() {
    this.stopMusic()
    
    this.activeSources.forEach((data, source) => {
      if (data.type === 'sfx') {
        this.stopSource(source)
      }
    })
    
    this.pendingVoiceQueue = []
  }
  
  getAudioType(key) {
    if (key.startsWith('voice_')) return 'voice'
    if (key.includes('music') || key.includes('ambient') || key.includes('bgm')) return 'music'
    return 'sfx'
  }
  
  setVolume(channel, value) {
    if (this.gainNodes[channel]) {
      this.gainNodes[channel].gain.value = Math.min(Math.max(value, 0), 1)
      this.volumes[channel] = this.gainNodes[channel].gain.value
      this.saveVolumeSettings()
      
      this.onVolumeChangeCallbacks.forEach(callback => {
        callback(channel, this.volumes[channel])
      })
    }
  }
  
  getVolume(channel) {
    return this.volumes[channel] || 1.0
  }
  
  getEffectiveVolume(channel) {
    return this.volumes[channel] || 1.0
  }
  
  loadVolumeSettings() {
    try {
      const savedVolumes = localStorage.getItem('audioVolumes')
      if (savedVolumes) {
        const volumes = JSON.parse(savedVolumes)
        Object.keys(volumes).forEach(channel => {
          if (this.volumes[channel] !== undefined) {
            this.volumes[channel] = volumes[channel]
            if (this.gainNodes[channel]) {
              // 直接设置gainNode的值，不触发回调（避免循环）
              this.gainNodes[channel].gain.value = volumes[channel]
            }
          }
        })
      }
    } catch (error) {
      console.warn('⚠️ 加载音量设置失败:', error)
    }
  }
  
  saveVolumeSettings() {
    try {
      localStorage.setItem('audioVolumes', JSON.stringify(this.volumes))
    } catch (error) {
      console.warn('⚠️ 保存音量设置失败:', error)
    }
  }
  
  toggleMute() {
    this.isMuted = !this.isMuted
    this.gainNodes.master.gain.value = this.isMuted ? 0 : this.volumes.master
  }
  
  onVolumeChange(callback) {
    this.onVolumeChangeCallbacks.push(callback)
    
    // 返回 unsubscribe 函数
    return () => {
      const index = this.onVolumeChangeCallbacks.indexOf(callback)
      if (index > -1) {
        this.onVolumeChangeCallbacks.splice(index, 1)
      }
    }
  }

  offVolumeChange(callback) {
    const index = this.onVolumeChangeCallbacks.indexOf(callback)
    if (index > -1) {
      this.onVolumeChangeCallbacks.splice(index, 1)
    }
  }

  clearAudioBuffers(keepRecent = 10) {
    // LRU缓存：只保留最近使用的N个音频
    if (this.audioBuffers.size <= keepRecent) return
    
    const keys = Array.from(this.audioBuffers.keys())
    const toRemove = keys.slice(0, keys.length - keepRecent)
    
    toRemove.forEach(key => {
      this.audioBuffers.delete(key)
    })
    
    console.log(`清理了 ${toRemove.length} 个音频缓冲区`)
  }

  destroy() {
    console.log('🎵 音频管理器正在清理资源...')
    
    // 停止所有音频
    this.stopAllSounds()
    this.stopAllVoices()
    this.stopAllMusic()
    this.stopAllAmbient()
    
    // 清理音频上下文
    if (this.audioContext) {
      this.audioContext.close().catch(err => {
        console.warn('关闭音频上下文时出错:', err)
      })
      this.audioContext = null
    }
    
    // 清理缓存
    this.audioBuffers.clear()
    this.activeSources.clear()
    this.onVolumeChangeCallbacks = []
    this.pendingVoiceQueue = []
    
    // 清理引用
    this.currentMusicSource = null
    this.currentMusicBuffer = null
    this.currentMusicKey = null
    this.isInitialized = false
    this.isVoicePlaying = false
    
    console.log('✅ 音频管理器资源清理完成')
  }
}

export default VueAudioManager
