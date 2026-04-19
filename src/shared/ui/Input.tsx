import React, { useState, forwardRef } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import type { InputProps } from './types';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, type, className, error, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const currentType = isPassword && showPassword ? 'text' : type || 'text';

    return (
      <div className="relative group">
        <label className="block text-[10px] sm:text-xs font-bold tracking-widest text-[#476083] mb-1 uppercase">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            type={currentType}
            className={`w-full bg-transparent border-t-0 border-x-0 border-b py-3 focus:ring-0 transition-all duration-300 placeholder:text-[#c4c6cf] placeholder:font-light ${
              error 
                ? 'border-error focus:border-error text-error' 
                : 'border-[#c4c6cf] focus:border-[#ff3523] text-primary'
            } ${isPassword ? 'pr-10' : ''} ${className || ''}`}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#476083]/60 hover:text-[#ff3523] transition-colors"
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
