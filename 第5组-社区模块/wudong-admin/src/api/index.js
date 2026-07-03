import request from '../utils/request'

// 游记相关
export const getNoteList = (params) => request.get('/travel-note/list', { params })
export const getNoteDetail = (id) => request.get(`/travel-note/detail/${id}`)
export const auditNote = (data) => request.post('/travel-note/audit', data)
export const deleteNote = (data) => request.post('/travel-note/delete', data)

// 话题相关
export const getTopicList = (params) => request.get('/topic/list', { params })
export const addTopic = (data) => request.post('/topic/add', data)
export const updateTopic = (data) => request.post('/topic/update', data)
export const deleteTopic = (data) => request.post('/topic/delete', data)

// 评论相关
export const getCommentList = (noteId, params) => request.get(`/comment/list/${noteId}`, { params })
export const deleteComment = (data) => request.post('/comment/delete', data)