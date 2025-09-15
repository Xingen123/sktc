<template>
  <div class="three-box">
    <div class="controls-right">
      <TreeComponent @select="handleSelect" />
    </div>
    <!-- 控制面板 -->
    <div class="controls">
      <label>GLB 模型 URL：</label>
      <input v-model="modelUrl" placeholder="输入 GLB 模型 URL..." />

      <label>背景颜色：</label>
      <input type="color" v-model="bgColor" @input="changeBackground" />

      <label>模型缩放</label>
      <input type="range" min="0.1" max="10" step="0.1" v-model="scaleValue" @input="updateScale" />

      <label>模型旋转</label>
      <input type="range" min="-180" max="180" step="1" v-model="rotationValue" @input="updateRotation" />

      <label>模型高度</label>
      <input type="range" min="-10" max="10" step="0.1" v-model="positionYValue" @input="updatePositionY" />

      <div style="display:flex;justify-content:space-between;">
        <label>开启模型裁剪</label>
        <input type="checkbox" style="width:50px;" v-model="enableClipping" />
      </div>

      <label>X 轴裁剪</label>
      <input type="range" min="-15" max="15" step="0.1" v-model="clipX" @input="updateClipping" />

      <label>Y 轴裁剪</label>
      <input type="range" min="-15" max="15" step="0.1" v-model="clipY" @input="updateClipping" />

      <label>Z 轴裁剪</label>
      <input type="range" min="-15" max="15" step="0.1" v-model="clipZ" @input="updateClipping" />
    </div>

    <div ref="threeContainer" class="three-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

import TreeComponent from './rightTree.vue'
const threeContainer = ref(null);
const modelUrl = ref("");
const bgColor = ref("#ebf0f6");

let scene, camera, renderer, loader, model, controls;

// 控制变量
const scaleValue = ref(0.1);
const rotationValue = ref(0);
const positionYValue = ref(0);

// 裁剪相关
const enableClipping = ref(false);
const clipX = ref(0);
const clipY = ref(0);
const clipZ = ref(0);
let clippingPlanes = [];
let clipPlaneMeshes = []; // 用于存储裁剪面 Mesh

// 定义 Three.js 相关的变量
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const handleSelect = (url) => {
  modelUrl.value = url;
};

// **初始化 Three.js**
const initThree = () => {
  if (!threeContainer.value) return;

  // 创建场景
  scene = new THREE.Scene();
  scene.background = new THREE.Color(bgColor.value);


  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.01, 1000);
  camera.position.set(0, 1, 5);
  // 渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  threeContainer.value.appendChild(renderer.domElement);

 // 创建相机，near 设为 0.01，避免模型缩小时被吞噬


// 轨道控制器
controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;  // 启用惯性
controls.dampingFactor = 0.05;  // 阻尼因子，提高操作手感
controls.zoomSpeed = 2.0;       // **提高缩放速度**
controls.minDistance = 0.1;     // **防止模型放大到内部**
controls.maxDistance = 100;     // **防止无限缩小**

controls.minZoom = 0.5;  // 限制最小缩放倍数
controls.maxZoom = 5;    // 限制最大缩放倍数


  // 光源
  const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  scene.add(light);

  // 初始化裁剪面
  updateClipping();

  // 加载 GLB 模型
  loader = new GLTFLoader();
  loadModel(modelUrl.value);

  // 渲染循环
  const animate = () => {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  // 监听窗口大小变化
  window.addEventListener("resize", onWindowResize);
};

// **加载模型**
const loadModel = (url) => {
  if (!url) return;
  if (model) scene.remove(model);

  loader.load(
    url,
    (gltf) => {
      model = gltf.scene;
      model.scale.set(scaleValue.value, scaleValue.value, scaleValue.value);
      model.position.set(0, positionYValue.value, 0);
      model.rotation.y = THREE.MathUtils.degToRad(rotationValue.value);
      model.traverse((child) => {
        if (child.isMesh) {
          child.material.clippingPlanes = enableClipping.value ? clippingPlanes : [];
          child.material.clipIntersection = true; // 交集裁剪模式
        }
      });
      scene.add(model);
      
      // 加载完模型后调用更新裁剪面
      updateClipping();
    },
    (xhr) => console.log(xhr,`--加载进度: ${((xhr.loaded / xhr.total) * 100).toFixed(2)}%`),
    (error) => console.error("模型加载失败:", error)
  );
};

// **更新缩放**
const updateScale = () => {
  if (model) model.scale.set(scaleValue.value, scaleValue.value, scaleValue.value);
};

// **更新旋转**
const updateRotation = () => {
  if (model) model.rotation.y = THREE.MathUtils.degToRad(rotationValue.value);
};

// **更新高度**
const updatePositionY = () => {
  if (model) model.position.y = positionYValue.value;
};

// **更新裁剪面**
const updateClipping = () => {
  clippingPlanes = [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), -clipX.value),
    new THREE.Plane(new THREE.Vector3(0, 1, 0), -clipY.value),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), -clipZ.value),
  ];

  renderer.clippingPlanes = enableClipping.value ? clippingPlanes : [];

  if (model) {
    model.traverse((child) => {
      if (child.isMesh) {
        child.material.clippingPlanes = enableClipping.value ? clippingPlanes : [];
      }
    });
  }

  // **绘制裁剪面 Mesh**
  updateClippingMeshes();
};

// **更新裁剪面 Mesh**
const updateClippingMeshes = () => {
  // 先清除旧的裁剪面 Mesh
  clipPlaneMeshes.forEach(mesh => scene.remove(mesh));
  clipPlaneMeshes = [];

  if (!enableClipping.value) return;

  // 颜色映射：X(红), Y(绿), Z(蓝)
  const colors = [0xff0000, 0x00ff00, 0x0000ff];

  // 遍历每个裁剪面
  clippingPlanes.forEach((plane, index) => {
    const planeGeo = new THREE.PlaneGeometry(20, 20);
    const planeMat = new THREE.MeshBasicMaterial({
      color: colors[index],
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3, // 半透明
    });

    const planeMesh = new THREE.Mesh(planeGeo, planeMat);

    // 计算裁剪面的位置
    const position = new THREE.Vector3(-plane.normal.x * plane.constant, -plane.normal.y * plane.constant, -plane.normal.z * plane.constant);
    planeMesh.position.set(position.x, position.y, position.z);

    // 让平面朝向裁剪方向
    planeMesh.lookAt(plane.normal);

    scene.add(planeMesh);
    clipPlaneMeshes.push(planeMesh);
  });
};

// **窗口大小变化**
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

// **监听模型 URL 和背景颜色变化**
watch(modelUrl, (newUrl) => loadModel(newUrl));
watch(bgColor, (newColor) => {
  if (scene) scene.background = new THREE.Color(newColor);
});
watch(enableClipping, updateClipping);

// **初始化 Three.js**
onMounted(() => {
  initThree();
  window.addEventListener('click', onMouseClick);
});

onUnmounted(() => {
  window.removeEventListener("resize", onWindowResize);
  window.removeEventListener('click', onMouseClick);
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

input {
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 250px;
}

.three-container {
  width: 100vw;
  height: 100vh;
}
</style>
