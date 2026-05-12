const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Notificacion = sequelize.define('Notificacion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Usuarios',
      key: 'id'
    }
  },
  tipo: {
    type: DataTypes.ENUM('nuevo_empleo', 'mensaje', 'aplicacion', 'sistema'),
    allowNull: false
  },
  titulo: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  contenido: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  datos: {
    type: DataTypes.JSON,
    allowNull: true
  },
  leida: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  creada_en: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: false,
  tableName: 'notificaciones'
});

module.exports = Notificacion;