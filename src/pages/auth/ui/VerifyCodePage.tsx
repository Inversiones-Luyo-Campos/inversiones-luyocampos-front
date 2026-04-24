import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { useVerifyAccountMutation, useGenerateCodeMutation } from '../../../features/auth/api/authApi';

type VerifyCodeData = {
  code: string;
};

export const VerifyCodePage = () => {
  const navigate = useNavigate();
  const [verifyAccount, { isLoading: isPending, isError, error }] = useVerifyAccountMutation();
  const [generateCode, { isLoading: isGenerating }] = useGenerateCodeMutation();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
  } = useForm<VerifyCodeData>({
    defaultValues: { code: '' },
  });

  const onSubmit: SubmitHandler<VerifyCodeData> = async (data) => {
    const email = sessionStorage.getItem('activation_email');

    if (!email) {
      navigate('/register');
      return;
    }

    try {
      await verifyAccount({
        code: data.code,
        email: email,
        type: "ACTIVATION"
      }).unwrap();
      navigate('/login');
    } catch {
      // Error shows in UI handling block
    }
  };

  const handleResendCode = async () => {
    const email = sessionStorage.getItem('activation_email');
    if (!email) {
      navigate('/register');
      return;
    }

    try {
      await generateCode({ email, type: "ACTIVATION" }).unwrap();
    } catch {
      // Silent error handling for resend
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f3f3f4] selection:bg-black selection:text-white">
      <Header />
      <main className="flex items-center justify-center flex-grow px-4 py-32 mt-20">
        <div className="w-full max-w-md bg-white p-10 md:p-14 border-[0.125rem] border-black">
          <div className="mb-10 text-center">
            <h1 className="mb-3 text-3xl font-bold tracking-tight font-serif text-black uppercase">ACTIVAR CUENTA</h1>
            <p className="text-black text-sm font-medium">
              Ingresa el código que enviamos a tu correo
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit(onSubmit)} noValidate>
            {isError && (
              <div className="border-[0.125rem] border-black bg-white p-3 text-center text-sm font-bold uppercase text-black">
                {((error as unknown) as { data?: { message?: string } })?.data?.message || 'Error al validar el código.'}
              </div>
            )}

            <Input
              label="CÓDIGO DE VERIFICACIÓN"
              type="text"
              placeholder="123456"
              {...register('code', { required: 'El código es obligatorio' })}
              error={formErrors.code?.message}
            />

            <Button type="submit" variant="primary" fullWidth disabled={isPending}>
              {isPending ? 'ACTIVANDO...' : 'ACTIVAR CUENTA'}
            </Button>
            
            <div className="text-center pt-2">
              <button 
                type="button" 
                onClick={handleResendCode}
                disabled={isGenerating}
                className="text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors py-2 px-4 border-[0.125rem] border-transparent hover:border-black disabled:opacity-50"
              >
                {isGenerating ? 'Enviando...' : 'Reenviar código'}
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};
