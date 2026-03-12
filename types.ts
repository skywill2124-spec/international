export type PageView = 'home' | 'jobs' | 'ai-consult' | 'about' | 'contact' | 'cv-support' | 'admin';

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  isActive: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  location: string;
  country: string;
  type: string;
  salary: string;
  description: string;
  postedDate: string;
  tags: string[];
  // New fields for detailed flyer view
  requirements?: string[];
  benefits?: string[];
  schedule?: string[];
  flyerImage?: string; // URL for the right-side image
  logos?: string[]; // Names of partners to display logos for
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}