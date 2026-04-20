import { Link } from 'react-router-dom';
import { Button } from '../../../shared/ui/Button';

export const NewsletterSection = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 w-full h-auto min-h-[400px]">
      <div className="bg-primary p-16 md:p-24 flex flex-col justify-center items-start text-on-primary">
        <span className="text-on-primary-container font-bold tracking-[0.3em] text-xs mb-6 uppercase">Excelencia Artesanal</span>
        <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold mb-8">CALIDAD Y DISEÑO PREMIUM</h2>
        <p className="text-on-primary/70 max-w-md leading-relaxed">
          Nuestras piezas son seleccionadas bajo los más altos estándares de calidad internacional, fusionando la moda contemporánea con la funcionalidad que necesitas en tu día a día.
        </p>
      </div>
      <div className="bg-surface-container p-16 md:p-24 flex flex-col justify-center items-start border-l border-outline-variant/10">
        <h2 className="font-headline text-3xl md:text-4xl text-on-secondary-fixed mb-6">ÚNETE A NUESTRA RED</h2>
        <p className="text-secondary mb-10 max-w-md">Crea tu cuenta hoy mismo para desbloquear precios especiales, gestionar tus compras y descubrir nuestras nuevas colecciones antes que nadie.</p>

        <div className="w-full max-w-md flex flex-col gap-4">
          <Link to="/register" className="self-start">
            <Button className="py-5 px-10 text-xs mt-4" variant="primary">
              REGÍSTRATE AQUÍ
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
