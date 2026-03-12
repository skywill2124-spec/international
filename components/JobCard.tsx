import React from 'react';
import { MapPin, DollarSign } from 'lucide-react';
import { JobListing } from '../types';

interface JobCardProps {
  job: JobListing;
  onClick?: (job: JobListing) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-sky-700 bg-sky-50 rounded-full mb-2">
              {job.country}
            </span>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
              {job.title}
            </h3>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-slate-600 text-sm">
            <MapPin size={16} className="mr-2 text-slate-400" />
            {job.location}
          </div>
          <div className="flex items-center text-slate-600 text-sm">
            <DollarSign size={16} className="mr-2 text-slate-400" />
            {job.salary}
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {(job.tags || []).map((tag, idx) => (
            <span key={idx} className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 pt-0 mt-auto">
        <button 
            onClick={() => onClick && onClick(job)}
            className="w-full bg-slate-900 text-white py-2 rounded-lg font-medium hover:bg-sky-700 transition-colors"
        >
          상세보기 (View Details)
        </button>
      </div>
    </div>
  );
};