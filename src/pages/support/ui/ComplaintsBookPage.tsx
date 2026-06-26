import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

export const ComplaintsBookPage = () => {
  return (
    <>
      <Header />
      <main className="pt-40 pb-24 px-6 md:px-12 bg-[#f9f9f9] min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <header className="mb-16 text-center md:text-left">
            <p className="font-body text-[10px] uppercase tracking-[0.3em] mb-4 text-[#2f486a] opacity-60">Atención al Cliente</p>
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold tracking-tighter text-[#001c3a] leading-[1.1] mb-6">LIBRO DE RECLAMACIONES</h1>
            <p className="font-body text-sm text-[#2f486a] leading-relaxed max-w-2xl">
              Conforme a lo establecido en el Código de Protección y Defensa del Consumidor, esta institución cuenta con un Libro de Reclamaciones Virtual a tu disposición.
            </p>
          </header>

          <div className="bg-white p-8 md:p-12 shadow-sm rounded-lg border border-gray-100">
            <div className="mb-10 p-6 bg-surface-container-low rounded-md border-l-4 border-[#ff3523]">
              <h2 className="font-serif text-lg font-bold text-primary mb-2">LUYO CAMPOS - EL ATELIER DIGITAL</h2>
              <p className="font-body text-xs text-secondary leading-relaxed">
                RUC: 20123456789<br />
                Dirección: Trujillo, La Libertad, Perú.
              </p>
            </div>

            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              
              {/* Sección 1: Datos del Consumidor */}
              <section>
                <h3 className="font-serif text-xl font-bold text-[#001c3a] mb-6 border-b border-gray-100 pb-2">1. Identificación del Consumidor Reclamante</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Nombre o Razón Social</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="text" />
                  </div>
                  <div className="relative grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Tipo Doc.</label>
                      <select className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body">
                        <option>DNI</option>
                        <option>CE</option>
                        <option>RUC</option>
                        <option>Pasaporte</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Número Documento</label>
                      <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="text" />
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Teléfono / Celular</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="tel" />
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Correo Electrónico</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="email" />
                  </div>
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Dirección Física</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="text" />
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
                        <input type="radio" name="tipo_bien" value="producto" className="text-[#ff3523] focus:ring-[#ff3523]" defaultChecked />
                        <span className="text-sm font-body">Producto</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="tipo_bien" value="servicio" className="text-[#ff3523] focus:ring-[#ff3523]" />
                        <span className="text-sm font-body">Servicio</span>
                      </label>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Monto Reclamado (S/)</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" type="number" step="0.01" />
                  </div>
                  <div className="relative md:col-span-2">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Descripción del Producto / Servicio</label>
                    <input className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all font-body" required type="text" />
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
                        <input type="radio" name="tipo_solicitud" value="reclamo" className="text-[#ff3523] focus:ring-[#ff3523] mt-1" defaultChecked />
                        <div>
                          <span className="text-sm font-bold block mb-1">Reclamo</span>
                          <span className="text-xs text-secondary">Disconformidad relacionada a los productos o servicios.</span>
                        </div>
                      </label>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input type="radio" name="tipo_solicitud" value="queja" className="text-[#ff3523] focus:ring-[#ff3523] mt-1" />
                        <div>
                          <span className="text-sm font-bold block mb-1">Queja</span>
                          <span className="text-xs text-secondary">Disconformidad no relacionada a los productos o servicios; o, malestar o descontento a la atención al público.</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Detalle</label>
                    <textarea className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all resize-none font-body" rows={4} required></textarea>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-secondary mb-2 uppercase tracking-wide">Pedido o Solución Esperada</label>
                    <textarea className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm text-on-surface transition-all resize-none font-body" rows={3} required></textarea>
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
                    className="w-full md:w-auto px-12 py-5 bg-[#ff3523] hover:bg-[#930100] text-white font-bold tracking-widest text-[0.75rem] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                  >
                    ENVIAR RECLAMO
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
