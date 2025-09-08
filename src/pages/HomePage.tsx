import React, { useState } from 'react';
import UrlForm from '../components/UrlForm';
import ResultsDisplay from '../components/ResultsDisplay';
import { ShortenedUrl } from '../types';

const HomePage: React.FC = () => {
  const [shortenedUrls, setShortenedUrls] = useState<ShortenedUrl[]>([]);

  const handleUrlsShortened = (urls: ShortenedUrl[]) => {
    setShortenedUrls(urls);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Shorten Your URLs
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Create short, memorable links for your URLs. Shorten up to 5 URLs at once with optional custom codes and expiry dates.
        </p>
      </div>
      
      <UrlForm onUrlsShortened={handleUrlsShortened} />
      
      {shortenedUrls.length > 0 && (
        <ResultsDisplay urls={shortenedUrls} />
      )}
    </div>
  );
};

export default HomePage;