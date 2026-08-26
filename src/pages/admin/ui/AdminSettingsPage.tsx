import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../../shared/ui/AdminLayout';
import { AdminAlertModal } from '../../../features/admin/ui/components/AdminAlertModal';
import { useGetSettingsQuery, useUpdateSettingsMutation } from '../../../entities/admin/settings/api/settingsApi';

// Subcomponentes extraídos para mayor claridad
const ContactInfoSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
  <div className="bg-white dark:bg-zinc-900 border border-outline-variant/30 shadow-sm rounded-xl p-6 mb-6">
    <h2 className="text-xl font-bold font-headline mb-4">Información de Contacto</h2>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-bold text-primary mb-1">WhatsApp</label>
        <input 
          type="text" 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent"
          value={formData['CONTACT_WHATSAPP'] || ''}
          onChange={(e) => handleChange('CONTACT_WHATSAPP', e.target.value)}
          placeholder="+51 999 999 999"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-bold font-headline mb-2 uppercase tracking-widest text-secondary">
          Correo Electrónico
        </label>
        <input
          type="email"
          value={formData.CONTACT_EMAIL || ''}
          onChange={(e) => handleChange('CONTACT_EMAIL', e.target.value)}
          className="w-full px-4 py-3 border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded transition-all"
          placeholder="soporte@luyocampos.com"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-bold font-headline mb-2 uppercase tracking-widest text-secondary">
          Dirección Física
        </label>
        <input
          type="text"
          value={formData.CONTACT_ADDRESS || ''}
          onChange={(e) => handleChange('CONTACT_ADDRESS', e.target.value)}
          className="w-full px-4 py-3 border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded transition-all"
          placeholder="Av. España 1642, Trujillo"
        />
      </div>

      <div>
        <label className="block text-sm font-bold font-headline mb-2 uppercase tracking-widest text-secondary">
          URL del Mapa (Google Maps embed src)
        </label>
        <input
          type="text"
          value={formData.CONTACT_MAP_URL || ''}
          onChange={(e) => handleChange('CONTACT_MAP_URL', e.target.value)}
          className="w-full px-4 py-3 border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary rounded transition-all"
          placeholder="https://www.google.com/maps/embed?pb=..."
        />
      </div>
    </div>
  </div>
);

const SocialMediaSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
  <div className="bg-white dark:bg-zinc-900 border border-outline-variant/30 shadow-sm rounded-xl p-6 mb-6">
    <h2 className="text-xl font-bold font-headline mb-4">Redes Sociales</h2>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-bold text-primary mb-1">Facebook URL</label>
        <input 
          type="text" 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent"
          value={formData['SOCIAL_FACEBOOK'] || ''}
          onChange={(e) => handleChange('SOCIAL_FACEBOOK', e.target.value)}
          placeholder="https://facebook.com/..."
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-primary mb-1">TikTok URL</label>
        <input 
          type="text" 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent"
          value={formData['SOCIAL_TIKTOK'] || ''}
          onChange={(e) => handleChange('SOCIAL_TIKTOK', e.target.value)}
          placeholder="https://tiktok.com/@..."
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-primary mb-1">Instagram URL</label>
        <input 
          type="text" 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent"
          value={formData['SOCIAL_INSTAGRAM'] || ''}
          onChange={(e) => handleChange('SOCIAL_INSTAGRAM', e.target.value)}
          placeholder="https://instagram.com/..."
        />
      </div>
    </div>
  </div>
);

const LegalTextsSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
  <div className="bg-white dark:bg-zinc-900 border border-outline-variant/30 shadow-sm rounded-xl p-6 mb-6">
    <h2 className="text-xl font-bold font-headline mb-4">Políticas y Textos Legales (HTML)</h2>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-bold text-primary mb-1">Términos y Condiciones</label>
        <textarea 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent min-h-[150px]"
          value={formData['POLICY_TERMS'] || ''}
          onChange={(e) => handleChange('POLICY_TERMS', e.target.value)}
          placeholder="<p>Texto legal...</p>"
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-primary mb-1">Políticas de Privacidad</label>
        <textarea 
          className="w-full px-4 py-2 border border-outline-variant/50 rounded focus:ring-1 focus:ring-primary focus:border-primary bg-transparent min-h-[150px]"
          value={formData['POLICY_PRIVACY'] || ''}
          onChange={(e) => handleChange('POLICY_PRIVACY', e.target.value)}
          placeholder="<p>Texto legal...</p>"
        />
      </div>
    </div>
  </div>
);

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
    setFormData(settings);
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
