import React, { useState } from 'react';
import { JobCard } from './JobCard';
import { Search } from 'lucide-react';
import { JobListing } from '../types';
import { JobDetailModal } from './JobDetailModal';
import { useJobs } from '../hooks/useJobs';

interface JobBoardProps {
  limit?: number;
  onViewAll?: () => void;
}

export const JobBoard: React.FC<JobBoardProps> = ({ limit, onViewAll }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const { jobs } = useJobs();
  
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (job.tags || []).some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const displayJobs = limit ? filteredJobs.slice(0, limit) : filteredJobs;

  return (
    <div className="bg-slate-50 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              최신 채용 정보 (Latest Jobs)
            </h2>
            <p className="text-slate-600">
              중동 항공사(사우디, 걸프 등) 및 글로벌 럭셔리 호텔 채용을 확인하세요.
            </p>
          </div>
          
          {!limit && (
            <div className="mt-4 md:mt-0 relative">
              <input 
                type="text" 
                placeholder="국가 또는 직무 검색..." 
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={18} className="absolute left-3 top-3 text-slate-400" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayJobs.map(job => (
            <JobCard 
                key={job.id} 
                job={job} 
                onClick={(job) => setSelectedJob(job)} 
            />
          ))}
        </div>

        {displayJobs.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            검색 결과가 없습니다.
          </div>
        )}

        {limit && (
          <div className="mt-12 text-center">
            <button 
              onClick={onViewAll}
              className="inline-flex items-center px-6 py-3 border border-sky-600 text-base font-medium rounded-md text-sky-600 bg-white hover:bg-sky-50 transition-colors"
            >
              채용정보 더보기
            </button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedJob && (
        <JobDetailModal 
            job={selectedJob} 
            onClose={() => setSelectedJob(null)} 
        />
      )}
    </div>
  );
};