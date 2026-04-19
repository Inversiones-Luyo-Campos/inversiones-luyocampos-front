import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline';
  className?: string;
}

export const Button = ({ children, variant = 'primary', className = '', ...props }: ButtonProps) => {
  const baseStyles = "font-bold tracking-[0.2em] rounded-md transition-all active:scale-95";
  const primaryStyles = "bg-on-primary-container text-white hover:brightness-110";
  const outlineStyles = "border-2 border-on-primary-container text-on-primary-container hover:bg-on-primary-container hover:text-white";
  
  const variantStyles = variant === 'primary' ? primaryStyles : outlineStyles;

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
