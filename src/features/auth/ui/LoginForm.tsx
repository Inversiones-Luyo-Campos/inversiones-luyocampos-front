import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { AuthDivider } from '../../../shared/ui/AuthDivider';
import type { LoginFormData } from '../model/types';
import { useLoginUserMutation } from '../api/authApi';

const parseJwt = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const [loginUser, { isLoading: isPending, isError, error }] = useLoginUserMutation();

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

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password || '',
      }).unwrap();
      const token = response.data.access_token;
      sessionStorage.setItem('access_token', token);
      
      const payload = parseJwt(token);
      if (payload && payload.role === 'ADMIN') {
        navigate('/admin/productos/nuevo');
      } else {
        navigate('/');
      }
    } catch {
    }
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
          {isError && (
            <div className="border-[0.125rem] border-black bg-white p-3 text-center text-sm font-bold uppercase text-black">
              {((error as unknown) as { data?: { message?: string } })?.data?.message || 'Error de autenticación. Intente de nuevo.'}
            </div>
          )}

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
