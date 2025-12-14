import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UploadArea } from './components/UploadArea';
import { Editor } from './components/Editor';
import { ResultView } from './components/ResultView';
import { AppStatus } from './types';
import { expandImageWithGemini } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Convert File to Base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageSelected = useCallback((file: File) => {
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setStatus(AppStatus.PREVIEW);
    setError(null);
  }, []);

  const handleLoadSample = async () => {
    try {
      // Fetch a sample portrait with nature background
      const response = await fetch('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop');
      if (!response.ok) throw new Error("Failed to fetch sample image");
      
      const blob = await response.blob();
      const file = new File([blob], "sample_portrait.jpg", { type: "image/jpeg" });
      handleImageSelected(file);
    } catch (err) {
      console.error(err);
      setError("Could not load the sample image. Please try uploading your own.");
    }
  };

  const handleGenerate = async (prompt: string) => {
    if (!selectedFile || !previewUrl) return;

    setStatus(AppStatus.GENERATING);
    setError(null);

    try {
      const base64Img = await fileToBase64(selectedFile);
      const resultBase64 = await expandImageWithGemini(base64Img, selectedFile.type, prompt);
      
      setGeneratedImage(resultBase64);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during generation.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImage(null);
    setError(null);
  };

  // Helper to convert Base64 string to Blob for robust handling
  const base64ToBlob = (base64: string, mimeType: string = 'image/png') => {
    const byteString = atob(base64.split(',')[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], { type: mimeType });
  };

  const handleDownload = () => {
    if (generatedImage) {
      try {
        const blob = base64ToBlob(generatedImage);
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `gemini-expanded-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (e) {
        console.error("Blob download failed, falling back to base64 href", e);
        // Fallback for older browsers or simple cases
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = 'gemini-expanded-16-9.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  };

  const handleOpenInTab = () => {
    if (generatedImage) {
      try {
        const blob = base64ToBlob(generatedImage);
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
      } catch (e) {
        // Fallback
        const win = window.open();
        if (win) {
            win.document.write('<img src="' + generatedImage + '"/>');
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-50 font-sans selection:bg-pink-500/30">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center">
        
        {/* Error Banner */}
        {error && (
            <div className="w-full max-w-2xl bg-red-900/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                    <h4 className="font-semibold">Error</h4>
                    <p className="text-sm opacity-90">{error}</p>
                    <button 
                        onClick={() => setStatus(AppStatus.PREVIEW)} 
                        className="text-xs underline mt-2 hover:text-white"
                    >
                        Try again
                    </button>
                </div>
            </div>
        )}

        {status === AppStatus.IDLE && (
          <UploadArea 
            onImageSelected={handleImageSelected} 
            onSampleClick={handleLoadSample}
          />
        )}

        {(status === AppStatus.PREVIEW || status === AppStatus.GENERATING || status === AppStatus.ERROR) && previewUrl && (
          <Editor 
            imageSrc={previewUrl} 
            onGenerate={handleGenerate} 
            onCancel={handleReset}
            isGenerating={status === AppStatus.GENERATING}
          />
        )}

        {status === AppStatus.SUCCESS && generatedImage && (
          <ResultView 
            resultImage={generatedImage} 
            onReset={handleReset}
            onDownload={handleDownload}
            onOpenExternal={handleOpenInTab}
          />
        )}

      </main>

      <footer className="w-full py-6 text-center text-slate-500 text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Gemini Image Expander. Built with React, Tailwind, and Google GenAI.</p>
      </footer>
    </div>
  );
}