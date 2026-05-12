import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { empleosAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';

const Empleos = () => {
  const [empleos, setEmpleos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtroCategoria, setFiltroCategoria] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [mensaje, setMensaje] = useState('');
  const { usuario } = useAuth();
  const location = useLocation();

  const categorias = [
    { value: 'todas', label: 'Todas las categorías', icon: '🌐' },
    { value: 'limpieza', label: 'Limpieza', icon: '🧹' },
    { value: 'clases', label: 'Clases particulares', icon: '📚' },
    { value: 'reparto', label: 'Reparto', icon: '🚚' },
    { value: 'tecnico', label: 'Soporte técnico', icon: '💻' },
    { value: 'otro', label: 'Otros', icon: '✨' }
  ];

  useEffect(() => {
    cargarEmpleos();
    if (location.state?.mensaje) {
      setMensaje(location.state.mensaje);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const cargarEmpleos = async () => {
    try {
      setLoading(true);
      const { data } = await empleosAPI.getAll({ estado: 'activo' });
      setEmpleos(data);
    } catch (error) {
      console.error('Error al cargar empleos:', error);
    } finally {
      setLoading(false);
    }
  };

  const empleosFiltrados = empleos.filter(empleo => {
    const coincideCategoria = filtroCategoria === 'todas' || empleo.categoria === filtroCategoria;
    const coincideBusqueda = empleo.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                            empleo.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
                            empleo.ubicacion?.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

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

  return (
    <div className="container-modern">
      {/* Header con gradiente */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Empleos Disponibles
          </span>
        </h1>
        <p className="text-xl text-gray-600">
          Encuentra la oportunidad perfecta para ti
        </p>
      </div>

      {/* Mensaje de éxito */}
      {mensaje && (
        <div className="mb-6 p-4 bg-green-100/80 backdrop-blur-sm border border-green-200 text-green-700 rounded-2xl shadow-lg animate-float">
          {mensaje}
        </div>
      )}

      {/* Filtros con diseño moderno */}
      <div className="card-gradient-border mb-8">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Buscar empleos..."
                className="input-modern pl-10"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <select
                className="input-modern appearance-none"
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
              >
                {categorias.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de empleos */}
      {empleosFiltrados.length === 0 ? (
        <div className="card-gradient-border">
          <div className="p-12 text-center">
            <div className="text-7xl mb-4 animate-bounce">🔍</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">No hay empleos</h3>
            <p className="text-gray-600 mb-6">No se encontraron empleos con los filtros seleccionados.</p>
            {usuario?.tipo === 'empleador' && (
              <Link to="/crear-empleo" className="btn-gradient-primary inline-block">
                Publicar un empleo
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {empleosFiltrados.map((empleo, index) => (
            <Link
              key={empleo.id}
              to={`/empleos/${empleo.id}`}
              className="group"
            >
              <div className="card-gradient-border h-full transition-all duration-300 hover:scale-[1.02]">
                <div className="p-6 h-full flex flex-col">
                  {/* Header de la card */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="badge-gradient">
                      {categorias.find(c => c.value === empleo.categoria)?.icon}{' '}
                      {categorias.find(c => c.value === empleo.categoria)?.label || empleo.categoria}
                    </span>
                    <span className="text-sm text-gray-400 bg-white/50 px-3 py-1 rounded-full">
                      {new Date(empleo.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  {/* Título */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300 line-clamp-2">
                    {empleo.titulo}
                  </h3>
                  
                  {/* Descripción */}
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {empleo.descripcion}
                  </p>
                  
                  {/* Detalles */}
                  <div className="flex items-center justify-between mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                    <div className="flex items-center text-gray-600">
                      <svg className="h-5 w-5 mr-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm font-medium">{empleo.ubicacion || '📍 No especificada'}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <svg className="h-5 w-5 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-bold text-green-600">${empleo.pago}</span>
                    </div>
                  </div>
                  
                  {/* Footer con avatar */}
                  <div className="flex items-center pt-4 border-t border-gray-100">
                    <div className="relative">
                      <Avatar usuario={empleo.Usuario} size="sm" />
                      <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-400 border-2 border-white rounded-full"></span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-semibold text-gray-800">
                        {empleo.Usuario?.nombre}
                      </p>
                      <p className="text-xs text-gray-500">
                        {empleo.Usuario?.tipo === 'empleador' ? '👔 Empleador' : '🔧 Trabajador'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Empleos;