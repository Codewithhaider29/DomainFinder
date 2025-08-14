import React from 'react';

interface FiltersProps {
  onFilterChange: (filters: any) => void;
}

const Filters: React.FC<FiltersProps> = ({ onFilterChange }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">TLD</label>
          <select 
            className="w-full rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-900 py-2 px-3"
            onChange={(e) => onFilterChange({ tld: e.target.value })}
          >
            <option value="">All TLDs</option>
            <option value=".com">.com</option>
            <option value=".net">.net</option>
            <option value=".org">.org</option>
            <option value=".io">.io</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Price Range</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-1/2 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-900 py-2 px-3"
              onChange={(e) => onFilterChange({ minPrice: e.target.value })}
            />
            <input
              type="number"
              placeholder="Max"
              className="w-1/2 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-900 py-2 px-3"
              onChange={(e) => onFilterChange({ maxPrice: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Length</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-1/2 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-900 py-2 px-3"
              onChange={(e) => onFilterChange({ minLength: e.target.value })}
            />
            <input
              type="number"
              placeholder="Max"
              className="w-1/2 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-900 py-2 px-3"
              onChange={(e) => onFilterChange({ maxLength: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500"
                onChange={(e) => onFilterChange({ available: e.target.checked })}
              />
              <span className="ml-2">Available</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500"
                onChange={(e) => onFilterChange({ expiring: e.target.checked })}
              />
              <span className="ml-2">Expiring Soon</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;