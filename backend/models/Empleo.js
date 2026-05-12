const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Empleo = sequelize.define('Empleo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  categoria: {
    type: DataTypes.ENUM('limpieza', 'clases', 'reparto', 'tecnico', 'otro'),
    allowNull: false
  },
  ubicacion: {
    type: DataTypes.STRING(255)
  },
  latitud: {
    type: DataTypes.DECIMAL(10, 8)
  },
  longitud: {
    type: DataTypes.DECIMAL(11, 8)
  },
  pago: {
    type: DataTypes.DECIMAL(10, 2)
  },
  estado: {
    type: DataTypes.ENUM('activo', 'completado', 'cancelado'),
    defaultValue: 'activo'
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Usuarios',
      key: 'id'
    }
  }
}, {
  timestamps: true
});

module.exports = Empleo;