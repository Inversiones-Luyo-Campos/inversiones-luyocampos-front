import { ImportCard } from '../../../entities/catalog/product/ui/ImportCard';

export const ArrivalsSection = () => {
  return (
    <section className="py-24 px-12 max-w-[1920px] mx-auto bg-surface-container-low">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="font-headline text-4xl md:text-5xl text-on-secondary-fixed mb-4">NOVEDADES IMPORTADAS</h2>
        <div className="w-24 h-1 bg-on-primary-container"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        <ImportCard
          imageAlt="Sleek professional LED ring light with tripod stand in a modern bright studio setting with soft colorful bokeh in background"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBFaMYa3SmTUd-BEc0qpdrWb1o6EYQfU-iFUXtVzea3iWyc_MK8-b6sROAhNUqPGHARELDqmWI_EQ9mm1CRoyofHnJ3ZDrJTW91MKfldM0HIfZ7f5tt42NOrpYbgoQ-YU8pDigZdvHVbk1bcqpLDJganf9vVh6FxiwTosAD43WAF0IbvaXL0LT1rHIe77bLl9AHsjsBZVpc54GIreaYWO72mnsPArrkzGd7Wd4Yv9dCS1WsZjlcEVu1s1h8p1py5lgdOtK2dsU2ydY"
          name="Aro de Luz Profesional 12&quot;"
          price="S/ 149.00"
        />
        <ImportCard
          imageAlt="Modern high-tech smartwatch with a black titanium finish and vibrant digital display against a dark moody architectural background"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCYaGvYvjnoxIIfaO_jb7mlPXmhXCVSpcRSaxHsNUILuvWFvojAmmMZm-jiNnH_FfAtjM_ZwcW0m4TEfeHgBtJulY3OBdckmoHwJ5PQz56c5tyRMVSP_C4oR6uI8XeVCXCd59jC-w0z8FyYuVxE0Fae_kj8CJsM4433eL1BrWMLAgFcFYHNOSgmJhwo44Nkn-eVfSWFQcrZzwnEzY_Yq4D0zgmz3F5B4K4D3VFYozE-K367acswyVgzwjfwcG7HkbG2rOV6uhV3r8g"
          name="Smartwatch Series X Edition"
          price="S/ 420.00"
        />
        <ImportCard
          imageAlt="Minimalist matte black insulated stainless steel water bottle on a clean white marble surface with a green leaf accent"
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuArK2M5Hm64c7tDdzeoLNViIezmJS42PHuqm3zP5uO_8SmvUZ9DUE860b-Rgl3vEwNfBZ6UHFiaRhTVy6rcpLfOB-kSorVSmNLoMiBs23zPNeYno7Qz89Y4ZgzGWdpji7Qvr58orLsx08zrniF0BAbB23kjsx2AqcDGB-8fvw1gLq30Weu5AeBV3gfd1Dr3IrJJjm4x0xxPzspwhpUJiWH90kp-iDgztW5BHgYrKhgYbeDwKms9jMfhApqqRWzGYAZz4EaOO-BbiGg"
          name="Termo Acero Inoxidable Mate"
          price="S/ 75.00"
        />
      </div>
    </section>
  );
};
