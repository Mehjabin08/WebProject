import React, { useState } from 'react';
import { ArrowRight, Wand2, Sparkles, X } from 'lucide-react';

interface EditorProps {
  imageSrc: string;
  onGenerate: (prompt: string) => void;
  onCancel: () => void;
  isGenerating: boolean;
}

const DEFAULT_PROMPT = "Expand this vertical portrait into a cinematic 16:9 aspect ratio. Keep the subject centered. Seamlessly extend the background on both sides to match the existing foliage, trees, and lighting conditions.";

export const Editor: React.FC<EditorProps> = ({ imageSrc, onGenerate, onCancel, isGenerating }) => {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGenerating) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 flex flex-col lg:flex-row gap-8 animate-fade-in">
      
      {/* Left: Image Preview */}
      <div className="flex-1 flex flex-col gap-4">
         <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-200">Original Image</h2>
            <button 
                onClick={onCancel}
                disabled={isGenerating}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors disabled:opacity-50"
            >
                <X className="w-3 h-3" /> Clear
            </button>
         </div>
        <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-black/50 aspect-video flex items-center justify-center shadow-2xl">
            {/* We display the original image "centered" to simulate what the AI might see, 
                though visually we just want to show the source clearly. 
                Using object-contain ensures we see the whole thing. */}
            <img 
                src={imageSrc} 
                alt="Source" 
                className="max-h-full max-w-full object-contain shadow-lg" 
            />
            
            {/* Overlay Grid lines to suggest 16:9 expansion context */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="w-full h-full border-2 border-dashed border-white/50 relative">
                     <div className="absolute top-0 bottom-0 left-1/4 w-px bg-white/30 border-r border-dashed"></div>
                     <div className="absolute top-0 bottom-0 right-1/4 w-px bg-white/30 border-r border-dashed"></div>
                </div>
            </div>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="lg:w-96 flex flex-col gap-6">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 h-full flex flex-col">
            <div className="mb-6">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
                    <Wand2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Magic Expansion</h3>
                <p className="text-sm text-slate-400 mt-2">
                    Gemini will analyze your photo and hallucinate realistic surroundings to fill a 16:9 cinematic frame.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Instructions for AI
                    </label>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isGenerating}
                        className="w-full h-40 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-300 text-sm focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none resize-none transition-all placeholder:text-slate-600"
                        placeholder="Describe how the background should look..."
                    />
                </div>

                <button 
                    type="submit"
                    disabled={isGenerating}
                    className={`w-full mt-6 py-4 px-6 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
                        isGenerating 
                        ? 'bg-slate-700 cursor-wait opacity-80' 
                        : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:shadow-lg hover:shadow-pink-600/25 hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                >
                    {isGenerating ? (
                        <>
                            <Sparkles className="w-5 h-5 animate-spin" />
                            <span>Expanding...</span>
                        </>
                    ) : (
                        <>
                            <span>Generate 16:9</span>
                            <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};