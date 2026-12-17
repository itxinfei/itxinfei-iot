<template>
  <a v-if="isExternalLink(to)" :href="to" target="_blank" rel="noopener">
    <slot />
  </a>
  <router-link v-else :to="to">
    <slot />
  </router-link>
</template>

<script setup lang="ts">
/**
 * SidebarItemLink（Vue 3 script setup）
 * isExternal 从 utils 引入（旧实现把函数挂成实例属性 sur 名字重叠，语义不变）
 */
import { isExternal } from '@/utils/validate'

defineProps<{ to: string }>()

function isExternalLink(to: string): boolean {
  return isExternal(to)
}
</script>
