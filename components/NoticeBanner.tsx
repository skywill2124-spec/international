import React, { useState } from 'react';
import { Bell, X, ChevronRight } from 'lucide-react';
import { useNotices } from '../hooks/useNotices';

export const NoticeBanner: React.FC = () => {
  const { notices } = useNotices();
  const activeNotices = notices.filter(n => n.isActive);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [expandedNotice, setExpandedNotice] = useState<string | null>(null);

  if (!isVisible || activeNotices.length === 0) return null;

  const currentNotice = activeNotices[currentIndex];

  const nextNotice = () => {
    setCurrentIndex((prev) => (prev + 1) % activeNotices.length);
  };

  return (
    <div className="bg-sky-900 text-white relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center flex-1 min-w-0">
            <span className="flex p-1 rounded-lg bg-sky-800 mr-3">
              <Bell size={16} className="text-sky-100" />
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 truncate">
              <span className="font-medium text-sm truncate">
                {currentNotice.title}
              </span>
              <button 
                onClick={() => setExpandedNotice(expandedNotice === currentNotice.id ? null : currentNotice.id)}
                className="text-xs text-sky-200 hover:text-white flex items-center transition-colors"
              >
                자세히 보기 <ChevronRight size={14} />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-4 flex-shrink-0">
            {activeNotices.length > 1 && (
              <span className="text-xs text-sky-300">
                {currentIndex + 1} / {activeNotices.length}
              </span>
            )}
            {activeNotices.length > 1 && (
              <button 
                onClick={nextNotice}
                className="text-xs bg-sky-800 hover:bg-sky-700 px-2 py-1 rounded transition-colors"
              >
                다음
              </button>
            )}
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 rounded-md hover:bg-sky-800 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
        
        {expandedNotice === currentNotice.id && (
          <div className="mt-3 pt-3 border-t border-sky-800 text-sm text-sky-100 whitespace-pre-wrap">
            {currentNotice.content}
            <div className="mt-2 text-xs text-sky-300">
              등록일: {currentNotice.date}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
