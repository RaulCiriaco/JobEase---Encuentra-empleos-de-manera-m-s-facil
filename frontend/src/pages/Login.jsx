import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Activar animación después de un pequeño retraso
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    
    if (result.success) {
      navigate('/empleos');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  // Letras para la animación de bloques - Job izquierda, Ease derecha
  const jobLetters = [
    { char: 'J', delay: 0 },
    { char: 'o', delay: 0.1 },
    { char: 'b', delay: 0.2 }
  ];

  const easeLetters = [
    { char: 'E', delay: 0.3 },
    { char: 'a', delay: 0.4 },
    { char: 's', delay: 0.5 },
    { char: 'e', delay: 0.6 }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Contenedor principal con dos columnas */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* COLUMNA IZQUIERDA - Título con animación de bloques */}
          <div className="text-center md:text-left space-y-6">
            <div className="relative flex flex-col w-full">
              {/* Primera fila: JOB (alineado a la izquierda) */}
              <div className="flex justify-start space-x-2">
                {jobLetters.map((letter, index) => (
                  <div
                    key={`job-${index}`}
                    className={`
                      w-14 h-14 md:w-20 md:h-20 
                      bg-gradient-to-br from-blue-500 to-purple-600 
                      rounded-xl shadow-2xl 
                      flex items-center justify-center
                      transform transition-all duration-500
                      ${animationComplete 
                        ? 'translate-y-0 opacity-100 rotate-0 scale-100' 
                        : 'translate-y-[-200px] opacity-0 rotate-180 scale-0'
                      }
                    `}
                    style={{ 
                      transitionDelay: `${letter.delay}s`,
                      animation: animationComplete ? 'float 3s ease-in-out infinite' : 'none',
                      animationDelay: `${letter.delay + 2}s`
                    }}
                  >
                    <span className="text-3xl md:text-5xl font-black text-white drop-shadow-lg">
                      {letter.char}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Segunda fila: EASE (alineado a la derecha) */}
              <div className="flex justify-end space-x-2 mt-2">
                {easeLetters.map((letter, index) => (
                  <div
                    key={`ease-${index}`}
                    className={`
                      w-14 h-14 md:w-20 md:h-20 
                      bg-gradient-to-br from-purple-500 to-pink-500 
                      rounded-xl shadow-2xl 
                      flex items-center justify-center
                      transform transition-all duration-500
                      ${animationComplete 
                        ? 'translate-y-0 opacity-100 rotate-0 scale-100' 
                        : 'translate-y-[-200px] opacity-0 rotate-180 scale-0'
                      }
                    `}
                    style={{ 
                      transitionDelay: `${letter.delay}s`,
                      animation: animationComplete ? 'float 3s ease-in-out infinite' : 'none',
                      animationDelay: `${letter.delay + 2}s`
                    }}
                  >
                    <span className="text-3xl md:text-5xl font-black text-white drop-shadow-lg">
                      {letter.char}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`
              transition-all duration-1000 delay-700
              ${animationComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Conectamos talento con oportunidades
              </h2>
              <p className="text-lg text-gray-600">
                Únete a la comunidad que está transformando el empleo local. 
                Miles de jóvenes ya encontraron su oportunidad ideal.
              </p>
              
              {/* Estadísticas decorativas */}
              <div className="flex gap-8 mt-8">
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    500+
                  </div>
                  <div className="text-sm text-gray-500">Empleos publicados</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    1000+
                  </div>
                  <div className="text-sm text-gray-500">Usuarios activos</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    50+
                  </div>
                  <div className="text-sm text-gray-500">Ciudades</div>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA - Formulario de Login estilo Facebook */}
          <div className={`
            transition-all duration-1000 delay-1000
            ${animationComplete ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}
          `}>
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Iniciar Sesión
                </h2>
                <p className="text-gray-500">
                  Accede a tu cuenta para continuar
                </p>
              </div>
              
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center">
                  <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}
              
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="ejemplo@correo.com"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                   
                  </div>
                  <div className="text-sm">
                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                      ¿Olvidaste tu contraseña?
                    </a>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Procesando...
                    </div>
                  ) : (
                    'Iniciar Sesión'
                  )}
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                </div>

                <p className="text-center text-sm text-gray-600 mt-6">
                  ¿No tienes cuenta?{' '}
                  <Link to="/registro" className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Regístrate aquí
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      
      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Desarrolladores</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <p className="text-gray-600 hover:text-blue-600 transition-colors">
                  Raúl Ciriaco Castillo
                </p>
                <p className="text-gray-600 hover:text-purple-600 transition-colors">
                  Brandon Mendoza Castillo
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-gray-600 hover:text-blue-600 transition-colors">
                  Jonathan Ordoñez Cruz
                </p>
                <p className="text-gray-600 hover:text-purple-600 transition-colors">
                  Marco Antonio Mendoza Perez
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-gray-600 hover:text-blue-600 transition-colors">
                  Jehiel Andru Medina Alvarez
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
              <p>© 2026 JobEase. Todos los derechos reservados.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-blue-600 transition-colors">Términos</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Privacidad</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Contacto</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Estilos para animaciones */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default Login;