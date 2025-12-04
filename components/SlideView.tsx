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

  useEffect(() => {
    // Reset state when slide changes, but check if we already have data for this specific slide instance if we were to cache it contextually
    // For simplicity, we regenerate or keep local state. To strictly follow "one generation per slide session":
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
        return <strong key={index} className="text-teal-800 font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 border-l-4 border-teal-500 pl-6 animate-slideInLeft">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">{slide.title}</h2>
        {slide.subtitle && (
          <h3 className="text-xl text-teal-600 mt-2 font-medium">{slide.subtitle}</h3>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 flex-grow">
        {/* Main Content (Left) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <ul className="space-y-6">
            {slide.content.map((item, idx) => (
              <li key={idx} className="flex items-start group">
                <div className="flex-shrink-0 mt-1.5">
                  <div className="h-2 w-2 rounded-full bg-teal-500 group-hover:scale-125 transition-transform duration-300"></div>
                </div>
                <span className="ml-6 text-lg text-slate-700 leading-relaxed font-light">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Strategic Complement (Right) - Professional Sidebar Style */}
        <div className="lg:col-span-5 flex flex-col justify-center">
           <div className="bg-slate-50 border-l border-slate-200 p-8 rounded-r-xl h-auto relative overflow-hidden">
              
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-teal-50 rounded-full blur-2xl opacity-50"></div>

              {/* Header for the complement section */}
              <div className="flex items-center gap-2 mb-4 relative z-10">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Profundización Estratégica</h4>
              </div>

              {/* Content Area */}
              <div className="relative z-10 min-h-[120px]">
                {loading === LoadingState.LOADING && (
                  <div className="flex flex-col space-y-3 animate-pulse">
                    <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-2 bg-slate-200 rounded w-full"></div>
                    <div className="h-2 bg-slate-200 rounded w-5/6"></div>
                    <p className="text-xs text-slate-400 mt-2">Analizando contexto...</p>
                  </div>
                )}

                {insight && (
                  <div className="animate-fadeIn">
                    <p className="text-slate-600 leading-7 text-[16px] font-normal text-justify">
                      {renderMarkdown(insight)}
                    </p>
                  </div>
                )}
                
                {!insight && loading !== LoadingState.LOADING && (
                   <p className="text-slate-400 text-sm">Cargando complemento...</p>
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SlideView;