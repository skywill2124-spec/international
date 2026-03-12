import React from 'react';
import { PageView } from '../types';
import { COMPANY_NAME, COMPANY_ADDRESS, COMPANY_PHONE, COMPANY_BUSINESS_NUM, COMPANY_LICENSE_NUM, COMPANY_EMAIL } from '../constants';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-lg font-bold mb-4">{COMPANY_NAME}</h3>
            <p className="text-sm leading-relaxed mb-4">
              국외유료직업소개사업 등록번호: {COMPANY_LICENSE_NUM}<br/>
              사업자등록번호: {COMPANY_BUSINESS_NUM}<br/>
              개인정보관리책임자: 김시원<br/>
              주소: {COMPANY_ADDRESS}<br/>
              Email: {COMPANY_EMAIL}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">바로가기</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">홈</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">회사소개</button></li>
              <li><button onClick={() => onNavigate('jobs')} className="hover:text-white transition-colors">채용정보</button></li>
              <li><button onClick={() => onNavigate('cv-support')} className="hover:text-white transition-colors">채용지원</button></li>
              <li><button onClick={() => onNavigate('ai-consult')} className="hover:text-white transition-colors">AI 상담</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">고객센터</h4>
            <p className="text-lg font-bold text-white mb-2">{COMPANY_PHONE}</p>
            <p className="text-xs">
              평일 09:00 - 18:00<br/>
              (점심시간 12:00 - 13:00)<br/>
              주말 및 공휴일 휴무
            </p>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-white">이용약관</span>
            <span className="cursor-pointer hover:text-white">개인정보처리방침</span>
            <button onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">관리자</button>
          </div>
        </div>
      </div>
    </footer>
  );
};