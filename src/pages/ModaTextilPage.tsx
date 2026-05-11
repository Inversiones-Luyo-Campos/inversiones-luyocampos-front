import React from 'react';
import { ModaSidebarFilters } from '../widgets/filters/ui/ModaSidebarFilters';
import { ModaProductCard } from '../entities/product/ui/ModaProductCard';
import { Header } from '../widgets/header/ui/Header';

export const ModaTextilPage: React.FC = () => {
  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-12">
      <div className="flex flex-col md:flex-row gap-16">
        <ModaSidebarFilters />

        <div className="w-full md:w-3/4">
          <div className="flex justify-between items-baseline mb-12">
            <h1 className="font-serif text-5xl tracking-tight text-primary">CATÁLOGO DE ROPA</h1>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Ordenar por:</span>
              <select className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-secondary">
                <option>Destacados</option>
                <option>Precio: Menor a Mayor</option>
                <option>Precio: Mayor a Menor</option>
                <option>Novedades</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            <ModaProductCard 
              title="BOXER UDY CLÁSICO" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBIUc36v7a_3NXZbXbtBg2UxY3OToh_FlWK2BsgUnHW_urDtaj4N47_L29xiF57g5qJOrySjwvX-lSIflMAcUo_An0hSKSKTc--prwlE6oMQwuqaUuieH4hFbzvKK_ER6vHE6RuxJY-K-R7TuultIb54v5pRJQC_UgvkZTBDq7EzsJzx4vsYcGi2srqv4v6Xrg3YBHgQ6fC8VD_YIipXVfhbE_uTgLj5f_YBmahs3Wqm1Bga6lGMEm17EV4CfqfeAHtPz-YcxCk3mc" 
              imageAlt="studio shot of high-quality navy blue men's classic boxer briefs on a clean gray minimalist background, architectural lighting"
            />
            <ModaProductCard 
              title="PIJAMA ADIEL DAMAS" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBjwEg95TxpBnP9QoJOe3ETXJUtvAbiUTBq3VhdTSWsPqpjexskGxKSR_SaAYnC5GYkL-zhfZv3BfiByS6Wq9qzR89tknc2mWrLJ5L_bEprtmsOZpWDgBR0C2L14KyEur2KSsms2Xew6D8FaOubaSZRs8B2S5WX52NdUI3KXF8yib28kBYzrXUQN1A4pa4wj-vTlq4lLkgpawfrG_Pn-_I4ntXw85v-kX0SdCw9qhPS12w9Hk5V2dNhQWe2XespuhtkqvoqnyK-IvU" 
              imageAlt="luxurious soft cotton two-piece women's pajama set in light blush pink neatly folded in an editorial minimalist setting with soft natural light"
            />
            <ModaProductCard 
              title="POLO PIMA PREMIUM" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCASHZ5ukpOUXJ_VQxLrYKLNb_ZCTWUNsDN2DggUtGqOw3SC5L30ITCkJ8D6AKYm21C0L2cSklBeBMtpZCTaQmDcgb2tty3k2UCeN8rnvDFHxbyupghIPsoqmn279n-_i_8ibCzR_LMlof6rVcpLiqLm7cE0xdPP72ENPcA_Qe3n72DaSPhYZBgVmfK3931BTBb3tIemAQzpn_ZV4ITjDECk8C1VJJjjlWhjqiWPC3htV7vpvWFRuRrAB7YjV0BNWJv0kDEp1katy4" 
              imageAlt="high-end white Peruvian pima cotton t-shirt with clean stitching on a minimalist architectural hanger, elegant studio side-lighting"
            />
            <ModaProductCard 
              title="SHORT ALGODÓN REGINATTA" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAtwR9XMreRLuz-VzU_4ow46mWjNx20tCjni-d_E3QKeKdBI_vvWSSnUaW2Y4Bfc_egIxSxuJ8wo4RvIRO-cG0I1smSyo_Kc_TxDxIQrMmwNmA0sC7fFwKgBlfsX6PAryV5mVT4je9B26twpdBgTF4BPEwX6qU_vKSpMy2jacuyjTY2pZrjxA2BttQNj9mTMvC2EaDvK69tVSAEUCN9CMuDe6rxJUEsMo0kDFKtFvKLcTneVoYeIoaz2nLJNxculTTFv4zvq8gSSCU" 
              imageAlt="modern charcoal gray high-waisted cotton shorts for women displayed on a clean light stone surface, soft directional window light"
            />
            <ModaProductCard 
              title="CONJUNTO LENCERÍA SEDUCTION" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuB57T0Wu2HY3OqFzjXwDKhR2guH_SdKM8TU3O1ozsMz_5csxXLaoO7JoAUWStLBA_rA8KFIBqlrF9DeJehEU9LmLXYlCLas9Ao4YJ7x4ZllUwrp2cPWkWTetH6DdtNswgo-TGizXoNPj7w4V0ZOlo4ZtpgVEqXb-L-xPEgIhSnLYhESWQqAKQNis-WJRyzgYXZg8Kvsxe3aqJm7dhAESBhk3FQQWARB8zxTaY-1d9xfW_czTpvPZv4oEd6e_P-pC0W2yNx2bKVYjQQ" 
              imageAlt="elegant lace lingerie set in deep crimson red on a silk fabric background, high-end editorial lighting with deep shadows"
            />
            <ModaProductCard 
              title="POLO BAHAR OVERSIZED" 
              price="S/ 55.00" 
              imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCKkSQtDlH7PNK_P2SSkGU1xvh1nLI8VaxA2FWhODWJKOtqwdpJCsejFeBJDRWUGnNY1Npv-WVmSnlYV8AMbbUAoMaG0FZBkERJ59PaxlNpTt3PMEW4MLPoTmL5cY8Hs7YQjPMUi2-vdXYSz1X8D_Zh5dndoxLbFt5T0NHYPS0DGg8nxUAlAWBZUzQPGIHzGQu2a8nUToESRQSOhauCcTi8-wRNHPgwE9cUFdJmosZr8B2tWA1IBu8CEOQdREiLiWXxqsLf2bcxMGg" 
              imageAlt="modern oversized fit cotton t-shirt in earthy sand color on a minimalist pedestal, clean and sharp focus editorial style"
            />
          </div>

          <div className="mt-24 flex justify-center items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
            <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-bold text-sm">1</button>
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">2</button>
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-sm font-medium">3</button>
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
          </div>
        </div>
      </div>
    </main>
    </>
  );
};
