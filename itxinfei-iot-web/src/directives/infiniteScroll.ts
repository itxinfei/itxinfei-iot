/**
 * v-infinite-scroll 指令（Vue 3）
 * 旧项目模板用 v-infinite-scroll 但源码从未注册过该指令（febs 模板遗留），
 * 迁移时补一个等价实现：滚动容器接近底部时触发 handler（infinite-scroll-disabled 已在旧模板用 v-loading 表达）。
 * 用法与旧模板一致：v-infinite-scroll="handler" infinite-scroll-immediate="false"
 */
import type { Directive } from 'vue'

export const vInfiniteScroll: Directive<HTMLElement, () => void> = {
  mounted(el, binding) {
    const handler = binding.value
    if (typeof handler !== 'function') {
      return
    }

    const immediate = el.getAttribute('infinite-scroll-immediate') !== 'false'
    const disabledAttr = el.getAttribute('infinite-scroll-disabled')

    const check = () => {
      if (disabledAttr === 'true') {
        return
      }
      const { scrollTop, scrollHeight, clientHeight } = el
      if (scrollHeight - scrollTop - clientHeight < 50) {
        handler()
      }
    }

    if (immediate) {
      check()
    }

    el.addEventListener('scroll', check)
    // 保存引用供 unmounted 移除
    ;(el as any).__infiniteScrollCheck__ = check
  },

  unmounted(el) {
    const check = (el as any).__infiniteScrollCheck__
    if (check) {
      el.removeEventListener('scroll', check)
    }
  }
}
