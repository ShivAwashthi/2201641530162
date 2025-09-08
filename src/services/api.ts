import { UrlInput, ShortenedUrl, AnalyticsData } from '../types';

// Mock API service - replace with actual API calls when backend is ready
const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'https://api.shortlink.com';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data store (in a real app, this would be handled by the backend)
let mockShortenedUrls: ShortenedUrl[] = [
  {
    id: '1',
    originalUrl: 'https://example.com/very/long/url/with/many/parameters',
    shortUrl: 'https://short.ly/abc123',
    clicks: 45,
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    originalUrl: 'https://github.com/user/repository/pulls/123',
    shortUrl: 'https://short.ly/gh-pr',
    customCode: 'gh-pr',
    clicks: 23,
    createdAt: '2024-01-14T15:45:00Z',
    expiryDate: '2024-06-01T00:00:00Z'
  }
];

export const shortenUrls = async (urls: UrlInput[]): Promise<ShortenedUrl[]> => {
  await delay(1000); // Simulate API call
  
  const shortened = urls.map((url, index) => ({
    id: Math.random().toString(36).substr(2, 9),
    originalUrl: url.originalUrl,
    shortUrl: `https://short.ly/${url.customCode || Math.random().toString(36).substr(2, 6)}`,
    customCode: url.customCode || undefined,
    expiryDate: url.expiryDate || undefined,
    clicks: 0,
    createdAt: new Date().toISOString()
  }));
  
  // Add to mock store
  mockShortenedUrls = [...mockShortenedUrls, ...shortened];
  
  return shortened;
};

export const getAnalytics = async (): Promise<AnalyticsData> => {
  await delay(800); // Simulate API call
  
  const totalClicks = mockShortenedUrls.reduce((sum, url) => sum + url.clicks, 0);
  const activeLinks = mockShortenedUrls.filter(url => 
    !url.expiryDate || new Date(url.expiryDate) > new Date()
  ).length;
  
  const recentClicks = mockShortenedUrls.map(url => ({
    shortUrl: url.shortUrl,
    clicks: url.clicks,
    timestamp: url.createdAt,
    referrer: Math.random() > 0.5 ? 'Google' : undefined,
    location: ['New York, US', 'London, UK', 'Tokyo, JP', 'Berlin, DE'][Math.floor(Math.random() * 4)]
  })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  return {
    totalClicks,
    activeLinks,
    avgDailyClicks: Math.round(totalClicks / 30),
    recentClicks: recentClicks.slice(0, 10)
  };
};

// Function to integrate with actual backend microservice
export const configureApiEndpoint = (baseUrl: string) => {
  // This would be used to configure the actual API endpoint
  console.log(`API configured to use: ${baseUrl}`);
};

// Example of how to replace with actual API calls:
/*
export const shortenUrls = async (urls: UrlInput[]): Promise<ShortenedUrl[]> => {
  const response = await fetch(`${API_BASE_URL}/shorten`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ urls }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to shorten URLs');
  }
  
  return response.json();
};

export const getAnalytics = async (): Promise<AnalyticsData> => {
  const response = await fetch(`${API_BASE_URL}/analytics`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch analytics');
  }
  
  return response.json();
};
*/