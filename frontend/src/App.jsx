import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Empleos from './pages/Empleos';
import CrearEmpleo from './pages/CrearEmpleo';
import EditarEmpleo from './pages/EditarEmpleo';
import DetalleEmpleo from './pages/DetalleEmpleo';
import Chats from './pages/Chats';
import Chat from './pages/Chat';
import Perfil from './pages/Perfil';

// Ruta protegida
const RutaProtegida = ({ children }) => {
  const { usuario, loading } = useAuth();
  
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
  
  return usuario ? children : <Navigate to="/login" />;
};

// Ruta solo para empleadores
const RutaEmpleador = ({ children }) => {
  const { usuario, loading } = useAuth();
  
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
  
  if (!usuario) {
    return <Navigate to="/login" />;
  }
  
  if (usuario.tipo !== 'empleador') {
    return <Navigate to="/empleos" />;
  }
  
  return children;
};

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      <div className="container-modern">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/empleos" element={
            <RutaProtegida>
              <Empleos />
            </RutaProtegida>
          } />
          <Route path="/empleos/:id" element={
            <RutaProtegida>
              <DetalleEmpleo />
            </RutaProtegida>
          } />
          <Route path="/crear-empleo" element={
            <RutaEmpleador>
              <CrearEmpleo />
            </RutaEmpleador>
          } />
          <Route path="/empleos/editar/:id" element={
            <RutaEmpleador>
              <EditarEmpleo />
            </RutaEmpleador>
          } />
          <Route path="/chats" element={
            <RutaProtegida>
              <Chats />
            </RutaProtegida>
          } />
          <Route path="/chats/:id" element={
            <RutaProtegida>
              <Chat />
            </RutaProtegida>
          } />
          <Route path="/perfil" element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          } />
          <Route path="/" element={<Navigate to="/empleos" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;