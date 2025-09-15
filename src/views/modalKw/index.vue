<template>
  <div class="three-box">
    <div class="controls-right">
      <TreeComponent @select="handleSelect" />
    </div>
    <!-- 控制面板 -->
    <div class="controls">
      <a-button @click="toggleAnimation">{{ isPlaying ? "暂停" : "播放" }}</a-button>
    </div>
    <div ref="threeContainer" class="three-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

import TreeComponent from "./rightTree.vue";

const threeContainer = ref(null);
const modelUrl = ref("");
const bgColor = ref("#808080");
const isPlaying = ref(false); // 动画播放状态

let scene, camera, renderer, loader, model, mixer, clock, controls, action;

// **模型切换事件**
const handleSelect = (url) => {
  modelUrl.value = url;
};

// **初始化 Three.js**
const initThree = () => {
  if (!threeContainer.value) return;

  // 创建场景
  scene = new THREE.Scene();
  scene.background = new THREE.Color(bgColor.value);

  // 相机
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 1, 5);

  // 渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  threeContainer.value.appendChild(renderer.domElement);

  // 轨道控制器（鼠标控制缩放、旋转）
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // 灯光
  const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  scene.add(light);

  // 时钟
  clock = new THREE.Clock();

  // 加载 GLB 模型
  loader = new GLTFLoader();
  loadModel(modelUrl.value);

  // 监听窗口大小变化
  window.addEventListener("resize", onWindowResize);

  // 启动渲染循环
  animate();
};

// **加载模型**
const loadModel = (url) => {
  if (!url) return;
  if (model) scene.remove(model);
  console.log("加载模型：", url);

  loader.load(
    url,
    (gltf) => {
      model = gltf.scene;
      scene.add(model);

      // 处理动画
      if (gltf.animations.length > 0) {
        mixer = new THREE.AnimationMixer(model);
        action = mixer.clipAction(gltf.animations[0]);
        action.clampWhenFinished = true; // 播放完后停在最后一帧
        action.loop = THREE.LoopRepeat; // 无限循环播放
        action.paused = true; // 默认暂停
      } else {
        mixer = null;
        action = null;
      }

      console.log("模型加载完成", model);
    },
    (xhr) => console.log(`加载进度: ${((xhr.loaded / xhr.total) * 100).toFixed(2)}%`),
    (error) => console.error("模型加载失败:", error)
  );
};

// **动画循环**
const animate = () => {
  requestAnimationFrame(animate);
  if (mixer) mixer.update(clock.getDelta());
  renderer.render(scene, camera);
};

// **播放/暂停动画**
const toggleAnimation = () => {
  if (!mixer || !action) {
    console.warn("动画未加载");
    return;
  }

  if (isPlaying.value) {
    action.paused = true; // 暂停动画
  } else {
    action.reset().play(); // 开始动画
    action.paused = false;
  }
  isPlaying.value = !isPlaying.value;
};

// **窗口大小变化**
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

// **监听背景颜色变化**
watch(bgColor, (newColor) => {
  if (scene) scene.background = new THREE.Color(newColor);
});

// **监听模型 URL 变化**
watch(modelUrl, (newUrl) => loadModel(newUrl));

// **初始化 Three.js**
onMounted(() => {
  initThree();
});
onUnmounted(() => {
  window.removeEventListener("resize", onWindowResize);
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
.controls {
  width: 280px;
  position: absolute;
  top: 10px;
  right: 10px;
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
  height: 100vh;
}
</style>
