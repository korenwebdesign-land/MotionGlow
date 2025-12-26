
import React from 'react';

interface ResultViewProps {
  videoUrl: string;
  onReset: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ videoUrl, onReset }) => {
  return (
    <div className="max-w-5xl mx-auto py-10 animate-in fade-in zoom-in-95 duration-700">
      <div className="text-center mb-12">
         <div className="p-1 px-3 bg-green-500/10 border border-green-500/20 rounded-full inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-green-500 mb-6">
          <i className="fa-solid fa-check-double"></i>
          Synthesis Complete
        </div>
        <h2 className="text-6xl font-black italic mb-4">Masterpiece <span className="text-gradient">Ready.</span></h2>
        <p className="text-zinc-500 text-lg">Your cinematic sequence is ready for distribution.</p>
      </div>

      <div className="relative group rounded-[3rem] overflow-hidden border-8 border-zinc-800/30 shadow-[0_0_100px_rgba(0,0,0,1)] bg-black">
        <video 
          src={videoUrl} 
          className="w-full h-auto" 
          controls 
          autoPlay 
          loop 
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-16">
        <a 
          href={videoUrl} 
          download="nano-banana-creation.mp4"
          className="group flex items-center justify-center gap-4 bg-white text-black py-6 px-12 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-yellow-500 transition-all shadow-2xl hover:-translate-y-1 active:scale-95"
        >
          <i className="fa-solid fa-download group-hover:bounce"></i>
          Download Final Cut
        </a>
        
        <button 
          onClick={onReset}
          className="flex items-center justify-center gap-4 bg-zinc-900 border border-zinc-800 text-white py-6 px-12 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-zinc-800 transition-all shadow-2xl hover:-translate-y-1 active:scale-95"
        >
          <i className="fa-solid fa-rotate-left"></i>
          Start New Project
        </button>
      </div>
    </div>
  );
};
