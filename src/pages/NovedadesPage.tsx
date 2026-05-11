import React from 'react';
import { NovedadesSidebarFilters } from '../widgets/filters/ui/NovedadesSidebarFilters';
import { NovedadesProductCard } from '../entities/product/ui/NovedadesProductCard';
import { Header } from '../widgets/header/ui/Header';

export const NovedadesPage: React.FC = () => {
  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto flex gap-0 min-h-screen pt-28">
      <NovedadesSidebarFilters />

      <section className="flex-1 p-12 bg-white">
        <div className="flex justify-between items-end mb-12 border-b border-surface-container pb-6">
          <div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em]">Exclusivo</span>
            <h1 className="text-4xl font-bold tracking-tighter uppercase mt-2 font-['Space_Grotesk']">CATÁLOGO DE NOVEDADES</h1>
          </div>
          <div className="text-[10px] font-medium text-outline uppercase tracking-widest">
            Mostrando 6 de 48 productos
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <NovedadesProductCard 
            title="ARO DE LUZ LED PRO" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCrQIX1KOIPeZJSZaNmp7wlsi5nO1GiioFp_K-YzYqR5hCB4d6rShlDNMKsNK6Gj5-WCukmLrMQYiY78hrcDUVhFpcGiI7rFnGWAP6yuNczYdHDoXgAvzJe8Cijidzwe7Cfno0pZZSx2QkZ18X6p6LMP5s5YHYX03XOyXx6yqzTh2DFxKYSos_AImXwhAIHIq9x-xZyNCLLF49S2g1ZTmElugCOCznZw5Z3pX0DqW3FKiZhY0XMTICUl-A8eeOxkJQsfJAjawJ13gs" 
            imageAlt="Modern professional LED ring light on a black adjustable tripod stand with warm studio lighting and neutral gray background"
          />
          <NovedadesProductCard 
            title="AUDÍFONOS PREMIUM NC" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuDEi1fQkfE_CthoxlkamdSuhhmdmoQRgG9Q8v5Q_j_1U9e9_dOB5XlICiDJLBSYV6jkPAkRgDyZeczUpAzkJ63WaLduTFRf1bEdB9m02_nBPpvYG64Hva2GBBlhYBr1atEUrNVvOXBIwAqC7-e9VWqBZ0alBRlo4iBWZf2teju5jxJrqBBaZowbdGPa0hLE7WZvnHDyb9kem0bOdSj_6gVQulca45tGxw7K81Wcj-RKSF2sP5yye09onCs6Yhf3BpkS8ULajTrz3Ss" 
            imageAlt="Sleek black high-end wireless over-ear noise-cancelling headphones isolated on a minimalist white background with sharp shadows"
          />
          <NovedadesProductCard 
            title="BÁSCULA INTELIGENTE" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCO_VGrb_MC5IQ8noY24-5s7nARnigcxzu9PSMFxT4Eddhjp0UOxHf7dsIX7cJNQh6bUtl2nSwQPYymXfVY7c5P2RyLNichIoK0trzVFvNCb4txOjFbo7AOz4sStu1Tzxf_jpZCbh0j3z5YdrTUW5FMI-1geiUPKHriKLDPYytXmOIcRgkzYdpCvQc6Z9UGEu2_-nt3cJR-HlBxtn5aOPHzCYDnWYQiu8azjnfIz9QQO90rM6MLywXfP3_K7lVpOveIcId17cK2a9g" 
            imageAlt="Modern minimalist digital kitchen scale with a tempered glass surface showing weight readings in white light on a dark background"
          />
          <NovedadesProductCard 
            title="SET ESTILOGRÁFICO" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuDe79c3yBZffFarogtVHa3t5E-jMI6JQg2WljpmhQX3Q0IJKu43U7AfAIoBJkK_S3ZZkQVnmWhLr9bmwHJD_NyVRvLPdBk-tJCFSsHW4hFTH-4ZRwTrc0Fs_4q8tfUXAa7WZ0IFnzJPlFHB_b3BzlOiFJv89kv_ZpothMsdEmxjHIIWQ0wiqsZJgiRjkfnwRCDfC7cdfaAxJLL2gReK0X8ORcsfBp9sMnKZVFExX3rLddQNCOIob6soPVfWBc3FpwjdT0BxBscIYxQ" 
            imageAlt="Luxury fountain pen set in an elegant open gift box on a dark wooden desk with soft dramatic lighting reflecting off the nib"
          />
          <NovedadesProductCard 
            title="TERMO INTELIGENTE" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCOweAc0HukeFVR2HZpsgt2GECCOJgfQPY3LoYd2BIBxkynDPL0JNDF3yCA2xi-1-usM19xthxYbGltKcCmbymT2RuG8sYiO0gnAXnoYCpaci4oNw1MWPZ-S3dnQfQzHrkyx_QvCnck8aVwl_EPDYQujWL-nGva0BZHHjfICGQkZ4DU-n7O1z29QPWe_9pvEqQ30GHPbgXMDg1_gDEqIa6Z8nLR_1ynuI-Pr9JyvBpH8DYUor2krqzMcs9Q3xYqtaH8-rIOSDNWJiA" 
            imageAlt="Sleek black matte insulated smart thermos with a glowing LED digital temperature display on the lid, minimalist aesthetic"
          />
          <NovedadesProductCard 
            title="ALTAVOZ BLUETOOTH" 
            price="S/ 35.00" 
            imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBSzRkz2UrmKqPBLeoLV-JCJ60hsYirjJXvcJnEr4fnQx6yDVcqZ7l70XhkQBZgExYdsQ22VnlJq3SNNFkQ--cPKn3GwlOf5kUHzqBKFBg24Qm_ZRi-_WgQTjXBMjQCLOvz3K3YFOsFXXdD4run7A12LR7EebNmZrOVqzFYvTLCFklCZZ4pF6UuST6VTUp-crRAjaUyP1HRM5yotyYdSc76t9tMtbzx6JBk1E_OoNX59vC7WgWWHVo4ivUYUwhP7LSAVdmiJ6X-aDA" 
            imageAlt="Compact portable silver cylindrical Bluetooth speaker with metallic finish and mesh grille on a minimalist desk surface"
          />
        </div>
      </section>
    </main>
    </>
  );
};
