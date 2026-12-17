<template>
  <div :class="{ 'is-active': isActive }" @click="toggleClick">
    <SvgIcon name="hamburger" width="20" height="20" />
  </div>
</template>

<script setup lang="ts">
/**
 * Hamburger（Vue 3 script setup）
 */
import { SvgIcon } from '@/icons'

defineProps<{ isActive?: boolean }>()

const emit = defineEmits<{ (e: 'toggleClick'): void }>()

function toggleClick() {
  emit('toggleClick')
}
</script>

<style lang="scss" scoped>
.svg-icon {
  vertical-align: middle;
}

.is-active {
  transform: rotate(180deg);
}
</style>
