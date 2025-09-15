<template>
  <div class="three-box">
    <div class="controls-right">
      <TreeComponent :spinning="spinning" @select="handleSelect" />
    </div>
    <iframe ref="childFrame" :src="iframeUrl"  id="myIframe" class="three-container"></iframe>
  </div>
</template>

<script setup>
import { ref, onMounted, watch,nextTick, onUnmounted } from "vue";

import TreeComponent from '/@/views/components/modalTree.vue'

const spinning = ref(false);
const childFrame = ref(null)
const iframeUrl = ref('')
// 加载模型的 URL 选择处理
const handleSelect = (url) => {
  iframeUrl.value =  `http://${window.location.hostname}:8081?modalUrl=${url}` 
  spinning.value = true
  const iframe = document.getElementById('myIframe');
  // 监听 iframe 加载完毕
  iframe.addEventListener('load', () => {
    spinning.value = false
  });
}
// 初始化 Three.js
onMounted(() => {

});
</script>

<style scoped>
.three-box {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.controls-right {
  width: 280px;
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 5px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.three-container {
  width: 100vw;
  height: calc(100vh - 100px);
}
</style>
