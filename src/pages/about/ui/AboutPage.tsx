import { Header } from '../../../widgets/header/ui/Header';
import { Footer } from '../../../widgets/footer/ui/Footer';
import { Link } from 'react-router-dom';

export const AboutPage = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f9f9f9]">
        {/* Hero Section Editorial */}
        <section className="relative pt-40 pb-32 px-6 md:px-12 overflow-hidden flex flex-col items-center justify-center min-h-[70vh]">
          {/* Subtle Background Accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#ff3523]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <p className="font-body text-[10px] md:text-xs uppercase tracking-[0.4em] text-[#4a362d] font-bold mb-8">
              Luyo Campos
            </p>
            <h1 className="font-serif text-5xl md:text-8xl lg:text-[130px] font-extrabold tracking-tighter text-[#160000] leading-[0.9] mb-8">
              EL ATELIER <br/> DIGITAL
            </h1>
            <p className="font-body text-sm md:text-base text-[#476083] max-w-2xl mx-auto leading-relaxed mt-12">
              Curaduría de moda y textiles de la más alta calidad. Un espacio donde la tradición del buen vestir se encuentra con la innovación del mundo digital.
            </p>
          </div>
        </section>

        {/* Manifesto / Story Section */}
        <section className="py-24 px-6 md:px-12 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative group">
              <div className="absolute -inset-4 bg-surface-container-low rounded-lg transform rotate-2 group-hover:rotate-1 transition-transform duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1fac084092?auto=format&fit=crop&q=80&w=1000" 
                alt="Texturas y telas de alta calidad" 
                className="relative z-10 w-full h-[600px] object-cover rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            <div className="order-1 md:order-2 space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#160000] tracking-tight">
                Nuestra Historia
              </h2>
              <div className="w-16 h-1 bg-[#ff3523]"></div>
              <div className="font-body text-[#476083] space-y-6 leading-relaxed">
                <p>
                  Nacimos con una convicción clara: la calidad no es un accidente, es el resultado de una intención elevada, un esfuerzo sincero y una ejecución inteligente. En LUYO CAMPOS nos dedicamos a recorrer el mundo en busca de las texturas, caídas y materiales más excepcionales.
                </p>
                <p>
                  Más que una tienda virtual, nos consideramos un <span className="font-bold text-[#160000]">Atelier Digital</span>. Entendemos que cada prenda cuenta una historia y que el verdadero lujo reside en los detalles que a menudo pasan desapercibidos.
                </p>
                <p>
                  Desde nuestro centro de operaciones en Trujillo, conectamos la artesanía textil global con clientes que aprecian la diferencia entre simplemente vestirse y verdaderamente expresarse.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Break (Full width parallax style) */}
        <section className="h-[500px] w-full relative overflow-hidden flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Moda editorial" 
            className="absolute inset-0 w-full h-full object-cover object-top opacity-90 scale-105"
          />
          <div className="absolute inset-0 bg-[#160000]/60 mix-blend-multiply"></div>
          
          <div className="relative z-10 text-center px-6">
            <h2 className="font-serif text-4xl md:text-6xl text-white font-light tracking-widest uppercase">
              La Belleza de lo Auténtico
            </h2>
          </div>
        </section>

        {/* Pilares Section */}
        <section className="py-32 px-6 md:px-12 bg-[#f9f9f9]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#ff3523] font-bold mb-4">Nuestros Valores</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#160000] tracking-tight">Los Pilares del Atelier</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="bg-white p-12 shadow-sm rounded-lg hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-[#ff3523]/20">
                <span className="material-symbols-outlined text-4xl text-[#ff3523] mb-6">diamond</span>
                <h3 className="font-serif text-2xl font-bold text-[#160000] mb-4">Calidad Premium</h3>
                <p className="font-body text-sm text-[#476083] leading-relaxed">
                  Cada pieza en nuestro catálogo ha pasado por rigurosos controles. Solo ofrecemos materiales que garantizan durabilidad, confort y una caída impecable.
                </p>
              </div>
              
              <div className="bg-white p-12 shadow-sm rounded-lg hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-[#ff3523]/20">
                <span className="material-symbols-outlined text-4xl text-[#ff3523] mb-6">checkroom</span>
                <h3 className="font-serif text-2xl font-bold text-[#160000] mb-4">Curaduría Exclusiva</h3>
                <p className="font-body text-sm text-[#476083] leading-relaxed">
                  No vendemos por volumen, vendemos por selección. Nuestras colecciones y novedades son elegidas a mano, asegurando exclusividad para nuestros clientes.
                </p>
              </div>
              
              <div className="bg-white p-12 shadow-sm rounded-lg hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-[#ff3523]/20">
                <span className="material-symbols-outlined text-4xl text-[#ff3523] mb-6">support_agent</span>
                <h3 className="font-serif text-2xl font-bold text-[#160000] mb-4">Atención Cercana</h3>
                <p className="font-body text-sm text-[#476083] leading-relaxed">
                  El mundo es digital, pero nuestro trato es humano. Te asesoramos en cada paso de tu compra para asegurar que encuentres exactamente lo que buscas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 md:px-12 bg-white text-center">
          <h2 className="font-serif text-3xl font-bold text-[#160000] mb-8">¿Listo para renovar tu colección?</h2>
          <Link 
            to="/moda-y-textil" 
            className="inline-block bg-[#160000] hover:bg-[#ff3523] text-white font-body text-xs uppercase tracking-widest font-bold py-5 px-12 transition-colors duration-300 shadow-xl"
          >
            EXPLORAR CATÁLOGO
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
};
