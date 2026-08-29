import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { useCreateComplaintMutation } from '../../../entities/support/complaints/api/complaintsApi';
import type { ComplaintPayload } from '../../../entities/support/complaints/model/types';

const INITIAL_STATE: ComplaintPayload = {
  consumerName: '',
  documentType: 'DNI',
  documentNumber: '',
  phone: '',
  email: '',
  address: '',
  contractedGoodType: 'PRODUCTO',
  claimedAmount: '' as unknown as number,
  contractedGoodDescription: '',
  type: 'RECLAMO',
  details: '',
  consumerRequest: '',
};

export const ComplaintsBookPage = () => {
  const [createComplaint, { isLoading }] = useCreateComplaintMutation();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ComplaintPayload>({
    defaultValues: INITIAL_STATE,
  });

  const documentType = watch('documentType');

  const getDocValidations = () => {
    switch (documentType) {
      case 'DNI': return { required: 'El DNI es obligatorio', pattern: { value: /^\d{8}$/, message: 'Debe tener exactamente 8 dígitos numéricos' } };
      case 'CE': return { required: 'El CE es obligatorio', pattern: { value: /^\w{9}$/, message: 'Debe tener exactamente 9 caracteres' } };
      default: return { required: 'El documento es obligatorio' };
    }
  };

  const onSubmit: SubmitHandler<ComplaintPayload> = async (data) => {
    try {
      setStatus('idle');
      // Ensure claimedAmount is sent as a number if it exists
      const payload = {
        ...data,
        claimedAmount: data.claimedAmount ? Number(data.claimedAmount) : 0,
      };
      await createComplaint(payload).unwrap();
      setStatus('success');
      reset(INITIAL_STATE);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 bg-[#f9f9f9] min-h-screen overflow-hidden">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="mb-16 text-center md:text-left">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] mb-4 text-[#2f486a] opacity-60">Atención al Cliente</p>
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">LIBRO DE RECLAMACIONES</h1>
            <p className="font-body text-sm text-[#2f486a] leading-relaxed max-w-2xl mx-auto md:mx-0">
              Conforme a lo establecido en el Código de Protección y Defensa del Consumidor, esta institución cuenta con un Libro de Reclamaciones Virtual a tu disposición.
            </p>
          </header>

          {status === 'success' && (
            <div className="mb-8 p-6 bg-primary/10 border-l-4 border-primary rounded-md">
              <h3 className="text-primary font-bold font-headline mb-2 text-lg tracking-tight">¡Reclamo Registrado Exitosamente!</h3>
              <p className="text-sm font-body text-secondary">
                Tu solicitud ha sido ingresada a nuestro sistema. Hemos enviado un correo de acuse de recibo a tu dirección de email. Nuestro equipo se pondrá en contacto contigo pronto.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-8 p-6 bg-error/10 border-l-4 border-error rounded-md">
              <h3 className="text-error font-bold font-headline mb-2 text-lg tracking-tight">Ocurrió un Error</h3>
              <p className="text-sm font-body text-secondary">
                No pudimos procesar tu solicitud en este momento. Por favor, verifica tus datos e intenta nuevamente.
              </p>
            </div>
          )}

          <div className="bg-white p-6 md:p-12 shadow-sm rounded-lg border border-gray-100">
            <div className="mb-10 p-6 bg-surface-container-low rounded-md border-l-4 border-[#ff3523]">
              <h2 className="font-serif text-lg font-bold text-primary mb-2">LUYO CAMPOS - EL ATELIER DIGITAL</h2>
              <p className="font-body text-xs text-secondary leading-relaxed">
                RUC: 20123456789<br />
                Dirección: Trujillo, La Libertad, Perú.
              </p>
            </div>

            <form className="space-y-12" onSubmit={handleSubmit(onSubmit)} noValidate>
              
              {/* Sección 1: Datos del Consumidor */}
              <section>
                <h3 className="font-serif text-xl font-bold text-[#001c3a] mb-6 border-b border-gray-100 pb-2">1. Identificación del Consumidor Reclamante</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Nombre o Razón Social</label>
                    <input {...register('consumerName', { required: 'El nombre es obligatorio' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="text" disabled={isLoading} />
                    {errors.consumerName && <p className="text-error text-[10px] mt-1 font-bold">{errors.consumerName.message}</p>}
                  </div>
                  <div className="relative grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Tipo Doc.</label>
                      <select {...register('documentType')} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" disabled={isLoading}>
                        <option value="DNI">DNI</option>
                        <option value="CE">CE</option>
                        <option value="PASAPORTE">Pasaporte</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Número Documento</label>
                      <input {...register('documentNumber', getDocValidations())} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="text" disabled={isLoading} />
                      {errors.documentNumber && <p className="text-error text-[10px] mt-1 font-bold">{errors.documentNumber.message}</p>}
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Teléfono / Celular</label>
                    <input {...register('phone', { required: 'El teléfono es obligatorio', pattern: { value: /^9\d{8}$/, message: 'Debe empezar con 9 y tener 9 dígitos' } })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="tel" disabled={isLoading} />
                    {errors.phone && <p className="text-error text-[10px] mt-1 font-bold">{errors.phone.message}</p>}
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Correo Electrónico</label>
                    <input {...register('email', { required: 'El correo es obligatorio', pattern: { value: /\S+@\S+\.\S+/, message: 'El formato de correo no es válido' } })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="email" disabled={isLoading} />
                    {errors.email && <p className="text-error text-[10px] mt-1 font-bold">{errors.email.message}</p>}
                  </div>
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Dirección Física</label>
                    <input {...register('address', { required: 'La dirección es obligatoria' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="text" disabled={isLoading} />
                    {errors.address && <p className="text-error text-[10px] mt-1 font-bold">{errors.address.message}</p>}
                  </div>
                </div>
              </section>

              {/* Sección 2: Identificación del Bien Contratado */}
              <section>
                <h3 className="font-serif text-xl font-bold text-[#001c3a] mb-6 border-b border-gray-100 pb-2">2. Identificación del Bien Contratado</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-4 uppercase tracking-wide">Tipo</label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" {...register('contractedGoodType')} value="PRODUCTO" className="text-[#ff3523] focus:ring-[#ff3523]" disabled={isLoading} />
                        <span className="text-sm font-body">Producto</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" {...register('contractedGoodType')} value="SERVICIO" className="text-[#ff3523] focus:ring-[#ff3523]" disabled={isLoading} />
                        <span className="text-sm font-body">Servicio</span>
                      </label>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Monto Reclamado (S/)</label>
                    <input {...register('claimedAmount', { required: 'El monto es obligatorio' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="number" step="0.01" min="0" disabled={isLoading} />
                    {errors.claimedAmount && <p className="text-error text-[10px] mt-1 font-bold">{errors.claimedAmount.message}</p>}
                  </div>
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Descripción del Producto / Servicio</label>
                    <input {...register('contractedGoodDescription', { required: 'La descripción es obligatoria' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="text" disabled={isLoading} />
                    {errors.contractedGoodDescription && <p className="text-error text-[10px] mt-1 font-bold">{errors.contractedGoodDescription.message}</p>}
                  </div>
                </div>
              </section>

              {/* Sección 3: Detalle de Reclamo y Pedido */}
              <section>
                <h3 className="font-serif text-xl font-bold text-[#001c3a] mb-6 border-b border-gray-100 pb-2">3. Detalle de la Reclamación y Pedido del Consumidor</h3>
                <div className="grid grid-cols-1 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-4 uppercase tracking-wide">Tipo de Solicitud</label>
                    <div className="flex flex-col md:flex-row gap-6">
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input type="radio" {...register('type')} value="RECLAMO" className="text-[#ff3523] focus:ring-[#ff3523] mt-1" disabled={isLoading} />
                        <div>
                          <span className="text-sm font-bold block mb-1">Reclamo</span>
                          <span className="text-xs text-secondary">Disconformidad relacionada a los productos o servicios.</span>
                        </div>
                      </label>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input type="radio" {...register('type')} value="QUEJA" className="text-[#ff3523] focus:ring-[#ff3523] mt-1" disabled={isLoading} />
                        <div>
                          <span className="text-sm font-bold block mb-1">Queja</span>
                          <span className="text-xs text-secondary">Disconformidad no relacionada a los productos o servicios; o, malestar o descontento a la atención al público.</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Detalle</label>
                    <textarea {...register('details', { required: 'Este detalle es obligatorio' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all resize-none font-body" rows={4} disabled={isLoading}></textarea>
                    {errors.details && <p className="text-error text-[10px] mt-1 font-bold">{errors.details.message}</p>}
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Pedido o Solución Esperada</label>
                    <textarea {...register('consumerRequest', { required: 'Este pedido es obligatorio' })} className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all resize-none font-body" rows={3} disabled={isLoading}></textarea>
                    {errors.consumerRequest && <p className="text-error text-[10px] mt-1 font-bold">{errors.consumerRequest.message}</p>}
                  </div>
                </div>
              </section>

              <div className="pt-8 border-t border-gray-100">
                <p className="text-xs text-secondary mb-8 leading-relaxed">
                  * La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el INDECOPI.<br/>
                  * El proveedor debe dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles, el cual es improrrogable.
                </p>
                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full md:w-auto px-12 py-5 bg-[#ff3523] hover:bg-[#930100] text-white font-bold tracking-widest text-[0.75rem] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-lg disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {isLoading ? 'PROCESANDO...' : 'ENVIAR RECLAMO'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};
