/**
 * 路由（Vue Router 5）
 * webpackChunkName 注释随 webpack 删除；history 模式保持旧 hash 行为由 url 默认决定——
 * 旧代码未开 mode: 'history'，迁移保持默认 hash 模式。
 */
import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: { hidden: true, title: '登录' }
  },
  {
    path: '/404',
    component: () => import('@/views/404.vue'),
    meta: { hidden: true }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: {
          title: '首页',
          icon: 'dashboard'
        }
      },
      {
        path: 'addDashboard',
        component: () => import('@/views/addDashboard/index.vue'),
        meta: {
          title: '添加看板',
          icon: 'tree'
        }
      }
    ]
  },
  {
    path: '/data',
    component: Layout,
    meta: {
      title: 'equipment',
      icon: 'equipment'
    },
    children: [
      {
        path: 'info',
        component: () => import('@/views/data/dataInfo.vue'),
        meta: {
          title: '数据详情',
          icon: 'list'
        }
      }
    ]
  },
  {
    path: '/equipment',
    component: Layout,
    redirect: '/equipment/list',
    meta: {
      title: 'equipment',
      icon: 'equipment'
    },
    children: [
      {
        path: 'list',
        component: () => import('@/views/equipment/index.vue'),
        meta: {
          title: '设备管理',
          icon: 'list'
        }
      }
    ]
  },
  {
    path: '/fingerMark',
    component: Layout,
    redirect: '/fingerMark/list',
    meta: {
      title: '指标管理',
      icon: 'fingerMark'
    },
    children: [
      {
        path: 'list',
        component: () => import('@/views/fingerMark/index.vue'),
        meta: {
          title: '指标管理',
          icon: 'list'
        }
      }
    ]
  },
  {
    path: '/alarmLog',
    component: Layout,
    redirect: '/alarmLog/list',
    meta: {
      title: '报警日志',
      icon: 'alarmLog'
    },
    children: [
      {
        path: 'list',
        component: () => import('@/views/alarmLog/index.vue'),
        meta: {
          title: '报警日志',
          icon: 'list'
        }
      }
    ]
  },
  {
    path: '/alarmManage',
    component: Layout,
    redirect: '/alarmManage/list',
    meta: {
      title: '报警管理',
      icon: 'alarmManage'
    },
    children: [
      {
        path: 'list',
        component: () => import('@/views/alarmManage/index.vue'),
        meta: {
          title: '报警管理',
          icon: 'list'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: { hidden: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { left: 0, top: 0 }
  }
})

export default router
