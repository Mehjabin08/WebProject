import React, { useCallback } from 'react';
import { UploadCloud, Image as ImageIcon, Sparkles } from 'lucide-react';

interface UploadAreaProps {
  onImageSelected: (file: File) => void;
  onSampleClick?: () => void;
}

export const UploadArea: React.FC<UploadAreaProps> = ({ onImageSelected, onSampleClick }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      onImageSelected(file);
    }
  }, [onImageSelected]);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 animate-fade-in-up">
      <div className="relative group cursor-pointer">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
        <div className="relative w-full h-80 bg-slate-900 rounded-2xl border-2 border-dashed border-slate-700 hover:border-slate-500 transition-all duration-300 flex flex-col items-center justify-center p-8 overflow-hidden">
          
          <input 
            type="file" 
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={handleFileChange}
          />

          <div className="flex flex-col items-center text-center space-y-4 pointer-events-none">
            <div className="p-4 bg-slate-800 rounded-full group-hover:scale-110 transition-transform duration-300">
              <UploadCloud className="w-10 h-10 text-pink-500" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Upload your photo</h3>
              <p className="text-slate-400 max-w-xs mx-auto">
                Click or drag and drop to start. We'll expand it to a cinematic 16:9 ratio.
              </p>
            </div>
            <div className="flex gap-2 mt-4 text-xs text-slate-500 uppercase tracking-wider font-semibold">
              <span className="bg-slate-800 px-2 py-1 rounded">JPG</span>
              <span className="bg-slate-800 px-2 py-1 rounded">PNG</span>
              <span className="bg-slate-800 px-2 py-1 rounded">WEBP</span>
            </div>
          </div>

          {/* Decorative background icons */}
          <ImageIcon className="absolute top-10 left-10 w-24 h-24 text-slate-800/50 -rotate-12 pointer-events-none" />
          <ImageIcon className="absolute bottom-10 right-10 w-32 h-32 text-slate-800/50 rotate-12 pointer-events-none" />
        </div>
      </div>

      {onSampleClick && (
        <div className="mt-6 flex justify-center">
          <button 
            onClick={onSampleClick}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-slate-800/50 border border-transparent hover:border-slate-700"
          >
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span>No image? Try a sample portrait</span>
          </button>
        </div>
      )}
    </div>
  );
};