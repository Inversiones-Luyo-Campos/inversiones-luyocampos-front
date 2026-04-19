import { Button } from '../../../shared/ui/Button';

// TODO: Reemplazar el hero.jpg/png original por la variante definitiva .webp
// Usa esta constante o importa el asset final (.webp) desde assets cuando esté listo.
const HERO_BG_WEBP = 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=1200';

export const Hero = () => {
  return (
    <section className="w-full min-h-[calc(100vh-100px)] lg:h-[800px] overflow-hidden bg-surface flex flex-col lg:flex-row">
      {/* Left Side: Text */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-12 md:px-24 h-[50vh] lg:h-full bg-surface-container-low">
        <h1 className="font-headline text-5xl md:text-[5.5rem] leading-[1.1] text-on-secondary-fixed font-bold tracking-tight mb-8">
          NUEVA COLECCIÓN DE INVIERNO
        </h1>
        <div>
          <Button className="px-10 py-5 text-sm" variant="primary">
            EXPLORAR AHORA
          </Button>
        </div>
      </div>
      
      {/* Right Side: Image */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative">
        <img 
          alt="Luyo Campos Colección" 
          className="w-full h-full object-cover" 
          src={HERO_BG_WEBP} 
        />
      </div>
    </section>
  );
};
