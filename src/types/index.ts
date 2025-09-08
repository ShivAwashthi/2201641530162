export interface UrlInput {
  originalUrl: string;
  customCode: string;
  expiryDate: string;
}

export interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortUrl: string;
  customCode?: string;
  expiryDate?: string;
  clicks: number;
  createdAt: string;
}

export interface ClickEvent {
  shortUrl: string;
  clicks: number;
  timestamp: string;
  referrer?: string;
  location: string;
}

export interface AnalyticsData {
  totalClicks: number;
  activeLinks: number;
  avgDailyClicks: number;
  recentClicks: ClickEvent[];
}