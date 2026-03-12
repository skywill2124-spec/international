import React from 'react';
import { FileText, Send, ExternalLink, CheckCircle } from 'lucide-react';
import { COMPANY_EMAIL } from '../constants';
import { PageView } from '../types';

interface CVSupportProps {
    onNavigate?: (page: PageView) => void;
}

export const CVSupport: React.FC<CVSupportProps> = ({ onNavigate }) => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">채용 지원 및 CV 작성 가이드</h2>
          <p className="text-slate-600">
            성공적인 해외 취업을 위한 첫 걸음, 표준화된 영문 이력서(CV) 작성을 도와드립니다.<br/>
            유럽 및 중동 국가에서 널리 통용되는 <strong>Europass CV</strong> 양식을 권장합니다.
          </p>
        </div>

        {/* Step 1: Create CV */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
            <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-100 rounded-lg text-sky-600 flex-shrink-0">
                    <FileText size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Step 1: Europass CV 작성하기</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                        아래 링크를 통해 공식 Europass 웹사이트에서 표준화된 이력서를 작성하고 PDF로 다운로드하세요.
                    </p>
                    
                    <a 
                        href="https://europa.eu/europass/eportfolio/screen/cv-editor/compact-cv-editor?lang=en" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors group border border-slate-200"
                    >
                        Europass CV 공식 사이트 (외부 링크)
                        <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <div className="mt-6 bg-slate-50 p-4 rounded-lg text-sm text-slate-500">
                        <h4 className="font-semibold text-slate-700 mb-2">작성 Tip</h4>
                        <ul className="space-y-2">
                            <li className="flex items-center"><CheckCircle size={14} className="text-sky-500 mr-2" /> 모든 내용은 <strong>영어</strong>로 작성해야 합니다.</li>
                            <li className="flex items-center"><CheckCircle size={14} className="text-sky-500 mr-2" /> 사진은 정장 차림의 단정한 <strong>여권용 사진</strong>을 사용하세요.</li>
                            <li className="flex items-center"><CheckCircle size={14} className="text-sky-500 mr-2" /> 경력 사항은 최신순(역순)으로 기재하세요.</li>
                            <li className="flex items-center"><CheckCircle size={14} className="text-sky-500 mr-2" /> 항공사 지원 시, 키(Height)와 암리치(Arm Reach) 정보를 포함하면 좋습니다.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        {/* Step 2: Download & Apply */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600 flex-shrink-0">
                    <Send size={24} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Step 2: 이메일 지원하기</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                        작성 완료된 CV(PDF 파일)와 전신 사진(선택 사항)을 아래 이메일 주소로 보내주세요.
                        담당 컨설턴트가 검토 후 개별 연락드립니다.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 items-center bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <div className="text-center sm:text-left flex-grow">
                            <span className="block text-sm text-slate-500 mb-1">지원 접수 이메일</span>
                            <span className="text-lg font-bold text-slate-900 select-all">{COMPANY_EMAIL}</span>
                        </div>
                        <a 
                            href={`mailto:${COMPANY_EMAIL}`}
                            className="px-6 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition-colors flex items-center"
                        >
                            <Send size={16} className="mr-2" />
                            메일 보내기
                        </a>
                    </div>
                </div>
            </div>
        </div>

    </div>
    </div>
  );
};