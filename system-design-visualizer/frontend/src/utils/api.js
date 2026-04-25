import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

export const diagramAPI = {
  getAll: () => api.get('/diagrams'),
  getById: (id) => api.get(`/diagrams/${id}`),
  create: (data) => api.post('/diagrams', data),
  update: (id, data) => api.put(`/diagrams/${id}`, data),
  delete: (id) => api.delete(`/diagrams/${id}`)
};

export default api;
