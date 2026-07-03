<template>
  <el-card>
    <el-form :inline="true" :model="queryForm">
      <el-form-item label="状态">
        <el-select v-model="queryForm.status" placeholder="全部" clearable style="width:150px">
          <el-option label="待审核" value="pending" />
          <el-option label="已发布" value="published" />
          <el-option label="已驳回" value="rejected" />
        </el-select>
      </el-form-item>
      <el-form-item label="关键词">
        <el-input v-model="queryForm.keyword" placeholder="搜索标题" clearable />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getList">查询</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="tableData" border stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="标题" min-width="200" />
      <el-table-column prop="nickname" label="发布人" width="120" />
      <el-table-column prop="view_count" label="浏览量" width="100" />
      <el-table-column prop="like_count" label="点赞数" width="100" />
      <el-table-column label="状态" width="110">
        <template #default="{ row }">
          <el-tag :type="statusType[row.status]">{{ statusText[row.status] }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="created_at" label="发布时间" width="180" />
      <el-table-column label="操作" width="280" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="viewDetail(row)">详情</el-button>
          <el-button size="small" type="success" v-if="row.status === 'pending'" @click="handlePass(row)">通过</el-button>
          <el-button size="small" type="warning" v-if="row.status === 'pending'" @click="handleReject(row)">驳回</el-button>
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

  <!-- 详情弹窗 -->
  <el-dialog v-model="detailVisible" title="游记详情" width="700px">
    <div v-if="detailData">
      <h3>{{ detailData.title }}</h3>
      <p>发布人：{{ detailData.nickname }}</p>
      <div class="content">{{ detailData.content }}</div>
      <div v-if="getImageList(detailData.images).length" class="image-list">
        <img
          v-for="(img, idx) in getImageList(detailData.images)"
          :key="idx"
          :src="img"
          alt="游记图片"
        />
      </div>
    </div>
  </el-dialog>

  <!-- 驳回弹窗 -->
  <el-dialog v-model="rejectVisible" title="驳回原因" width="500px">
    <el-input v-model="rejectReason" type="textarea" :rows="4" placeholder="请输入驳回原因" />
    <template #footer>
      <el-button @click="rejectVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmReject">确认驳回</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getNoteList, auditNote, deleteNote, getNoteDetail } from '../api'

const queryForm = reactive({
  page: 1,
  pageSize: 10,
  keyword: '',
  status: '',
})
const tableData = ref([])
const total = ref(0)

const statusText = {
  draft: '草稿',
  pending: '待审核',
  published: '已发布',
  rejected: '已驳回',
}
const statusType = {
  draft: 'info',
  pending: 'warning',
  published: 'success',
  rejected: 'danger',
}

const getList = async () => {
  const res = await getNoteList(queryForm)
  tableData.value = res.list
  total.value = res.total
}

// 解析图片列表，容错处理
const getImageList = (images) => {
  if (!images) return []
  try {
    const arr = JSON.parse(images)
    return Array.isArray(arr) ? arr : [images]
  } catch (e) {
    return [images]
  }
}

// 详情
const detailVisible = ref(false)
const detailData = ref(null)
const viewDetail = async (row) => {
  detailData.value = await getNoteDetail(row.id)
  detailVisible.value = true
}

// 通过
const handlePass = async (row) => {
  await ElMessageBox.confirm('确认通过该游记审核？', '提示', { type: 'success' })
  await auditNote({ id: row.id, status: 'published' })
  ElMessage.success('审核通过')
  getList()
}

// 驳回
const rejectVisible = ref(false)
const rejectReason = ref('')
let currentNoteId = null
const handleReject = (row) => {
  currentNoteId = row.id
  rejectReason.value = ''
  rejectVisible.value = true
}
const confirmReject = async () => {
  if (!rejectReason.value) return ElMessage.warning('请输入驳回原因')
  await auditNote({ id: currentNoteId, status: 'rejected', rejectReason: rejectReason.value })
  rejectVisible.value = false
  ElMessage.success('已驳回')
  getList()
}

// 删除
const handleDelete = async (row) => {
  await ElMessageBox.confirm('确认删除该游记？', '提示', { type: 'warning' })
  await deleteNote({ id: row.id })
  ElMessage.success('删除成功')
  getList()
}

onMounted(getList)
</script>

<style scoped>
.pagination {
  margin-top: 20px;
  text-align: right;
}
.content {
  margin-top: 20px;
  line-height: 1.8;
  white-space: pre-wrap;
}
.image-list {
  margin-top: 15px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.image-list img {
  width: 200px;
  height: 140px;
  object-fit: cover;
  border-radius: 4px;
}
</style>