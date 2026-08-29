import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { useGetSettingsQuery } from '../../../entities/admin/settings/api/settingsApi';
import { useSendMessageMutation } from '../../../entities/support/contact/api/contactApi';
import { useState } from 'react';

export const ContactPage = () => {
  const { data: settings = {} } = useGetSettingsQuery();
  const [sendMessage, { isLoading }] = useSendMessageMutation();
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const address = settings.CONTACT_ADDRESS?.value || 'Av. España 1642, Trujillo, La Libertad, Perú.';
  const mapUrl = settings.CONTACT_MAP_URL?.value || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.4294084534724!2d-79.03099!3d-8.11181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad3d902d1f7375%3A0xc3b53f65e4ff8dd5!2sAv.%20Espa%C3%B1a%201642%2C%20Trujillo%2013008!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe';
  const whatsapp = settings.CONTACT_WHATSAPP?.value || '+51 963 912 175';
  
  // Format whatsapp for wa.me link (remove spaces, plus sign)
  const whatsappNumber = whatsapp.replace(/[^0-9]/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    try {
      setStatus('idle');
      await sendMessage(formData).unwrap();
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col md:flex-row pt-[88px] overflow-hidden">
        {/* Left Side: Form */}
        <section className="w-full md:w-1/2 bg-white px-8 md:px-24 py-24 flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto">
            <h1 className="text-4xl md:text-[3.5rem] leading-tight font-bold text-on-secondary-fixed-variant tracking-[-0.02em] mb-12 uppercase font-serif">
              CONTACTO
            </h1>
            <form className="space-y-10" onSubmit={handleSubmit}>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Nombre Completo</label>
                <input 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body" 
                  placeholder="Ej. Juan Pérez" 
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={isLoading}
                />
              </div>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Correo Electrónico</label>
                <input 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all font-body" 
                  placeholder="ejemplo@correo.com" 
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={isLoading}
                />
              </div>
              <div className="relative">
                <label className="block text-[0.875rem] font-medium text-secondary mb-2 tracking-wide font-body uppercase">Mensaje</label>
                <textarea 
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-3 text-on-surface placeholder:text-outline-variant/60 transition-all resize-none font-body" 
                  placeholder="¿Cómo podemos ayudarte?" 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  disabled={isLoading}
                />
              </div>
              
              {status === 'success' && (
                <div className="bg-primary/10 border-l-4 border-primary p-4 mb-6">
                  <p className="text-primary font-bold text-sm tracking-wide">¡Tu mensaje ha sido enviado exitosamente! Nos pondremos en contacto contigo pronto.</p>
                </div>
              )}
              {status === 'error' && (
                <div className="bg-error/10 border-l-4 border-error p-4 mb-6">
                  <p className="text-error font-bold text-sm tracking-wide">Ocurrió un error al enviar el mensaje. Por favor, intenta nuevamente más tarde.</p>
                </div>
              )}

              <button 
                className="w-full md:w-auto px-12 py-5 bg-[#ff3523] hover:bg-[#930100] text-white font-bold tracking-widest text-[0.75rem] uppercase transition-all hover:scale-[1.02] active:scale-95 shadow-lg disabled:opacity-70 disabled:hover:scale-100" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}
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
            <div className="aspect-video w-full bg-surface-dim rounded-lg overflow-hidden mb-12 relative shadow-xl border border-outline-variant/20">
              <iframe 
                src={mapUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación de la tienda"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>

            <div className="space-y-4">
              <a href="#" className="flex items-start gap-6 group hover:bg-white/60 p-4 rounded-xl transition-all border border-transparent hover:border-outline-variant/30">
                <span className="material-symbols-outlined text-secondary mt-1 group-hover:text-[#ff3523] transition-colors">store</span>
                <div>
                  <h3 className="text-primary font-bold text-lg mb-1 font-body">Tienda Principal</h3>
                  <p className="text-secondary font-body leading-relaxed text-sm">{address}</p>
                </div>
              </a>

              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-6 group hover:bg-white/60 p-4 rounded-xl transition-all border border-transparent hover:border-outline-variant/30">
                <span className="material-symbols-outlined text-secondary mt-1 group-hover:text-[#ff3523] transition-colors">call</span>
                <div>
                  <h3 className="text-primary font-bold text-lg mb-1 font-body">WhatsApp / Teléfono</h3>
                  <p className="text-secondary font-body leading-relaxed text-sm">{whatsapp}</p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
