import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../../app/store';
import { setSessionExpired } from '../model/authSlice';

export const SessionExpiredModal: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isExpired = useSelector((state: RootState) => state.auth.sessionExpired);

  if (!isExpired) return null;

  const handleLoginRedirect = () => {
    dispatch(setSessionExpired(false));
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full p-8 text-center border border-outline-variant/30 transform transition-all">
        <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-3xl">lock_clock</span>
        </div>
        
        <h2 className="font-serif text-2xl font-bold text-primary mb-3">
          Sesión Expirada
        </h2>
        
        <p className="text-secondary mb-8 leading-relaxed">
          Por motivos de seguridad, tu sesión ha terminado debido a inactividad. 
          Por favor, vuelve a iniciar sesión para continuar navegando o realizando tus compras.
        </p>
        
        <button
          onClick={handleLoginRedirect}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded transition-colors uppercase tracking-widest text-sm"
        >
          Iniciar Sesión
        </button>
      </div>
    </div>
  );
};
