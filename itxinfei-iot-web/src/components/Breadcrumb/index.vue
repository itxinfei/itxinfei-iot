<template>
  <el-breadcrumb class="app-breadcrumb" separator="/">
    <transition-group name="breadcrumb">
      <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
        <span
          v-if="item.redirect === 'noredirect' || index === breadcrumbs.length - 1"
          class="no-redirect"
        >{{ item.meta?.title }}</span>
        <a v-else @click.prevent="handleLink(item)">{{ item.meta?.title }}</a>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup lang="ts">
/**
 * Breadcrumb（Vue 3 script setup）
 * path-to-regexp@3 的 compile 保留；this.$route.matched → useRoute().matched
 */
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { RouteLocationMatched } from 'vue-router'
import pathToRegexp from 'path-to-regexp'

interface BreadcrumbItem {
  path: string
  redirect?: string
  meta?: { title?: string, breadcrumb?: boolean }
}

const route = useRoute()
const router = useRouter()
const breadcrumbs = ref<BreadcrumbItem[]>([])

function getBreadcrumb() {
  let matched: RouteLocationMatched[] = route.matched.filter(
    (item) => item.meta && item.meta.title
  )
  const first = matched[0]
  if (!isDashboard(first)) {
    matched = [
      { path: '/dashboard', meta: { title: 'Dashboard' } } as RouteLocationMatched
    ].concat(matched)
  }
  breadcrumbs.value = matched.filter((item) => {
    return item.meta && item.meta.title && item.meta.breadcrumb !== false
  }) as unknown as BreadcrumbItem[]
}

function isDashboard(routeItem?: RouteLocationMatched): boolean {
  const name = routeItem && routeItem.meta && routeItem.meta.title
  return name === 'Dashboard'
}

function pathCompile(path: string): string {
  // To solve this problem https://github.com/PanJiaChen/vue-element-admin/issues/561
  const { params } = route
  const toPath = pathToRegexp.compile(path)
  return toPath(params)
}

function handleLink(item: BreadcrumbItem) {
  const { redirect, path } = item
  if (redirect) {
    router.push(redirect)
    return
  }
  router.push(pathCompile(path))
}

// 旧 created() + @Watch('$route')
getBreadcrumb()
watch(() => route.path, getBreadcrumb)
</script>

<style lang="scss" scoped>
.el-breadcrumb__inner,
.el-breadcrumb__inner a {
  font-weight: 400 !important;
}

.app-breadcrumb.el-breadcrumb {
  display: inline-block;
  font-size: 14px;
  line-height: 80px;
  margin-left: 30px;

  .no-redirect {
    color: #97a8be;
    cursor: text;
  }
}
</style>
