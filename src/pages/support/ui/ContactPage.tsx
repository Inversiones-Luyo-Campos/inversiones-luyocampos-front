import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';

export const ContactPage = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col md:flex-row pt-[88px]">
        {/* Left Side: Form */}
        <section className="w-full md:w-1/2 bg-white px-8 md:px-24 py-24 flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto">
            <h1 className="text-[3.5rem] leading-tight font-bold text-on-secondary-fixed-variant tracking-[-0.02em] mb-12 uppercase font-serif">
              CONTACTO
            </h1>
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Nombre Completo</label>
                <input 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body" 
                  placeholder="Ej. Juan Pérez" 
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Correo Electrónico</label>
                <input 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body" 
                  placeholder="ejemplo@correo.com" 
                  type="email"
                />
              </div>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Mensaje</label>
                <textarea 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all resize-none font-body" 
                  placeholder="¿Cómo podemos ayudarte?" 
                  rows={4}
                />
              </div>
              <button 
                className="w-full md:w-auto px-12 py-5 bg-[#ff3523] hover:bg-[#930100] text-white font-bold tracking-widest text-[0.75rem] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-lg" 
                type="submit"
              >
                ENVIAR MENSAJE
              </button>
            </form>
          </div>
        </section>

        {/* Right Side: Stores */}
        <section className="w-full md:w-1/2 bg-surface-container-low px-8 md:px-24 py-24 flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-on-secondary-fixed-variant mb-12 tracking-tight font-serif">
              NUESTRAS TIENDAS
            </h2>
            
            {/* Map UI Component */}
            <div className="aspect-video w-full bg-surface-dim rounded-lg overflow-hidden mb-12 relative group shadow-xl">
              <img 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-90 transition-opacity duration-700" 
                alt="Modern minimalist city map of Trujillo Peru" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDERGGcfoOtb9mCAB8RsxVZJVWt06QIF4SSGZcjeqhW_cnLkSlJPEz3wuLtwU2CrrlZpF9B8pQ4rU0pgH0u8XuN3YswSpZRZ_YJbkPwJxgAIYhZzKzyjS3zDNW-o5YisxB7_3AnWW-EJuDfCJsrKpY7sCKXsn6aB7nMJqBvC5h0kEIQD6voyG8EPOvBhIKSpcxMeRHFw1522awXDxHoi1VE__BTWXNrqw5Hb22yt0za_lB_m6Suo51npt59yfKB1HTlYW6tqnyR1o"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#ff3523] rounded-full flex items-center justify-center text-white animate-bounce shadow-2xl">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
              </div>
              {/* Tonal Overlay */}
              <div className="absolute inset-0 pointer-events-none border border-black/5 rounded-lg"></div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <span className="material-symbols-outlined text-secondary mt-1 group-hover:text-[#ff3523] transition-colors">store</span>
                <div>
                  <h3 className="text-primary font-bold text-lg mb-1 font-body">Tienda Principal</h3>
                  <p className="text-secondary font-body leading-relaxed text-sm">Trujillo, La Libertad, Perú. (Dirección Próximamente)</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <span className="material-symbols-outlined text-secondary mt-1 group-hover:text-[#ff3523] transition-colors">home_work</span>
                <div>
                  <h3 className="text-primary font-bold text-lg mb-1 font-body">Showroom</h3>
                  <p className="text-secondary font-body leading-relaxed text-sm">Centro de Trujillo (Próximamente)</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <span className="material-symbols-outlined text-secondary mt-1 group-hover:text-[#ff3523] transition-colors">call</span>
                <div>
                  <h3 className="text-primary font-bold text-lg mb-1 font-body">WhatsApp / Teléfono</h3>
                  <p className="text-secondary font-body leading-relaxed text-sm">+51 963 912 175</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
