import React from 'react';

const Avatar = ({ usuario, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl'
  };

  const sizeClass = sizes[size] || sizes.md;
  const textSizeClass = textSizes[size] || textSizes.md;

  const getInitials = () => {
    if (!usuario?.nombre) return 'U';
    const names = usuario.nombre.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return usuario.nombre.substring(0, 2).toUpperCase();
  };

  if (usuario?.foto_perfil) {
    return (
      <img
        src={`http://localhost:5000${usuario.foto_perfil}`}
        alt={usuario.nombre}
        className={`${sizeClass} rounded-full object-cover ${className}`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://ui-avatars.com/api/?name=${usuario.nombre}&background=3b82f6&color=fff&size=128`;
        }}
      />
    );
  }

  return (
    <div className={`${sizeClass} rounded-full bg-blue-100 flex items-center justify-center ${className}`}>
      <span className={`${textSizeClass} font-medium text-blue-600`}>
        {getInitials()}
      </span>
    </div>
  );
};

export default Avatar;