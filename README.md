# JobEase

JobEase es una plataforma full-stack para conectar empleadores con trabajadores. Permite publicar empleos, buscar oportunidades laborales, chatear en tiempo real y gestionar notificaciones, todo en una interfaz moderna y responsiva.

## Características

- **Publicación de Empleos**: Los empleadores pueden crear, editar y gestionar ofertas de trabajo.
- **Búsqueda de Empleos**: Los trabajadores pueden filtrar empleos por categoría, ubicación y estado.
- **Sistema de Autenticación**: Registro e inicio de sesión seguro con JWT.
- **Chat en Tiempo Real**: Comunicación instantánea entre empleadores y trabajadores usando Socket.io.
- **Notificaciones**: Sistema de notificaciones en tiempo real para nuevos empleos y mensajes.
- **Perfiles de Usuario**: Gestión de perfiles con fotos y información personal.
- **Subida de Archivos**: Soporte para subir imágenes de perfil y otros archivos.
- **Interfaz Moderna**: Diseñada con React y Tailwind CSS para una experiencia de usuario fluida.

## Tecnologías Utilizadas

### Backend
- **Node.js** con **Express.js** para el servidor.
- **MySQL** con **Sequelize** como ORM para la base de datos.
- **JWT** para autenticación.
- **Socket.io** para comunicación en tiempo real.
- **Multer** y **Sharp** para manejo de archivos.
- **bcryptjs** para encriptación de contraseñas.

### Frontend
- **React** con **Vite** para el desarrollo rápido.
- **React Router** para navegación.
- **Tailwind CSS** para estilos.
- **Axios** para llamadas a la API.
- **Socket.io-client** para chat en tiempo real.

## Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- MySQL (o un servidor MySQL compatible)
- npm o yarn

### Pasos de Instalación

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/jobEase.git
   cd jobEase
   ```

2. **Configura la base de datos:**
   - Crea una base de datos MySQL llamada `jobease`.
   - Actualiza las variables de entorno en `backend/.env` (copia de `.env.example` si existe):
     ```
     DB_HOST=localhost
     DB_USER=tu_usuario
     DB_PASSWORD=tu_contraseña
     DB_NAME=jobease
     JWT_SECRET=tu_secreto_jwt
     ```

3. **Instala dependencias del backend:**
   ```bash
   cd backend
   npm install
   ```

4. **Instala dependencias del frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Ejecuta las migraciones de la base de datos:**
   ```bash
   cd ../backend
   npm run dev  # Esto debería sincronizar los modelos con Sequelize
   ```

## Uso

1. **Inicia el servidor backend:**
   ```bash
   cd backend
   npm run dev
   ```
   El servidor estará corriendo en `http://localhost:3000`.

2. **Inicia el frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`.

3. Abre tu navegador y ve a `http://localhost:5173` para usar la aplicación.

## Estructura del Proyecto

```
jobEase/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   ├── empleoController.js
│   │   ├── notificacionController.js
│   │   └── usuarioController.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── models/
│   │   ├── Chat.js
│   │   ├── Empleo.js
│   │   ├── index.js
│   │   ├── Mensaje.js
│   │   ├── Notificacion.js
│   │   └── Usuario.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── empleoRoutes.js
│   │   ├── notificacionRoutes.js
│   │   └── usuarioRoutes.js
│   ├── services/
│   │   └── notificacionService.js
│   ├── uploads/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Avatar.jsx
    │   │   ├── CampanaNotificaciones.jsx
    │   │   └── Navbar.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── NotificacionContext.jsx
    │   ├── pages/
    │   │   ├── Chat.jsx
    │   │   ├── Chats.jsx
    │   │   ├── CrearEmpleo.jsx
    │   │   ├── DetalleEmpleo.jsx
    │   │   ├── EditarEmpleo.jsx
    │   │   ├── Empleos.jsx
    │   │   ├── Login.jsx
    │   │   ├── Perfil.jsx
    │   │   └── Registro.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   └── notificacionesAPI.js
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## API Endpoints Principales

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión

### Empleos
- `GET /api/empleos` - Obtener empleos (con filtros)
- `POST /api/empleos` - Crear empleo (empleadores)
- `PUT /api/empleos/:id` - Editar empleo
- `DELETE /api/empleos/:id` - Eliminar empleo

### Chats
- `GET /api/chats` - Obtener chats del usuario
- `POST /api/chats` - Crear nuevo chat
- `GET /api/chats/:id/mensajes` - Obtener mensajes de un chat

### Usuarios
- `GET /api/usuarios/:id` - Obtener perfil de usuario
- `PUT /api/usuarios/:id` - Actualizar perfil

### Notificaciones
- `GET /api/notificaciones` - Obtener notificaciones del usuario
- `PUT /api/notificaciones/:id/leer` - Marcar notificación como leída

## Contribución

1. Haz un fork del proyecto.
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`).
4. Push a la rama (`git push origin feature/nueva-funcionalidad`).
5. Abre un Pull Request.

## Licencia

Este proyecto está bajo la Licencia ISC.



##  👥 Autores
Raúl Ciriaco Castillo - Desarrollador Principal

🙏 Agradecimientos
A los profesores del curso por la guía y el apoyo

📞 Contacto
Email: ciriacoral1567@gmail.com

GitHub: github.com/RaulCiriaco


Si tienes preguntas o sugerencias, por favor abre un issue en GitHub o contacta al maintainer.

---

¡Gracias por usar JobEase! Esperamos que encuentres tu próximo empleo o empleado ideal. 🚀