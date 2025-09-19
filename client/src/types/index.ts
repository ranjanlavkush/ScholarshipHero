export interface Translation {
  [key: string]: {
    [language: string]: string;
  };
}

export interface AccountStatus {
  isDbtenabled: boolean;
  aadhaarSeeded: boolean;
  accountActive: boolean;
  message: string;
  nextSteps: string[];
}

export interface EligibilityResult {
  eligible: boolean;
  scholarships: any[];
  totalAmount: number;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface VideoData {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: string;
  category: string;
  languages: string[];
  subtitles?: Record<string, string>;
}

export interface BankData {
  id: string;
  name: string;
  code?: string;
  isDbtEnabled: boolean;
  branches: Array<{
    name: string;
    address: string;
    lat: number;
    lng: number;
    phone?: string;
  }>;
}

export interface ScholarshipData {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  type: string;
  category?: string;
  minIncome: number;
  maxIncome?: number;
  minAmount: number;
  maxAmount?: number;
  eligibilityCriteria: Record<string, string[]>;
  applicationPeriod: {
    start: string;
    end: string;
    status: string;
  };
}

export interface Faq {
  id: string;
  question: Record<string, string> | string;
  answer: Record<string, string> | string;
  category?: string;
  order?: number;
  isActive?: boolean;
  createdAt?: Date;
}
