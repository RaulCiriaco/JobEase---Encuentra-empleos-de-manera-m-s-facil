import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotificaciones } from '../context/NotificacionContext';

const CampanaNotificaciones = () => {
  const {
    notificaciones,
    noLeidas,
    mostrarPanel,
    togglePanel,
    marcarLeida,
    marcarTodasLeidas,
    eliminar
  } = useNotificaciones();
  
  const panelRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        if (mostrarPanel) togglePanel();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mostrarPanel, togglePanel]);

  const handleNotificacionClick = (notif) => {
    marcarLeida(notif.id);
    
    if (notif.tipo === 'nuevo_empleo' && notif.datos?.empleo_id) {
      navigate(`/empleos/${notif.datos.empleo_id}`);
    } else if (notif.tipo === 'mensaje' && notif.datos?.chat_id) {
      navigate(`/chats/${notif.datos.chat_id}`);
    }
    
    togglePanel();
  };

  const getIcono = (tipo) => {
    switch(tipo) {
      case 'nuevo_empleo': return '💼';
      case 'mensaje': return '💬';
      case 'aplicacion': return '📝';
      default: return '🔔';
    }
  };

  const getTiempoRelativo = (fecha) => {
    const ahora = new Date();
    const notifDate = new Date(fecha);
    const diffMs = ahora - notifDate;
    const diffMin = Math.floor(diffMs / 60000);
    const diffHoras = Math.floor(diffMs / 3600000);
    const diffDias = Math.floor(diffMs / 86400000);

    if (diffMin < 1) return 'Ahora';
    if (diffMin < 60) return `Hace ${diffMin} min`;
    if (diffHoras < 24) return `Hace ${diffHoras} h`;
    if (diffDias < 7) return `Hace ${diffDias} d`;
    return notifDate.toLocaleDateString();
  };

  return (
    <div className="relative" ref={panelRef}>
      {/* Campana */}
      <button
        onClick={togglePanel}
        className="relative p-2 text-white/90 hover:text-white transition-all rounded-full hover:bg-white/20"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        
        {/* Badge de notificaciones */}
        {noLeidas > 0 && (
          <>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-400 rounded-full animate-ping"></span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            {noLeidas > 9 ? (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {noLeidas}
              </span>
            ) : (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center">
                {noLeidas}
              </span>
            )}
          </>
        )}
      </button>

      {/* Panel de notificaciones */}
      {mostrarPanel && (
        <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-slide-down">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex justify-between items-center">
            <h3 className="font-semibold">Notificaciones</h3>
            {noLeidas > 0 && (
              <button
                onClick={marcarTodasLeidas}
                className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg transition-colors"
              >
                Marcar todas como leídas
              </button>
            )}
          </div>

          {/* Lista de notificaciones */}
          <div className="max-h-96 overflow-y-auto divide-y divide-gray-100">
            {notificaciones.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <div className="text-4xl mb-2">🔔</div>
                <p>No tienes notificaciones</p>
              </div>
            ) : (
              notificaciones.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificacionClick(notif)}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-all ${
                    !notif.leida ? 'bg-blue-50/50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{getIcono(notif.tipo)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <p className={`text-sm font-medium ${
                          !notif.leida ? 'text-gray-900' : 'text-gray-600'
                        }`}>
                          {notif.titulo}
                        </p>
                        <span className="text-xs text-gray-400 ml-2 whitespace-nowrap">
                          {getTiempoRelativo(notif.creada_en)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {notif.contenido}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        eliminar(notif.id);
                      }}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CampanaNotificaciones;