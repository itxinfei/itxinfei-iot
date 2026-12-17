/**
 * SvgIcon 全局组件（vue-svgicon → vite-svg-loader）
 * 旧实现：icons/components/*.ts 用 vue-svgicon 注册 svg 数据；
 * 新实现：构建期 import.meta.glob 把 svg/*.svg 编译为 Vue 组件，按 name 查找渲染。
 */
import { defineComponent, type Component } from 'vue'

// eager: true → 模块表已是解析结果，default 即 vite-svg-loader 产出的组件
const modules = import.meta.glob('./svg/*.svg', { eager: true }) as Record<
  string,
  { default: unknown }
>

const iconMap: Record<string, Component> = {}
for (const [path, mod] of Object.entries(modules)) {
  const name = path.split('/').pop()!.replace(/\.svg$/, '')
  iconMap[name] = mod.default as Component
}

export const SvgIcon = defineComponent({
  name: 'SvgIcon',
  props: {
    name: {
      type: String,
      required: true
    },
    width: { type: String, default: '1em' },
    height: { type: String, default: '1em' }
  },
  setup(props) {
    return () => {
      const comp = iconMap[props.name]
      return comp ?? null
    }
  }
})
