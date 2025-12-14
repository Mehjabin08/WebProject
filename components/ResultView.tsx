import React from 'react';
import { Download, RefreshCw, ChevronLeft, ExternalLink } from 'lucide-react';

interface ResultViewProps {
  resultImage: string;
  onReset: () => void;
  onDownload: () => void;
  onOpenExternal?: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ resultImage, onReset, onDownload, onOpenExternal }) => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-8 flex flex-col items-center animate-fade-in pb-12">
      
      {/* Top Controls */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <button 
            onClick={onReset}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-slate-800 self-start sm:self-auto"
        >
            <ChevronLeft className="w-4 h-4" />
            <span>Start Over</span>
        </button>
        
        <div className="flex gap-3 w-full sm:w-auto justify-end">
            <button 
                onClick={onReset}
                className="hidden sm:flex items-center gap-2 bg-slate-800 text-white px-4 py-2.5 rounded-xl hover:bg-slate-700 transition-colors border border-slate-700 font-medium text-sm"
            >
                <RefreshCw className="w-4 h-4" />
                <span>Try Another</span>
            </button>
            
            {onOpenExternal && (
                <button 
                    onClick={onOpenExternal}
                    className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2.5 rounded-xl hover:bg-slate-700 transition-colors border border-slate-700 font-medium text-sm"
                    title="Open in new tab"
                >
                    <ExternalLink className="w-4 h-4" />
                    <span className="sr-only sm:not-sr-only">Open</span>
                </button>
            )}

            <button 
                onClick={onDownload}
                className="flex-1 sm:flex-none justify-center flex items-center gap-2 bg-white text-slate-900 px-5 py-2.5 rounded-xl hover:bg-slate-200 transition-colors font-bold shadow-lg shadow-white/10"
            >
                <Download className="w-4 h-4" />
                <span>Download HD</span>
            </button>
        </div>
      </div>

      {/* Main Image Result */}
      <div className="w-full relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative w-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-black">
            <img 
                src={resultImage} 
                alt="Expanded Result" 
                className="w-full h-auto object-cover" 
            />
        </div>
      </div>

      {/* Bottom Description & Large Action Button */}
      <div className="mt-10 text-center max-w-2xl flex flex-col items-center">
        <h3 className="text-2xl font-bold text-white mb-2">Expansion Complete!</h3>
        <p className="text-slate-400 mb-8">
            The image has been successfully expanded to a 16:9 aspect ratio. The AI has filled in the missing details based on the context of your original photo.
        </p>

        <button 
            onClick={onDownload}
            className="group relative inline-flex items-center justify-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl shadow-white/10 hover:shadow-white/20 hover:-translate-y-1"
        >
            <div className="p-1 bg-slate-200 rounded-full group-hover:bg-slate-300 transition-colors">
                <Download className="w-6 h-6" />
            </div>
            <span>Save Image to Device</span>
        </button>
      </div>

    </div>
  );
};