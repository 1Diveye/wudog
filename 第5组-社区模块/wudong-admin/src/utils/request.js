import axios from 'axios'

const service = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 响应拦截器，统一处理返回数据
service.interceptors.response.use(
  res => {
    if (res.data.code === 200) {
      return res.data.data
    }
    return Promise.reject(res.data.message || '请求失败')
  },
  err => Promise.reject(err.message)
)

export default service