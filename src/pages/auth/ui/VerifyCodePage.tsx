import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { verifyAccount } from '../../../features/auth/api/auth.service';
import type { ValidateCodePayload } from '../../../features/auth/api/auth.service';

type VerifyCodeData = {
  code: string;
};

export const VerifyCodePage = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: verifyAccount,
    onSuccess: () => {
      alert('Cuenta activada con éxito. Ya puedes iniciar sesión.');
    },
    onError: (error: Error) => {
      alert(error.message || 'Hubo un problema al activar la cuenta. Revisa el código.');
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyCodeData>({
    defaultValues: { code: '' },
  });

  const onSubmit: SubmitHandler<VerifyCodeData> = (data) => {
    const email = sessionStorage.getItem('activation_email');

    if (!email) {
      alert("Sesión expirada o correo no encontrado. Por favor regístrese de nuevo.");
      return;
    }

    const payload: ValidateCodePayload = {
      code: data.code,
      email: email,
      type: "ACTIVATION"
    };

    mutate(payload);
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
            <Input
              label="CÓDIGO DE VERIFICACIÓN"
              type="text"
              placeholder="123456"
              {...register('code', { required: 'El código es obligatorio' })}
              error={errors.code?.message}
            />

            <Button type="submit" variant="primary" fullWidth disabled={isPending}>
              {isPending ? 'ACTIVANDO...' : 'ACTIVAR CUENTA'}
            </Button>
            
            <div className="text-center pt-2">
              <button 
                type="button" 
                className="text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors py-2 px-4 border-[0.125rem] border-transparent hover:border-black"
              >
                Reenviar código
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};
