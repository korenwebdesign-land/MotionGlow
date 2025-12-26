
import React from 'react';

interface ApiKeyManagerProps {
  onAuthorized: () => void;
}

export const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onAuthorized }) => {
  const handleSelectKey = async () => {
    try {
      if (window.aistudio?.openSelectKey) {
        await window.aistudio.openSelectKey();
        onAuthorized();
      } else {
        alert("API Key selection utility not available in this environment.");
      }
    } catch (e) {
      console.error("Key selection failed", e);
    }
  };

  return (
    <div className="max-w-2xl mx-auto text-center py-20 px-6 glass-effect rounded-3xl border border-zinc-800 shadow-2xl animate-float">
      <div className="w-20 h-20 bg-yellow-500 rounded-3xl rotate-12 mx-auto mb-8 flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.3)]">
        <i className="fa-solid fa-key text-3xl text-black"></i>
      </div>
      <h2 className="text-3xl font-black mb-4">Enterprise-Grade AI Access</h2>
      <p className="text-zinc-400 mb-10 leading-relaxed">
        To use Nano Banana, you'll need to select an API key from a <span className="text-yellow-500 font-bold underline">Paid Google Cloud Project</span>. 
        High-fidelity image and video generation require premium computational resources.
      </p>
      
      <div className="flex flex-col gap-4 max-w-sm mx-auto">
        <button
          onClick={handleSelectKey}
          className="group relative inline-flex items-center justify-center gap-3 bg-white text-black font-black py-5 px-8 rounded-2xl hover:bg-yellow-500 transition-all duration-300 shadow-xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="relative z-10 uppercase tracking-tighter">Connect API Key</span>
          <i className="fa-solid fa-arrow-right relative z-10 group-hover:translate-x-1 transition-transform"></i>
        </button>
        
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs text-zinc-500 hover:text-white transition-colors"
        >
          Learn about Billing & Setup <i className="fa-solid fa-up-right-from-square ml-1 text-[10px]"></i>
        </a>
      </div>
    </div>
  );
};
