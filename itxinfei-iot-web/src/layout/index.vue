<template>
  <div :class="classObj" class="app-wrapper">
    <div
      v-if="classObj.mobile && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <!-- sidebar 在旧版已被注释，保留组件不再渲染；main-container 常显 -->
    <div class="main-container">
      <Navbar />
      <AppMain />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Layout（Vue 3 script setup）
 * ResizeMixin → 内联 composable 逻辑（window resize 监听 + 移动端判定）
 */
import { computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { DeviceType, useAppStore } from '@/store/modules/app'
import Navbar from './components/Navbar/index.vue'
import AppMain from './components/AppMain.vue'

const WIDTH = 992 // refer to Bootstrap's responsive design

const appStore = useAppStore()

const sidebar = computed(() => appStore.sidebar)
const device = computed(() => appStore.device)

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === DeviceType.Mobile
}))

function isMobile(): boolean {
  const rect = document.body.getBoundingClientRect()
  return rect.width - 1 < WIDTH
}

function resizeHandler() {
  if (!document.hidden) {
    const mobile = isMobile()
    appStore.ToggleDevice(mobile ? DeviceType.Mobile : DeviceType.Desktop)
    if (mobile) {
      appStore.CloseSideBar(true)
    }
  }
}

// 旧 ResizeMixin @Watch('$route')：移动端且侧栏展开时收起
function onRouteChange() {
  if (device.value === DeviceType.Mobile && sidebar.value.opened) {
    appStore.CloseSideBar(false)
  }
}

// 旧 @Watch('$route', { immediate: true })：移动端且侧栏展开时收起
watch(
  () => appStore.device,
  () => onRouteChange(),
  { immediate: true }
)

onMounted(() => {
  window.addEventListener('resize', resizeHandler)
  const mobile = isMobile()
  if (mobile) {
    appStore.ToggleDevice(DeviceType.Mobile)
    appStore.CloseSideBar(true)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeHandler)
})

function handleClickOutside() {
  appStore.CloseSideBar(false)
}
</script>

<style lang="scss" scoped>
.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.main-container {
  min-height: 100%;
  transition: margin-left 0.28s;
  margin-left: $sideBarWidth;
  padding-top: 66px;
  position: relative;
  display: flex;
  flex-direction: column;
}

.sidebar-container {
  transition: width 0.28s;
  width: $sideBarWidth !important;
  height: 100%;
  position: fixed;
  font-size: 0px;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1001;
  overflow: hidden;
}

/* for mobile response 适配移动端 */
.mobile {
  .main-container {
    margin-left: 0px;
  }

  .sidebar-container {
    transition: transform 0.28s;
    width: $sideBarWidth !important;
  }

  &.openSidebar {
    position: fixed;
    top: 0;
  }

  &.hideSidebar {
    .sidebar-container {
      pointer-events: none;
      transition-duration: 0.3s;
      transform: translate3d(-$sideBarWidth, 0, 0);
    }
  }
}

.withoutAnimation {
  .main-container,
  .sidebar-container {
    transition: none;
  }
}
</style>
