const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Chat = sequelize.define('Chat', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario1_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  usuario2_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  empleo_id: {
    type: DataTypes.INTEGER
  }
}, {
  timestamps: true,
  updatedAt: 'updated_at'
});

module.exports = Chat;