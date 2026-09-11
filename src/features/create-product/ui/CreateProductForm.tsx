import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray, useWatch, Controller } from 'react-hook-form';
import Select from 'react-select';
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  useLazyGetNextProductCodeQuery
} from '../../../entities/catalog/product/api/productApi';
import type { CreateProductPayload } from '../../../entities/catalog/product/model/types';
import { useGetCatalogsQuery } from '../../../entities/catalog/catalogs/api/catalogApi';
import { useGetCategoriesQuery } from '../../../entities/catalog/category/api/categoryApi';
import { useGetAdminBrandsQuery } from '../../../entities/catalog/brand/api/brandApi';
import { VariantsTable } from './components/VariantsTable';
import { GalleryManager } from './components/GalleryManager';

export const CreateProductForm = ({ editProductId }: { editProductId?: string }) => {
  const [step, setStep] = useState<1 | 2>(editProductId ? 2 : 1);
  const [createdProductId, setCreatedProductId] = useState<number | null>(editProductId ? Number(editProductId) : null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const [uploadMainImage, { isLoading: isUploading }] = useUploadProductImageMutation();

  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);

  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { register, control, handleSubmit, formState: { errors }, reset, setValue } = useForm<CreateProductPayload>({
    defaultValues: {
      name: '',
      description: '',
      code: '',
      catalogId: 1,
      categoryId: '' as unknown as number, // Using empty string to force selection, will be casted
      brandId: '' as unknown as number, // Optional
      variants: [{ sku: '', color: '', size: '', purchase_price: 0, selling_price: 0, stock: 0 }]
    }
  });

  const { data: products } = useGetProductsQuery(undefined, { skip: !editProductId });
  
  const productToEdit = products?.find(p => p.id === Number(editProductId));
  const currentPreview = mainImagePreview || productToEdit?.images?.find(img => img.color === null)?.url || productToEdit?.images?.[0]?.url;

  useEffect(() => {
    if (productToEdit) {
      reset({
          name: productToEdit.name,
          description: productToEdit.description || '',
          code: productToEdit.code,
          catalogId: productToEdit.catalogId,
          categoryId: productToEdit.categoryId || ('' as unknown as number),
          brandId: productToEdit.brandId || ('' as unknown as number),
          variants: productToEdit.variants?.length ? productToEdit.variants.map(v => ({
            dbId: v.id,
            sku: v.sku,
            color: v.color || '',
            size: v.size || '',
            purchase_price: v.purchasePrice || 0,
            selling_price: v.sellingPrice || 0,
            stock: v.stock || 0
        })) : [{ sku: '', color: '', size: '', purchase_price: 0, selling_price: 0, stock: 0 }]
      });
    }
  }, [productToEdit, reset]);

  const catalogId = useWatch({
    control,
    name: "catalogId",
  });
  const { data: catalogs } = useGetCatalogsQuery();
  const { data: categories } = useGetCategoriesQuery(
    catalogId ? { catalogId: Number(catalogId) } : undefined
  );
  const { data: brands } = useGetAdminBrandsQuery();
  const [getNextCode] = useLazyGetNextProductCodeQuery();

  const isFashion = Number(catalogId) === 1;

  const categoryId = useWatch({ control, name: 'categoryId' });

  useEffect(() => {
    if (categoryId && !editProductId) {
      getNextCode(Number(categoryId)).unwrap().then((res) => {
        if (res.success && res.data?.code) {
          setValue('code', res.data.code);
        }
      }).catch(err => console.error("Error fetching next code", err));
    }
  }, [categoryId, editProductId, getNextCode, setValue]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  const codeValue = useWatch({ control, name: 'code' });
  const variantsValue = useWatch({ control, name: 'variants' });


  useEffect(() => {
    if (!variantsValue) return;
    variantsValue.forEach((v, index) => {
      // Regla de E-commerce: Los SKUs de variantes que ya existen en la base de datos NUNCA deben cambiar
      // para no romper la integridad referencial (historial de ventas).
      if (v.dbId) return;

      const c = v.color ? `-${v.color.trim().toUpperCase()}` : '';
      const s = v.size ? `-${v.size.trim().toUpperCase()}` : '';
      
      let newSku = `${codeValue || ''}${c}${s}`.replace(/\s+/g, '-').replace(/-+$/, '');
      if (!c && !s) {
        newSku = `${codeValue || ''}-${index + 1}`;
      }
        
      if (v.sku !== newSku) {
        setValue(`variants.${index}.sku`, newSku);
      }
    });
  }, [codeValue, variantsValue, isFashion, setValue]);

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setMainImageFile(file);
      setMainImagePreview(URL.createObjectURL(file));
    }
  };

  const handleUploadImage = async () => {
    if (!mainImageFile || !createdProductId) return;
    setSuccessMsg(null);
    setErrorMsg(null);
    try {
      await uploadMainImage({ id: createdProductId, file: mainImageFile }).unwrap();
      setSuccessMsg('¡Foto subida exitosamente al servidor!');
    } catch {
      setErrorMsg('Hubo un error al subir la foto.');
    }
  };

  const handleDelete = () => {
    if (!createdProductId) return;
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!createdProductId) return;
    try {
      await deleteProduct(createdProductId).unwrap();
      setShowDeleteModal(false);
      handleCreateNew();
      setSuccessMsg('Producto eliminado correctamente.');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch {
      setShowDeleteModal(false);
      setErrorMsg('Hubo un error al eliminar el producto.');
    }
  };

  const handleCreateNew = () => {
    reset();
    setStep(1);
    setCreatedProductId(null);
    setMainImageFile(null);
    setMainImagePreview(null);
    setSuccessMsg(null);
    setErrorMsg(null);
  };

  const onSubmit = async (data: CreateProductPayload) => {
    setSuccessMsg(null);
    setErrorMsg(null);
    try {
      const payload = {
        ...data,
        catalogId: Number(data.catalogId),
        categoryId: Number(data.categoryId),
        brandId: data.brandId ? Number(data.brandId) : undefined,
        variants: data.variants.map(v => {
          const variantData = { ...v } as Record<string, unknown>;
          const dbId = variantData.dbId;
          delete variantData.dbId;
          delete variantData.id;
          
          return {
            ...variantData,
            id: dbId, // Enviar el ID real de la base de datos para que el backend no borre la variante
            color: v.color,
            size: v.size || null,
            purchase_price: Number(v.purchase_price),
            selling_price: Number(v.selling_price),
            stock: Number(v.stock),
          };
        })
      };

      if (step === 1) {
        const response = await createProduct(payload).unwrap();
        const productId = response.data?.productId;
        
        if (!productId) {
          setErrorMsg('No se recibió el ID del producto creado. (Asegúrate de que el backend lo esté retornando).');
        } else {
          setCreatedProductId(productId);
          setStep(2);
          setSuccessMsg('¡Datos guardados exitosamente! Ya puedes subir las fotos (Fase 2).');
        }
      } else if (step === 2 && createdProductId) {
        await updateProduct({ id: createdProductId, data: payload }).unwrap();
        setSuccessMsg('¡Datos actualizados exitosamente!');
        setTimeout(() => setSuccessMsg(null), 3000);
      }

    } catch (err: unknown) {
      const errorData = (err as { data?: { message?: string } })?.data;
      const errorMessage = errorData?.message || JSON.stringify(errorData) || 'Hubo un error desconocido';
      setErrorMsg('Hubo un error con el producto: ' + errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-7xl">
      <div className="mb-8 md:mb-12">
        <h2 className="font-headline text-2xl md:text-4xl font-bold text-primary tracking-tighter uppercase mb-2">
          {editProductId ? 'EDITAR PRODUCTO' : 'AÑADIR NUEVO PRODUCTO'}
        </h2>
        <div className="h-[1px] w-24 bg-primary"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Left Column: Media */}
        <div className={`min-w-0 col-span-1 lg:col-span-5 space-y-6 ${step === 1 ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
          {step === 1 && (
            <div className="bg-primary/10 border border-primary p-4 mb-4 rounded flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">lock</span>
              <p className="text-primary text-[11px] font-bold uppercase tracking-widest leading-relaxed">Primero guarda los datos del producto (Fase 1) para habilitar la subida de fotos.</p>
            </div>
          )}
          <div className="relative aspect-square bg-surface-dim brutal-x flex items-center justify-center border border-outline-variant overflow-hidden">
            {currentPreview ? (
              <>
                <img src={currentPreview} alt="Preview" className="object-cover w-full h-full" />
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
          
          {step === 2 && mainImageFile && (
            <button 
              type="button" 
              onClick={handleUploadImage}
              disabled={isUploading}
              className="w-full py-4 bg-black text-white text-[11px] font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black/80 transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-sm">cloud_upload</span>
              {isUploading ? 'SUBIENDO...' : 'SUBIR ESTA FOTO AL SERVIDOR'}
            </button>
          )}

          <div className="p-6 bg-surface-container-low border border-outline-variant/30">
            <h4 className="font-headline font-bold text-xs uppercase tracking-widest mb-4">REQUISITOS DE ARCHIVO</h4>
            <p className="text-xs text-secondary leading-relaxed">
              Formato: JPG, PNG o WEBP.<br />
              Relación de aspecto sugerida: 1:1.<br />
              Tamaño máximo: 2MB.
            </p>
          </div>

          <GalleryManager
            productId={createdProductId}
            images={productToEdit?.images || []}
            availableColors={Array.from(new Set(variantsValue?.map(v => v.color?.trim()?.toUpperCase()).filter(Boolean) || []))}
          />
        </div>

        {/* Right Column: Details */}
        <div className="min-w-0 col-span-1 lg:col-span-7 space-y-10">
          <div className="space-y-8">
            <div className="relative">
              <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">NOMBRE DEL PRODUCTO</label>
              <input {...register("name", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase" placeholder="EJ. POLO OVERSIZE ALGODÓN" type="text" />
              {errors.name && <span className="text-error text-xs">Requerido</span>}
            </div>
            
            <div className="relative">
              <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">DESCRIPCIÓN DEL PRODUCTO</label>
              <textarea 
                {...register("description")} 
                className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline placeholder:text-outline-variant/60 min-h-[100px] resize-y" 
                placeholder="Redacta una descripción detallada del producto..." 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">CÓDIGO (CODE)</label>
                <input {...register("code", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase" placeholder="EJ. POL-001" type="text" />
                {errors.code && <span className="text-error text-xs">Requerido</span>}
              </div>
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">CATÁLOGO</label>
                <select {...register("catalogId", { required: true })} className="w-full bg-surface-container-lowest border-b border-outline p-3 text-sm font-headline uppercase appearance-none cursor-pointer">
                  {catalogs?.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-2 bottom-3 text-outline pointer-events-none">expand_more</span>
                {errors.catalogId && <span className="text-error text-xs">Requerido</span>}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">CATEGORÍA</label>
                <Controller
                  name="categoryId"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isDisabled={!catalogId}
                      options={categories?.map(c => ({ value: c.id, label: c.name })) || []}
                      value={categories?.map(c => ({ value: c.id, label: c.name })).find(c => c.value === field.value) || null}
                      onChange={(val) => field.onChange(val?.value)}
                      placeholder={catalogId ? "Seleccione una categoría" : "Seleccione catálogo primero"}
                      classNamePrefix="react-select"
                      styles={{
                        control: (base) => ({
                          ...base,
                          border: 'none',
                          borderBottom: '1px solid #737373',
                          borderRadius: 0,
                          backgroundColor: 'transparent',
                          minHeight: '44px',
                          boxShadow: 'none',
                          '&:hover': { borderBottom: '1px solid #737373' }
                        }),
                        valueContainer: (base) => ({ ...base, padding: '0 12px' }),
                        input: (base) => ({ ...base, margin: 0, padding: 0 }),
                        placeholder: (base) => ({ ...base, fontSize: '0.875rem', textTransform: 'uppercase', color: '#737373' }),
                        singleValue: (base) => ({ ...base, fontSize: '0.875rem', textTransform: 'uppercase' }),
                      }}
                    />
                  )}
                />
                {errors.categoryId && <span className="text-error text-xs">Requerido</span>}
              </div>
              <div className="relative">
                <label className="block text-[10px] font-label font-bold text-secondary uppercase tracking-widest mb-1">MARCA</label>
                <Controller
                  name="brandId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isClearable
                      options={brands?.map(b => ({ value: b.id, label: b.name })) || []}
                      value={brands?.map(b => ({ value: b.id, label: b.name })).find(b => b.value === field.value) || null}
                      onChange={(val) => field.onChange(val ? val.value : '')}
                      placeholder="NINGUNA"
                      classNamePrefix="react-select"
                      styles={{
                        control: (base) => ({
                          ...base,
                          border: 'none',
                          borderBottom: '1px solid #737373',
                          borderRadius: 0,
                          backgroundColor: 'transparent',
                          minHeight: '44px',
                          boxShadow: 'none',
                          '&:hover': { borderBottom: '1px solid #737373' }
                        }),
                        valueContainer: (base) => ({ ...base, padding: '0 12px' }),
                        input: (base) => ({ ...base, margin: 0, padding: 0 }),
                        placeholder: (base) => ({ ...base, fontSize: '0.875rem', textTransform: 'uppercase', color: '#737373' }),
                        singleValue: (base) => ({ ...base, fontSize: '0.875rem', textTransform: 'uppercase' }),
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* Variants Section Extracted */}
          <VariantsTable
            isFashion={isFashion}
            fields={fields}
            append={append}
            remove={remove}
            register={register}
          />

          {/* Feedback Messages */}
          {successMsg && (
            <div className="bg-primary/10 border border-primary text-primary px-4 py-3 rounded text-sm font-bold mt-8">
              {successMsg}
            </div>
          )}
          {errorMsg && (
            <div className="bg-error/10 border border-error text-error px-4 py-3 rounded text-sm font-bold mt-8">
              {errorMsg}
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex justify-between items-center pt-10 border-t border-outline-variant/30">
            <div>
              {step === 2 && (
                <button 
                  type="button" 
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="px-6 py-4 bg-error text-white text-[11px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-error/90 transition-all disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-sm">delete_forever</span>
                  {isDeleting ? 'ELIMINANDO...' : 'CANCELAR Y ELIMINAR PRODUCTO'}
                </button>
              )}
            </div>
            
            <div className="flex gap-4">
              {step === 1 ? (
                <button type="button" onClick={() => reset()} className="px-8 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors">
                  LIMPIAR
                </button>
              ) : (
                <button type="button" onClick={handleCreateNew} className="px-8 py-4 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined text-sm">add</span>
                  CREAR OTRO PRODUCTO
                </button>
              )}

              <button type="submit" disabled={isCreating || isUpdating} className="px-12 py-4 bg-primary text-on-primary text-[11px] font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50">
                {step === 1 
                  ? (isCreating ? 'GUARDANDO DATOS...' : 'PASO 1: GUARDAR DATOS') 
                  : (isUpdating ? 'ACTUALIZANDO DATOS...' : 'ACTUALIZAR DATOS')
                }
                {!(isCreating || isUpdating) && <span className="material-symbols-outlined text-sm">check</span>}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-error">
            <h3 className="text-xl font-headline font-bold text-[#160000] mb-4 uppercase tracking-tighter">¿ELIMINAR PRODUCTO?</h3>
            <p className="text-sm text-secondary mb-8 leading-relaxed">
              ¿Estás seguro de que deseas cancelar y eliminar permanentemente este producto y todos sus datos asociados? Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-4 justify-end">
              <button 
                type="button" 
                onClick={() => setShowDeleteModal(false)}
                className="px-6 py-3 border border-outline text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-surface-container transition-colors"
              >
                CANCELAR
              </button>
              <button 
                type="button" 
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-6 py-3 bg-error text-white text-[11px] font-headline font-bold uppercase tracking-widest hover:bg-error/90 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">delete_forever</span>
                {isDeleting ? 'ELIMINANDO...' : 'SÍ, ELIMINAR'}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};
