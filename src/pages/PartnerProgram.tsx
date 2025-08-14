import React from 'react';
import { Users, Award, TrendingUp } from 'lucide-react';

export default function Partners() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex flex-col items-center py-12">
      <div className="max-w-5xl w-full px-4">
        <h1 className="text-3xl font-bold text-center mb-8">Partner & Reseller Program</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 text-center">
            <Users className="h-10 w-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Reseller Benefits</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Earn competitive commissions and get exclusive access to premium domain features.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 text-center">
            <Award className="h-10 w-10 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Partner Support</h3>
            <p className="text-gray-600 dark:text-gray-300">
              24/7 dedicated support and comprehensive training materials.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 text-center">
            <TrendingUp className="h-10 w-10 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Growth Opportunities</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Scale your business with our proven domain reselling platform.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6">Join Our Partner Program</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Business Name</label>
              <input type="text" className="w-full rounded-md border border-gray-300 dark:border-gray-600 p-2 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500" placeholder="Enter your business name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" className="w-full rounded-md border border-gray-300 dark:border-gray-600 p-2 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500" placeholder="Enter your email" />
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition">Apply Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}