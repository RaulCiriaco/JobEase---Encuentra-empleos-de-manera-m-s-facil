const express = require('express');
const cors = require('cors');
const http = require('http');
const socketio = require('socket.io');
const path = require('path');
const sequelize = require('./config/database');
require('dotenv').config();

// Importar modelos y relaciones
require('./models');

const app = express();
const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: "http://localhost:5173", // Cambiado a 5173 que es el puerto de Vite
    methods: ["GET", "POST"]
  }
});

// Importar servicio de notificaciones
const NotificacionService = require('./services/notificacionService');
const notificacionService = new NotificacionService(io);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos de uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/empleos', require('./routes/empleoRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));
app.use('/api/usuarios', require('./routes/usuarioRoutes'));
app.use('/api/notificaciones', require('./routes/notificacionRoutes'));

// Hacer disponible el servicio en toda la app
app.set('notificacionService', notificacionService);

// Socket.io
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  // Aquí verificarías el token JWT
  next();
});

io.on('connection', (socket) => {
  console.log('Nuevo cliente conectado:', socket.id);

  // Cuando un usuario se autentica, lo unimos a su sala personal
  socket.on('autenticar_usuario', (userId) => {
    socket.join(`usuario_${userId}`);
    console.log(`Usuario ${userId} unido a su sala de notificaciones`);
  });

  socket.on('unirse_chat', (chatId) => {
    socket.join(`chat_${chatId}`);
  });

  socket.on('enviar_mensaje', async (data) => {
    const { chatId, mensaje, usuarioId } = data;
    
    // Emitir el mensaje a todos en la sala del chat
    io.to(`chat_${chatId}`).emit('nuevo_mensaje', {
      chatId,
      mensaje,
      usuarioId,
      timestamp: new Date()
    });
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado');
  });
});

// Sincronizar base de datos y iniciar servidor
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Base de datos sincronizada');
    server.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error al sincronizar base de datos:', err);
  });