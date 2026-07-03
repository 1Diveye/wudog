<template>
  <el-card>
    <el-alert type="info" :closable="false" show-icon title="输入游记ID查看对应评论列表" style="margin-bottom:15px" />
    <el-form :inline="true" :model="queryForm">
      <el-form-item label="游记ID">
        <el-input v-model="queryForm.noteId" placeholder="请输入游记ID" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getList">查询</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="tableData" border stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="note_id" label="游记ID" width="100" />
      <el-table-column prop="nickname" label="评论人" width="120" />
      <el-table-column prop="content" label="评论内容" min-width="250" />
      <el-table-column prop="created_at" label="评论时间" width="180" />
      <el-table-column label="操作" width="120" fixed="right">
        <template #default="{ row }">
          <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      class="pagination"
      v-model:current-page="queryForm.page"
      v-model:page-size="queryForm.pageSize"
      :total="total"
      layout="total, sizes, prev, pager, next"
      @size-change="getList"
      @current-change="getList"
    />
  </el-card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getCommentList, deleteComment } from '../api'

const queryForm = reactive({
  page: 1,
  pageSize: 10,
  noteId: '',
})
const tableData = ref([])
const total = ref(0)

const getList = async () => {
  if (!queryForm.noteId) return ElMessage.warning('请输入游记ID')
  const res = await getCommentList(queryForm.noteId, {
    page: queryForm.page,
    pageSize: queryForm.pageSize,
  })
  tableData.value = res.list
  total.value = res.total
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确认删除该评论？', '提示', { type: 'warning' })
  await deleteComment({ id: row.id })
  ElMessage.success('删除成功')
  getList()
}
</script>

<style scoped>
.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>