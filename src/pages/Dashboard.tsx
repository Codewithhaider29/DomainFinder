import React, { useState } from 'react';
import { Search, Globe, Clock, Star } from 'lucide-react';

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-800 min-h-screen">
        <main className="max-w-7xl mx-auto px-4 py-6">
          {/* Search Section */}
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for domains..."
                    className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
                </div>
              </div>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-all duration-300">
                Search
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Available Domains</h3>
                <Globe className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-3xl font-bold mt-2">1,234</p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Recent Searches</h3>
                <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <p className="text-3xl font-bold mt-2">56</p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Saved Domains</h3>
                <Star className="h-6 w-6 text-yellow-500" />
              </div>
              <p className="text-3xl font-bold mt-2">23</p>
            </div>
          </div>

          {/* Recent Searches Table */}
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-300 dark:border-gray-600">
              <h2 className="text-xl font-bold">Recent Searches</h2>
            </div>
            <div className="divide-y divide-gray-300 dark:divide-gray-600">
              {[  
                { domain: 'example.com', status: 'Available', price: '$12.99' },
                { domain: 'mydomain.net', status: 'Taken', price: '-' },
                { domain: 'newproject.io', status: 'Available', price: '$29.99' },
                { domain: 'startupname.co', status: 'Available', price: '$19.99' },
              ].map((item, index) => (
                <div key={index} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{item.domain}</h3>
                      <span className={`text-sm ${
                        item.status === 'Available' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{item.price}</p>
                      {item.status === 'Available' && (
                        <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                          Buy Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
