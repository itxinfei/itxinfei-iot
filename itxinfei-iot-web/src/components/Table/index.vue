<template>
  <div>
    <el-table :data="tableData" :border="isBorder" size="medium">
      <el-table-column
        v-if="isIndex"
        type="index"
        label="序号"
        width="100"
        align="center"
      />
      <el-table-column
        v-for="(item, index) in tableColumnData"
        :key="index"
        :prop="item.prop"
        :label="item.label"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <div>{{ getScopeRowItem(scope, item) }}</div>
        </template>
      </el-table-column>
      <slot name="operating" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
/**
 * Table（Vue 3 script setup）
 * slot-scope="scope" → #default="scope"
 */
defineProps<{
  tableData?: any
  tableColumnData?: any
  isBorder?: boolean
  isIndex?: boolean
}>()

function getScopeRowItem(scope: any, item: any) {
  return scope.row[item.prop] ? scope.row[item.prop] : item.defaults
}
</script>

<style lang="scss">
.el-table th {
  background: #78a8ef;
}

.el-table thead {
  color: #ffffff;
}
</style>
