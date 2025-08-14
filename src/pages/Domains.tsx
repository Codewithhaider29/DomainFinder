import React, { useState } from 'react';
import Filters from '../components/Filters';
import DomainCard from '../components/DomainCard';

const Domains: React.FC = () => {
  const [domains] = useState([
    {
      domain: 'example.com',
      available: true,
      price: '$999',
      expiryDate: '2024-12-31',
      registrar: 'GoDaddy'
    },
    {
      domain: 'business.io',
      available: false,
      expiryDate: '2024-06-15',
      registrar: 'Namecheap'
    },
    // Add more sample domains
  ]);

  const handleFilterChange = (filters: any) => {
    // Implement filter logic here
    console.log('Filters:', filters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Available & Expiring Domains</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Filters onFilterChange={handleFilterChange} />
        </div>
        
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((domain, index) => (
              <DomainCard key={index} {...domain} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Domains;