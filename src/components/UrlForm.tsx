import React, { useState } from 'react';
import { Plus, Trash2, Calendar, Code } from 'lucide-react';
import { UrlInput, ShortenedUrl } from '../types';
import { shortenUrls } from '../services/api';

interface UrlFormProps {
  onUrlsShortened: (urls: ShortenedUrl[]) => void;
}

const UrlForm: React.FC<UrlFormProps> = ({ onUrlsShortened }) => {
  const [urls, setUrls] = useState<UrlInput[]>([
    { originalUrl: '', customCode: '', expiryDate: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const addUrlInput = () => {
    if (urls.length < 5) {
      setUrls([...urls, { originalUrl: '', customCode: '', expiryDate: '' }]);
    }
  };

  const removeUrlInput = (index: number) => {
    if (urls.length > 1) {
      setUrls(urls.filter((_, i) => i !== index));
    }
  };

  const updateUrl = (index: number, field: keyof UrlInput, value: string) => {
    const updatedUrls = [...urls];
    updatedUrls[index] = { ...updatedUrls[index], [field]: value };
    setUrls(updatedUrls);
  };

  const validateUrls = (): boolean => {
    const newErrors: string[] = [];
    
    urls.forEach((url, index) => {
      if (!url.originalUrl.trim()) {
        newErrors.push(`URL ${index + 1} is required`);
      } else if (!isValidUrl(url.originalUrl)) {
        newErrors.push(`URL ${index + 1} is not valid`);
      }
      
      if (url.customCode && !/^[a-zA-Z0-9-_]+$/.test(url.customCode)) {
        newErrors.push(`Custom code ${index + 1} can only contain letters, numbers, hyphens, and underscores`);
      }
      
      if (url.expiryDate && new Date(url.expiryDate) <= new Date()) {
        newErrors.push(`Expiry date ${index + 1} must be in the future`);
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateUrls()) return;

    setLoading(true);
    try {
      const result = await shortenUrls(urls);
      onUrlsShortened(result);
      setUrls([{ originalUrl: '', customCode: '', expiryDate: '' }]);
      setErrors([]);
    } catch (error) {
      setErrors(['Failed to shorten URLs. Please try again.']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {urls.map((url, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">URL {index + 1}</h3>
              {urls.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeUrlInput(index)}
                  className="text-red-600 hover:text-red-700 p-1 rounded-md hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original URL *
                </label>
                <input
                  type="url"
                  value={url.originalUrl}
                  onChange={(e) => updateUrl(index, 'originalUrl', e.target.value)}
                  placeholder="https://example.com/very/long/url"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Code className="inline h-4 w-4 mr-1" />
                    Custom Short Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={url.customCode}
                    onChange={(e) => updateUrl(index, 'customCode', e.target.value)}
                    placeholder="my-custom-code"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={url.expiryDate}
                    onChange={(e) => updateUrl(index, 'expiryDate', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-red-800 mb-2">Please fix the following errors:</h4>
            <ul className="list-disc list-inside text-sm text-red-700">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between">
          {urls.length < 5 && (
            <button
              type="button"
              onClick={addUrlInput}
              className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Another URL</span>
            </button>
          )}

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Shortening...' : 'Shorten URLs'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UrlForm;