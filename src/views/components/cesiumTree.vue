<template>
  <a-spin :spinning="props.spinning">
    <a-input v-model:value="searchValue" placeholder="搜索..." allow-clear style="margin-bottom: 10px" />
    <a-tree
      :tree-data="filteredTreeData"
      :show-line="true"
      :show-icon="true"
      :defaultExpandAll="true"
      :filterTreeNode="filterTreeNode"
      v-model:checkedKeys="checkedKeys"
      checkable
      @select="onSelect"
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
  </a-spin>
</template>

<script setup>
import { CarryOutOutlined, SmileTwoTone } from '@ant-design/icons-vue';
import { ref, defineEmits,watch, defineProps, onMounted, computed } from "vue";
import { loadTreeData, queryById } from './ZuanKong.api';

const emit = defineEmits(["select", "pointChange",'checkChange']);
const props = defineProps({
  spinning: Boolean
});
const treeData = ref([]);
const geoNodes = [];
const searchValue = ref("");
const checkedKeys = ref([]);
watch(checkedKeys, () => {
  emit("checkChange", checkedKeys.value);
});
onMounted(async () => {
  const records = await loadTreeData({ async: false, pcode: '' });


  treeData.value = records;
  loadAllChildren(treeData.value);
  emit("pointChange", geoNodes);
});

const loadAllChildren = (nodes) => {
  nodes.forEach(node => {
    if (node.lon != null && node.lat != null) {
      geoNodes.push({ lon: node.lon, lat: node.lat,alt:node.alt, key: node.key, title: node.title });
    }
    if (node.children && node.children.length > 0) {
      loadAllChildren(node.children);
    }
  });
};

const onSelect = async (node) => {
  if (!node[0]) return;
  const data = await queryById({ id: node[0] });
  console.log(data)
  if (data) emit("select", data);
};

const filterTreeNode = (node) => {
  return searchValue.value && node.title.includes(searchValue.value);
};

const filteredTreeData = computed(() => {
  if (!searchValue.value) return treeData.value;
  
  const filterNodes = (nodes) => {
    return nodes
      .map(node => {
        if (node.title.includes(searchValue.value)) {
          return node;
        }
        if (node.children) {
          const filteredChildren = filterNodes(node.children);
          if (filteredChildren.length) {
            return { ...node, children: filteredChildren };
          }
        }
        return null;
      })
      .filter(node => node !== null);
  };
  return filterNodes(treeData.value);
});
</script>
