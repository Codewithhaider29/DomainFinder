import React from 'react';
import { Check, X } from 'lucide-react';

interface DomainCardProps {
  domain: string;
  available: boolean;
  price?: string;
  expiryDate?: string;
  registrar?: string;
}

const DomainCard: React.FC<DomainCardProps> = ({
  domain,
  available,
  price,
  expiryDate,
  registrar
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{domain}</h3>
        {available ? (
          <Check className="h-6 w-6 text-green-500" />
        ) : (
          <X className="h-6 w-6 text-red-500" />
        )}
      </div>
      
      {price && (
        <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-2">
          {price}
        </p>
      )}
      
      {expiryDate && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
          Expires: {expiryDate}
        </p>
      )}
      
      {registrar && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Registrar: {registrar}
        </p>
      )}
      
      <div className="mt-4">
        {available ? (
          <button className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors duration-300">
            Register Now
          </button>
        ) : (
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            Make Offer
          </button>
        )}
      </div>
    </div>
  );
};

export default DomainCard;