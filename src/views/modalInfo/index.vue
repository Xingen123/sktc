<template>
  <div class="three-box">
    <div ref="threeContainer" class="three-container"></div>
    <div class="controls-right">
      <TreeComponent :spinning="spinning" @select="handleSelect" />
    </div>
    <div @click.stop class="info-panel">
      <p><strong>模型名称:</strong> <a-input v-model:value="selectedObjectState.name"></a-input></p>
      <p><strong>模型编号:</strong> <a-input v-model:value="selectedObjectState.code"></a-input></p>
      <p><strong>所属项目:</strong> <a-input v-model:value="selectedObjectState.project"></a-input></p>
      <p><strong>所属单位:</strong> <a-input v-model:value="selectedObjectState.danwei"></a-input></p>
      <p><strong>扩展描述:</strong> <a-input v-model:value="selectedObjectState.area"></a-input></p>
      <p><strong>备注:</strong> <a-input v-model:value="selectedObjectState.remark"></a-input></p>
      <a-button type="primary" @click="save">保存</a-button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch, ref, reactive } from "vue";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import TreeComponent from "/@/views/components/modalTree.vue";
import { saveOrUpdate, list } from "/@/views/modalChild/ModalChild.api";
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader'
const threeContainer = ref(null);
let scene, camera, renderer, model, pmremGenerator,raycaster, loader, mouse, controls;
let selectedObject = null;
const modelUrl = ref("");
const showInfo = ref(false);
const isAdd = ref(false);
const spinning = ref(false);
const selectedObjectState = reactive({ name: "", uuid: "" });

watch(modelUrl, (newUrl) => loadGLBModel(newUrl));

onMounted(() => {
  initScene();
  animate();
});

const handleSelect = (url) => {
  modelUrl.value = url;
};

const getData = async (modalName) => {
  const { records } = await list({ pageNo: 1, pageSize: 10, uuid: selectedObjectState.uuid });

  if (records && records.length) {
    Object.assign(selectedObjectState, records[0]);
    isAdd.value = false;
  } else {
    isAdd.value = true;
    Object.assign(selectedObjectState, { id: "", name: modalName, code: "", project: "", danwei: "", area: "", remark: "" });
  }
};

const save = async () => {
  await saveOrUpdate(selectedObjectState, !isAdd.value);
};

// **初始化 Three.js 场景**
const initScene = () => {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
      60,
      threeContainer.value.clientWidth/threeContainer.value.clientHeight,
      0.5,
      1000
  )
  scene.add(camera)
  // **不要固定相机位置，让模型加载时动态调整**

  renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true});
  renderer.physicallyCorrectLights = true
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.gammaOutput = true
  renderer.gammaFactor = 2.2
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight);
  threeContainer.value.appendChild(renderer.domElement);
  pmremGenerator = new THREE.PMREMGenerator(renderer)
  pmremGenerator.compileEquirectangularShader()
  scene.background = new THREE.Color("#ebf0f6");

  loader = new GLTFLoader();
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
      // 加载 HDR 作为环境贴图
      new RGBELoader().load('/footprint_court_2k.hdr', (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture; // 用作环境光照
        // scene.background = texture; // 也可以用作背景
      });

  // **初始化轨道控制器**
  controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 2
  controls.maxDistance = 5000
  controls.update();
    // 光源

var light1 = new THREE.AmbientLight(0xffffff, 0.3)
   camera.add(light1)

   var light2 = new THREE.DirectionalLight(0xffffff, 0.8)
    light2.position.set(0.5, 100, 0.866)

    light2.name = 'main_light'
  camera.add(light2)
  // **监听窗口大小变化**
  window.addEventListener("resize", onWindowResize);
  window.addEventListener("click", onMouseClick);
};

// **窗口大小变化处理**
const onWindowResize = () => {
  if (!threeContainer.value) return;

  camera.aspect = threeContainer.value.clientWidth / threeContainer.value.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight);
};

// **加载 GLB 模型**
const loadGLBModel = (url) => {
  if (!url) return;
  if (model) scene.remove(model);

  spinning.value = true;
  loader.load(
    url,
    (gltf) => {
      spinning.value = false;
      model = gltf.scene;
      scene.add(model);
      centerModel(camera, controls, model, 60, 90, true)
    },
    (xhr) => console.log(`模型加载进度: ${(xhr.loaded / xhr.total) * 100}%`),
    (error) => console.error("GLB 模型加载失败:", error)
  );
};
const centerModel = (camera, controls, object, pitch, bearing, first) => {
   const box = new THREE.Box3().setFromObject(object)
    const size = box.getSize(new THREE.Vector3()).length()
    const center = box.getCenter(new THREE.Vector3())

    // 重新计算相机的位置和控制器的最大最小范围
    controls.reset()

    if (first) {
      object.position.x += object.position.x - center.x
      object.position.y += object.position.y - center.y
      object.position.z += object.position.z - center.z
    } else {
      center.x = -object.position.x
      center.y = -object.position.y
      center.z = -object.position.z
    }

    controls.maxDistance = size * 5
    camera.near = size / 100
    // Map3DThree.camera.near = 1;
    camera.far = size * 100
    camera.updateProjectionMatrix()

    // 更新相机位置
    camera.position.copy(center)
    camera.position.x = size * 0.75 // 1.5
    camera.position.y = center.y + size * 0.1 // 5
    camera.position.z = size * 0.5 // 4
    console.log('centerx:' + center.x)
    console.log('centery:' + center.y)
    console.log('centerz:' + center.z)
    camera.lookAt(center)
    console.log('camrax:' + camera.position.x)
    console.log('cameray:' + camera.position.y)
    console.log('cameraz:' + camera.position.z)
};


// **动画循环**
const animate = () => {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
};

// **鼠标点击模型**
const onMouseClick = (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);

  const objectsToCheck = [];
  scene.traverse((child) => {
    if (child.isMesh) objectsToCheck.push(child);
  });

  const intersects = raycaster.intersectObjects(objectsToCheck, true);
  if (intersects.length > 0) {
    const clickedObject = intersects[0].object;

    // 取消之前的高亮
    if (selectedObject && selectedObject.material) {
      if (Array.isArray(selectedObject.material)) {
        selectedObject.material.forEach((mat) => mat.color.set(selectedObject.originalColor));
      } else {
        selectedObject.material.color.set(selectedObject.originalColor);
      }
    }

    // 记录原始颜色并修改颜色
    if (clickedObject.material) {
      selectedObject = clickedObject;
      selectedObject.originalColor = clickedObject.material.color.getHex();
      clickedObject.material.color.set(0xff0000); // 变红
    }

    selectedObjectState.uuid = clickedObject.name;
    getData(clickedObject.name);
    showInfo.value = true;
  } else {
    showInfo.value = false;
  }
};

</script>


<style>
.three-container {
  width: 100vw;
  height: calc(100vh - 100px);
}
.three-box {
  width: 100vw;
  height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
}
.controls-right{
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
  position: absolute;
  width: 100%;
  height: calc(100vh - 100px);
  overflow: hidden;
}

.info-panel {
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
</style>
