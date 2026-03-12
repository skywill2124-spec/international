import { useState, useEffect } from 'react';
import { Notice } from '../types';

const STORAGE_KEY = 'skywill_notices';

const INITIAL_NOTICES: Notice[] = [
  {
    id: '1',
    title: 'SkyWill 글로벌 채용 플랫폼 오픈 안내',
    content: 'SkyWill의 새로운 글로벌 채용 플랫폼이 오픈되었습니다. 다양한 중동 항공사 및 럭셔리 호텔 채용 정보를 확인하세요.',
    date: new Date().toISOString().split('T')[0],
    isActive: true,
  }
];

export const useNotices = () => {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    const storedNotices = localStorage.getItem(STORAGE_KEY);
    if (storedNotices) {
      try {
        setNotices(JSON.parse(storedNotices));
      } catch (e) {
        console.error('Failed to parse stored notices', e);
        setNotices(INITIAL_NOTICES);
      }
    } else {
      setNotices(INITIAL_NOTICES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTICES));
    }
  }, []);

  const saveNotices = (newNotices: Notice[]) => {
    setNotices(newNotices);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotices));
  };

  const addNotice = (notice: Notice) => {
    const updatedNotices = [notice, ...notices];
    saveNotices(updatedNotices);
  };

  const updateNotice = (updatedNotice: Notice) => {
    const updatedNotices = notices.map(n => n.id === updatedNotice.id ? updatedNotice : n);
    saveNotices(updatedNotices);
  };

  const deleteNotice = (id: string) => {
    const updatedNotices = notices.filter(n => n.id !== id);
    saveNotices(updatedNotices);
  };

  return { notices, addNotice, updateNotice, deleteNotice, saveNotices };
};
