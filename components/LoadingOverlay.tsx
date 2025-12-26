
import React from 'react';

interface LoadingOverlayProps {
  message: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl">
      <div className="relative mb-12">
        <div className="w-32 h-32 border-4 border-zinc-800 rounded-full"></div>
        <div className="absolute inset-0 w-32 h-32 border-t-4 border-yellow-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <i className="fa-solid fa-bolt text-4xl text-yellow-500 animate-pulse"></i>
        </div>
      </div>
      
      <div className="text-center space-y-4 max-w-md px-6">
        <h3 className="text-2xl font-black italic uppercase tracking-tighter">
          Synthesizing <span className="text-yellow-500">Magic</span>
        </h3>
        <p className="text-zinc-400 font-medium animate-pulse text-sm uppercase tracking-widest">
          {message}
        </p>
      </div>

      <div className="mt-12 flex gap-1">
        {[0, 1, 2, 3].map(i => (
          <div 
            key={i} 
            className="w-1 h-1 bg-zinc-700 rounded-full animate-bounce" 
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
};
