const IS_PRODUCTION = process.env.NODE_ENV === 'production'

export default {
  log(...args) {
    if (!IS_PRODUCTION) {
      console.log(...args)
    }
  },
  error(...args) {
    if (!IS_PRODUCTION) {
      console.error(...args)
    }
  },
  warn(...args) {
    if (!IS_PRODUCTION) {
      console.warn(...args)
    }
  }
}
