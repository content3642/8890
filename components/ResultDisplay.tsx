import React from 'react';

interface ResultDisplayProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `springfield-me-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-8">
        
        {/* Original */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-2 text-gray-600">Original</h3>
          <div className="w-full aspect-square rounded-3xl overflow-hidden border-4 border-gray-300 shadow-lg">
             <img src={originalImage} alt="Original" className="w-full h-full object-cover transform scale-x-[-1]" />
          </div>
        </div>

        {/* Generated */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-2 text-springfield-blue">Simpsons Style</h3>
          <div className="w-full aspect-square rounded-3xl overflow-hidden border-4 border-springfield-yellow shadow-xl relative group">
             <img src={generatedImage} alt="Simpsons Version" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition pointer-events-none"></div>
          </div>
        </div>

      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <button 
          onClick={onReset}
          className="px-6 py-3 rounded-full font-bold bg-gray-200 text-gray-800 hover:bg-gray-300 transition shadow-sm"
        >
          Start Over
        </button>
        <button 
          onClick={handleDownload}
          className="px-8 py-3 rounded-full font-bold bg-springfield-pink text-white shadow-lg hover:bg-pink-400 transition transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Image
        </button>
      </div>
    </div>
  );
};
