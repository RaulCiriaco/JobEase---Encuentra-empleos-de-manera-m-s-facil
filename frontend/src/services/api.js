import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API para autenticación
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  registro: (userData) => api.post('/auth/registro', userData),
  perfil: () => api.get('/auth/perfil')
};

// API para empleos
export const empleosAPI = {
  getAll: (params) => api.get('/empleos', { params }),
  getById: (id) => api.get(`/empleos/${id}`),
  create: (data) => api.post('/empleos', data),
  update: (id, data) => api.put(`/empleos/${id}`, data),
  delete: (id) => api.delete(`/empleos/${id}`),
  getMisEmpleos: () => api.get('/empleos/mis-empleos')
};

// API para chats
export const chatsAPI = {
  getAll: () => api.get('/chats'),
  create: (data) => api.post('/chats', data),
  getMensajes: (chatId) => api.get(`/chats/${chatId}/mensajes`),
  enviarMensaje: (chatId, mensaje) => api.post(`/chats/${chatId}/mensajes`, { mensaje })
};

// API para usuarios (¡ESTA ES LA QUE FALTA!)
export const usuariosAPI = {
  getPerfil: () => api.get('/usuarios/perfil'),
  actualizarPerfil: (formData) => api.put('/usuarios/perfil', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
};

export default api;