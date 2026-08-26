import { useGetActivePromotionsQuery } from '../../../entities/marketing/promotions/api/promotionsApi';
import { useNavigate } from 'react-router-dom';

const targetTypeMap: Record<string, string> = {
  ALL_PRODUCTS: 'Toda la Tienda',
  CATALOG: 'Catálogo',
  CATEGORY: 'Categoría',
  PRODUCT: 'Producto'
};

export const ActiveOffersBanner = () => {
  const { data: promotions = [], isLoading } = useGetActivePromotionsQuery();
  const navigate = useNavigate();

  if (isLoading || promotions.length === 0) return null;

  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-[1920px] mx-auto px-12">
        <div className="flex flex-col md:flex-row items-center gap-12 overflow-x-auto pb-4 snap-x">
          {promotions.map((promo) => (
            <div 
              key={promo.id} 
              onClick={() => navigate('/ofertas')}
              className="flex-none w-[350px] border border-white/20 p-8 snap-center hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-[#ff3523]">local_fire_department</span>
                <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-[#ff3523]">
                  {targetTypeMap[promo.targetType] || promo.targetType.replace('_', ' ')}
                </span>
              </div>
              
              <h3 className="text-3xl font-serif font-bold tracking-tighter mb-2 group-hover:text-[#ff3523] transition-colors">
                {promo.name}
              </h3>
              
              <p className="text-sm text-white/70 mb-8 h-10">
                {promo.description}
              </p>

              <div className="flex items-end justify-between border-t border-white/20 pt-6">
                <div>
                  <p className="text-[10px] font-headline font-bold uppercase tracking-widest text-white/50 mb-1">
                    DESCUENTO DE
                  </p>
                  <p className="font-mono text-2xl font-bold">
                    {promo.discountType === 'PERCENTAGE' ? `${promo.discountValue}%` : `S/ ${promo.discountValue}`}
                  </p>
                </div>
                <button className="w-10 h-10 flex items-center justify-center bg-white text-black hover:bg-[#ff3523] hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
