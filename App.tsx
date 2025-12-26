
import React, { useState, useEffect, useCallback } from 'react';
import { GenerationState } from './types';
import { ApiKeyManager } from './components/ApiKeyManager';
import { ImageEditor } from './components/ImageEditor';
import { VideoAnimator } from './components/VideoAnimator';
import { ResultView } from './components/ResultView';
import { LoadingOverlay } from './components/LoadingOverlay';
import { GeminiService } from './services/geminiService';
import { urlToBase64 } from './utils/helpers';

const App: React.FC = () => {
  const [authorized, setAuthorized] = useState(false);
  const [state, setState] = useState<GenerationState>({
    step: 'image',
    loading: false,
    statusMessage: ''
  });

  const gemini = GeminiService.getInstance();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (window.aistudio?.hasSelectedApiKey) {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          if (hasKey) setAuthorized(true);
        }
      } catch (e) {
        console.error("Auth check failed", e);
      }
    };
    checkAuth();
  }, []);

  const handleImageSubmit = async (prompt: string, sourceBase64?: string) => {
    setState(prev => ({ ...prev, loading: true, statusMessage: 'Synthesizing image details...' }));
    try {
      const generatedImage = await gemini.generateImage(prompt, sourceBase64);
      setState(prev => ({
        ...prev,
        step: 'video',
        generatedImage,
        loading: false,
        error: undefined
      }));
    } catch (error: any) {
      console.error(error);
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: error.message || "Failed to generate image" 
      }));
    }
  };

  const handleEditImage = async (prompt: string) => {
    if (!state.generatedImage) return;
    setState(prev => ({ ...prev, loading: true, statusMessage: 'Synthesizing image edits...' }));
    try {
      const base64 = await urlToBase64(state.generatedImage);
      const updatedImage = await gemini.generateImage(prompt, base64);
      setState(prev => ({
        ...prev,
        generatedImage: updatedImage,
        loading: false,
        error: undefined
      }));
    } catch (error: any) {
      console.error(error);
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: error.message || "Failed to edit image" 
      }));
    }
  };

  const handleVideoSubmit = async (prompt: string) => {
    if (!state.generatedImage) return;

    setState(prev => ({ ...prev, loading: true, statusMessage: 'Preparing your video session...' }));
    
    try {
      const base64 = await urlToBase64(state.generatedImage);
      const videoUrl = await gemini.generateVideo(prompt, base64, (msg) => {
        setState(prev => ({ ...prev, statusMessage: msg }));
      });

      setState(prev => ({
        ...prev,
        step: 'result',
        videoUrl,
        loading: false,
        error: undefined
      }));
    } catch (error: any) {
      console.error(error);
      if (error.message === 'KEY_RESET_REQUIRED') {
        setAuthorized(false);
        setState(prev => ({ 
          ...prev, 
          loading: false, 
          error: "Selected API key invalid or lacks permissions. Please select a valid key from a paid project." 
        }));
      } else {
        setState(prev => ({ 
          ...prev, 
          loading: false, 
          error: error.message || "Failed to generate video" 
        }));
      }
    }
  };

  const handleReset = useCallback(() => {
    setState({
      step: 'image',
      loading: false,
      statusMessage: ''
    });
  }, []);

  return (
    <div className="min-h-screen pb-20 px-4 pt-10 md:pt-20 bg-[#09090b]">
      <header className="max-w-6xl mx-auto mb-12 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-yellow-500 rounded-2xl rotate-12 shadow-xl">
             <i className="fa-solid fa-bolt text-2xl text-black"></i>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic">
            Nano Banana <span className="text-yellow-500 underline decoration-4 decoration-white/20">v2</span>
          </h1>
        </div>
        <p className="text-zinc-500 text-center max-w-lg font-medium leading-relaxed">
          The ultimate AI creative toolkit. Create professional images, <span className="text-white">edit them with natural language</span>, and turn them into cinematic videos.
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        {!authorized ? (
          <ApiKeyManager onAuthorized={() => setAuthorized(true)} />
        ) : (
          <>
            {state.error && (
              <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                <i className="fa-solid fa-circle-exclamation"></i>
                <p className="text-sm font-medium">{state.error}</p>
                <button onClick={() => setState(p => ({...p, error: undefined}))} className="ml-auto opacity-50 hover:opacity-100">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
            )}

            {state.step === 'image' && (
              <ImageEditor onSubmit={handleImageSubmit} isLoading={state.loading} />
            )}

            {state.step === 'video' && state.generatedImage && (
              <VideoAnimator 
                image={state.generatedImage} 
                onAnimate={handleVideoSubmit} 
                onEditImage={handleEditImage}
                onReset={handleReset}
                isLoading={state.loading}
              />
            )}

            {state.step === 'result' && state.videoUrl && (
              <ResultView videoUrl={state.videoUrl} onReset={handleReset} />
            )}
          </>
        )}
      </main>

      {state.loading && state.statusMessage && (
        <LoadingOverlay message={state.statusMessage} />
      )}

      {/* Persistent Call-to-Action / Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent pointer-events-none z-50">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="flex justify-between items-center glass-effect px-6 py-4 rounded-full border border-zinc-800 shadow-2xl">
            <div className="flex gap-4 items-center">
              <span className={`w-3 h-3 rounded-full transition-all duration-500 ${state.step === 'image' ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)] scale-150' : 'bg-zinc-700'}`}></span>
              <span className={`w-3 h-3 rounded-full transition-all duration-500 ${state.step === 'video' ? 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] scale-150' : 'bg-zinc-700'}`}></span>
              <span className={`w-3 h-3 rounded-full transition-all duration-500 ${state.step === 'result' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] scale-150' : 'bg-zinc-700'}`}></span>
            </div>
            <div className="text-[10px] font-black text-zinc-500 tracking-[0.2em] uppercase hidden sm:block">
              {state.step} Stage Pipeline
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-zinc-400 bg-zinc-800 px-3 py-1 rounded-full border border-zinc-700 uppercase tracking-tighter">
                Gemini 2.5 & Veo 3.1
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
