export const LegalTextsSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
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
