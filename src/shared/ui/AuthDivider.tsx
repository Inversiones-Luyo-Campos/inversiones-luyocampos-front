import React from 'react';

export const AuthDivider: React.FC = () => {
  return (
    <div className="relative flex items-center py-4 space-x-4">
      <div className="flex-grow border-t border-[#c4c6cf]/30"></div>
      <span className="flex-shrink text-[10px] font-bold text-[#c4c6cf] uppercase">O</span>
      <div className="flex-grow border-t border-[#c4c6cf]/30"></div>
    </div>
  );
};
