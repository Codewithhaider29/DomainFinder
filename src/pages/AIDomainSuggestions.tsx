import React, { useState } from 'react';
import { Brain, Search, Sparkles, Target } from 'lucide-react';

export default function AIDomainSuggestions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [industry, setIndustry] = useState('');

  const suggestedDomains = [
    {
      name: "techwave.ai",
      available: true,
      price: "$12.99/year",
      score: 98
    },
    {
      name: "aiplatform.tech",
      available: true,
      price: "$14.99/year",
      score: 95
    },
    {
      name: "smartdomain.io",
      available: false,
      price: "-",
      score: 92
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">AI Domain Suggestions</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Let our AI help you find the perfect domain name
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="col-span-2">
              <input
                type="text"
                placeholder="Enter your business name or keywords"
                className="w-full rounded-md border border-gray-300 p-2"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="rounded-md border border-gray-300 p-2"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              <option value="">Select Industry</option>
              <option value="tech">Technology</option>
              <option value="health">Healthcare</option>
              <option value="finance">Finance</option>
              <option value="retail">Retail</option>
            </select>
          </div>
          <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center">
            <Search className="h-5 w-5 mr-2" />
            Generate Suggestions
          </button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">AI-Generated Suggestions</h2>
          <div className="space-y-4">
            {suggestedDomains.map((domain, index) => (
              <div key={index} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center">
                  <Sparkles className="h-5 w-5 text-yellow-500 mr-2" />
                  <div>
                    <h3 className="font-semibold">{domain.name}</h3>
                    <div className="flex items-center mt-1">
                      <span className={`text-sm ${domain.available ? 'text-green-600' : 'text-red-600'}`}>
                        {domain.available ? 'Available' : 'Taken'}
                      </span>
                      <span className="mx-2">•</span>
                      <span className="text-sm text-gray-600">{domain.price}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4">
                    <div className="text-sm text-gray-600">AI Score</div>
                    <div className="font-semibold text-blue-600">{domain.score}%</div>
                  </div>
                  {domain.available && (
                    <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                      Register
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Brain className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Suggestions</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our AI analyzes millions of domains to suggest the best options for your business.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Target className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Industry-Specific</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get domain suggestions tailored to your specific industry and business type.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Sparkles className="h-8 w-8 text-yellow-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Availability Check</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Instant domain availability check with alternative suggestions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}