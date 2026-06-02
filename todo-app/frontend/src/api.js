import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const todosApi = {
  list: (params = {}) => api.get('/todos/', { params }),
  create: (data) => api.post('/todos/', data),
  get: (id) => api.get(`/todos/${id}/`),
  update: (id, data) => api.put(`/todos/${id}/`, data),
  patch: (id, data) => api.patch(`/todos/${id}/`, data),
  delete: (id) => api.delete(`/todos/${id}/`),
  bulkDelete: (ids) => api.post('/todos/bulk-delete/', { ids }),
  bulkComplete: (ids, completed = true) => api.patch('/todos/bulk-complete/', { ids, completed }),
  stats: () => api.get('/todos/stats/'),
}

export default api
