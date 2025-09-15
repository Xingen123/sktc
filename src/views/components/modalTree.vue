<template>
  <a-spin :spinning="props.spinning">
    <a-input v-model:value="searchValue" placeholder="搜索..." allow-clear style="margin-bottom: 10px" />
    <a-tree
      v-if="filteredTreeData.length"
      :tree-data="filteredTreeData"
      :show-line="true"
      :show-icon="true"
      :defaultExpandAll="true"
      :filterTreeNode="filterTreeNode"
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
import { ref, defineEmits, defineProps, onMounted, computed } from "vue";
import { loadTreeData, queryById } from '../dashboard/modalPreview/modal.api';
import { getFileAccessHttpUrl } from '/@/utils/common/compUtils';

const emit = defineEmits(["select"]);
const props = defineProps({
  spinning: Boolean
});
const treeData = ref([]);
const searchValue = ref("");

onMounted(async () => {
  const records = await loadTreeData({ async: false, pcode: '' });
  treeData.value = records;
});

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

const onSelect = async (node, data) => {
  if (!node[0]) return;
  const { modalUrl } = await queryById({ id: node[0] });
  if (modalUrl) emit("select", getFileAccessHttpUrl(modalUrl, data), data.node.title || '');
};
</script>