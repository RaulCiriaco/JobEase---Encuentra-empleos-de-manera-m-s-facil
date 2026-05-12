import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';
import { notificacionesAPI } from '../services/notificacionesAPI';
import { io } from 'socket.io-client';

const NotificacionContext = createContext();

export const useNotificaciones = () => {
  const context = useContext(NotificacionContext);
  if (!context) {
    throw new Error('useNotificaciones debe usarse dentro de NotificacionProvider');
  }
  return context;
};

export const NotificacionProvider = ({ children }) => {
  const [notificaciones, setNotificaciones] = useState([]);
  const [noLeidas, setNoLeidas] = useState(0);
  const [mostrarPanel, setMostrarPanel] = useState(false);
  const { usuario } = useAuth();
  const socketRef = useRef(null);

  useEffect(() => {
    if (usuario) {
      cargarNotificaciones();
      conectarSocket();

      // Solicitar permiso para notificaciones push
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [usuario]);

  const conectarSocket = () => {
    if (!usuario) return;

    socketRef.current = io('http://localhost:5000', {
      auth: { token: localStorage.getItem('token') }
    });

    socketRef.current.on('connect', () => {
      console.log('Conectado a notificaciones');
      socketRef.current.emit('autenticar_usuario', usuario.id);
    });

    socketRef.current.on('nueva_notificacion', (notificacion) => {
      console.log('Nueva notificación recibida:', notificacion);
      
      setNotificaciones(prev => [notificacion, ...prev]);
      setNoLeidas(prev => prev + 1);
      
      // Mostrar notificación push si está permitido
      if (Notification.permission === 'granted') {
        new Notification(notificacion.titulo, {
          body: notificacion.contenido,
          icon: '/vite.svg',
          badge: '/vite.svg'
        });
      }
    });
  };

  const cargarNotificaciones = async () => {
    try {
      const [notifsRes, contadorRes] = await Promise.all([
        notificacionesAPI.obtener(),
        notificacionesAPI.contador()
      ]);
      
      setNotificaciones(notifsRes.data);
      setNoLeidas(contadorRes.data.count);
    } catch (error) {
      console.error('Error al cargar notificaciones:', error);
    }
  };

  const marcarLeida = async (id) => {
    try {
      await notificacionesAPI.marcarLeida(id);
      setNotificaciones(prev =>
        prev.map(n => n.id === id ? { ...n, leida: true } : n)
      );
      setNoLeidas(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error al marcar notificación:', error);
    }
  };

  const marcarTodasLeidas = async () => {
    try {
      await notificacionesAPI.marcarTodasLeidas();
      setNotificaciones(prev =>
        prev.map(n => ({ ...n, leida: true }))
      );
      setNoLeidas(0);
    } catch (error) {
      console.error('Error al marcar todas:', error);
    }
  };

  const eliminar = async (id) => {
    try {
      await notificacionesAPI.eliminar(id);
      const notifEliminada = notificaciones.find(n => n.id === id);
      setNotificaciones(prev => prev.filter(n => n.id !== id));
      if (notifEliminada && !notifEliminada.leida) {
        setNoLeidas(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error al eliminar notificación:', error);
    }
  };

  const togglePanel = () => setMostrarPanel(!mostrarPanel);

  const value = {
    notificaciones,
    noLeidas,
    mostrarPanel,
    togglePanel,
    marcarLeida,
    marcarTodasLeidas,
    eliminar
  };

  return (
    <NotificacionContext.Provider value={value}>
      {children}
    </NotificacionContext.Provider>
  );
};