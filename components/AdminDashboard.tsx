import React, { useState, useEffect } from 'react';
import { useJobs } from '../hooks/useJobs';
import { useNotices } from '../hooks/useNotices';
import { JobListing, Notice } from '../types';
import { Plus, Edit2, Trash2, Save, X, Lock, FileText, Bell } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'jobs' | 'notices'>('jobs');

  // Jobs state
  const { jobs, addJob, updateJob, deleteJob } = useJobs();
  const [editingJob, setEditingJob] = useState<JobListing | null>(null);
  const [isCreatingJob, setIsCreatingJob] = useState(false);

  // Notices state
  const { notices, addNotice, updateNotice, deleteNotice } = useNotices();
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [isCreatingNotice, setIsCreatingNotice] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('admin_auth') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin1234!@') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError('');
    } else {
      setError('비밀번호가 일치하지 않습니다.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <div className="text-center mb-8">
            <div className="mx-auto h-12 w-12 bg-sky-100 flex items-center justify-center rounded-full mb-4">
              <Lock className="h-6 w-6 text-sky-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">관리자 로그인</h2>
            <p className="text-slate-500 mt-2">관리자 페이지에 접근하려면 비밀번호를 입력하세요.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="비밀번호 입력"
                autoFocus
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-sky-700 transition-colors"
            >
              로그인
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- Jobs Handlers ---
  const handleEditJob = (job: JobListing) => {
    setEditingJob(job);
    setIsCreatingJob(false);
  };

  const handleDeleteJob = (id: string) => {
    if (window.confirm('정말 이 채용공고를 삭제하시겠습니까?')) {
      deleteJob(id);
    }
  };

  const handleSaveJob = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingJob) return;

    if (isCreatingJob) {
      addJob({ ...editingJob, id: Date.now().toString() });
    } else {
      updateJob(editingJob);
    }
    setEditingJob(null);
    setIsCreatingJob(false);
  };

  const handleCreateNewJob = () => {
    setEditingJob({
      id: '',
      title: '',
      location: '',
      country: '',
      type: '',
      salary: '',
      description: '',
      postedDate: new Date().toISOString().split('T')[0],
      tags: [],
      requirements: [],
      schedule: [],
      benefits: [],
      logos: []
    });
    setIsCreatingJob(true);
  };

  const handleArrayChange = (field: keyof JobListing, value: string) => {
    if (!editingJob) return;
    setEditingJob({
      ...editingJob,
      [field]: value.split('\n').filter(item => item.trim() !== '')
    });
  };

  // --- Notices Handlers ---
  const handleEditNotice = (notice: Notice) => {
    setEditingNotice(notice);
    setIsCreatingNotice(false);
  };

  const handleDeleteNotice = (id: string) => {
    if (window.confirm('정말 이 공지사항을 삭제하시겠습니까?')) {
      deleteNotice(id);
    }
  };

  const handleSaveNotice = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingNotice) return;

    if (isCreatingNotice) {
      addNotice({ ...editingNotice, id: Date.now().toString() });
    } else {
      updateNotice(editingNotice);
    }
    setEditingNotice(null);
    setIsCreatingNotice(false);
  };

  const handleCreateNewNotice = () => {
    setEditingNotice({
      id: '',
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      isActive: true,
    });
    setIsCreatingNotice(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-slate-900">관리자 대시보드</h1>
          
          <div className="flex bg-white rounded-lg shadow-sm border border-slate-200 p-1">
            <button
              onClick={() => { setActiveTab('jobs'); setEditingNotice(null); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'jobs' ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileText size={16} /> 채용공고 관리
            </button>
            <button
              onClick={() => { setActiveTab('notices'); setEditingJob(null); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'notices' ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Bell size={16} /> 공지사항 관리
            </button>
          </div>
        </div>

        {activeTab === 'jobs' && (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={handleCreateNewJob}
                className="flex items-center gap-2 bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-colors"
              >
                <Plus size={20} /> 새 공고 등록
              </button>
            </div>

            {editingJob ? (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">
                    {isCreatingJob ? '새 채용공고 작성' : '채용공고 수정'}
                  </h2>
                  <button onClick={() => setEditingJob(null)} className="text-slate-500 hover:text-slate-700">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleSaveJob} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">공고 제목 (Title)</label>
                      <input
                        required
                        type="text"
                        value={editingJob.title}
                        onChange={e => setEditingJob({ ...editingJob, title: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">국가 (Country)</label>
                      <input
                        required
                        type="text"
                        value={editingJob.country}
                        onChange={e => setEditingJob({ ...editingJob, country: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">근무지/면접지 (Location)</label>
                      <input
                        required
                        type="text"
                        value={editingJob.location}
                        onChange={e => setEditingJob({ ...editingJob, location: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">고용 형태 (Type)</label>
                      <input
                        required
                        type="text"
                        value={editingJob.type}
                        onChange={e => setEditingJob({ ...editingJob, type: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">급여 (Salary)</label>
                      <input
                        required
                        type="text"
                        value={editingJob.salary}
                        onChange={e => setEditingJob({ ...editingJob, salary: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">등록일 (Posted Date)</label>
                      <input
                        required
                        type="date"
                        value={editingJob.postedDate}
                        onChange={e => setEditingJob({ ...editingJob, postedDate: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">간략한 설명 (Description)</label>
                    <textarea
                      required
                      rows={2}
                      value={editingJob.description}
                      onChange={e => setEditingJob({ ...editingJob, description: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">태그 (Tags - 줄바꿈으로 구분)</label>
                    <textarea
                      rows={2}
                      value={editingJob.tags?.join('\n') || ''}
                      onChange={e => handleArrayChange('tags', e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      placeholder="Saudia&#10;Cabin Crew&#10;Female Only"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">자격 요건 (Requirements - 줄바꿈으로 구분)</label>
                      <textarea
                        rows={4}
                        value={editingJob.requirements?.join('\n') || ''}
                        onChange={e => handleArrayChange('requirements', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">진행 일정 (Schedule - 줄바꿈으로 구분)</label>
                      <textarea
                        rows={4}
                        value={editingJob.schedule?.join('\n') || ''}
                        onChange={e => handleArrayChange('schedule', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">복지 및 혜택 (Benefits - 줄바꿈으로 구분)</label>
                      <textarea
                        rows={4}
                        value={editingJob.benefits?.join('\n') || ''}
                        onChange={e => handleArrayChange('benefits', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">로고 표시 (Logos - 줄바꿈으로 구분)</label>
                      <textarea
                        rows={4}
                        value={editingJob.logos?.join('\n') || ''}
                        onChange={e => handleArrayChange('logos', e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                        placeholder="Saudia&#10;Binawan&#10;SkyWill"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-4 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setEditingJob(null)}
                      className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"
                    >
                      <Save size={18} /> 저장하기
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">공고명</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">국가</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">등록일</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">관리</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">{job.title}</div>
                          <div className="text-sm text-slate-500">{job.type}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {job.country}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {job.postedDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditJob(job)}
                            className="text-sky-600 hover:text-sky-900 mr-4 inline-flex items-center gap-1"
                          >
                            <Edit2 size={16} /> 수정
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            className="text-red-600 hover:text-red-900 inline-flex items-center gap-1"
                          >
                            <Trash2 size={16} /> 삭제
                          </button>
                        </td>
                      </tr>
                    ))}
                    {jobs.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                          등록된 채용공고가 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {activeTab === 'notices' && (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={handleCreateNewNotice}
                className="flex items-center gap-2 bg-sky-700 text-white px-4 py-2 rounded-lg hover:bg-sky-800 transition-colors"
              >
                <Plus size={20} /> 새 공지 등록
              </button>
            </div>

            {editingNotice ? (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">
                    {isCreatingNotice ? '새 공지사항 작성' : '공지사항 수정'}
                  </h2>
                  <button onClick={() => setEditingNotice(null)} className="text-slate-500 hover:text-slate-700">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleSaveNotice} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">공지 제목 (Title)</label>
                      <input
                        required
                        type="text"
                        value={editingNotice.title}
                        onChange={e => setEditingNotice({ ...editingNotice, title: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">등록일 (Date)</label>
                      <input
                        required
                        type="date"
                        value={editingNotice.date}
                        onChange={e => setEditingNotice({ ...editingNotice, date: e.target.value })}
                        className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div className="flex items-center mt-6">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingNotice.isActive}
                          onChange={e => setEditingNotice({ ...editingNotice, isActive: e.target.checked })}
                          className="w-5 h-5 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                        />
                        <span className="ml-2 text-sm font-medium text-slate-700">
                          활성화 (홈 화면 상단에 배너로 표시)
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">공지 내용 (Content)</label>
                    <textarea
                      required
                      rows={6}
                      value={editingNotice.content}
                      onChange={e => setEditingNotice({ ...editingNotice, content: e.target.value })}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                    />
                  </div>

                  <div className="flex justify-end gap-4 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setEditingNotice(null)}
                      className="px-4 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"
                    >
                      <Save size={18} /> 저장하기
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">상태</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">제목</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">등록일</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">관리</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {notices.map((notice) => (
                      <tr key={notice.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          {notice.isActive ? (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-emerald-100 text-emerald-800">
                              활성
                            </span>
                          ) : (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                              비활성
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-slate-900 line-clamp-1">{notice.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {notice.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditNotice(notice)}
                            className="text-sky-600 hover:text-sky-900 mr-4 inline-flex items-center gap-1"
                          >
                            <Edit2 size={16} /> 수정
                          </button>
                          <button
                            onClick={() => handleDeleteNotice(notice.id)}
                            className="text-red-600 hover:text-red-900 inline-flex items-center gap-1"
                          >
                            <Trash2 size={16} /> 삭제
                          </button>
                        </td>
                      </tr>
                    ))}
                    {notices.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                          등록된 공지사항이 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
