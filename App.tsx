import React, { useState } from 'react';
import { Header } from './components/Header';
import { CameraCapture } from './components/CameraCapture';
import { ResultDisplay } from './components/ResultDisplay';
import { generateSimpsonsImage } from './services/geminiService';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const startApp = () => {
    setAppState(AppState.CAMERA);
    setErrorMsg(null);
  };

  const handleCapture = (imageData: string) => {
    setOriginalImage(imageData);
    setAppState(AppState.PREVIEW);
  };

  const handleRetake = () => {
    setAppState(AppState.CAMERA);
    setOriginalImage(null);
    setGeneratedImage(null);
    setErrorMsg(null);
  };

  const handleGenerate = async () => {
    if (!originalImage) return;

    setAppState(AppState.PROCESSING);
    try {
      const resultUrl = await generateSimpsonsImage(originalImage);
      setGeneratedImage(resultUrl);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to generate image. Please try again.");
      setAppState(AppState.PREVIEW); // Go back to preview to try again
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setOriginalImage(null);
    setGeneratedImage(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-springfield-text">
      <Header />

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        
        {/* IDLE STATE */}
        {appState === AppState.IDLE && (
          <div className="text-center max-w-lg">
            <div className="mb-8 relative inline-block">
               <div className="w-48 h-48 bg-springfield-yellow rounded-full flex items-center justify-center border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mx-auto overflow-hidden">
                  <span className="text-6xl">🍩</span>
               </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">Ready to visit Springfield?</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Take a selfie and let our AI transform you into a yellow cartoon character instantly!
            </p>
            <button 
              onClick={startApp}
              className="px-8 py-4 bg-springfield-blue text-white text-xl font-bold rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-[4px] active:shadow-none"
            >
              Start Camera
            </button>
          </div>
        )}

        {/* CAMERA STATE */}
        {appState === AppState.CAMERA && (
          <CameraCapture 
            onCapture={handleCapture} 
            onCancel={() => setAppState(AppState.IDLE)} 
          />
        )}

        {/* PREVIEW STATE */}
        {appState === AppState.PREVIEW && originalImage && (
          <div className="flex flex-col items-center w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Confirm your photo</h3>
            <div className="w-full aspect-square rounded-3xl overflow-hidden border-4 border-gray-800 shadow-lg mb-6">
               <img 
                src={originalImage} 
                alt="Preview" 
                className="w-full h-full object-cover transform scale-x-[-1]" 
               />
            </div>
            {errorMsg && (
               <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-center font-bold">
                 {errorMsg}
               </div>
            )}
            <div className="flex gap-4">
              <button 
                onClick={handleRetake}
                className="px-6 py-3 rounded-full font-bold bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Retake
              </button>
              <button 
                onClick={handleGenerate}
                className="px-8 py-3 rounded-full font-bold bg-springfield-yellow text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-300 transition transform hover:-translate-y-1"
              >
                Springfieldify Me!
              </button>
            </div>
          </div>
        )}

        {/* PROCESSING STATE */}
        {appState === AppState.PROCESSING && (
          <div className="flex flex-col items-center justify-center">
            <div className="donut-spinner mb-8"></div>
            <h3 className="text-2xl font-bold animate-pulse text-springfield-blue">Generating Toon...</h3>
            <p className="text-gray-500 mt-2">D'oh! This might take a few seconds.</p>
          </div>
        )}

        {/* RESULT STATE */}
        {appState === AppState.RESULT && originalImage && generatedImage && (
          <ResultDisplay 
            originalImage={originalImage} 
            generatedImage={generatedImage} 
            onReset={handleReset} 
          />
        )}

      </main>

      <footer className="p-4 text-center text-gray-400 text-xs">
        <p>Powered by Gemini 2.5 Flash Image Model</p>
      </footer>
    </div>
  );
};

export default App;
