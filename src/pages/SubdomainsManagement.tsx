import React from 'react';
import { Network, Settings, Shield, RefreshCw } from 'lucide-react';

export default function SubdomainsManagement() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <Network className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Subdomains Management</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Efficiently manage and organize your domain structure
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Add New Subdomain</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Subdomain"
                className="rounded-md border border-gray-300 p-2"
              />
              <select className="rounded-md border border-gray-300 p-2">
                <option>Select Domain</option>
                <option>example.com</option>
                <option>mydomain.com</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                Add Subdomain
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Active Subdomains</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Subdomain</th>
                  <th className="text-left py-3">Parent Domain</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3">blog</td>
                  <td>example.com</td>
                  <td>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                      Active
                    </span>
                  </td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Settings className="h-5 w-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        <Shield className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">store</td>
                  <td>example.com</td>
                  <td>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                      Active
                    </span>
                  </td>
                  <td>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Settings className="h-5 w-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        <Shield className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <RefreshCw className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">DNS Management</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Easily manage DNS records for all your subdomains from a single dashboard.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Shield className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">SSL Protection</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Secure all your subdomains with wildcard SSL certificates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}