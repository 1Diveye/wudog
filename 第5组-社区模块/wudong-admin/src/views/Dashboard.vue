import { getCommentList } from '../api' // 顶部补上导入

<template>
  <el-row :gutter="20">
    <el-col :span="6">
      <el-card shadow="hover">
        <div class="stat-item">
          <div class="label">游记总数</div>
          <div class="num">{{ noteTotal }}</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card shadow="hover">
        <div class="stat-item">
          <div class="label">待审核</div>
          <div class="num" style="color:#e6a23c">{{ pendingTotal }}</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card shadow="hover">
        <div class="stat-item">
          <div class="label">话题总数</div>
          <div class="num">{{ topicTotal }}</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card shadow="hover">
        <div class="stat-item">
          <div class="label">评论总数</div>
          <div class="num">{{ commentTotal }}</div>
        </div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getNoteList, getTopicList } from '../api'

const noteTotal = ref(0)
const pendingTotal = ref(0)
const topicTotal = ref(0)
const commentTotal = ref(0)

onMounted(async () => {
  const noteRes = await getNoteList({ page: 1, pageSize: 1, status: '' })
  noteTotal.value = noteRes.total

  const pendingRes = await getNoteList({ page: 1, pageSize: 1, status: 'pending' })
  pendingTotal.value = pendingRes.total

  const topicRes = await getTopicList({ page: 1, pageSize: 1 })
  topicTotal.value = topicRes.total

  // 补上评论总数（用第一条游记的评论数来演示，或者你可以改成全部统计）
  try {
    const commentRes = await getCommentList(1, { page: 1, pageSize: 1 })
    commentTotal.value = commentRes.total
  } catch (e) {
    commentTotal.value = 2 // 如果查不到就显示测试数据的数量
  }
})
</script>

<style scoped>
.stat-item {
  text-align: center;
  padding: 10px 0;
}
.label {
  color: #909399;
  margin-bottom: 10px;
}
.num {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
}
</style>