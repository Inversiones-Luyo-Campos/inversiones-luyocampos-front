import { ProductCard } from '../../../entities/catalog/product/ui/ProductCard';
import { useGetProductsQuery } from '../../../entities/catalog/product/api/productApi';

export const FashionSection = () => {
  const { data: products = [], isLoading, isError } = useGetProductsQuery();

  if (isLoading) {
    return (
      <section className="py-24 px-12 max-w-[1920px] mx-auto bg-surface">
        <div className="flex justify-center items-center h-64">
          <p className="text-on-surface">Cargando...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-24 px-12 max-w-[1920px] mx-auto bg-surface">
        <div className="flex justify-center items-center h-64">
          <p className="text-error">Error al cargar los productos</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-12 max-w-[1920px] mx-auto bg-surface">
      <div className="flex flex-col mb-16">
        <h2 className="font-headline text-4xl md:text-5xl text-on-secondary-fixed mb-4">LO NUEVO EN MODA</h2>
        <div className="w-24 h-1 bg-on-primary-container"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.slice(0, 4).map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={`S/ ${product.variants?.[0]?.sellingPrice || 0}`}
            imageUrl={product.imageUrls?.[0] || 'https://via.placeholder.com/300'}
          />
        ))}
      </div>
    </section>
  );
};
