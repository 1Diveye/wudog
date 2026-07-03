<template>
  <el-card>
    <div class="toolbar">
      <el-button type="primary" @click="handleAdd">新增话题</el-button>
    </div>

    <el-table :data="tableData" border stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column label="封面" width="120">
        <template #default="{ row }">
          <img
            v-if="row.cover_image"
            :src="row.cover_image"
            style="width:100px;height:60px;object-fit:cover;border-radius:4px"
          />
        </template>
      </el-table-column>
      <el-table-column prop="name" label="话题名称" width="200" />
      <el-table-column prop="description" label="描述" min-width="200" />
      <el-table-column prop="sort" label="排序" width="100" />
      <el-table-column prop="created_at" label="创建时间" width="180" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      class="pagination"
      v-model:current-page="page"
      v-model:page-size="pageSize"
      :total="total"
      layout="total, sizes, prev, pager, next"
      @size-change="getList"
      @current-change="getList"
    />
  </el-card>

  <!-- 新增/编辑弹窗 -->
  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑话题' : '新增话题'" width="500px">
    <el-form :model="form" label-width="80px">
      <el-form-item label="话题名称">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="封面图">
        <el-upload
          action="/api/upload/image"
          :show-file-list="false"
          :on-success="handleUploadSuccess"
          accept="image/*"
        >
          <el-button type="primary">选择图片上传</el-button>
        </el-upload>
        <div v-if="form.cover_image" class="preview">
          <img :src="form.cover_image" alt="封面预览" />
        </div>
      </el-form-item>
      <el-form-item label="描述">
        <el-input v-model="form.description" type="textarea" :rows="3" />
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="0" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确认</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTopicList, addTopic, updateTopic, deleteTopic } from '../api'

const page = ref(1)
const pageSize = ref(10)
const tableData = ref([])
const total = ref(0)

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null,
  name: '',
  cover_image: '',
  description: '',
  sort: 0,
})

const getList = async () => {
  const res = await getTopicList({ page: page.value, pageSize: pageSize.value })
  tableData.value = res.list
  total.value = res.total
}

const handleAdd = () => {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', cover_image: '', description: '', sort: 0 })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}

const handleUploadSuccess = (res) => {
  form.cover_image = res.data.url
}

const submit = async () => {
  if (!form.name) return ElMessage.warning('请填写话题名称')
  if (isEdit.value) {
    await updateTopic(form)
    ElMessage.success('编辑成功')
  } else {
    await addTopic(form)
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
  getList()
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确认删除该话题？', '提示', { type: 'warning' })
  await deleteTopic({ id: row.id })
  ElMessage.success('删除成功')
  getList()
}

onMounted(getList)
</script>

<style scoped>
.toolbar {
  margin-bottom: 15px;
}
.pagination {
  margin-top: 20px;
  text-align: right;
}
.preview {
  margin-top: 10px;
}
.preview img {
  width: 200px;
  height: 120px;
  object-fit: cover;
  border: 1px solid #eee;
  border-radius: 4px;
}
</style>