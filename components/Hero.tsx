import React from 'react';
import { ArrowRight, Plane, Building2, Globe2, ShieldCheck, CheckCircle2, Triangle, FileText } from 'lucide-react';
import { PageView } from '../types';
import { COMPANY_LICENSE_NUM } from '../constants';

interface HeroProps {
  onNavigate: (page: PageView) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative bg-slate-900 overflow-hidden min-h-[720px] flex flex-col justify-center">
      {/* Background Image with Premium Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop" 
          alt="스카이윌인터내셔날 중동 항공사 및 호텔 채용 전문가" 
          className="w-full h-full object-cover opacity-30"
        />
        {/* Deep Blue/Slate Gradient for Professionalism */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-slate-900/60"></div>
        
        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      {/* Decorative Abstract Elements (More Subtle & Geometric) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Large World Globe Effect */}
        <div className="absolute top-1/2 -right-20 transform -translate-y-1/2 text-sky-900/20">
            <Globe2 size={600} strokeWidth={0.5} />
        </div>
        
        {/* Connecting Lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-sky-800/20 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-sky-800/20 to-transparent"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="max-w-4xl">
            {/* Trust Badge / License Number */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-950/50 border border-sky-800/50 text-sky-200 text-xs font-medium mb-8 backdrop-blur-md shadow-lg">
                <ShieldCheck size={14} className="text-sky-400" />
                <span>Government Licensed: {COMPANY_LICENSE_NUM}</span>
                <span className="mx-2 text-sky-800">|</span>
                <span className="text-sky-100">Safe & Legal Recruitment</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
              <span className="block text-slate-400 text-2xl md:text-3xl font-medium mb-3 tracking-wide">
                Middle East Aviation & Hospitality
              </span>
              <span className="block">
                 <span className="text-sky-400">스카이윌인터내셔날</span>
              </span>
              Official Recruitment Partner
            </h1>
            
            {/* Description with checkmarks */}
            <div className="mb-10 max-w-2xl">
                <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                  스카이윌인터내셔날은 <span className="font-bold text-emerald-400">BINAWAN</span>사 중동항공사 공식 한국 채용 대행사입니다. 
                  투명하고 공정한 절차를 통해 여러분의 글로벌 커리어를 지원합니다.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-400">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span>Direct Contract with Airlines</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span>No Hidden Fees</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span>Visa & Housing Support</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        <span>Pre-departure Orientation</span>
                    </div>
                </div>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
              {/* Highlighted Apply Button */}
              <button 
                onClick={() => onNavigate('cv-support')}
                className="group relative bg-emerald-600 hover:bg-emerald-500 text-white text-lg font-bold py-4 px-8 rounded-lg shadow-lg shadow-emerald-900/50 transition-all flex items-center justify-center ring-2 ring-emerald-400/50 ring-offset-2 ring-offset-slate-900"
              >
                <FileText className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                채용 지원하기 (Apply Now)
              </button>

              <button 
                onClick={() => onNavigate('jobs')}
                className="group relative bg-sky-600 hover:bg-sky-500 text-white text-lg font-semibold py-4 px-8 rounded-lg shadow-lg shadow-sky-900/50 transition-all flex items-center justify-center"
              >
                <Plane className="mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" size={20} />
                View Jobs
              </button>
              
              <button 
                onClick={() => onNavigate('ai-consult')}
                className="group bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white text-lg font-semibold py-4 px-8 rounded-lg transition-all flex items-center justify-center hover:border-sky-400/30"
              >
                AI Eligibility Check <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
        </div>
      </div>

      {/* Trust Footer Strip */}
      <div className="absolute bottom-0 w-full border-t border-white/10 bg-slate-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Left: Strategic Partner Binawan */}
                <div className="flex items-center gap-6">
                     <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase hidden sm:block">Strategic Partner</span>
                     
                     {/* Binawan Logo Representation */}
                     <div className="flex items-center gap-3 bg-white/5 px-5 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                        <div className="relative">
                            <Triangle className="text-emerald-600 fill-emerald-600" size={28} strokeWidth={1.5} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-0.5 h-full bg-slate-900/30 rotate-12"></div>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black text-white tracking-wide leading-none">BINAWAN</span>
                            <span className="text-[10px] font-bold text-emerald-500 tracking-[0.2em] uppercase leading-tight mt-0.5">INTI UTAMA</span>
                        </div>
                     </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px lg:w-px lg:h-10 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>

                {/* Right: Recruiting For */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 group cursor-default">
                        <Plane size={18} className="text-sky-500" />
                        <span className="text-base font-bold text-white">Saudia</span>
                    </div>
                    <div className="flex items-center gap-2 group cursor-default">
                        <Plane size={18} className="text-yellow-500" />
                        <span className="text-base font-bold text-white">Gulf Air</span>
                    </div>
                    <div className="flex items-center gap-2 group cursor-default">
                        <Plane size={18} className="text-red-500" />
                        <span className="text-base font-bold text-white">Oman Air</span>
                    </div>
                     <div className="flex items-center gap-2 group cursor-default">
                        <Building2 size={18} className="text-emerald-500" />
                        <span className="text-base font-bold text-white">Luxury Hotels</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};