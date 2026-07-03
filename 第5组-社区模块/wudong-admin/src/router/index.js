import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../layout/Index.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '数据概览', icon: 'DataLine' },
      },
      {
        path: 'note',
        name: 'Note',
        component: () => import('../views/NoteManage.vue'),
        meta: { title: '游记管理', icon: 'Document' },
      },
      {
        path: 'topic',
        name: 'Topic',
        component: () => import('../views/TopicManage.vue'),
        meta: { title: '话题管理', icon: 'Collection' },
      },
      {
        path: 'comment',
        name: 'Comment',
        component: () => import('../views/CommentManage.vue'),
        meta: { title: '评论管理', icon: 'ChatDotRound' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router