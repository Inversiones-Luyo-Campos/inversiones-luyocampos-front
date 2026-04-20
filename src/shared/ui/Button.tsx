import React, { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'social';
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
}

export const Button = ({
  variant = 'primary',
  icon,
  fullWidth = false,
  children,
  className = '',
  ...props
}: ButtonProps) => {
  const baseStyles = "font-bold tracking-[0.2em] uppercase transition-all duration-300 active:scale-95 flex items-center justify-center gap-3 text-sm py-4 rounded-md";
  const widthStyle = fullWidth ? 'w-full' : '';

  const variantStyles = {
    primary: "bg-on-primary-container text-white hover:brightness-110 shadow-lg shadow-on-primary-container/20",
    outline: "border-2 border-on-primary-container text-on-primary-container hover:bg-on-primary-container hover:text-white",
    social: "bg-white border border-outline-variant/50 text-secondary hover:bg-surface-container-low transition-colors duration-200"
  };

  return (
    <button
      className={`${baseStyles} ${widthStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && icon}
      {children}
    </button>
  );
};
