import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { empleosAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CrearEmpleo = () => {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: 'otro',
    ubicacion: '',
    pago: '',
    latitud: '',
    longitud: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { usuario } = useAuth();
  const navigate = useNavigate();

  // Verificar si el usuario es empleador
  if (usuario?.tipo !== 'empleador') {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="card-gradient-border">
          <div className="p-12">
            <div className="text-7xl mb-4 animate-float">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Acceso restringido</h2>
            <p className="text-gray-600 mb-6">
              Solo los empleadores pueden publicar empleos.
            </p>
            <button
              onClick={() => navigate('/empleos')}
              className="btn-gradient-primary"
            >
              Ver empleos disponibles
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categorias = [
    { value: 'limpieza', label: '🧹 Limpieza' },
    { value: 'clases', label: '📚 Clases particulares' },
    { value: 'reparto', label: '🚚 Reparto' },
    { value: 'tecnico', label: '💻 Soporte técnico' },
    { value: 'otro', label: '✨ Otros' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await empleosAPI.create(formData);
      navigate('/empleos');
    } catch (error) {
      setError(error.response?.data?.error || 'Error al crear el empleo');
    } finally {
      setLoading(false);
    }
  };

  const obtenerUbicacion = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitud: position.coords.latitude,
            longitud: position.coords.longitude,
            ubicacion: 'Ubicación actual'
          });
        },
        (error) => {
          console.error('Error al obtener ubicación:', error);
          setError('No se pudo obtener tu ubicación');
        }
      );
    } else {
      setError('Tu navegador no soporta geolocalización');
    }
  };

  return (
    <div className="container-modern max-w-2xl">
      <div className="card-gradient-border">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black mb-2">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Publicar nuevo empleo
              </span>
            </h2>
            <p className="text-gray-600">
              Completa el formulario para ofrecer tu trabajo
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100/80 backdrop-blur-sm border border-red-200 text-red-700 rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
                Título del empleo *
              </label>
              <input
                type="text"
                id="titulo"
                name="titulo"
                required
                className="input-modern"
                placeholder="Ej: Se busca profesor de matemáticas"
                value={formData.titulo}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                id="categoria"
                name="categoria"
                required
                className="input-modern"
                value={formData.categoria}
                onChange={handleChange}
              >
                {categorias.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción del empleo *
              </label>
              <textarea
                id="descripcion"
                name="descripcion"
                required
                rows="5"
                className="input-modern"
                placeholder="Describe las tareas, requisitos, horarios, etc."
                value={formData.descripcion}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="pago" className="block text-sm font-medium text-gray-700 mb-2">
                Pago ofrecido ($) *
              </label>
              <input
                type="number"
                id="pago"
                name="pago"
                required
                min="0"
                step="0.01"
                className="input-modern"
                placeholder="Ej: 150.00"
                value={formData.pago}
                onChange={handleChange}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="ubicacion" className="block text-sm font-medium text-gray-700">
                  Ubicación
                </label>
                <button
                  type="button"
                  onClick={obtenerUbicacion}
                  className="text-sm text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:from-blue-700 hover:to-purple-700 font-medium"
                >
                  📍 Usar mi ubicación actual
                </button>
              </div>
              <input
                type="text"
                id="ubicacion"
                name="ubicacion"
                className="input-modern"
                placeholder="Ej: Centro, Ciudad de México"
                value={formData.ubicacion}
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-gradient-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Publicando...' : 'Publicar empleo'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/empleos')}
                className="flex-1 btn-gradient-secondary"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CrearEmpleo;