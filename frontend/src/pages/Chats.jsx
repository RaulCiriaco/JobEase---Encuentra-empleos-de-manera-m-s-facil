import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chatsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

const Chats = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const { usuario } = useAuth();

  useEffect(() => {
    cargarChats();
  }, []);

  const cargarChats = async () => {
    try {
      setLoading(true);
      const { data } = await chatsAPI.getAll();
      setChats(data);
    } catch (error) {
      console.error('Error al cargar chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getOtroUsuario = (chat) => {
    return chat.usuario1_id === usuario?.id ? chat.usuario2 : chat.usuario1;
  };

  const getUltimoMensaje = (chat) => {
    if (chat.Mensajes && chat.Mensajes.length > 0) {
      const ultimo = chat.Mensajes[0];
      return {
        texto: ultimo.mensaje.length > 30 ? ultimo.mensaje.substring(0, 30) + '...' : ultimo.mensaje,
        fecha: new Date(ultimo.createdAt).toLocaleDateString(),
        esMio: ultimo.emisor_id === usuario?.id
      };
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200 border-t-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-modern">
      <h1 className="text-3xl font-black mb-8">
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Mis conversaciones
        </span>
      </h1>

      {chats.length === 0 ? (
        <div className="card-gradient-border">
          <div className="p-12 text-center">
            <div className="text-7xl mb-4 animate-float">💬</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No hay conversaciones</h3>
            <p className="text-gray-600 mb-6">
              Comienza a contactar personas para ver tus chats aquí.
            </p>
            <Link
              to="/empleos"
              className="btn-gradient-primary inline-block"
            >
              Ver empleos disponibles
            </Link>
          </div>
        </div>
      ) : (
        <div className="card-gradient-border">
          <div className="divide-y divide-gray-100">
            {chats.map((chat) => {
              const otroUsuario = getOtroUsuario(chat);
              const ultimoMensaje = getUltimoMensaje(chat);

              return (
                <Link
                  key={chat.id}
                  to={`/chats/${chat.id}`}
                  className="block hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
                >
                  <div className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="relative">
                        <Avatar usuario={otroUsuario} size="md" />
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-base font-semibold text-gray-900">
                            {otroUsuario?.nombre}
                          </p>
                          {ultimoMensaje && (
                            <p className="text-xs text-gray-400">
                              {ultimoMensaje.fecha}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          {ultimoMensaje ? (
                            <p className={`text-sm ${
                              ultimoMensaje.esMio 
                                ? 'text-gray-500' 
                                : 'text-gray-900 font-medium'
                            }`}>
                              {ultimoMensaje.esMio ? 'Tú: ' : ''}{ultimoMensaje.texto}
                            </p>
                          ) : (
                            <p className="text-sm text-gray-400">No hay mensajes aún</p>
                          )}
                          {chat.empleo && (
                            <span className="badge-gradient ml-2">
                              {chat.empleo.titulo}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chats;