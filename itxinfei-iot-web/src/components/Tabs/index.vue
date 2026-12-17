<template>
  <div class="tabsCont">
    <div class="contBox">
      <div :class="['labTit', { active: selected === tabsData[0].url }]" @click="handleClick(tabsData[0].url)">{{ tabsData[0].label }}</div>
      <div :class="['labTit', { active: selected === tabsData[1].url }]" @click="handleClick(tabsData[1].url)">{{ tabsData[1].label }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Tabs（Vue 3 script setup）
 * 本组件只适用双标签： tabsData.label 名称 / url 点击跳转 / selected 默认选中
 */
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const props = defineProps<{
  tabsData: { label: string, url: string, selected?: boolean }[]
}>()

const route = useRoute()
const router = useRouter()
const selected = ref('')

function handleClick(tab: string) {
  if (route.path !== tab) {
    router.push(tab)
  }
}

onMounted(() => {
  selected.value = route.path
})
</script>

<style lang="scss" scoped>
.tabsCont {
  width: 100%;
  display: flex;
  justify-content: center;

  .contBox {
    position: relative;
    background: #fff;
    border-radius: 21px;
    text-align: center;
    display: flex;
    justify-content: center;

    .labTit {
      cursor: pointer;
      line-height: 25px;
      padding: 8px 21px 9px;
    }

    .active {
      position: relative;
      line-height: 25px;
      left: 2px;
      bottom: 4px;
      color: #fff;
      background: linear-gradient(right, #6EC1FF, #5584FF);
      border-radius: 17px 0px 17px 17px;
    }

    .activeB {
      position: relative;
      line-height: 25px;
      left: 2px;
      bottom: 4px;
      color: #fff;
      background: linear-gradient(right, #6EC1FF, #5584FF);
      border-radius: 0 17px 17px 17px;
    }
  }
}
</style>
