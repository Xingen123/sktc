<template>
  <div ref="viewerContainer" class="demo-viewer">
    <div class="controls-right">
      <TreeComponent @pointChange="pointChange" @checkChange="checkChange" :spinning="loading" @select="handleSelect" />
    </div>
    <vc-viewer   :info-box="false" :log="false"  :skyBox="false" :requestRenderMode="true" sceneModePicker :show-credit="false"  @ready="onViewerReady">
     

      <vc-navigation ref="navigation"  :offset="[35, 35]"></vc-navigation>
      <vc-measurements
        ref="measurementsRef"
        position="bottom-right"
        :offset="[40, 60]"
        :main-fab-opts="measurementFabOptions2"
        :measurements="measurements"
        active-color="yellow"
      />
      <vc-layer-imagery :alpha="1" :brightness="1" :contrast="1" :sort-order="10">
      <vc-imagery-provider-amap
        map-style="7"
        ltype="0"
        :projection-transforms="{
        from: 'GCJ02',
        to: 'WGS84'
      }"
        :minimumLevel="0"
        :maximumLevel="18"
        ref="provider"
      ></vc-imagery-provider-amap>
    </vc-layer-imagery>
    </vc-viewer>
    <!--字典弹窗-->
    <ZuanKongModal @register="registerModal" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import TreeComponent from '/@/views/components/cesiumTree.vue'
import {queryById} from '/@/views/components/ZuanKong.api'
import {useModal} from '/@/components/Modal';
import proj4 from "proj4";
import ZuanKongModal from '/@/views/zuankong/components/ZuanKongCopyModal.vue';

// // 横轴墨卡托投影坐标系定义（例如 CGCS2000_GK）
// const CGCS2000_GK = '+proj=tmerc +lat_0=0 +lon_0=120 +k=1 +x_0=500000 +y_0=0 +datum=WGS84 +units=m +no_defs';

// // WGS84 坐标系定义
// const WGS84 = '+proj=longlat +datum=WGS84 +no_defs';

// 数据绑定
const loading = ref(false)
  //字典model
  const [registerModal, {openModal}] = useModal();
const entities = []
const positionList = ref([])
let _viewer
const measurementFabOptions2 = { direction: 'left', color: 'accent' };
const measurements = ['component-distance', 'polyline', 'vertical', 'area', 'point'];

// 方法
const onViewerReady =  ({ Cesium, viewer }) => {
  _viewer = viewer
  positionList.value.length && positionList.value.forEach(item=>{
    console.log(item)
    creatPonit(item)
  })

  // 创建屏幕空间事件处理器，监听点击事件
const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);

// 监听点击事件
handler.setInputAction(async (click) => {
  const pickedObject = viewer.scene.pick(click.position);
  // 确保点击的是一个实体
  if (Cesium.defined(pickedObject) && pickedObject.id.id) {
    const id = pickedObject.id.id; // 获取点击实体的 id
    const record = await queryById({id})
    openModal(true, {
      record,
      isUpdate: true,
    });
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK)
}




const pointChange = (list) =>{
  positionList.value = list
}


const checkChange = (list) =>{
  entities.forEach(entity => {
    entity.show = list.includes(entity.id); // 仅显示选中的实体
  });
  // **强制刷新 Cesium 视图**
  if (_viewer) {
    _viewer.scene.requestRender();
  }
}

const creatPonit = ({ lon, lat, alt, title, key }) => {
  const highlightBlue = Cesium.Color.fromCssColorString("#00FFFF").withAlpha(1.0);
  
 // 定义 CGCS2000 3 Degree GK M 126E 投影坐标系（EPSG:1991）
        proj4.defs("EPSG:1991", "+proj=tmerc +lat_0=0 +lon_0=126 +k=1 +x_0=500000 +y_0=0 +datum=WGS84 +units=m +no_defs");

        // 定义 WGS84 坐标系
        proj4.defs("EPSG:4326", "+proj=longlat +datum=WGS84 +no_defs");

        // 输入 CGCS2000 坐标（假设是投影坐标系下的 x, y）
        var cgcs2000Coord = [lon, lat]; // 示例输入

        // 转换为 WGS84 坐标
        var wgs84Coord = proj4("EPSG:1991", "EPSG:4326", cgcs2000Coord);
       

  let position = Cesium.Cartesian3.fromDegrees(wgs84Coord[0], wgs84Coord[1], alt)

  let labelEntity = _viewer.entities.add({
    id: key,
    name: key,
    position,
    point: {
      pixelSize: 7,
      // color: Cesium.Color.fromCssColorString("#3b4762"),
      outlineColor: Cesium.Color.fromCssColorString("#67389a"),
      outlineWidth: 4,
    },
    label: {
      text: title,
      font: "14px Helvetica",
      fillColor:Cesium.Color.fromCssColorString("#67389a"),
      showBackground: false,
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      verticalOrigin: Cesium.VerticalOrigin.TOP,
      pixelOffset: new Cesium.Cartesian2(0, 10),
    },
  });

  // 确保 entities 是数组
  if (!Array.isArray(entities)) entities = [];
  entities.push(labelEntity);
};

// **模型切换事件**
const handleSelect = ({lon,lat,alt}) => {

  if (!lon|| !lat) {
    console.error("选择的点无效");
    return;
  }
        // 定义 CGCS2000 3 Degree GK M 126E 投影坐标系（EPSG:1991）
        proj4.defs("EPSG:1991", "+proj=tmerc +lat_0=0 +lon_0=126 +k=1 +x_0=500000 +y_0=0 +datum=WGS84 +units=m +no_defs");

        // 定义 WGS84 坐标系
        proj4.defs("EPSG:4326", "+proj=longlat +datum=WGS84 +no_defs");

        // 输入 CGCS2000 坐标（假设是投影坐标系下的 x, y）
        var cgcs2000Coord = [Number(lon), Number(lat)]; // 示例输入

        // 转换为 WGS84 坐标
        var wgs84Coord = proj4("EPSG:1991", "EPSG:4326", cgcs2000Coord);
       

  let position = Cesium.Cartesian3.fromDegrees(wgs84Coord[0], wgs84Coord[1], 5000)
  _viewer.camera.flyTo({
    destination:position, // 位置（高度50万米）
  });
  // modelUrl.value = ''
  // setTimeout(()=>{
  //   modelUrl.value = url;
  //  reload();
  // },500)
};
const onClicked = (e) => {
  console.log(e)
}

const unload = () => {
  // 卸载模型
  const primitive = primitiveModal.value
  if (primitive) {
    primitive.unload()
  }
}

const load = () => {
  const primitive = primitiveModal.value
  if (primitive) {
    primitive.load()
  }
}

const reload = () => {
  loading.value = true
  const primitive = primitiveModal.value
  if (primitive) {
    primitive.reload()

  }
}

const onReadyEvent = (model) => {
  loading.value = false
  // _viewer.scene.camera.flyToBoundingSphere(model.boundingSphere)
}
</script>

<style scoped>
.demo-viewer {
  height: calc(100vh - 110px);
  position: relative;
}

.demo-toolbar {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 10;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 5px;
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

</style>
