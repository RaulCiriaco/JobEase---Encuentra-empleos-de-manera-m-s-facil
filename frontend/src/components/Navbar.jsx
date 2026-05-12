import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Avatar from './Avatar';
import CampanaNotificaciones from './CampanaNotificaciones';

const Navbar = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detectar si estamos en login o registro
  const isAuthPage = location.pathname === '/login' || location.pathname === '/registro';

  // Detectar scroll para cambiar estilo del navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Determinar si un link está activo
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Frases inspiradoras rotativas
  const frases = [
    "🚀 Encuentra tu oportunidad ideal",
    "💼 Conectamos talento local",
    "✨ Trabajos cerca de ti",
    "🌟 Impulsa tu carrera",
    "📈 Crece profesionalmente"
  ];
  const [fraseActual, setFraseActual] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFraseActual((prev) => (prev + 1) % frases.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-gradient-to-r from-blue-600/95 via-purple-600/95 to-pink-600/95 backdrop-blur-xl shadow-2xl py-2' 
          : 'bg-gradient-to-r from-blue-500/90 via-purple-500/90 to-pink-500/90 backdrop-blur-md py-4'
      }`}>
        <div className="container-modern">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link 
              to={usuario ? "/empleos" : "/"} 
              className="relative group"
            >
              <div className="text-3xl font-black text-white tracking-tight">
                Job<span className="text-yellow-300">Ease</span>
              </div>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-300"></div>
            </Link>

            {/* LADO DERECHO */}
            {usuario ? (
              /* USUARIO LOGUEADO */
              <div className="flex items-center space-x-3">
                {/* Menú Desktop */}
                <div className="hidden md:flex items-center space-x-1 mr-2">
                  <NavLink to="/empleos" active={isActive('/empleos')}>
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Empleos
                  </NavLink>
                  
                  {usuario.tipo === 'empleador' && (
                    <NavLink to="/crear-empleo" active={isActive('/crear-empleo')}>
                      <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Publicar
                    </NavLink>
                  )}
                  
                  <NavLink to="/chats" active={isActive('/chats')}>
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Mensajes
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  </NavLink>
                </div>

                {/* Notificaciones - COMPONENTE */}
                <CampanaNotificaciones />

                {/* Perfil */}
                <Link 
                  to="/perfil" 
                  className="flex items-center space-x-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all border border-white/20 group"
                >
                  <Avatar usuario={usuario} size="sm" />
                  <span className="hidden lg:inline text-sm font-medium text-white group-hover:text-yellow-300 transition-colors">
                    {usuario.nombre}
                  </span>
                </Link>
                
                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="hidden md:flex px-4 py-2 text-white/90 hover:text-white transition-all rounded-xl hover:bg-white/20 font-medium items-center space-x-2 group"
                  title="Cerrar sesión"
                >
                  <svg className="w-5 h-5 group-hover:rotate-12 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            ) : (
              /* USUARIO NO LOGUEADO */
              <div className="flex items-center space-x-4">
                <div className="hidden md:block overflow-hidden">
                  <div className="relative h-8 flex items-center">
                    <div 
                      key={fraseActual}
                      className="animate-slide-in text-white font-medium whitespace-nowrap"
                    >
                      {frases[fraseActual]}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Link 
                    to="/login" 
                    className="px-5 py-2 text-white font-medium hover:text-yellow-300 transition-all relative group"
                  >
                    Iniciar Sesión
                    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-yellow-300 group-hover:w-1/2 group-hover:left-1/4 transition-all duration-300"></span>
                  </Link>
                  <Link
                    to="/registro"
                    className="px-6 py-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold rounded-xl transition-all transform hover:scale-105 hover:shadow-xl"
                  >
                    Registrarse
                  </Link>
                </div>
              </div>
            )}

            {/* Botón menú móvil */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/20 rounded-lg transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Menú móvil */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 space-y-2 border border-white/20">
              {usuario ? (
                <>
                  <MobileNavLink to="/empleos" icon="💼" onClick={() => setMobileMenuOpen(false)}>
                    Empleos
                  </MobileNavLink>
                  
                  {usuario.tipo === 'empleador' && (
                    <MobileNavLink to="/crear-empleo" icon="📢" onClick={() => setMobileMenuOpen(false)}>
                      Publicar
                    </MobileNavLink>
                  )}
                  
                  <MobileNavLink to="/chats" icon="💬" onClick={() => setMobileMenuOpen(false)}>
                    Mensajes
                  </MobileNavLink>
                  
                  <MobileNavLink to="/perfil" icon="👤" onClick={() => setMobileMenuOpen(false)}>
                    Perfil
                  </MobileNavLink>
                  
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-white hover:bg-red-500/20 rounded-xl transition-all"
                  >
                    <span>🚪</span>
                    <span className="font-medium">Cerrar Sesión</span>
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  {frases.map((frase, index) => (
                    <div 
                      key={index}
                      className="px-4 py-2 text-center rounded-xl text-white/90 bg-white/5"
                    >
                      {frase}
                    </div>
                  ))}
                  <div className="border-t border-white/20 my-2 pt-2">
                    <MobileNavLink to="/login" icon="🔑" onClick={() => setMobileMenuOpen(false)}>
                      Iniciar Sesión
                    </MobileNavLink>
                    <MobileNavLink to="/registro" icon="📝" onClick={() => setMobileMenuOpen(false)}>
                      Registrarse
                    </MobileNavLink>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Barra decorativa inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-300 to-transparent"></div>
      </nav>

      {/* Espaciador */}
      <div className="h-20"></div>

      {/* Estilos para animación */}
      <style jsx>{`
        @keyframes slideIn {
          0% { transform: translateX(100%); opacity: 0; }
          10% { transform: translateX(0); opacity: 1; }
          90% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        .animate-slide-in {
          animation: slideIn 5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

// Componente para links del navbar desktop
const NavLink = ({ to, children, active }) => (
  <Link
    to={to}
    className={`relative flex items-center px-4 py-2 rounded-xl transition-all duration-300 group ${
      active 
        ? 'bg-white/20 text-white shadow-lg' 
        : 'text-white/80 hover:text-white hover:bg-white/10'
    }`}
  >
    {children}
    {active && (
      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-yellow-300"></span>
    )}
  </Link>
);

// Componente para links del navbar móvil
const MobileNavLink = ({ to, children, icon, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-white/20 rounded-xl transition-all"
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{children}</span>
  </Link>
);

export default Navbar;