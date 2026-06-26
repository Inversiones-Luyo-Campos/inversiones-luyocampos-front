import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { CreateProductForm } from '../../../features/create-product/ui/CreateProductForm';

export const AdminCreateProductPage = () => {
  return (
    <AdminLayout>
      <CreateProductForm />
    </AdminLayout>
  );
};

