import React, { useState } from 'react';
import { Mail, Phone, MapPin, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE } from '../constants';

export const ContactSection: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mkovgjbp", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
            <p className="text-sky-200 mb-8">
              해외 취업에 대해 궁금한 점이 있으신가요? <br/>
              언제든지 문의주시면 친절하게 답변해 드리겠습니다.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <Phone className="text-sky-500 mr-4" />
                <span>{COMPANY_PHONE}</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-sky-500 mr-4" />
                <span>{COMPANY_EMAIL}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-sky-500 mr-4" />
                <span>{COMPANY_ADDRESS}</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-slate-800 rounded-lg border border-slate-700">
              <p className="text-sm text-slate-400">
                * 방문 상담은 100% 예약제로 운영됩니다. 사전에 전화 또는 홈페이지를 통해 예약 부탁드립니다.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 text-slate-900 shadow-xl">
            <h3 className="text-xl font-bold mb-6">간편 상담 신청</h3>
            
            {status === 'success' ? (
                <div className="text-center py-10 animate-fade-in">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                        <CheckCircle className="text-green-600" size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">신청이 완료되었습니다!</h4>
                    <p className="text-slate-600 mb-6">담당자가 확인 후 빠른 시일 내에<br/>연락드리겠습니다.</p>
                    <button 
                        onClick={() => setStatus('idle')}
                        className="text-sm text-sky-600 font-semibold hover:text-sky-700 underline underline-offset-4"
                    >
                        새로운 문의 작성하기
                    </button>
                </div>
            ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">이름</label>
                    <input 
                        type="text" 
                        name="name"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" 
                        placeholder="홍길동" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">연락처</label>
                    <input 
                        type="tel" 
                        name="phone"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" 
                        placeholder="010-1234-5678" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">희망 국가 / 직종</label>
                    <input 
                        type="text" 
                        name="interest"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" 
                        placeholder="예: 사우디항공 / 승무원" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">문의 내용</label>
                    <textarea 
                        name="message"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none h-32 resize-none transition-shadow" 
                        placeholder="궁금하신 내용을 입력해주세요."
                    ></textarea>
                </div>
                
                {status === 'error' && (
                    <div className="flex items-center text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                        <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                        <span>전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.</span>
                    </div>
                )}

                <button 
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-slate-400 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center"
                >
                    {status === 'submitting' ? (
                        <>
                            <Loader2 className="animate-spin mr-2" size={20} />
                            전송 중...
                        </>
                    ) : (
                        '상담 신청하기'
                    )}
                </button>
                </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};