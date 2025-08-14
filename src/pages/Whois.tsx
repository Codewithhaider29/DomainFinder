import React, { useState } from 'react';
import { Search, Globe } from 'lucide-react';

const Whois: React.FC = () => {
  const [domain, setDomain] = useState('');
  const [whoisData, setWhoisData] = useState<null | {
    registrar: string;
    createdDate: string;
    expiryDate: string;
    status: string;
    nameservers: string[];
  }>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate WHOIS lookup
    setWhoisData({
      registrar: 'Example Registrar, Inc.',
      createdDate: '2020-01-01',
      expiryDate: '2024-01-01',
      status: 'Active',
      nameservers: ['ns1.example.com', 'ns2.example.com'],
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">WHOIS Lookup</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get detailed information about any domain name
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter domain name (e.g., example.com)"
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>
      </form>

      {whoisData && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Domain Information</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Registration Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Registrar</p>
                  <p className="font-medium">{whoisData.registrar}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                  <p className="font-medium">{whoisData.status}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Created Date</p>
                  <p className="font-medium">{whoisData.createdDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Expiry Date</p>
                  <p className="font-medium">{whoisData.expiryDate}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Nameservers</h3>
              <ul className="space-y-1">
                {whoisData.nameservers.map((ns, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300">{ns}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Whois;