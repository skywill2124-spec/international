import React from 'react';
import { CheckCircle, Globe, Users, Plane } from 'lucide-react';

interface AboutSectionProps {
  fullPage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ fullPage = false }) => {
  return (
    <section className={`bg-white ${fullPage ? 'py-20' : 'py-16'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why SkyWill International?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            <strong className="text-slate-900">스카이윌인터내셔날</strong>은 중동 항공사와 글로벌 특급 호텔 채용을 전문으로 하는<br/>
            대한민국 대표 서비스직 해외취업 에이전시입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <Plane className="h-6 w-6 text-sky-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-slate-900">항공사 & 호텔 전문</h3>
                <p className="mt-2 text-slate-500">
                  사우디항공, 걸프에어, 오만항공 등 중동 국영 항공사 및 5성급 호텔과 공식 채용 대행 계약을 맺고 있는 <strong className="font-medium text-slate-700">스카이윌인터내셔날</strong>입니다.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <Globe className="h-6 w-6 text-sky-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-slate-900">중동 지역 특화 노하우</h3>
                <p className="mt-2 text-slate-500">
                  두바이, 사우디아라비아, 카타르 등 중동 지역의 문화와 근무 환경에 대한 정확한 정보와 정착 가이드를 제공합니다.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-sky-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-slate-900">전문가 멘토링</h3>
                <p className="mt-2 text-slate-500">
                  전직 외항사 승무원 및 호텔리어 출신 컨설턴트가 면접 준비부터 이미지 메이킹까지 실질적인 팁을 제공합니다.
                </p>
              </div>
            </div>
            
             <div className="flex items-start">
              <div className="flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-sky-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-slate-900">검증된 안전성</h3>
                <p className="mt-2 text-slate-500">
                  고용노동부 정식 등록 및 보증보험 가입 업체로, 안전하고 투명한 해외 취업 절차를 보장합니다.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200&auto=format&fit=crop" 
              alt="스카이윌인터내셔날 공항 및 항공 서비스 채용" 
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-sky-600 p-6 rounded-lg text-white hidden md:block">
              <p className="text-xl font-bold mb-1">Service Pro</p>
              <p className="text-sm opacity-90">Global Recruitment</p>
            </div>
          </div>
        </div>

        {fullPage && (
            <div className="mt-20 border-t border-slate-100 pt-16">
                 <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">CEO 인사말</h3>
                 <div className="bg-slate-50 p-8 rounded-2xl max-w-4xl mx-auto text-center italic text-slate-700">
                     "세계 무대를 꿈꾸는 청년들에게 스카이윌은 가장 든든한 활주로가 되겠습니다. 중동의 럭셔리 서비스 산업에서 여러분의 잠재력을 펼쳐보세요."
                 </div>
            </div>
        )}
      </div>
    </section>
  );
};