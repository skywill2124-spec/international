import React from 'react';
import { X, Plane, Globe, Triangle } from 'lucide-react';
import { JobListing } from '../types';

interface JobDetailModalProps {
  job: JobListing;
  onClose: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, onClose }) => {
  // Styles matching the flyer theme
  const isSaudia = job.id.includes('saudia');
  const primaryColor = isSaudia ? "bg-emerald-800" : "bg-[#A08C5B]"; 
  const textColor = isSaudia ? "text-emerald-800" : "text-[#A08C5B]";
  const borderColor = isSaudia ? "border-emerald-800" : "border-[#A08C5B]";
  const borderBottomColor = isSaudia ? "border-emerald-800/30" : "border-[#A08C5B]/30";
  const textColor80 = isSaudia ? "text-emerald-800/80" : "text-[#A08C5B]/80";
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
      {/* Changed to max-w-3xl and removed flex-row to make it single column without the large image */}
      <div className={`bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden relative flex flex-col min-h-[400px] animate-fade-in-up border-t-8 ${borderColor}`}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-800 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Content Area */}
        <div className="w-full p-8 md:p-12 flex flex-col justify-between relative bg-white">
          
          <div>
            {/* Logos Header */}
            <div className="flex flex-wrap items-center gap-6 mb-8 border-b border-slate-100 pb-6">
               {/* Binawan Mock Logo */}
               <div className="flex items-center gap-2">
                  <Triangle className="text-emerald-600 fill-emerald-600 rotate-180" size={20} />
                  <div className="flex flex-col leading-none">
                      <span className="font-bold text-slate-900 text-sm">BINAWAN</span>
                      <span className="text-[8px] text-emerald-600 tracking-widest">INTI UTAMA</span>
                  </div>
               </div>
               
               {/* Job Specific Logo */}
               <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
                  <Plane className={`text-slate-900 ${job.id.includes('gulf') ? 'text-[#C6A87C]' : job.id.includes('saudia') ? 'text-emerald-700' : ''}`} size={24} />
                   <span className="font-serif font-bold text-slate-900 text-lg uppercase tracking-wider">
                     {job.id.includes('saudia') ? 'SAUDIA' : `${job.title.split(' ')[0]} ${job.title.split(' ')[1]}`}
                   </span>
               </div>

               {/* SkyWill Logo */}
               <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
                   <div className="flex flex-col">
                      <span className="font-bold text-sky-800 text-sm tracking-tight">SKYWILL</span>
                      <span className="text-[8px] text-sky-600 tracking-widest uppercase">International</span>
                   </div>
               </div>
            </div>

            {/* Title */}
            <h2 className={`text-3xl md:text-5xl font-serif font-bold ${textColor} mb-2 leading-tight`}>
              {job.title.includes('Gulf Air') ? 'GULF AIR' : job.id.includes('saudia-korean') ? '사우디항공 한국인 객실 승무원 선발채용' : job.title}
            </h2>
            <h3 className={`text-xl md:text-2xl font-bold ${textColor80} mb-8 border-b-2 ${borderBottomColor} pb-4 inline-block`}>
              {job.id.includes('gulf') ? 'Cabin Crew Recruitment' : job.id.includes('saudia-korean') ? 'Saudia Airlines Korean Cabin Crew Recruitment' : 'Recruitment Campaign'}
            </h3>

            <div className="space-y-8 relative">
                
              {/* Requirements Section */}
              {job.requirements && (
                <div>
                  <div className={`${primaryColor} text-white text-lg font-bold px-6 py-2 rounded-r-full inline-block mb-4 shadow-md`}>
                    {job.id.includes('saudia-korean') ? '자격 요건 (Requirements)' : 'Requirements'}
                  </div>
                  <ul className="space-y-2 pl-4">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start text-slate-700 font-medium">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits Section */}
              {job.benefits && (
                <div>
                  <div className={`${primaryColor} text-white text-lg font-bold px-6 py-2 rounded-r-full inline-block mb-4 shadow-md`}>
                    Benefits
                  </div>
                  <ul className="space-y-2 pl-4">
                    {job.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-slate-700 font-medium">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Schedule Section */}
              {job.schedule && (
                <div>
                  <div className={`${primaryColor} text-white text-lg font-bold px-6 py-2 rounded-r-full inline-block mb-4 shadow-md`}>
                    접수기간 및 진행일시 (Schedule)
                  </div>
                  <ul className="space-y-2 pl-4">
                    {job.schedule.map((item, idx) => (
                      <li key={idx} className="flex items-start text-slate-700 font-medium">
                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Speech Bubble Decoration */}
              <div className={`hidden md:block absolute top-0 right-0 transform translate-x-0 -translate-y-8 rotate-3 ${primaryColor} text-white p-6 rounded-[2rem] rounded-bl-none shadow-xl w-48 text-center animate-pulse-slow`}>
                  <p className="font-bold text-xs uppercase tracking-wider mb-1 opacity-90">Limited Slots</p>
                  <p className="font-bold text-sm leading-tight">AND BE THE FIRST TO SECURE YOUR SPOT</p>
              </div>

            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100">
             <p className="font-semibold text-slate-800 mb-2">For More Information:</p>
             <div className="flex flex-col sm:flex-row gap-4 text-sm text-slate-600">
                <a href="https://skywillinter.netlify.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-600 transition-colors">
                    <Globe size={16}/> skywillinter.netlify.app
                </a>
                <span className="hidden sm:inline">|</span>
                <span>skywill55@naver.com</span>
             </div>
          </div>

          {/* Bottom Close Button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={onClose}
              className={`px-8 py-3 rounded-full font-bold text-white shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 ${primaryColor}`}
            >
              확인 후 닫기
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};