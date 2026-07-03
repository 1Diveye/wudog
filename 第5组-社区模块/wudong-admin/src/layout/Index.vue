<template>
  <el-container class="layout-container">
    <el-aside width="220px" class="aside">
      <div class="logo">舞动社区后台</div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#001529"
        text-color="#fff"
        active-text-color="#409eff"
      >
        <el-menu-item v-for="item in menuList" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <span class="title">{{ currentTitle }}</span>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DataLine, Document, Collection, ChatDotRound } from '@element-plus/icons-vue'

const route = useRoute()
const activeMenu = computed(() => route.path)
const currentTitle = computed(() => route.meta.title)

const menuList = [
  { path: '/dashboard', title: '数据概览', icon: 'DataLine' },
  { path: '/note', title: '游记管理', icon: 'Document' },
  { path: '/topic', title: '话题管理', icon: 'Collection' },
  { path: '/comment', title: '评论管理', icon: 'ChatDotRound' },
]
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.aside {
  background: #001529;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid #1f3a5f;
}
.header {
  background: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
}
.title {
  font-size: 18px;
  font-weight: 500;
}
.main {
  background: #f5f7fa;
}
</style>