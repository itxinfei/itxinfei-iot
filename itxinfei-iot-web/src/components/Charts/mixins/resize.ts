/**
 * 图表 resize composable（Vue 3）
 * 旧 ResizeMixin（class mixin）→ composable： echarts 实例由调用组件持有，
 * 返回 chart ref + 生命周期注册。柱状/折线/饼图共用。
 */
import { onMounted, onBeforeUnmount, onActivated, onDeactivated, type Ref } from 'vue'
import type { ECharts } from 'echarts'

export function useChartResize(chart: Ref<ECharts | null>) {
  let sidebarElm: Element | undefined

  function chartResizeHandler() {
    if (chart.value) {
      chart.value.resize()
    }
  }

  function sidebarResizeHandler(e: TransitionEvent) {
    if (e.propertyName === 'width') {
      chartResizeHandler()
    }
  }

  function initResizeEvent() {
    window.addEventListener('resize', chartResizeHandler)
  }

  function destroyResizeEvent() {
    window.removeEventListener('resize', chartResizeHandler)
  }

  function initSidebarResizeEvent() {
    sidebarElm = document.getElementsByClassName('sidebar-container')[0]
    if (sidebarElm) {
      sidebarElm.addEventListener('transitionend', sidebarResizeHandler as EventListener)
    }
  }

  function destroySidebarResizeEvent() {
    if (sidebarElm) {
      sidebarElm.removeEventListener('transitionend', sidebarResizeHandler as EventListener)
    }
  }

  onMounted(() => {
    initResizeEvent()
    initSidebarResizeEvent()
  })

  onBeforeUnmount(() => {
    destroyResizeEvent()
    destroySidebarResizeEvent()
  })

  // 旧 mixin 的 activated/deactivated（keep-alive）：挂回时重新监听
  onActivated(() => {
    initResizeEvent()
    initSidebarResizeEvent()
  })

  onDeactivated(() => {
    destroyResizeEvent()
    destroySidebarResizeEvent()
  })
}
