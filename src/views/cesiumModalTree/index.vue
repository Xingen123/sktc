<template>
  <div class="three-box">
    <div class="controls-right">
      <TreeComponent  @select="handleSelect" />
    </div>
    <iframe ref="childFrame" :src="iframeUrl"  id="myIframe1" class="three-container"></iframe>
  </div>
</template>

<script setup>
import { ref, onMounted, watch,nextTick, onUnmounted } from "vue";
import TreeComponent from '/@/views/components/modalTree.vue'
const childFrame = ref(null)
const iframeUrl = `http://${window.location.hostname}:8082` 
// 加载模型的 URL 选择处理
const handleSelect = (url) => {
  childFrame.value.contentWindow.postMessage(url, iframeUrl)
}
onMounted(() => {

});
</script>

<style scoped>
.three-box {
  width: 100vw;
  height: calc(100vh - 100px);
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
