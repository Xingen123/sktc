<template>
  <div class="app-container">
    <div class="controls-right">
      <TreeComponent @select="handleSelect" />
    </div>
      <PDFViewer  v-show="pdfUrl" height="calc(100vh - 110px)" :src="pdfUrl" @loaded="onLoaded" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import TreeComponent from "./TreeComponent.vue";
import PDFViewer from "./PDFViewer.vue";

const pdfUrl = ref(""); // 初始 PDF
const loading = ref(true); // loading效果
 
// 判断文件加载完成
const onLoaded = (pdfApp) => {
	// console.log('文件加载完成', pdfApp);
	loading.value = false;
};
const handleSelect = (url) => {
  pdfUrl.value = url;
};
</script>

<style scoped lang="less">
.app-container {
  display: flex;
  width:100%;
  height: calc(100vh - 120px);
}
.controls-right{
  width:13%;
  background: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 5px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
</style>
