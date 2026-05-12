import api from './api';

export const notificacionesAPI = {
  obtener: () => api.get('/notificaciones'),
  contador: () => api.get('/notificaciones/contador'),
  marcarLeida: (id) => api.put(`/notificaciones/${id}/leer`),
  marcarTodasLeidas: () => api.put('/notificaciones/leer-todas'),
  eliminar: (id) => api.delete(`/notificaciones/${id}`)
};