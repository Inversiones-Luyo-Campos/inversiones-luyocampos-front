import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { AuthDivider } from '../../../shared/ui/AuthDivider';
import type { LoginFormData } from '../model/types';
import { loginUser } from '../api/auth.service';
import type { LoginPayload } from '../api/auth.service';

export const LoginForm = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      sessionStorage.setItem('access_token', data.accessToken);
      alert("SESION INICIADA CORRECTAMENTE");
    },
    onError: (error: Error) => {
      alert("ERROR DE AUTENTICACION: " + error.message);
    }
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit: SubmitHandler<LoginFormData> = (data) => {
    const payload: LoginPayload = {
      email: data.email,
      password: data.password || '',
    };
    mutate(payload);
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl font-serif text-[#160000]">INICIAR SESIÓN</h1>
        <p className="text-[#476083] text-sm">
          ¿No tienes cuenta? <Link to="/register" className="text-[#ff3523] font-medium hover:underline underline-offset-4">Regístrate aquí</Link>
        </p>
      </div>

      <div className="p-8 bg-white shadow-sm lg:p-12">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input 
            label="CORREO ELECTRÓNICO" 
            type="email" 
            placeholder="ejemplo@correo.com" 
            {...register('email', { 
              required: 'El correo es obligatorio',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'El formato de correo no es válido'
              }
            })}
            error={errors.email?.message}
          />
          
          <Input 
            label="CONTRASEÑA" 
            type="password" 
            placeholder="******" 
            {...register('password', {
              required: 'La contraseña es obligatoria',
              minLength: {
                value: 6,
                message: 'La contraseña debe tener mínimo 6 caracteres'
              }
            })}
            error={errors.password?.message}
          />

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs font-bold uppercase tracking-widest text-[#476083] hover:text-[#ff3523] transition-colors">
              Olvidé mi contraseña
            </Link>
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={isPending}>
            {isPending ? 'INGRESANDO...' : 'INGRESAR'}
          </Button>

          <AuthDivider />

          <Button type="button" variant="social" fullWidth icon={<FcGoogle size={20} />}>
            CONTINUAR CON GOOGLE
          </Button>
        </form>
      </div>
    </div>
  );
};
