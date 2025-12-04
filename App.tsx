import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { PROPOSAL_CONTENT } from './constants';
import SlideView from './components/SlideView';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const handleNext = () => {
    if (currentSlideIndex < PROPOSAL_CONTENT.slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Bar */}
      <header className="bg-white shadow-sm border-b border-slate-200 py-4 px-6 md:px-12 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 bg-teal-600 rounded-md flex items-center justify-center text-white font-bold">
               CM
             </div>
             <div>
               <h1 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Conce Marketing</h1>
               <p className="text-xs text-slate-500">y Comunicaciones Digitales</p>
             </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-800">{PROPOSAL_CONTENT.client}</p>
            <p className="text-xs text-teal-600">Propuesta Confidencial</p>
          </div>
        </div>
      </header>

      {/* Main Slide Area */}
      <main className="flex-grow relative overflow-hidden flex flex-col pb-24">
        <div className="flex-grow flex items-center">
          {PROPOSAL_CONTENT.slides.map((slide, index) => (
            <div 
              key={slide.id} 
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                index === currentSlideIndex ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div className="h-full overflow-y-auto">
                 <SlideView slide={slide} isActive={index === currentSlideIndex} />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Navigation Footer */}
      <Navigation 
        currentSlide={currentSlideIndex} 
        totalSlides={PROPOSAL_CONTENT.slides.length} 
        onNext={handleNext} 
        onPrev={handlePrev} 
      />
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Root element not found");
const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;