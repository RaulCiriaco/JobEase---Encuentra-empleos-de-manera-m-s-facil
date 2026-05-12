import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import { chatsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

const Chat = () => {
  const { id } = useParams();
  const [mensajes, setMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [chat, setChat] = useState(null);
  const [error, setError] = useState('');
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const mensajesRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    cargarMensajes();
    conectarSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [mensajes]);

  const conectarSocket = () => {
    socketRef.current = io('http://localhost:5000', {
      auth: { token: localStorage.getItem('token') }
    });

    socketRef.current.on('connect', () => {
      console.log('Conectado al socket');
      socketRef.current.emit('unirse_chat', id);
    });

    socketRef.current.on('nuevo_mensaje', (mensaje) => {
      setMensajes(prev => [...prev, mensaje]);
    });
  };

  const cargarMensajes = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await chatsAPI.getMensajes(id);
      setMensajes(data);
      
      const chatsResponse = await chatsAPI.getAll();
      const chatActual = chatsResponse.data.find(c => c.id === parseInt(id));
      setChat(chatActual);
    } catch (error) {
      console.error('Error al cargar mensajes:', error);
      setError('No se pudieron cargar los mensajes');
    } finally {
      setLoading(false);
    }
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();
    if (!nuevoMensaje.trim() || enviando) return;

    setEnviando(true);
    try {
      const { data } = await chatsAPI.enviarMensaje(id, nuevoMensaje);
      
      socketRef.current.emit('enviar_mensaje', {
        chatId: id,
        mensaje: data,
        usuarioId: usuario.id
      });

      setMensajes(prev => [...prev, data]);
      setNuevoMensaje('');
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      setError('Error al enviar el mensaje');
    } finally {
      setEnviando(false);
    }
  };

  const scrollToBottom = () => {
    if (mensajesRef.current) {
      mensajesRef.current.scrollTop = mensajesRef.current.scrollHeight;
    }
  };

  const getOtroUsuario = () => {
    if (!chat || !usuario) return null;
    return chat.usuario1_id === usuario.id ? chat.usuario2 : chat.usuario1;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200 border-t-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-modern">
        <div className="card-glass p-8 text-center">
          <div className="text-6xl mb-4">😕</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Error</h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  const otroUsuario = getOtroUsuario();

  return (
    <div className="container-modern h-[calc(100vh-120px)]">
      <div className="card-glass h-full flex flex-col overflow-hidden">
        {/* Header del chat */}
        <div className="p-4 border-b border-gray-200/50 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/chats')}
              className="mr-4 p-2 hover:bg-white/50 rounded-full transition-all group"
            >
              <svg className="w-5 h-5 text-gray-600 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {otroUsuario && (
              <div className="flex items-center flex-1">
                <Avatar usuario={otroUsuario} size="md" />
                <div className="ml-3">
                  <p className="text-lg font-semibold text-gray-800">{otroUsuario.nombre}</p>
                  <p className="text-sm text-gray-500">
                    {otroUsuario.tipo === 'empleador' ? '👔 Empleador' : '🔧 Trabajador'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Área de mensajes */}
        <div
          ref={mensajesRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white"
        >
          {mensajes.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-float">💬</div>
                <p className="text-gray-500 text-lg">No hay mensajes aún</p>
                <p className="text-gray-400">¡Envía el primer mensaje!</p>
              </div>
            </div>
          ) : (
            mensajes.map((mensaje, index) => {
              const esMio = mensaje.emisor_id === usuario?.id;
              const mostrarAvatar = index === 0 || mensajes[index - 1]?.emisor_id !== mensaje.emisor_id;
              
              return (
                <div
                  key={mensaje.id}
                  className={`flex ${esMio ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end space-x-2 max-w-xs md:max-w-md ${esMio ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    {!esMio && mostrarAvatar && (
                      <Avatar usuario={mensaje.emisor} size="sm" />
                    )}
                    {!esMio && !mostrarAvatar && <div className="w-8"></div>}
                    
                    <div
                      className={`rounded-2xl px-4 py-2 ${
                        esMio
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-white text-gray-800 shadow-md border border-gray-100'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{mensaje.mensaje}</p>
                      <p className={`text-xs mt-1 ${esMio ? 'text-blue-100' : 'text-gray-400'}`}>
                        {new Date(mensaje.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Formulario de envío */}
        <form onSubmit={enviarMensaje} className="p-4 border-t border-gray-200/50 bg-white">
          <div className="flex space-x-3">
            <input
              type="text"
              value={nuevoMensaje}
              onChange={(e) => setNuevoMensaje(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="input-modern"
              disabled={enviando}
            />
            <button
              type="submit"
              disabled={enviando || !nuevoMensaje.trim()}
              className="btn-gradient-primary !px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {enviando ? (
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Chat;