import React, { useState } from 'react';
import { Star, X, ShoppingCart } from 'lucide-react';

interface Domain {
  name: string;
  price: string;
  available: boolean;
  rating: number;
  description: string;
  uses: string[];
  registrationYear: number;
  age: number;
  registrar: string;
}

const TrendingDomains: React.FC = () => {
  const domains: Domain[] = [
    { name: 'crypto.ai', price: '$2,999', available: true, rating: 4.5, description: 'A premium domain for AI and crypto projects.', uses: ['Crypto trading', 'AI financial tools', 'Blockchain services'], registrationYear: 2020, age: 4, registrar: 'GoDaddy' },
    { name: 'metaverse.io', price: '$5,499', available: false, rating: 3.8, description: 'Perfect for metaverse and virtual reality businesses.', uses: ['VR apps', 'NFT platforms'], registrationYear: 2018, age: 6, registrar: 'Namecheap' },
    { name: 'blockchain.app', price: '$3,999', available: true, rating: 4.2, description: 'Best for blockchain and decentralized apps.', uses: ['Smart contracts', 'DeFi apps'], registrationYear: 2021, age: 3, registrar: 'Google Domains' },
    { name: 'nft.store', price: '$1,999', available: true, rating: 3.5, description: 'Great for NFT marketplace.', uses: ['NFT auctions', 'Web3 commerce'], registrationYear: 2019, age: 5, registrar: 'Bluehost' },
    { name: 'ai.tools', price: '$4,499', available: true, rating: 4.8, description: 'Ideal for AI-powered tools.', uses: ['Machine learning', 'Data science'], registrationYear: 2020, age: 4, registrar: 'GoDaddy' },
    { name: 'vrworld.com', price: '$7,299', available: false, rating: 3.9, description: 'Best for VR applications.', uses: ['Gaming', 'Virtual worlds'], registrationYear: 2017, age: 7, registrar: 'Namecheap' },
    { name: 'defi.finance', price: '$6,999', available: true, rating: 4.7, description: 'For decentralized finance projects.', uses: ['Lending platforms', 'Yield farming'], registrationYear: 2021, age: 3, registrar: 'Google Domains' },
    { name: 'techstartups.net', price: '$3,200', available: true, rating: 4.0, description: 'Perfect for tech startups.', uses: ['Startup incubators', 'Tech blogs'], registrationYear: 2019, age: 5, registrar: 'Bluehost' },
  ];

  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Trending Domains
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {domain.name}
              </h3>

              {/* Availability */}
              <p className={`text-sm font-medium ${domain.available ? 'text-green-600' : 'text-red-500'}`}>
                {domain.available ? 'Available' : 'Taken'}
              </p>

              {/* Star Rating with Hover */}
              <div className="relative flex items-center mt-2 group">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 transition-colors ${i < Math.round(domain.rating) ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-500'}`}
                  />
                ))}
                <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {domain.rating.toFixed(1)}
                </span>
              </div>

              {/* Price */}
              <p className="text-blue-600 dark:text-blue-400 font-bold mt-2">
                {domain.price}
              </p>

              {/* Buttons */}
              <div className="mt-4 flex gap-2">
                <button
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  onClick={() => setSelectedDomain(domain)}
                >
                  View Details
                </button>
                {domain.available && (
                  <button
                    className="w-full bg-green-600 flex items-center justify-center gap-2 text-white py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
                    onClick={() => setSelectedDomain(domain)}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Buy Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Domain Details */}
      {selectedDomain && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedDomain.name}
              </h3>
              <button onClick={() => setSelectedDomain(null)} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{selectedDomain.description}</p>

            <p className="mt-4 font-bold text-lg text-blue-600 dark:text-blue-400">
              Price: {selectedDomain.price}
            </p>

            {/* Availability */}
            <p className={`mt-2 text-sm font-medium ${selectedDomain.available ? 'text-green-600' : 'text-red-500'}`}>
              {selectedDomain.available ? 'Available' : 'Currently Taken'}
            </p>

            {/* Uses */}
            <p className="mt-3 text-gray-700 dark:text-gray-300">
              <strong>Best Uses:</strong> {selectedDomain.uses.join(', ')}
            </p>

            {/* Additional Info */}
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              <strong>Registered:</strong> {selectedDomain.registrationYear} <br />
              <strong>Domain Age:</strong> {selectedDomain.age} years <br />
              <strong>Registrar:</strong> {selectedDomain.registrar}
            </p>

            {/* Buttons */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setSelectedDomain(null)}
                className="w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition-colors duration-300"
              >
                Close
              </button>
              {selectedDomain.available && (
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors duration-300">
                  Buy Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendingDomains;
