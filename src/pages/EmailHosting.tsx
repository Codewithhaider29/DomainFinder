import React from 'react';
import { Mail, Shield, Cloud, Zap } from 'lucide-react';

const emailPlans = [
  {
    name: "Basic",
    price: "$4.99",
    storage: "10GB",
    features: [
      "Custom Domain Email",
      "Webmail Access",
      "Mobile Sync",
      "Spam Protection"
    ]
  },
  {
    name: "Business",
    price: "$9.99",
    storage: "50GB",
    features: [
      "Everything in Basic",
      "Advanced Spam Protection",
      "Email Archiving",
      "Priority Support",
      "Custom Filtering Rules"
    ]
  },
  {
    name: "Enterprise",
    price: "$19.99",
    storage: "100GB",
    features: [
      "Everything in Business",
      "Advanced Security",
      "Admin Console",
      "API Access",
      "24/7 Support",
      "Custom Solutions"
    ]
  }
];

export default function EmailHosting() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <Mail className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Professional Email Hosting</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Enterprise-grade email hosting for your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {emailPlans.map((plan, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-blue-600">{plan.price}</span>
                <span className="text-gray-500">/month</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {plan.storage} Storage
              </p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300">
                    <Shield className="h-4 w-4 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                Choose Plan
              </button>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Cloud className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Cloud Storage</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Secure cloud storage for all your emails and attachments.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Shield className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Advanced Security</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Enterprise-grade security with spam and virus protection.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Zap className="h-8 w-8 text-yellow-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Fast Setup</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Quick and easy setup with instant activation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}