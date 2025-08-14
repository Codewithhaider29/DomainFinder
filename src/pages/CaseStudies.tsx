import React from 'react';
import { Briefcase, Building2, Globe2 } from 'lucide-react';

const caseStudies = [
  {
    title: "Enterprise Domain Migration",
    company: "Tech Solutions Inc.",
    description: "Successfully migrated 500+ domains with zero downtime",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    industry: "Technology",
    result: "99.9% uptime maintained"
  },
  {
    title: "Global Brand Protection",
    company: "Fashion Forward",
    description: "Secured 200+ domain variations across multiple TLDs",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    industry: "Retail",
    result: "100% brand protection"
  },
  {
    title: "Domain Portfolio Optimization",
    company: "StartUp Hub",
    description: "Optimized domain portfolio saving 40% on renewal costs",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    industry: "Startup Incubator",
    result: "40% cost reduction"
  }
];

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <Briefcase className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Success Stories</h1>
          <p className="text-gray-600 dark:text-gray-300">
            See how organizations achieve their domain management goals with DomainFinder
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
              <img 
                src={`${study.image}?auto=format&fit=crop&w=800&q=80`}
                alt={study.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <Building2 className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-sm text-gray-500">{study.industry}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{study.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{study.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-green-600">{study.result}</span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}