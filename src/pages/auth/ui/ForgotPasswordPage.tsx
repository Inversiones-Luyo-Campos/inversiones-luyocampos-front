import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { 
  useRequestPasswordRecoveryMutation, 
  useVerifyAccountMutation, 
  useResetPasswordMutation 
} from '../../../features/auth/api/authApi';

const emailSchema = z.object({
  email: z.string().email('El formato de correo no es válido'),
});

const codeSchema = z.object({
  code: z.string().length(6, 'El código debe tener exactamente 6 dígitos'),
});

const passwordSchema = z.object({
  new_password: z.string().min(6, 'La contraseña debe tener mínimo 6 caracteres'),
  confirm_new_password: z.string(),
}).refine((data) => data.new_password === data.confirm_new_password, {
  message: "Las contraseñas no coinciden",
  path: ["confirm_new_password"],
});

type Step = 'EMAIL' | 'CODE' | 'NEW_PASSWORD';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('EMAIL');
  const [email, setEmail] = useState('');
  
  const [requestRecovery, { isLoading: isRequesting }] = useRequestPasswordRecoveryMutation();
  const [verifyCode, { isLoading: isVerifying }] = useVerifyAccountMutation();
  const [resetPassword, { isLoading: isResetting }] = useResetPasswordMutation();
  const [errorMsg, setErrorMsg] = useState('');

  // Forms
  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) });
  const codeForm = useForm<z.infer<typeof codeSchema>>({ resolver: zodResolver(codeSchema) });
  const passwordForm = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) });

  const onEmailSubmit = async (data: z.infer<typeof emailSchema>) => {
    setErrorMsg('');
    try {
      await requestRecovery({ email: data.email }).unwrap();
      setEmail(data.email);
      setStep('CODE');
    } catch {
      setErrorMsg('No pudimos enviar el correo. Revisa que esté escrito correctamente.');
    }
  };

  const onCodeSubmit = async (data: z.infer<typeof codeSchema>) => {
    setErrorMsg('');
    try {
      await verifyCode({ email, code: data.code, type: 'PASSWORD_RESET' }).unwrap();
      setStep('NEW_PASSWORD');
    } catch {
      setErrorMsg('El código ingresado es incorrecto o ha expirado.');
    }
  };

  const onPasswordSubmit = async (data: z.infer<typeof passwordSchema>) => {
    setErrorMsg('');
    try {
      await resetPassword({ 
        email, 
        new_password: data.new_password, 
        confirm_new_password: data.confirm_new_password 
      }).unwrap();
      
      // On success, redirect to login with state message
      navigate('/login', { state: { message: 'Contraseña actualizada con éxito. Ya puedes iniciar sesión.' } });
    } catch {
      setErrorMsg('Ocurrió un error al intentar cambiar la contraseña. Intenta de nuevo.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f9] selection:bg-[#ff3523] selection:text-white">
      <Header />
      <main className="flex items-center justify-center flex-grow px-6 py-32 mt-20">
        <div className="w-full max-w-md">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl font-serif text-[#160000] uppercase">
              Recuperar Contraseña
            </h1>
            <p className="text-[#476083] text-sm">
              {step === 'EMAIL' && 'Ingresa tu correo para recibir un código de recuperación.'}
              {step === 'CODE' && 'Hemos enviado un código de 6 dígitos a tu correo.'}
              {step === 'NEW_PASSWORD' && 'Ingresa tu nueva contraseña para acceder a tu cuenta.'}
            </p>
          </div>

          <div className="p-8 bg-white shadow-sm lg:p-12 relative overflow-hidden">
            {errorMsg && (
              <div className="border-[0.125rem] border-black bg-white p-3 text-center text-sm font-bold uppercase text-black mb-6">
                {errorMsg}
              </div>
            )}

            {step === 'EMAIL' && (
              <form className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300" onSubmit={emailForm.handleSubmit(onEmailSubmit)} noValidate>
                <Input 
                  label="CORREO ELECTRÓNICO" 
                  type="email" 
                  placeholder="ejemplo@correo.com" 
                  {...emailForm.register('email')}
                  error={emailForm.formState.errors.email?.message}
                />
                
                <Button type="submit" variant="primary" fullWidth disabled={isRequesting}>
                  {isRequesting ? 'ENVIANDO...' : 'ENVIAR CÓDIGO'}
                </Button>
                
                <div className="text-center">
                  <Link to="/login" className="text-xs font-bold uppercase tracking-widest text-[#476083] hover:text-[#ff3523] transition-colors">
                    VOLVER AL LOGIN
                  </Link>
                </div>
              </form>
            )}

            {step === 'CODE' && (
              <form className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300" onSubmit={codeForm.handleSubmit(onCodeSubmit)} noValidate>
                <Input 
                  label="CÓDIGO DE 6 DÍGITOS" 
                  type="text" 
                  placeholder="123456" 
                  maxLength={6}
                  {...codeForm.register('code')}
                  error={codeForm.formState.errors.code?.message}
                />
                
                <Button type="submit" variant="primary" fullWidth disabled={isVerifying}>
                  {isVerifying ? 'VALIDANDO...' : 'VALIDAR CÓDIGO'}
                </Button>

                <div className="text-center">
                  <button type="button" onClick={() => setStep('EMAIL')} className="text-xs font-bold uppercase tracking-widest text-[#476083] hover:text-[#ff3523] transition-colors">
                    USAR OTRO CORREO
                  </button>
                </div>
              </form>
            )}

            {step === 'NEW_PASSWORD' && (
              <form className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300" onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} noValidate>
                <Input 
                  label="NUEVA CONTRASEÑA" 
                  type="password" 
                  placeholder="******" 
                  {...passwordForm.register('new_password')}
                  error={passwordForm.formState.errors.new_password?.message}
                />

                <Input 
                  label="CONFIRMAR CONTRASEÑA" 
                  type="password" 
                  placeholder="******" 
                  {...passwordForm.register('confirm_new_password')}
                  error={passwordForm.formState.errors.confirm_new_password?.message}
                />
                
                <Button type="submit" variant="primary" fullWidth disabled={isResetting}>
                  {isResetting ? 'GUARDANDO...' : 'ACTUALIZAR CONTRASEÑA'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
