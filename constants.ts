import { JobListing } from './types';

export const COMPANY_NAME = "스카이윌인터내셔날";
export const COMPANY_TAGLINE = "Global Aviation & Hospitality Recruitment Experts";
export const COMPANY_PHONE = "070-8808-0635";
export const COMPANY_EMAIL = "skywill55@naver.com";
export const COMPANY_ADDRESS = "부산광역시 부산진구 서전로 25, 5층 502호";
export const COMPANY_BUSINESS_NUM = "843-92-02341";
export const COMPANY_LICENSE_NUM = "부산고용노동청(유)제2025-1호";

export const MOCK_JOBS: JobListing[] = [
  {
    id: 'saudia-korean-2026',
    title: '사우디항공 한국인 객실 승무원 선발채용 (Saudia Airlines Korean Cabin Crew)',
    location: '면접: 부산 / 근무지: 사우디아라비아',
    country: 'Saudi Arabia',
    type: 'Full-time / Cabin Crew',
    salary: 'Tax-free Salary + Allowances',
    description: '2026년 사우디항공 한국인 객실 승무원 선발채용. 서류 접수 기한: 2026년 3월 23일(월) 23시 59분까지. 면접 장소: 대한민국 부산.',
    postedDate: '2026-03-12',
    tags: ['Saudia', 'Cabin Crew', 'Female Only', 'Korean Nationality', 'Busan Interview'],
    requirements: [
        '한국 국적의 만 21-29세의 여성',
        '고등학교 졸업 이상 학력',
        '능숙한 영어회화 가능자',
        '암리치 212CM 이상',
        '유니폼 착용시 보이는 문신이나 흉터가 없어야함'
    ],
    schedule: [
        '서류 접수 기한: 2026년 3월 23일(월) 23시 59분까지',
        '면접 일시 (스크리닝): 2026년 3월 말 예정',
        '면접 일시 (사우디항공 본 면접): 2026년 4월 3일(금) ~ 5일(일)',
        '면접 장소: 대한민국 부산',
        '신청방법: 홈페이지 (https://skywillinter.netlify.app/) 에서 접수',
        '채용 관련 문의: 051-809-5551'
    ],
    logos: ['Saudia', 'Binawan', 'SkyWill']
  },
  {
    id: 'gulf-2025',
    title: 'Gulf Air Cabin Crew Recruitment',
    location: 'Manama, Bahrain',
    country: 'Bahrain',
    type: 'Full-time / Cabin Crew',
    salary: 'Attractive Tax-free Salary + Housing',
    description: '2025 Recruitment. Requirements: Female (South Korean Only), Age 21-30. Benefits: Accommodation provided, Medical insurance, International layover.',
    postedDate: '2025-01-27',
    tags: ['Gulf Air', 'Cabin Crew', 'Female Only', 'Mandarin Advantage'],
    flyerImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000&auto=format&fit=crop', // Placeholder for Gulf Air crew
    logos: ['Binawan', 'Gulf Air', 'SkyWill'],
    requirements: [
      'Female (South Korean Nationality only)',
      'Minimum High School Graduate',
      'Age 21 - 30 years',
      'Minimum height 160 cm in propotion weight',
      'Fluent in English',
      'Able to speak Mandarin will be advantage',
      'No visible tattoos or scars'
    ],
    benefits: [
      'Attractive salary',
      'International layover',
      'Medical insurance',
      'Accomodation provided',
      'Annual leave'
    ]
  },
  {
    id: 'me-ground-2025',
    title: "Middle East Int'l Airport Ground Staff",
    location: 'UAE / Qatar / Saudi Arabia',
    country: 'Middle East',
    type: 'Full-time / Ground Staff',
    salary: 'Tax-free Salary + Full Package',
    description: 'Recruiting for Passenger Service Agents at major international airports in the Middle East.',
    postedDate: '2025-02-15',
    tags: ['Ground Staff', 'Airport', 'Middle East', 'Customer Service'],
    requirements: [
        'Fluent in English (Speaking & Writing)',
        'Customer Service Oriented',
        'Willing to work on shifts',
        'No visible tattoos'
    ],
    benefits: [
        'Tax-free Salary',
        'Shared Accommodation / Allowance',
        'Transportation provided',
        'Flight tickets'
    ]
  },
  {
    id: 'saudia-bali-2025',
    title: 'Saudia Airlines Cabin Crew (Bali Assessment)',
    location: 'Jeddah/Riyadh (Base) | Event: Bali',
    country: 'Saudi Arabia',
    type: 'Full-time / Cabin Crew',
    salary: 'Tax-free Salary + Allowances',
    description: 'Event: Feb 9th, 2025 in Bali, Indonesia. Requirements: Female (South Korean Only), Age 21-29.',
    postedDate: '2025-01-27',
    tags: ['Saudia', 'Cabin Crew', 'Female Only', 'Bali Event'],
    requirements: [
        'Female (South Korean Only)',
        'Age 21-29',
        'Arm reach 212cm (tiptoes)',
        'High School Graduate',
        'English Proficiency'
    ],
    benefits: [
        'Competitive Tax-free Salary',
        'Free fully furnished accommodation',
        'Transportation',
        'Medical Insurance'
    ]
  },
  {
    id: 'oman-cabin-2025',
    title: 'Oman Air Cabin Crew Recruitment',
    location: 'Muscat, Oman',
    country: 'Oman',
    type: 'Full-time / Cabin Crew',
    salary: 'Tax-free Salary + Full Package',
    description: 'Join the World Class Team at Oman Air. Requirements: Age 21-31, Height min 157cm.',
    postedDate: '2025-02-20',
    tags: ['Oman Air', 'Cabin Crew', 'Muscat', 'Tax-free'],
    requirements: [
        'Age 21-31',
        'Height min 157cm',
        'Proficient in English',
        'Swimming ability'
    ],
    benefits: [
        'Tax-free Salary',
        'Furnished accommodation',
        'Worldwide travel benefits',
        'Medical insurance'
    ]
  },
  {
    id: 'dubai-hotel',
    title: 'Luxury Hotel Front Office',
    location: 'Dubai, UAE',
    country: 'UAE',
    type: 'Hospitality',
    salary: 'AED 4,000 + Service Charge',
    description: 'Front Desk Agents for 5-star property in Downtown Dubai.',
    postedDate: '2024-12-10',
    tags: ['Hotel', 'Front Office', 'Dubai'],
    requirements: [
        'Min 1 year experience in 4-5 star hotel',
        'Fluent English',
        'Groomed appearance'
    ],
    benefits: [
        'AED 4,000 Basic',
        'Service Charge & Tips',
        'Accommodation & Meals',
        'Visa provided'
    ]
  },
  {
    id: 'qatar-fnb',
    title: 'F&B Service Crew',
    location: 'Doha, Qatar',
    country: 'Qatar',
    type: 'Premium Resort',
    salary: 'Tax-free + Tips',
    description: 'Waitstaff and Baristas needed for high-end resort.',
    postedDate: '2024-12-05',
    tags: ['Hospitality', 'F&B', 'Qatar'],
    requirements: [
        'Positive Attitude',
        'English communication skills',
        'Team player'
    ],
    benefits: [
        'Competitive Salary',
        'Tips & Service Charge',
        'Housing & Transport',
        'Duty Meals'
    ]
  }
];