<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

body {
  background-color: #1a1a2e;
  color: #e6e6e6;
  line-height: 1.6;
  max-width: 100%;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
}

/* 响应式设计 */
@media (max-width: 768px) {
  body {
    padding: 5px;
  }
}
</style>