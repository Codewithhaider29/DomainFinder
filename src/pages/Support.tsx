import React from 'react';
import { HeadphonesIcon, MessageCircle, Book, Mail } from 'lucide-react';

export default function Support() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <HeadphonesIcon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">How can we help you?</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Get the support you need, when you need it
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <MessageCircle className="h-8 w-8 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Live Chat Support</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect with our support team instantly for real-time assistance.
            </p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Start Chat
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <Book className="h-8 w-8 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Knowledge Base</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Browse our comprehensive guides and documentation.
            </p>
            <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
              View Articles
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Contact Support</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full rounded-md border border-gray-300 p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full rounded-md border border-gray-300 p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea className="w-full rounded-md border border-gray-300 p-2 h-32"></textarea>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}