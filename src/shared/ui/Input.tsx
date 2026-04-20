import { useState, forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, type, className = '', error, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const currentType = isPassword && showPassword ? 'text' : type || 'text';

    return (
      <div className="relative group w-full">
        {label && (
          <label className="block text-[10px] sm:text-xs font-bold tracking-widest text-secondary mb-1 uppercase">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={currentType}
            className={`w-full bg-transparent border-0 border-b py-4 focus:ring-0 transition-all duration-300 placeholder:text-outline text-on-secondary-fixed tracking-widest text-xs ${error
              ? 'border-error focus:border-error text-error'
              : 'border-outline-variant focus:border-on-primary-container'
              } ${isPassword ? 'pr-10' : ''} ${className}`}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-secondary/60 hover:text-on-primary-container transition-colors"
            >
              {showPassword ? (
                <MdVisibilityOff className="text-[20px]" />
              ) : (
                <MdVisibility className="text-[20px]" />
              )}
            </button>
          )}
        </div>
        {error && (
          <p className="absolute left-0 mt-1 text-xs font-medium tracking-wide text-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
