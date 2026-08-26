import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';
import { AuthDivider } from '../../../shared/ui/AuthDivider';
import type { RegisterFormData } from '../model/types';
import authConfig from '../../../shared/api/mocks/auth.json';
import { useRegisterUserMutation } from '../api/authApi';

export const RegisterForm = () => {
  const navigate = useNavigate();

  const [registerUser, { isLoading: isPending, isError, error }] = useRegisterUserMutation();
  
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    try {
      await registerUser({
        first_name: data.firstName,
        last_name: data.lastName,
        phone: data.phone,
        email: data.email,
        password: data.password,
        confirm_password: data.confirmPassword || data.password,
      }).unwrap();

      sessionStorage.setItem('activation_email', data.email);
      navigate('/auth/verify', { state: { email: data.email } });
    } catch {
    }
  };

  return (
    <div className="max-w-[500px] w-full bg-white p-10 md:p-14 shadow-[0_40px_100px_-20px_rgba(47,72,106,0.06)] rounded-lg">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight font-serif text-[#160000]">CREAR CUENTA</h1>
        <Link to="/login" className="text-[#476083] text-sm hover:text-[#ff3523] transition-colors duration-200 underline decoration-[#c4c6cf] underline-offset-4 decoration-1">
          ¿Ya tienes cuenta? Inicia sesión aquí
        </Link>
      </div>

      <form className="space-y-8" onSubmit={handleSubmit(onSubmit)} noValidate>
        {isError && (
          <div className="border-[0.125rem] border-black bg-white p-3 text-center text-sm font-bold uppercase text-black">
            {((error as unknown) as { data?: { message?: string } })?.data?.message || 'Hubo un error en el registro.'}
          </div>
        )}

        <Input
          label="NOMBRES"
          type="text"
          placeholder="Ej. Juan"
          autoComplete="given-name"
          {...register('firstName', { required: 'El nombre es obligatorio' })}
          error={errors.firstName?.message}
        />

        <Input
          label="APELLIDOS"
          type="text"
          placeholder="Ej. Pérez"
          autoComplete="family-name"
          {...register('lastName', { required: 'El apellido es obligatorio' })}
          error={errors.lastName?.message}
        />

        <Input
          label="TELÉFONO"
          type="tel"
          placeholder="999 888 777"
          autoComplete="tel"
          {...register('phone', {
            required: 'El teléfono es obligatorio',
            pattern: {
              value: /^9\d{8}$/,
              message: 'El celular debe tener 9 dígitos y empezar con 9'
            }
          })}
          error={errors.phone?.message}
        />

        <Input
          label="CORREO ELECTRÓNICO"
          type="email"
          placeholder="ejemplo@correo.com"
          autoComplete="email"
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
          placeholder="****"
          autoComplete="new-password"
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: {
              value: 6,
              message: 'Mínimo 6 caracteres'
            }
          })}
          error={errors.password?.message}
        />

        <Input
          label="CONFIRMAR CONTRASEÑA"
          type="password"
          placeholder="****"
          autoComplete="new-password"
          {...register('confirmPassword', {
            required: 'Debes confirmar la contraseña',
            validate: (value) =>
              value === getValues('password') || 'Las contraseñas no coinciden'
          })}
          error={errors.confirmPassword?.message}
        />

        <div className="relative flex items-start pt-2 space-x-3">
          <input
            id="terms"
            type="checkbox"
            className={`w-4 h-4 mt-1 rounded-sm text-[#ff3523] focus:ring-[#ff3523] ${errors.terms ? 'border-error' : 'border-[#c4c6cf]'}`}
            {...register('terms', { required: 'Debes aceptar los términos' })}
          />
          <div>
            <label htmlFor="terms" className="text-xs font-light leading-relaxed text-[#476083]">
              Acepto los <Link to={authConfig.legal.terms.path} target="_blank" className="underline underline-offset-2">{authConfig.legal.terms.text}</Link> y la <Link to={authConfig.legal.privacy.path} target="_blank" className="underline underline-offset-2">{authConfig.legal.privacy.text}</Link>
            </label>
            {errors.terms && (
              <p className="mt-1 text-xs font-medium tracking-wide text-error">
                {errors.terms.message}
              </p>
            )}
          </div>
        </div>

        <Button type="submit" variant="primary" fullWidth disabled={isPending}>
          {isPending ? 'REGISTRANDO...' : 'CREAR CUENTA'}
        </Button>

        <AuthDivider />

        <Button 
          type="button" 
          variant="social" 
          fullWidth 
          icon={<FcGoogle size={20} />}
          onClick={() => window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`}
        >
          REGISTRARSE CON GOOGLE
        </Button>
      </form>
    </div>
  );
};
