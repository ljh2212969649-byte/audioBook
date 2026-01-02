module.exports = {
  presets: [
    ['@vue/cli-plugin-babel/preset', {
      modules: false
    }],
    ['@babel/preset-env', {
      useBuiltIns: 'entry',
      corejs: 3,
      targets: {
        browsers: [
          '> 1%',
          'last 2 versions',
          'not dead',
          'not ie 11'
        ]
      }
    }]
  ],
  env: {
    test: {
      presets: [
        ['@vue/cli-plugin-babel/preset', {
          targets: {
            node: 'current'
          }
        }]
      ]
    }
  },
  plugins: [
    // 动态导入支持
    '@babel/plugin-syntax-dynamic-import',
    // 装饰器支持
    ['@babel/plugin-proposal-decorators', {
      legacy: true
    }],
    // 类属性转换
    ['@babel/plugin-proposal-class-properties', {
      loose: true
    }],
    // 对象展开运算符支持
    '@babel/plugin-proposal-object-rest-spread',
    // 可选链支持
    '@babel/plugin-proposal-optional-chaining',
    // 顶层await支持
    '@babel/plugin-syntax-top-level-await'
  ]
}