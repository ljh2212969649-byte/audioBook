const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  
  // 基本路径
  publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
  
  // 输出目录
  outputDir: 'dist',
  
  // 静态资源目录
  assetsDir: 'static',
  
  // 开发服务器配置
  devServer: {
    port: 8080,
    host: '0.0.0.0', // 监听所有网络接口，允许手机通过IP访问
    allowedHosts: 'all', // 允许所有主机访问
    https: false,
    hot: true,
    open: true,
    client: {
      overlay: {
        warnings: false,
        errors: true
      },
      webSocketURL: {
        hostname: '0.0.0.0',
        pathname: '/ws',
        port: 8080
      }
    }
  },
  
  // 构建优化配置
  configureWebpack: {
    optimization: {
      splitChunks: {
        chunks: 'all'
      }
    },
    resolve: {
      alias: {
        '@': require('path').resolve(__dirname, 'src')
      }
    }
  },
  
  // CSS配置
  css: {
    extract: process.env.NODE_ENV === 'production',
    sourceMap: false
  },
  
  // 生产环境构建配置
  productionSourceMap: false
})