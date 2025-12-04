import React from 'react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onNext, onPrev }) => {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        <div className="flex items-center gap-4">
           <span className="text-sm font-medium text-slate-500">
             {currentSlide + 1} / {totalSlides}
           </span>
           <div className="h-2 w-24 md:w-48 bg-slate-100 rounded-full overflow-hidden">
             <div 
               className="h-full bg-teal-500 transition-all duration-300 ease-out"
               style={{ width: `${progress}%` }}
             ></div>
           </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onPrev}
            disabled={currentSlide === 0}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              currentSlide === 0 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-teal-600'
            }`}
          >
            Anterior
          </button>
          <button
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className={`px-6 py-2 rounded-lg font-bold shadow-md transition-all ${
              currentSlide === totalSlides - 1
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg'
            }`}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navigation;