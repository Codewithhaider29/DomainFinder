import React, { useState } from 'react';
import { Search, Check, X } from 'lucide-react';

const DomainSearch: React.FC = () => {
  const [domain, setDomain] = useState('');
  const [results, setResults] = useState<Array<{ domain: string; available: boolean }>>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate domain search results
    const tlds = ['.com', '.net', '.org', '.io'];
    const newResults = tlds.map(tld => ({
      domain: domain + tld,
      available: Math.random() > 0.5
    }));
    setResults(newResults);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter your desired domain name"
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Search
        </button>
      </form>

      {results.length > 0 && (
        <div className="mt-8 space-y-4">
          {results.map((result, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow"
            >
              <div className="flex items-center">
                {result.available ? (
                  <Check className="h-5 w-5 text-green-500" />
                ) : (
                  <X className="h-5 w-5 text-red-500" />
                )}
                <span className="ml-3 text-lg font-medium dark:text-white">{result.domain}</span>
              </div>
              {result.available && (
                <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                  Register
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DomainSearch;