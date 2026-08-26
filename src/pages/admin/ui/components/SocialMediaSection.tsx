export const SocialMediaSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => (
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
