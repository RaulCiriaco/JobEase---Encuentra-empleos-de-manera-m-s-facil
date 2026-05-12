import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { empleosAPI, chatsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

const DetalleEmpleo = () => {
  const { id } = useParams();
  const [empleo, setEmpleo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contactando, setContactando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState('');
  const { usuario } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    cargarEmpleo();
  }, [id]);

  const cargarEmpleo = async () => {
    try {
      setLoading(true);
      const { data } = await empleosAPI.getById(id);
      setEmpleo(data);
    } catch (error) {
      console.error('Error al cargar empleo:', error);
      setError('No se pudo cargar el empleo');
    } finally {
      setLoading(false);
    }
  };

  const handleContactar = async () => {
    if (!usuario) {
      navigate('/login');
      return;
    }

    if (usuario.id === empleo.usuario_id) {
      setError('No puedes contactarte con tu propio empleo');
      return;
    }

    setContactando(true);
    try {
      const { data } = await chatsAPI.create({
        usuario2_id: empleo.usuario_id,
        empleo_id: empleo.id
      });
      navigate(`/chats/${data.id}`);
    } catch (error) {
      console.error('Error al crear chat:', error);
      setError('Error al crear el chat');
    } finally {
      setContactando(false);
    }
  };

  const handleEliminar = async () => {
    if (!window.confirm('¿Estás seguro de eliminar este empleo?')) {
      return;
    }

    setEliminando(true);
    try {
      await empleosAPI.delete(id);
      navigate('/empleos', { 
        state: { mensaje: 'Empleo eliminado correctamente' } 
      });
    } catch (error) {
      console.error('Error al eliminar empleo:', error);
      setError('Error al eliminar el empleo');
    } finally {
      setEliminando(false);
    }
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

  if (error || !empleo) {
    return (
      <div className="container-modern max-w-3xl mx-auto">
        <div className="card-gradient-border">
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Error</h3>
            <p className="text-gray-600 mb-6">{error || 'Empleo no encontrado'}</p>
            <button
              onClick={() => navigate('/empleos')}
              className="btn-gradient-primary"
            >
              Volver a empleos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const esPropietario = usuario?.id === empleo.usuario_id;

  if (empleo.estado === 'cancelado' && !esPropietario) {
    return (
      <div className="container-modern max-w-3xl mx-auto">
        <div className="card-gradient-border">
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">🔴</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Empleo no disponible</h3>
            <p className="text-gray-600 mb-6">Este empleo ya no está disponible</p>
            <button
              onClick={() => navigate('/empleos')}
              className="btn-gradient-primary"
            >
              Ver otros empleos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categorias = {
    limpieza: '🧹 Limpieza',
    clases: '📚 Clases particulares',
    reparto: '🚚 Reparto',
    tecnico: '💻 Soporte técnico',
    otro: '✨ Otros'
  };

  return (
    <div className="container-modern max-w-3xl mx-auto">
      <div className="card-gradient-border">
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-black">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {empleo.titulo}
              </span>
            </h1>
            <div className="flex items-center space-x-2">
              <span className="badge-gradient">
                {categorias[empleo.categoria] || empleo.categoria}
              </span>
              {empleo.estado !== 'activo' && (
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  empleo.estado === 'completado' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {empleo.estado === 'completado' ? '✅ Completado' : '❌ Cancelado'}
                </span>
              )}
            </div>
          </div>

          {/* Info del publicante */}
          <div className="flex items-center mb-6 pb-6 border-b border-gray-200">
            <div className="relative">
              <Avatar usuario={empleo.Usuario} size="lg" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
            </div>
            <div className="ml-4">
              <p className="text-lg font-semibold text-gray-900">
                {empleo.Usuario?.nombre}
              </p>
              <p className="text-sm text-gray-500">
                {empleo.Usuario?.tipo === 'empleador' ? '👔 Empleador' : '🔧 Trabajador'} • {new Date(empleo.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Descripción */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">📋 Descripción</h2>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{empleo.descripcion}</p>
          </div>

          {/* Detalles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl">
              <div className="flex items-center text-gray-600 mb-1">
                <svg className="h-5 w-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700">📍 Ubicación</span>
              </div>
              <p className="text-gray-900 ml-7">{empleo.ubicacion || 'No especificada'}</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-4 rounded-xl">
              <div className="flex items-center text-gray-600 mb-1">
                <svg className="h-5 w-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700">💰 Pago ofrecido</span>
              </div>
              <p className="text-gray-900 ml-7 font-bold text-green-600">${empleo.pago}</p>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex gap-4 pt-4 border-t border-gray-200">
            {esPropietario ? (
              <>
                <button
                  onClick={() => navigate(`/empleos/editar/${empleo.id}`)}
                  disabled={eliminando}
                  className="flex-1 btn-gradient-primary disabled:opacity-50"
                >
                  ✏️ Editar empleo
                </button>
                <button
                  onClick={handleEliminar}
                  disabled={eliminando}
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold py-2 px-4 rounded-xl 
                           hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl
                           transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {eliminando ? '🗑️ Eliminando...' : '🗑️ Eliminar empleo'}
                </button>
              </>
            ) : (
              empleo.estado === 'activo' ? (
                <button
                  onClick={handleContactar}
                  disabled={contactando}
                  className="w-full btn-gradient-primary disabled:opacity-50"
                >
                  {contactando ? '⏳ Contactando...' : '💬 Contactar al empleador'}
                </button>
              ) : (
                <div className="w-full text-center py-3 px-4 bg-gray-100 text-gray-600 rounded-xl">
                  Este empleo ya no está disponible
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetalleEmpleo;