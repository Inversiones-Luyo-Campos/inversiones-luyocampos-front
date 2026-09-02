import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export const LegalTextsSection = ({ formData, handleChange }: { formData: Record<string, string>, handleChange: (k: string, v: string) => void }) => {
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{'list': 'ordered'}, {'list': 'bullet'}],
      ['link'],
      ['clean']
    ],
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-outline-variant/30 shadow-sm rounded-xl p-6 mb-6">
      <h2 className="text-xl font-bold font-headline mb-4">Políticas y Textos Legales (HTML)</h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-primary mb-2">Términos y Condiciones</label>
          <div className="bg-white text-black">
            <ReactQuill 
              theme="snow"
              value={formData['POLICY_TERMS'] || ''}
              onChange={(content) => handleChange('POLICY_TERMS', content)}
              modules={modules}
              className="h-64 mb-12"
            />
          </div>
        </div>
        <div className="pt-8">
          <label className="block text-sm font-bold text-primary mb-2">Políticas de Privacidad</label>
          <div className="bg-white text-black">
            <ReactQuill 
              theme="snow"
              value={formData['POLICY_PRIVACY'] || ''}
              onChange={(content) => handleChange('POLICY_PRIVACY', content)}
              modules={modules}
              className="h-64 mb-12"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
