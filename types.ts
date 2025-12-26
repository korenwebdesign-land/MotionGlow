
export type AppStep = 'image' | 'video' | 'result';

export interface GenerationState {
  step: AppStep;
  loading: boolean;
  statusMessage: string;
  generatedImage?: string;
  videoUrl?: string;
  error?: string;
}

export interface VideoConfig {
  prompt: string;
  aspectRatio: '16:9' | '9:16';
  resolution: '720p' | '1080p';
}

declare global {
  // Fix: Defining AIStudio as a global interface to match the existing environment expectations.
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Fix: Property 'aistudio' must match the global 'AIStudio' type and modifiers (readonly).
    readonly aistudio: AIStudio;
  }
}
