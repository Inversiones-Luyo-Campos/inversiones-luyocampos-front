import { useParams } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { CreateProductForm } from '../../../features/create-product/ui/CreateProductForm';

export const AdminEditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <AdminLayout>
      <CreateProductForm key={`edit-product-${id}`} editProductId={id} />
    </AdminLayout>
  );
};
