import { ImportCard } from '../../../entities/catalog/product/ui/ImportCard';
import { useGetProductsQuery } from '../../../entities/catalog/product/api/productApi';

export const ArrivalsSection = () => {
  const { data: products = [], isLoading, isError } = useGetProductsQuery();

  if (isLoading) {
    return (
      <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto bg-surface-container-low">
        <div className="flex justify-center items-center h-64">
          <p className="text-on-surface">Cargando...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto bg-surface-container-low">
        <div className="flex justify-center items-center h-64">
          <p className="text-error">Error al cargar las novedades</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto bg-surface-container-low">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="font-headline text-4xl md:text-5xl text-on-secondary-fixed mb-4">NOVEDADES IMPORTADAS</h2>
        <div className="w-24 h-1 bg-on-primary-container"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {products.slice(0, 3).map((product) => (
          <ImportCard
            key={product.id}
            product={product}
            name={product.name}
          />
        ))}
      </div>
    </section>
  );
};
