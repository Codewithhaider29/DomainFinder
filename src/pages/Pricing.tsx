import React from "react";
import { useNavigate } from "react-router-dom";
import { Check, Star, Crown, Zap, Shield } from "lucide-react";

export default function Pricing() {
  const navigate = useNavigate(); // Hook for navigation

  const tiers = [
    {
      name: "Basic",
      price: "$9.99",
      description: "Perfect for individuals and small projects",
      icon: Shield,
      features: [
        "Single domain registration",
        "Basic DNS management",
        "Email forwarding",
        "24/7 support",
      ],
      domains: [
        { name: "startupbasic.com", price: "$9.99" },
        { name: "simplesite.net", price: "$12.99" },
      ],
    },
    {
      name: "Premium",
      price: "$24.99",
      description: "Ideal for businesses and professionals",
      icon: Crown,
      featured: true,
      features: [
        "Multiple domain registration",
        "Advanced DNS management",
        "SSL certificates included",
        "Priority support",
        "Domain privacy protection",
        "Auto-renewal service",
      ],
      domains: [
        { name: "premium.com", price: "$999.99" },
        { name: "business.io", price: "$499.99" },
        { name: "enterprise.co", price: "$799.99" },
      ],
    },
    {
      name: "Enterprise",
      price: "$49.99",
      description: "For large organizations and domain portfolios",
      icon: Zap,
      features: [
        "Bulk domain management",
        "Custom DNS configurations",
        "Advanced security features",
        "Dedicated account manager",
        "API access",
        "Custom solutions",
        "Premium DNS",
      ],
      domains: [
        { name: "global.com", price: "$2,999.99" },
        { name: "worldwide.net", price: "$1,999.99" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Perfect Domain Plan
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Find the perfect plan for your domain needs
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden ${
                tier.featured
                  ? "ring-2 ring-blue-500 transform scale-105 z-10"
                  : ""
              }`}
            >
              {tier.featured && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {tier.name}
                  </h2>
                  <tier.icon className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {tier.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {tier.price}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    /month
                  </span>
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-gray-600 dark:text-gray-300"
                    >
                      <Check className="w-5 h-5 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {/* Navigate to Checkout Page */}
                <button
                  onClick={() => navigate(`/checkout?plan=${tier.name.toLowerCase()}`)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    tier.featured
                      ? "bg-blue-500 hover:bg-blue-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white"
                  }`}
                >
                  Get Started
                </button>
              </div>

              {/* Premium Domains Section */}
              <div className="bg-gray-50 dark:bg-gray-800 p-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Star className="w-5 h-5 text-yellow-500 mr-2" />
                  Premium Domains
                </h3>
                <div className="space-y-3">
                  {tier.domains.map((domain, domainIndex) => (
                    <div
                      key={domainIndex}
                      className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 rounded-lg"
                    >
                      <span className="text-gray-900 dark:text-white font-medium">
                        {domain.name}
                      </span>
                      <span className="text-blue-500 font-semibold">
                        {domain.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and bank transfers for your convenience.",
              },
              {
                question: "Can I upgrade or downgrade my plan later?",
                answer:
                  "Yes, you can change your plan at any time. The new rate will be prorated based on your billing cycle.",
              },
              {
                question: "Is there a minimum contract period?",
                answer:
                  "No, all our plans are month-to-month with no long-term commitments required.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
