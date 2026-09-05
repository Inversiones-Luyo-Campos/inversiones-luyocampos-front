import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { AdminAlertModal } from '../../../features/admin/ui/components/AdminAlertModal';
import { useGetSettingsQuery, useUpdateSettingsMutation } from '../../../entities/admin/settings/api/settingsApi';

import { ContactInfoSection } from './components/ContactInfoSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { LegalTextsSection } from './components/LegalTextsSection';
import { GeneralSettingsSection } from './components/GeneralSettingsSection';

export const AdminSettingsPage: React.FC = () => {
  const { data: settings = {}, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isUpdating }] = useUpdateSettingsMutation();
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [hasSyncedSettings, setHasSyncedSettings] = useState(false);
  
  // Modal State
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    type: 'success' | 'error';
    title: string;
    message: string;
  }>({ isOpen: false, type: 'success', title: '', message: '' });

  if (settings && Object.keys(settings).length > 0 && !hasSyncedSettings) {
    const flatSettings: Record<string, string> = {};
    Object.entries(settings).forEach(([key, item]) => {
      flatSettings[key] = item.value;
    });
    setFormData(flatSettings);
    setHasSyncedSettings(true);
  }

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      await updateSettings(formData).unwrap();
      
      setModalConfig({
        isOpen: true,
        type: 'success',
        title: '¡Guardado Exitoso!',
        message: 'Todas las configuraciones se han actualizado correctamente en el sistema.'
      });
    } catch {
      // Intentionally ignoring console.error per PR review
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Error al Guardar',
        message: 'Ocurrió un problema al intentar guardar los cambios. Inténtalo de nuevo o contacta al administrador del sistema.'
      });
    }
  };

  if (isLoading) return <div className="p-8">Cargando...</div>;

  return (
    <AdminLayout>
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors font-headline text-sm font-bold tracking-widest uppercase mb-6">
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Volver al Panel
          </Link>
          <h1 className="text-3xl font-headline font-bold text-primary mb-2">Configuración de Tienda</h1>
          <p className="text-secondary">Administra los textos, enlaces y políticas públicas de la plataforma.</p>
        </div>

        <GeneralSettingsSection formData={formData} handleChange={handleChange} />
        <ContactInfoSection formData={formData} handleChange={handleChange} />
        <SocialMediaSection formData={formData} handleChange={handleChange} />
        <LegalTextsSection formData={formData} handleChange={handleChange} />

        <div className="flex justify-end mb-12">
          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isUpdating ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
          </button>
        </div>
        
        <AdminAlertModal 
          isOpen={modalConfig.isOpen}
          type={modalConfig.type}
          title={modalConfig.title}
          message={modalConfig.message}
          onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
        />
      </div>
    </AdminLayout>
  );
};
