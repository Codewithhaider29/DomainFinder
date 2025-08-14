import React from 'react';
import { User, Mail, Phone, MapPin, Globe } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Information</h2>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700">
          <dl>
            <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                <User className="h-5 w-5 mr-2" />
                Full name
              </dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                John Doe
              </dd>
            </div>
            <div className="px-4 py-5 bg-gray-50 dark:bg-gray-700 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                <Mail className="h-5 w-5 mr-2" />
                Email address
              </dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                john.doe@example.com
              </dd>
            </div>
            <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                <Phone className="h-5 w-5 mr-2" />
                Phone number
              </dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                +1 (555) 123-4567
              </dd>
            </div>
            <div className="px-4 py-5 bg-gray-50 dark:bg-gray-700 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                <MapPin className="h-5 w-5 mr-2" />
                Address
              </dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                123 Main St, Suite 100<br />
                San Francisco, CA 94105
              </dd>
            </div>
            <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                <Globe className="h-5 w-5 mr-2" />
                Registered Domains
              </dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                <ul className="border border-gray-200 dark:border-gray-600 rounded-md divide-y divide-gray-200 dark:divide-gray-600">
                  <li className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                    <div className="w-0 flex-1 flex items-center">
                      example.com
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <button className="font-medium text-blue-600 hover:text-blue-500">
                        Manage
                      </button>
                    </div>
                  </li>
                  <li className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                    <div className="w-0 flex-1 flex items-center">
                      mydomain.io
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <button className="font-medium text-blue-600 hover:text-blue-500">
                        Manage
                      </button>
                    </div>
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Profile;