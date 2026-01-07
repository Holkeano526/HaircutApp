
import React, { useState } from 'react';
import { ImageState, TransformationOption } from './types';
import { HAIRSTYLES, BEARD_STYLES } from './constants';
import { transformImage } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { ComparisonSlider } from './components/ComparisonSlider';

const App: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    original: null,
    edited: null,
    isLoading: false,
    error: null,
  });

  const [selectedHair, setSelectedHair] = useState<TransformationOption>(HAIRSTYLES[0]);
  const [selectedBeard, setSelectedBeard] = useState<TransformationOption>(BEARD_STYLES[0]);

  const handleImageSelected = (base64: string) => {
    setState({
      original: base64,
      edited: null,
      isLoading: false,
      error: null,
    });
  };

  const handleTransform = async () => {
    if (!state.original) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    // Constructing a composite prompt
    const basePrompt = "Keep the same face, lighting, and expression.";
    const hairPart = selectedHair.id === 'original-hair' ? "Maintain the original hairstyle." : selectedHair.prompt;
    const beardPart = selectedBeard.id === 'original-beard' ? "Maintain the original facial hair." : selectedBeard.prompt;
    
    const finalPrompt = `${basePrompt} ${hairPart} Also, ${beardPart}`;

    try {
      const result = await transformImage(state.original, finalPrompt);
      setState(prev => ({
        ...prev,
        edited: result,
        isLoading: false,
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Something went wrong while editing the image.",
      }));
    }
  };

  const reset = () => {
    setState({
      original: null,
      edited: null,
      isLoading: false,
      error: null,
    });
    setSelectedHair(HAIRSTYLES[0]);
    setSelectedBeard(BEARD_STYLES[0]);
  };

  const renderStyleGrid = (
    title: string, 
    options: TransformationOption[], 
    current: TransformationOption, 
    onSelect: (opt: TransformationOption) => void
  ) => (
    <div className="space-y-4">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">{title}</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto max-h-[300px] pr-1 custom-scrollbar">
        {options.map(style => (
          <button
            key={style.id}
            onClick={() => onSelect(style)}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${
              current.id === style.id 
                ? 'bg-sky-500/15 border-sky-500 text-sky-100 shadow-md shadow-sky-500/10' 
                : 'bg-slate-800/30 border-slate-700/50 text-slate-400 hover:border-slate-600'
            }`}
          >
            <span className="text-2xl">{style.icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-tight truncate w-full text-center">{style.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
              </svg>
            </div>
            <h1 className="text-xl font-bold gradient-text tracking-tight">StyleMorph AI</h1>
          </div>
          {state.original && (
            <button 
              onClick={reset}
              className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
            >
              Start Over
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Refine Your Look</h2>
              <p className="text-slate-400 text-base md:text-lg max-w-md">
                Mix and match hair and beard styles. Our AI ensures a photorealistic transformation every time.
              </p>
            </div>

            {!state.original ? (
              <FileUpload onImageSelected={handleImageSelected} />
            ) : (
              <div className="space-y-6">
                <div className="p-6 glass-panel rounded-3xl space-y-8 shadow-2xl">
                  {renderStyleGrid("Hairstyle", HAIRSTYLES, selectedHair, setSelectedHair)}
                  {renderStyleGrid("Beard Style", BEARD_STYLES, selectedBeard, setSelectedBeard)}

                  <button
                    onClick={handleTransform}
                    disabled={state.isLoading}
                    className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase tracking-widest py-4 px-6 rounded-2xl transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-2 text-sm"
                  >
                    {state.isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Morphing...
                      </>
                    ) : (
                      <>Generate New Look</>
                    )}
                  </button>
                </div>

                {state.error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex gap-3 text-sm animate-pulse">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {state.error}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            {!state.original ? (
              <div className="h-full min-h-[400px] flex items-center justify-center bg-slate-800/20 rounded-3xl border border-slate-800/50 p-12 text-center text-slate-500 italic">
                Upload a portrait to see the magic happen.
              </div>
            ) : (
              <div className="space-y-6">
                {!state.edited ? (
                  <div className="relative group overflow-hidden rounded-3xl shadow-2xl">
                    <img 
                      src={state.original} 
                      alt="Preview" 
                      className="w-full aspect-[4/5] object-cover rounded-3xl transition-transform duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
                       <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest border border-white/20">
                        Ready for Style Transformation
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <ComparisonSlider before={state.original} after={state.edited} />
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-800/40 backdrop-blur-sm p-5 rounded-2xl border border-slate-700/50 shadow-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-white text-sm font-bold uppercase tracking-wide">Transformation Complete</div>
                          <div className="text-slate-400 text-xs tracking-tight">Slide to compare before & after</div>
                        </div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => setState(prev => ({ ...prev, edited: null }))}
                          className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider hover:bg-slate-700/50 transition-all"
                        >
                          Reset
                        </button>
                        <a 
                          href={state.edited} 
                          download={`stylemorph-${selectedHair.id}-${selectedBeard.id}.png`}
                          className="flex-1 sm:flex-none bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20"
                        >
                          Save Image
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(56, 189, 248, 0.15);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(56, 189, 248, 0.3);
        }
      `}} />

      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-indigo-500/5 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
    </div>
  );
};

export default App;
