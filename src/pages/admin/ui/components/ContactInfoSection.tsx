export const ContactInfoSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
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
