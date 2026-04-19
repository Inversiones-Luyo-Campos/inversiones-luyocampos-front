import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input = ({ className = '', ...props }: InputProps) => {
  return (
    <input 
      className={`w-full bg-transparent border-0 border-b border-outline-variant py-4 focus:ring-0 focus:border-on-primary-container transition-all placeholder:text-outline text-on-secondary-fixed tracking-widest text-xs ${className}`}
      {...props}
    />
  );
};
