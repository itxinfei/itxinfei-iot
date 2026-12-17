/**
 * 应用 UI store（Pinia，setup 风格）
 * 迁移映射：DeviceType 枚举保留；sidebar/device 状态与
 * ToggleSideBar/CloseSideBar/ToggleDevice 行为不变。
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getSidebarStatus, setSidebarStatus } from '@/utils/cookies'

export enum DeviceType {
  Mobile,
  Desktop
}

export const useAppStore = defineStore('app', () => {
  const sidebar = ref({
    opened: getSidebarStatus() !== 'closed',
    withoutAnimation: false
  })
  const device = ref(DeviceType.Desktop)

  function TOGGLE_SIDEBAR(withoutAnimation: boolean) {
    sidebar.value.opened = !sidebar.value.opened
    sidebar.value.withoutAnimation = withoutAnimation
    if (sidebar.value.opened) {
      setSidebarStatus('opened')
    } else {
      setSidebarStatus('closed')
    }
  }

  function CLOSE_SIDEBAR(withoutAnimation: boolean) {
    sidebar.value.opened = false
    sidebar.value.withoutAnimation = withoutAnimation
    setSidebarStatus('closed')
  }

  function TOGGLE_DEVICE(d: DeviceType) {
    device.value = d
  }

  function ToggleSideBar(withoutAnimation: boolean) {
    TOGGLE_SIDEBAR(withoutAnimation)
  }

  function CloseSideBar(withoutAnimation: boolean) {
    CLOSE_SIDEBAR(withoutAnimation)
  }

  function ToggleDevice(d: DeviceType) {
    TOGGLE_DEVICE(d)
  }

  return { sidebar, device, ToggleSideBar, CloseSideBar, ToggleDevice }
})
