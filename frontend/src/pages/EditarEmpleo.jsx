import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { empleosAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EditarEmpleo = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: 'otro',
    ubicacion: '',
    pago: '',
    estado: 'activo'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const categorias = [
    { value: 'limpieza', label: '🧹 Limpieza' },
    { value: 'clases', label: '📚 Clases particulares' },
    { value: 'reparto', label: '🚚 Reparto' },
    { value: 'tecnico', label: '💻 Soporte técnico' },
    { value: 'otro', label: '✨ Otros' }
  ];

  useEffect(() => {
    cargarEmpleo();
  }, [id]);

  const cargarEmpleo = async () => {
    try {
      setLoading(true);
      const { data } = await empleosAPI.getById(id);
      
      if (data.usuario_id !== usuario?.id) {
        setError('No tienes permiso para editar este empleo');
        return;
      }

      setFormData({
        titulo: data.titulo,
        descripcion: data.descripcion,
        categoria: data.categoria,
        ubicacion: data.ubicacion || '',
        pago: data.pago,
        estado: data.estado
      });
    } catch (error) {
      console.error('Error al cargar empleo:', error);
      setError('Error al cargar el empleo');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await empleosAPI.update(id, formData);
      navigate(`/empleos/${id}`);
    } catch (error) {
      console.error('Error al actualizar empleo:', error);
      setError(error.response?.data?.error || 'Error al actualizar el empleo');
    } finally {
      setSaving(false);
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

  if (error && !formData.titulo) {
    return (
      <div className="container-modern max-w-2xl mx-auto">
        <div className="card-gradient-border">
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">🚫</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Error</h3>
            <p className="text-gray-600 mb-6">{error}</p>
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

  return (
    <div className="container-modern max-w-2xl mx-auto">
      <div className="card-gradient-border">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black mb-2">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Editar empleo
              </span>
            </h2>
            <p className="text-gray-600">
              Modifica los detalles de tu oferta
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100/80 backdrop-blur-sm border border-red-200 text-red-700 rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título del empleo *
              </label>
              <input
                type="text"
                name="titulo"
                required
                className="input-modern"
                value={formData.titulo}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
              </label>
              <textarea
                name="descripcion"
                required
                rows="5"
                className="input-modern"
                value={formData.descripcion}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pago ($) *
              </label>
              <input
                type="number"
                name="pago"
                required
                min="0"
                step="0.01"
                className="input-modern"
                value={formData.pago}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación
              </label>
              <input
                type="text"
                name="ubicacion"
                className="input-modern"
                value={formData.ubicacion}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado
              </label>
              <select
                name="estado"
                className="input-modern"
                value={formData.estado}
                onChange={handleChange}
              >
                <option value="activo">✅ Activo</option>
                <option value="completado">🎉 Completado</option>
                <option value="cancelado">❌ Cancelado</option>
              </select>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 btn-gradient-primary disabled:opacity-50"
              >
                {saving ? '💾 Guardando...' : '💾 Guardar cambios'}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/empleos/${id}`)}
                className="flex-1 btn-gradient-secondary"
              >
                ❌ Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditarEmpleo;