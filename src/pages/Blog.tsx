import React, { useState } from 'react';
import { BookOpen, Calendar, User } from 'lucide-react';

const allBlogPosts = [
  {
    title: "How to Choose the Perfect Domain Name",
    excerpt: "Tips and strategies for selecting a domain name that works for your brand",
    author: "John Smith",
    date: "March 15, 2024",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d"
  },
  {
    title: "The Impact of AI on Domain Management",
    excerpt: "Exploring how artificial intelligence is transforming domain registration",
    author: "Sarah Johnson",
    date: "March 12, 2024",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e"
  },
  {
    title: "SSL Certificates: A Complete Guide",
    excerpt: "Everything you need to know about securing your domain",
    author: "Mike Wilson",
    date: "March 10, 2024",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
  },
  {
    title: "Why Your Business Needs a Custom Domain",
    excerpt: "A look into why custom domains increase brand trust and credibility",
    author: "Emily Davis",
    date: "March 5, 2024",
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"
  },
  {
    title: "Domain Flipping: How to Make Money Buying and Selling Domains",
    excerpt: "A guide on how to profit from domain investments",
    author: "Daniel Green",
    date: "March 1, 2024",
    image: "https://images.unsplash.com/photo-1522252234503-e356532cafd5"
  }
];

export default function Blog() {
  const [visiblePosts, setVisiblePosts] = useState(3);

  const loadMorePosts = () => {
    setVisiblePosts((prev) => prev + 3);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center mb-8">
          <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-center">Domain Management Blog</h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlogPosts.slice(0, visiblePosts).map((post, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
              <img 
                src={`${post.image}?auto=format&fit=crop&w=800&q=80`} 
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{post.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visiblePosts < allBlogPosts.length && (
          <div className="mt-8 text-center">
            <button 
              onClick={loadMorePosts}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Load More Posts
            </button>
          </div>
        )}
      </div>
    </div>
  );
}