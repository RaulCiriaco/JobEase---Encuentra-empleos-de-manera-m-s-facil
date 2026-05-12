const Usuario = require('./Usuario');
const Empleo = require('./Empleo');
const Chat = require('./Chat');
const Mensaje = require('./Mensaje');
const Notificacion = require('./Notificacion');

// Relaciones
Usuario.hasMany(Empleo, { foreignKey: 'usuario_id' });
Empleo.belongsTo(Usuario, { foreignKey: 'usuario_id' });

Usuario.hasMany(Chat, { as: 'chatsIniciados', foreignKey: 'usuario1_id' });
Usuario.hasMany(Chat, { as: 'chatsRecibidos', foreignKey: 'usuario2_id' });
Usuario.hasMany(Notificacion, { foreignKey: 'usuario_id' });

Notificacion.belongsTo(Usuario, { foreignKey: 'usuario_id' });

Chat.belongsTo(Usuario, { as: 'usuario1', foreignKey: 'usuario1_id' });
Chat.belongsTo(Usuario, { as: 'usuario2', foreignKey: 'usuario2_id' });
Chat.belongsTo(Empleo, { foreignKey: 'empleo_id' });

Chat.hasMany(Mensaje, { foreignKey: 'chat_id' });
Mensaje.belongsTo(Chat, { foreignKey: 'chat_id' });
Mensaje.belongsTo(Usuario, { as: 'emisor', foreignKey: 'emisor_id' });

module.exports = {
  Usuario,
  Empleo,
  Chat,
  Mensaje,
  Notificacion
};