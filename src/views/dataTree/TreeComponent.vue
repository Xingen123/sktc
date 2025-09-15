<template>
  <a-tree
    v-if="treeData.length"
    :tree-data="treeData"
     :show-line="true"
      :show-icon="true"
    :load-data="onLoadData"
    @select="onSelect"
    defaultExpandAll
  >
      <template #icon><carry-out-outlined /></template>
        <template #title="{ dataRef }">
          <template v-if="dataRef.key === '0-0-0-1'">
            <div>multiple line title</div>
            <div>multiple line title</div>
          </template>
          <template v-else>{{ dataRef.title }}</template>
        </template>
        <template #switcherIcon="{ dataRef, defaultIcon }">
          <SmileTwoTone v-if="dataRef.key === '0-0-2'" />
          <component :is="defaultIcon" v-else />
        </template>
  </a-tree>
</template>

<script setup>
import { CarryOutOutlined, SmileTwoTone } from '@ant-design/icons-vue';
import { ref, defineEmits, onMounted } from "vue";
import {loadTreeData,queryById} from './modal.api'
import { getFileAccessHttpUrl } from '/@/utils/common/compUtils';
// **定义向父组件抛出的事件**
const emit = defineEmits(["select"]);

// **树数据**
const treeData = ref([]);

// **加载默认数据**
onMounted(async () => {
 const records  = await loadTreeData({async: false, pcode: '' });
 treeData.value = records
});


// **点击节点事件**
const  onSelect =async (node,data) => {
  if(!node[0]) return false
  const {dataFileString}  = await queryById({id:node[0]});
  if(!dataFileString) return false
  emit("select",getFileAccessHttpUrl(dataFileString)); // 向父组件抛出点击的 `id`
};
</script>
