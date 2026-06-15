import React, { useState } from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from '../../../entities/catalog/product/api/productApi';
import type { CreateProductPayload } from '../../../entities/catalog/product/model/types';

export const CreateProductForm = () => {
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [uploadMainImage] = useUploadProductImageMutation();

  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);

  const { register, control, handleSubmit, formState: { errors }, reset } = useForm<CreateProductPayload>({
    defaultValues: {
      name: '',
      code: '',
      source_sheet: 'Moda y Textil',
      variants: [{ sku: '', color: '', size: '', purchase_price: 0, selling_price: 0, stock: 0 }]
    }
  });

  const sourceSheet = useWatch({
    control,
    name: "source_sheet",
  });
  const isFashion = sourceSheet === 'Moda y Textil';

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setMainImageFile(file);
      setMainImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: CreateProductPayload) => {
    try {
      const isNovelty = data.source_sheet === 'Novedades e Importaciones';
      // 1. Create Product
      const response = await createProduct({
        ...data,
        variants: data.variants.map(v => ({
          ...v,
          color: isNovelty ? 'N/A' : v.color,
          size: isNovelty ? 'ÚNICA' : v.size,
          purchase_price: Number(v.purchase_price),
          selling_price: Number(v.selling_price),
          stock: Number(v.stock),
        }))
      }).unwrap();
      
      const productId = response.data?.productId;

      if (!productId) {
        alert('Error: No se recibió el ID del producto creado');
        return;
      }

      // 2. Upload Main Image
      if (mainImageFile) {
        await uploadMainImage({ id: productId, file: mainImageFile }).unwrap();
      }

      alert('¡Producto creado exitosamente!');
      reset();
      setMainImageFile(null);
      setMainImagePreview(null);
    } catch (err: unknown) {
      console.error(err);
      const errorData = (err as { data?: unknown })?.data;
      alert('Hubo un error al crear el producto: ' + JSON.stringify(errorData || err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-7xl">
      <div className="mb-12">
        <h2 className="font-headline text-4xl font-bold text-primary tracking-tighter uppercase mb-2">AÑADIR NUEVO PRODUCTO</h2>
        <div className="h-[1px] w-24 bg-primary"></div>
      </div>
      <div className="grid grid-cols-12 gap-16">
        {/* Left Column: Media */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="relative aspect-square bg-surface-dim brutal-x flex items-center justify-center border border-outline-variant overflow-hidden">
            {mainImagePreview ? (
              <>
                <img src={mainImagePreview} alt="Preview" className="object-cover w-full h-full" />
                <label className="absolute bottom-4 right-4 bg-white/90 px-4 py-2 border border-outline shadow-sm flex items-center gap-2 cursor-pointer hover:bg-white transition-colors">
                  <span className="material-symbols-outlined text-sm">edit</span>
                  <span className="font-headline font-bold text-[10px] uppercase tracking-widest text-black">CAMBIAR</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleMainImageChange} />
                </label>
              </>
            ) : (
              <label className="bg-white/90 px-6 py-3 border border-outline-variant shadow-sm flex flex-col items-center cursor-pointer hover:bg-white transition-colors">
                <span className="material-symbols-outlined text-outline mb-2">add_a_photo</span>
                <span className="font-headline font-bold text-xs uppercase tracking-widest text-black">IMAGEN PRINCIPAL</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleMainImageChange} />
              </label>
            )}
          </div>
          
          <div className="p-6 bg-surface-container-low border border-outline-variant/30">
            <h4 className="font-headline font-bold text-xs uppercase tracking-widest mb-4">REQUISITOS DE ARCHIVO</h4>
            <p className="text-xs text-secondary leading-relaxed">
              Formato: JPG, PNG o WEBP.<br />
              Relación de aspecto sugerida: 1:1.<br />
              Tamaño máximo: 2MB.
            </p>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="col-span-12 lg:col-span-7 space-y-10">
          <div className="space-y-8">
            <div className="relative">
              <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">NOMBRE DEL PRODUCTO</label>
              <input {...register("name", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase" placeholder="EJ. POLO OVERSIZE ALGODÓN" type="text" />
              {errors.name && <span className="text-error text-xs">Requerido</span>}
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">CÓDIGO (CODE)</label>
                <input {...register("code", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase" placeholder="EJ. POL-001" type="text" />
                {errors.code && <span className="text-error text-xs">Requerido</span>}
              </div>
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">CATEGORÍA (SOURCE SHEET)</label>
                <select {...register("source_sheet", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase appearance-none cursor-pointer">
                  <option value="Moda y Textil">Moda y Textil</option>
                  <option value="Novedades e Importaciones">Novedades e Importaciones</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 bottom-3 text-outline pointer-events-none">expand_more</span>
                {errors.source_sheet && <span className="text-error text-xs">Requerido</span>}
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div className="space-y-6 pt-6">
            <div className="flex justify-between items-end border-b border-primary pb-2">
              <h3 className="font-headline font-bold text-lg uppercase tracking-tighter">VARIANTES Y STOCK</h3>
              <button type="button" onClick={() => append({ sku: '', color: '', size: '', purchase_price: 0, selling_price: 0, stock: 0 })} className="text-[10px] font-label font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-surface-container p-2 transition-colors">
                <span className="material-symbols-outlined text-sm">add</span> AÑADIR VARIANTE
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-left">
                    <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant">SKU</th>
                    {isFashion && <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant">COLOR</th>}
                    {isFashion && <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">TALLA</th>}
                    <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">COMPRA (S/)</th>
                    <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">VENTA (S/)</th>
                    <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-center">STOCK</th>
                    <th className="p-4 text-[10px] font-label font-bold uppercase tracking-widest border-b border-outline-variant text-right"></th>
                  </tr>
                </thead>
                <tbody className="text-sm font-headline">
                  {fields.map((field, index) => (
                    <tr key={field.id} className="border-b border-outline-variant/30 hover:bg-surface-container-lowest transition-colors">
                      <td className="p-2"><input {...register(`variants.${index}.sku`, { required: true })} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="SKU" /></td>
                      {isFashion && <td className="p-2"><input {...register(`variants.${index}.color`, { required: isFashion })} className="w-full bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="COLOR" /></td>}
                      {isFashion && <td className="p-2"><input {...register(`variants.${index}.size`, { required: isFashion })} className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm uppercase" placeholder="TALLA" /></td>}
                      <td className="p-2"><input {...register(`variants.${index}.purchase_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                      <td className="p-2"><input {...register(`variants.${index}.selling_price`, { required: true, valueAsNumber: true })} type="number" step="0.01" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm" placeholder="0.00" /></td>
                      <td className="p-2"><input {...register(`variants.${index}.stock`, { required: true, valueAsNumber: true })} type="number" className="w-full text-center bg-transparent border-b border-transparent focus:border-outline p-2 text-sm font-bold" placeholder="0" /></td>
                      <td className="p-2 text-right">
                        {fields.length > 1 && (
                          <button type="button" onClick={() => remove(index)} className="text-error hover:bg-error-container p-2 rounded-full transition-colors">
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-4 pt-10">
            <button type="button" onClick={() => reset()} className="px-8 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors">
              LIMPIAR
            </button>
            <button type="submit" disabled={isCreating} className="px-12 py-4 bg-primary text-on-primary text-[11px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50">
              {isCreating ? 'GUARDANDO...' : 'GUARDAR PRODUCTO'}
              {!isCreating && <span className="material-symbols-outlined text-sm">check</span>}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
