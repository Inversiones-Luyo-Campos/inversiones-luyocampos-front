import React from 'react';

interface AdminAlertModalProps {
  isOpen: boolean;
  type: 'success' | 'error';
  title: string;
  message: string;
  onClose: () => void;
}

export const AdminAlertModal: React.FC<AdminAlertModalProps> = ({ isOpen, type, title, message, onClose }) => {
  if (!isOpen) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`bg-white p-6 md:p-8 max-w-sm w-full shadow-2xl border-t-4 relative ${isSuccess ? 'border-primary' : 'border-error'}`}>
        <div className="flex flex-col items-center text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isSuccess ? 'bg-primary/10 text-primary' : 'bg-error/10 text-error'}`}>
            <span className="material-symbols-outlined text-4xl">
              {isSuccess ? 'check_circle' : 'error'}
            </span>
          </div>
          
          <h3 className={`font-headline text-2xl font-bold tracking-tight uppercase mb-2 ${isSuccess ? 'text-primary' : 'text-error'}`}>
            {title}
          </h3>
          
          <p className="text-secondary font-body mb-8 text-sm">
            {message}
          </p>

          <button 
            onClick={onClose}
            className={`w-full py-3 font-bold tracking-widest text-[0.75rem] uppercase transition-all shadow-lg text-white ${isSuccess ? 'bg-primary hover:bg-primary/90' : 'bg-error hover:bg-error/90'}`}
          >
            ENTENDIDO
          </button>
        </div>
      </div>
    </div>
  );
};
