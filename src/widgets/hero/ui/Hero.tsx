import { Link } from 'react-router-dom';
import heroBg from '../../../shared/assets/hero-bg.webp';

export const Hero = () => {
  return (
    <section className="w-full min-h-[calc(100vh-100px)] lg:h-[800px] overflow-hidden bg-surface flex flex-col lg:flex-row">
      {/* Left Side: Text */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-12 md:px-24 h-[50vh] lg:h-full bg-surface-container-low">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-[5.5rem] leading-[1.1] text-on-secondary-fixed font-bold tracking-tight mb-8">
          NUEVA COLECCIÓN DE INVIERNO
        </h1>
        <div>
          <Link to="/moda-y-textil" className="inline-block bg-[#ff3523] text-white px-10 py-4 font-bold tracking-[0.2em] text-xs transition-colors hover:bg-on-secondary-fixed shadow-[0_0_20px_rgba(255,53,35,0.3)]">
            EXPLORAR AHORA
          </Link>
        </div>
      </div>
      
      {/* Right Side: Image */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative">
        <img 
          alt="Luyo Campos Colección" 
          className="w-full h-full object-cover" 
          src={heroBg} 
        />
      </div>
    </section>
  );
};
