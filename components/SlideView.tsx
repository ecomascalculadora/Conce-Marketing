import React, { useState, useEffect, useRef } from 'react';
import { SlideData, LoadingState } from '../types';
import { generateSlideInsights } from '../services/geminiService';

interface SlideViewProps {
  slide: SlideData;
  isActive: boolean;
}

const SlideView: React.FC<SlideViewProps> = ({ slide, isActive }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const hasLoaded = useRef(false);
  const currentSlideId = useRef<string | null>(null);

  useEffect(() => {
    // Check if we moved to a new slide to reset formatting slightly or handle caching logic if needed
    if (slide.id !== currentSlideId.current) {
        currentSlideId.current = slide.id;
        hasLoaded.current = false;
        setInsight(null);
        setLoading(LoadingState.IDLE);
    }

    if (isActive && !hasLoaded.current && loading === LoadingState.IDLE) {
      setLoading(LoadingState.LOADING);
      hasLoaded.current = true; 
      
      generateSlideInsights(slide).then(result => {
        setInsight(result);
        setLoading(LoadingState.SUCCESS);
      });
    }
  }, [isActive, slide, loading]);

  // Simple Markdown Bold Parser for display
  const renderMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-teal-900 font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10 border-b border-slate-200 pb-6 animate-slideInLeft">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">{slide.title}</h2>
        {slide.subtitle && (
          <h3 className="text-xl text-teal-700 mt-2 font-medium">{slide.subtitle}</h3>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-grow">
        {/* Main Content (Left) - The "What" */}
        <div className="lg:col-span-7 flex flex-col">
          <ul className="space-y-8">
            {slide.content.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <div className="flex-shrink-0 mt-2">
                  <div className="h-2 w-2 rounded-sm rotate-45 bg-teal-600"></div>
                </div>
                <span className="ml-6 text-lg text-slate-800 leading-relaxed font-light">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Strategic Complement (Right) - The "Why" - Integrated Sidebar Style */}
        <div className="lg:col-span-5 flex flex-col">
           <div className="bg-slate-50 border-t-4 border-teal-600 p-8 h-full shadow-sm rounded-b-lg">
              
              {/* Header for the complement section */}
              <div className="flex items-center gap-2 mb-6 border-b border-slate-200 pb-2">
                <svg className="w-4 h-4 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Racional Estratégico</h4>
              </div>

              {/* Content Area */}
              <div className="text-slate-600">
                {loading === LoadingState.LOADING && (
                  <div className="flex flex-col space-y-3 animate-pulse mt-4">
                    <div className="h-2 bg-slate-200 rounded w-full"></div>
                    <div className="h-2 bg-slate-200 rounded w-full"></div>
                    <div className="h-2 bg-slate-200 rounded w-5/6"></div>
                    <div className="h-2 bg-slate-200 rounded w-4/6"></div>
                  </div>
                )}

                {insight && (
                  <div className="animate-fadeIn">
                    <p className="text-[15px] leading-8 text-justify font-normal text-slate-600">
                      {renderMarkdown(insight)}
                    </p>
                  </div>
                )}
                
                {!insight && loading !== LoadingState.LOADING && (
                   <p className="text-slate-400 text-sm italic mt-4">Esperando análisis...</p>
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SlideView;