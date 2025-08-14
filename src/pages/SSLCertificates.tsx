import React from 'react';
import { Shield, CheckCircle, Lock, Award } from 'lucide-react';

const sslPlans = [
  {
    title: "Basic SSL",
    price: "$29/year",
    features: [
      "Domain Validation",
      "256-bit Encryption",
      "Browser Trust Indicator",
      "24/7 Support"
    ]
  },
  {
    title: "Business SSL",
    price: "$199/year",
    features: [
      "Organization Validation",
      "256-bit Encryption",
      "Business Authentication",
      "Priority Support",
      "Warranty Coverage"
    ]
  },
  {
    title: "Extended SSL",
    price: "$299/year",
    features: [
      "Extended Validation",
      "Green Address Bar",
      "Highest Trust Level",
      "Business Authentication",
      "$1.5M Warranty",
      "Priority Support"
    ]
  }
];

export default function SSLCertificates() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">SSL Certificates</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Secure your website with industry-leading SSL certificates
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {sslPlans.map((plan, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{plan.title}</h3>
              <p className="text-3xl font-bold text-blue-600 mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Lock className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Why Choose Our SSL?</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our SSL certificates provide the highest level of encryption and security for your website,
              ensuring your visitors' data remains protected.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Award className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Trusted Security</h3>
            <p className="text-gray-600 dark:text-gray-300">
              All our SSL certificates are backed by leading certificate authorities and come with
              warranty protection for your peace of mind.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}