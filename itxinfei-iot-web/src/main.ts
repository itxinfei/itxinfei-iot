/**
 * 应用入口（Vue 3 + Vite）
 * 迁移映射：Vue.use(ElementUI) → app.use(ElementPlus)；
 * vue-svgicon 全局注册 → 本地 SvgIcon 组件；moment 挂 globalProperties 供旧代码兼容。
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Baidu from 'vue-baidu-map-3x'

import 'normalize.css'
import moment from 'moment'
import '@/styles/index.scss'

import App from '@/App.vue'
import router from '@/router'
import { SvgIcon } from '@/icons'
import { vInfiniteScroll } from '@/directives/infiniteScroll'
import '@/permission'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
// 百度地图组件（vue-baidu-map-3x，vue-baidu-map 的 Vue3 分支，模板标签名不变）
app.use(Baidu, {
  ak: 'GiFl9MH70WYaGrvN1Gv5K5ZA84E1uqvt'
})

app.component('svg-icon', SvgIcon)
app.directive('infinite-scroll', vInfiniteScroll)

// 旧代码大量使用 (this as any).moment()，保留全局属性以最小化改动
app.config.globalProperties.moment = moment

app.mount('#app')
