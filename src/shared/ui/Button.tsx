import React from 'react';
import type { ButtonProps } from './types';

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon,
  fullWidth = true,
  children,
  className,
  ...props
}) => {
  const baseClasses = 'py-4 font-bold tracking-widest uppercase transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 text-sm';
  const widthClass = fullWidth ? 'w-full' : '';
  
  const variantClasses = {
    primary: 'bg-[#ff3523] text-white hover:brightness-110 shadow-lg shadow-[#ff3523]/20',
    social: 'bg-white border border-[#c4c6cf]/50 text-[#476083] hover:bg-[#f3f3f4] transition-colors duration-200'
  };

  return (
    <button
      className={`${baseClasses} ${widthClass} ${variantClasses[variant]} ${className || ''}`}
      {...props}
    >
      {icon && icon}
      {children}
    </button>
  );
};
