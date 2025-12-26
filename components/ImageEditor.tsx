
import React, { useState, useRef } from 'react';
import { fileToBase64 } from '../utils/helpers';

interface ImageEditorProps {
  onSubmit: (prompt: string, sourceBase64?: string) => void;
  isLoading: boolean;
  currentImage?: string;
}

export const ImageEditor: React.FC<ImageEditorProps> = ({ onSubmit, isLoading, currentImage }) => {
  const [prompt, setPrompt] = useState('');
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    // If we have a current result, we edit it. Otherwise, use uploaded or start fresh.
    const base = uploadedBase64 || null;
    onSubmit(prompt, base || undefined);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setUploadedBase64(base64);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/2 aspect-square glass-effect rounded-3xl border border-zinc-800 overflow-hidden flex flex-col items-center justify-center relative group shadow-2xl">
          {uploadedBase64 ? (
            <>
              <img src={`data:image/png;base64,${uploadedBase64}`} className="w-full h-full object-cover" alt="Source" />
              <button 
                onClick={() => setUploadedBase64(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-red-500/80 p-3 rounded-full text-white backdrop-blur-md transition-all"
              >
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center gap-4 cursor-pointer hover:scale-105 transition-transform duration-500 p-12 text-center"
            >
              <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mb-2">
                <i className="fa-solid fa-cloud-arrow-up text-3xl text-zinc-500"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Upload Reference</h3>
                <p className="text-zinc-500 text-sm">Or just type a prompt to start from scratch</p>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          )}
        </div>

        <div className="w-full md:w-1/2 space-y-6">
          <div className="p-1 px-3 bg-zinc-900 border border-zinc-800 rounded-full inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">
            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
            Stage 1: Image Synthesis
          </div>
          
          <h2 className="text-4xl font-black leading-tight italic">
            Describe Your <span className="text-gradient">Vision.</span>
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={uploadedBase64 ? "Describe the changes (e.g., 'Add a retro filter', 'Make it look like cyberpunk city')..." : "Enter a descriptive prompt..."}
                className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-6 min-h-[160px] text-lg focus:outline-none focus:border-yellow-500/50 transition-all resize-none placeholder:text-zinc-600 shadow-inner"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPrompt("A futuristic cityscape at twilight with flying vehicles")}
                  className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 p-2 px-3 rounded-lg text-xs font-bold transition-all"
                >
                  Example
                </button>
              </div>
            </div>

            <button
              disabled={isLoading || !prompt.trim()}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 shadow-xl ${
                isLoading || !prompt.trim() 
                  ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-yellow-500 active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i>
                  Synthesizing...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-bolt"></i>
                  Generate {uploadedBase64 ? 'Edit' : 'Masterpiece'}
                </>
              )}
            </button>
          </form>

          <div className="flex flex-wrap gap-2 pt-4">
            {['Retro Film', 'Cyberpunk', 'Cinematic', 'Oil Painting', 'Black & White', 'Unreal Engine 5'].map(style => (
              <button 
                key={style}
                onClick={() => setPrompt(p => p + (p ? ', ' : '') + style)}
                className="bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-600 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all uppercase"
              >
                + {style}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
