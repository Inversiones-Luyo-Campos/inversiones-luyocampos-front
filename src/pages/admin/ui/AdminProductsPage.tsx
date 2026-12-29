import { Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { ProductsTable } from '../../../features/admin/ui/ProductsTable';
import { CategoriesTable } from '../../../features/admin/ui/CategoriesTable';
import { BrandsTable } from '../../../features/admin/ui/BrandsTable';
import { CatalogsTable } from '../../../features/admin/ui/CatalogsTable';
import { CreateCategoryModal } from '../../../features/admin/ui/components/CreateCategoryModal';
import { BrandModal } from '../../../features/admin/ui/components/BrandModal';
import { CatalogModal } from '../../../features/admin/ui/components/CatalogModal';
import { useState } from 'react';

export const AdminProductsPage = () => {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'products' | 'catalogs' | 'categories' | 'brands'
  >('products');

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-primary tracking-tighter uppercase mb-2">INVENTARIO GENERAL</h2>
            <div className="h-[1px] w-24 bg-primary"></div>
          </div>
          <div className="flex flex-col md:flex-row flex-wrap gap-2 md:gap-4 w-full md:w-auto mt-4 md:mt-0">
            <button 
              onClick={() => setShowCatalogModal(true)}
              className="px-5 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-surface-container transition-colors shadow-sm w-full md:w-auto"
            >
              <span className="material-symbols-outlined text-sm">menu_book</span>
              NUEVO CATÁLOGO
            </button>
            <button 
              onClick={() => setShowBrandModal(true)}
              className="px-6 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-surface-container transition-colors shadow-sm w-full md:w-auto"
            >
              <span className="material-symbols-outlined text-sm">stars</span>
              NUEVA MARCA
            </button>
            <button 
              onClick={() => setShowCategoryModal(true)}
              className="px-6 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-surface-container transition-colors shadow-sm w-full md:w-auto"
            >
              <span className="material-symbols-outlined text-sm">category</span>
              NUEVA CATEGORÍA
            </button>
            <Link 
              to="/admin/productos/nuevo"
              className="px-8 py-4 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black/80 transition-colors shadow-md w-full md:w-auto"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              NUEVO PRODUCTO
            </Link>
          </div>
        </div>

        <div className="flex gap-4 md:gap-8 mb-8 border-b border-outline-variant overflow-x-auto whitespace-nowrap admin-sidebar-scroll">
          <button 
            onClick={() => setActiveTab('products')}
            className={`pb-4 text-xs font-headline font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'products' 
                ? 'text-black border-b-2 border-black' 
                : 'text-secondary hover:text-black'
            }`}
          >
            VER PRODUCTOS
          </button>
          <button 
            onClick={() => setActiveTab('catalogs')}
            className={`pb-4 text-xs font-headline font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'catalogs' 
                ? 'text-black border-b-2 border-black' 
                : 'text-secondary hover:text-black'
            }`}
          >
            VER CATÁLOGOS
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`pb-4 text-xs font-headline font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'categories' 
                ? 'text-black border-b-2 border-black' 
                : 'text-secondary hover:text-black'
            }`}
          >
            VER CATEGORÍAS
          </button>
          <button 
            onClick={() => setActiveTab('brands')}
            className={`pb-4 text-xs font-headline font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'brands' 
                ? 'text-black border-b-2 border-black' 
                : 'text-secondary hover:text-black'
            }`}
          >
            VER MARCAS
          </button>
        </div>
        
        {activeTab === 'products' && <ProductsTable />}
        {activeTab === 'catalogs' && <CatalogsTable />}
        {activeTab === 'categories' && <CategoriesTable />}
        {activeTab === 'brands' && <BrandsTable />}
      </div>

      {showCatalogModal && (
        <CatalogModal onClose={() => setShowCatalogModal(false)} />
      )}
      {showCategoryModal && (
        <CreateCategoryModal onClose={() => setShowCategoryModal(false)} />
      )}
      {showBrandModal && (
        <BrandModal onClose={() => setShowBrandModal(false)} />
      )}
    </AdminLayout>
  );
};
