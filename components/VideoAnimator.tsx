
import React, { useState } from 'react';

interface VideoAnimatorProps {
  image: string;
  onAnimate: (prompt: string) => void;
  onReset: () => void;
  isLoading: boolean;
  onEditImage: (prompt: string) => void;
}

export const VideoAnimator: React.FC<VideoAnimatorProps> = ({ image, onAnimate, onReset, isLoading, onEditImage }) => {
  const [videoPrompt, setVideoPrompt] = useState('Gentle cinematic movement with slight panning and realistic light refractions');
  const [isEditing, setIsEditing] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');

  const handleAnimate = () => {
    if (!videoPrompt.trim()) return;
    onAnimate(videoPrompt);
  };

  const handleEditSubmit = () => {
    if (!editPrompt.trim()) return;
    onEditImage(editPrompt);
    setIsEditing(false);
    setEditPrompt('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 to-purple-500/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative aspect-square rounded-[2rem] overflow-hidden border-4 border-zinc-800/50 shadow-2xl">
            <img src={image} className="w-full h-full object-cover" alt="Source" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
              <button 
                onClick={onReset}
                className="bg-black/40 hover:bg-white hover:text-black p-4 rounded-2xl backdrop-blur-xl transition-all font-bold text-xs uppercase tracking-widest border border-white/10"
              >
                <i className="fa-solid fa-arrow-left mr-2"></i> Start Over
              </button>
              
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="bg-yellow-500 hover:bg-yellow-400 text-black p-4 px-6 rounded-2xl transition-all font-black text-xs uppercase tracking-widest shadow-xl"
              >
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i> Edit Image
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {isEditing ? (
            <div className="glass-effect p-8 rounded-[2rem] border border-yellow-500/30 shadow-2xl animate-in fade-in slide-in-from-right-4 duration-500">
               <div className="p-1 px-3 bg-yellow-500/10 border border-yellow-500/20 rounded-full inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-yellow-500 mb-6">
                <i className="fa-solid fa-wand-sparkles"></i>
                Advanced Editing Mode
              </div>
              <h3 className="text-3xl font-black italic mb-4">Refine Your <span className="text-yellow-500">Creation.</span></h3>
              <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                Tell Gemini what to change. Add elements, remove objects, or apply complex artistic filters using Gemini 2.5 Flash Image.
              </p>
              <textarea
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="e.g., 'Make the sky purple and add a neon sign that says NANO'..."
                className="w-full bg-black border-2 border-zinc-800 rounded-2xl p-6 min-h-[140px] text-lg focus:outline-none focus:border-yellow-500 transition-all resize-none mb-6 shadow-inner"
              />
              <div className="flex gap-4">
                <button 
                  onClick={handleEditSubmit}
                  disabled={isLoading || !editPrompt.trim()}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-black py-4 rounded-xl font-black uppercase tracking-tighter text-sm transition-all shadow-lg active:scale-95 disabled:opacity-50"
                >
                  Apply Changes
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-bold uppercase text-[10px] transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="p-1 px-3 bg-purple-500/10 border border-purple-500/20 rounded-full inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-purple-500">
                <span className="w-2 h-2 bg-purple-500 rounded-full animate-ping"></span>
                Stage 2: Motion Synthesis
              </div>
              
              <h2 className="text-5xl font-black italic leading-[1.1]">
                Animate your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Reality.</span>
              </h2>
              
              <p className="text-zinc-400 text-lg leading-relaxed">
                Using Google's <span className="text-white font-bold">Veo 3.1</span>, we'll transform your static frame into a cinematic 720p video sequence.
              </p>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 ml-1">Motion Guidance</label>
                <textarea
                  value={videoPrompt}
                  onChange={(e) => setVideoPrompt(e.target.value)}
                  className="w-full bg-zinc-900/50 border-2 border-zinc-800 rounded-2xl p-6 min-h-[120px] text-lg focus:outline-none focus:border-purple-500/50 transition-all resize-none shadow-inner"
                />
              </div>

              <button
                onClick={handleAnimate}
                disabled={isLoading || !videoPrompt.trim()}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.15em] text-sm transition-all flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                  isLoading || !videoPrompt.trim()
                    ? 'bg-zinc-800 text-zinc-600'
                    : 'bg-white text-black hover:bg-purple-500 active:scale-95'
                }`}
              >
                {isLoading ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    Generating Video...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-play"></i>
                    Animate with Veo 3.1
                  </>
                )}
              </button>
              
              <div className="p-4 bg-zinc-900/40 rounded-2xl border border-zinc-800/50 flex items-start gap-3">
                <i className="fa-solid fa-circle-info text-zinc-500 mt-1"></i>
                <p className="text-[10px] text-zinc-500 leading-normal uppercase font-bold tracking-widest">
                  Video generation takes approximately 60-90 seconds. Please keep this window open during synthesis.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
