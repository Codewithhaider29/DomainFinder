import React, { useState } from 'react';
import { Search, Star, DollarSign, Globe, Filter, ArrowUpDown, Clock } from 'lucide-react';

export default function PremiumDomains() {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const domains = [
    {
      name: 'tech.com',
      price: 50000,
      category: 'Technology',
      description: 'Premium one-word domain perfect for tech companies',
      traffic: '50k/month',
      age: '25 years',
    },
    {
      name: 'invest.io',
      price: 25000,
      category: 'Finance',
      description: 'Short, memorable domain for investment platforms',
      traffic: '30k/month',
      age: '8 years',
    },
    {
      name: 'travel.net',
      price: 35000,
      category: 'Travel',
      description: 'Premium domain for travel industry',
      traffic: '45k/month',
      age: '20 years',
    },
    {
      name: 'crypto.io',
      price: 45000,
      category: 'Cryptocurrency',
      description: 'Perfect for cryptocurrency and blockchain projects',
      traffic: '60k/month',
      age: '5 years',
    },
    {
      name: 'health.com',
      price: 75000,
      category: 'Healthcare',
      description: 'Premium domain for healthcare industry',
      traffic: '80k/month',
      age: '22 years',
    },
    {
      name: 'startup.co',
      price: 15000,
      category: 'Business',
      description: 'Ideal for startup companies and incubators',
      traffic: '25k/month',
      age: '7 years',
    },
  ];

  const filteredDomains = domains
    .filter(domain => {
      const matchesSearch = domain.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          domain.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = priceFilter === 'all' ||
                          (priceFilter === 'under20k' && domain.price < 20000) ||
                          (priceFilter === '20k-50k' && domain.price >= 20000 && domain.price <= 50000) ||
                          (priceFilter === 'over50k' && domain.price > 50000);
      return matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
    });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Premium Domain Collection
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover exclusive, high-value domains for your next big project
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search domains..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Price Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Prices</option>
                <option value="under20k">Under $20,000</option>
                <option value="20k-50k">$20,000 - $50,000</option>
                <option value="over50k">Over $50,000</option>
              </select>
            </div>

            {/* Sort Order */}
            <button
              onClick={() => setSortOrder(current => current === 'asc' ? 'desc' : 'asc')}
              className="flex items-center justify-center px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
            >
              <ArrowUpDown className="h-5 w-5 mr-2" />
              Sort by Price ({sortOrder === 'asc' ? 'Low to High' : 'High to Low'})
            </button>
          </div>
        </div>

        {/* Domain Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDomains.map((domain, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {domain.name}
                    </h2>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                      {domain.category}
                    </span>
                  </div>
                  <Star className="h-6 w-6 text-yellow-500" />
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {domain.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Globe className="h-5 w-5 mr-2" />
                    Traffic: {domain.traffic}
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Clock className="h-5 w-5 mr-2" />
                    Age: {domain.age}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <DollarSign className="h-6 w-6 text-green-500" />
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${domain.price.toLocaleString()}
                    </span>
                  </div>
                  <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                    Make Offer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDomains.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-300">
              No domains found matching your criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}