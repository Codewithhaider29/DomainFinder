import React from 'react';
import { Globe, Award, Users, Rocket, Target, Heart, Shield } from 'lucide-react';

const stats = [
  { icon: Globe, value: '1M+', label: 'Domains Registered' },
  { icon: Users, value: '50K+', label: 'Happy Customers' },
  { icon: Award, value: '99.9%', label: 'Uptime' },
  { icon: Target, value: '24/7', label: 'Customer Support' }
];

const values = [
  {
    icon: Heart,
    title: 'Customer First',
    description: 'We put our customers at the heart of everything we do, ensuring their success is our success.'
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Protecting our customers’ digital assets with enterprise-grade security measures.'
  },
  {
    icon: Rocket,
    title: 'Innovation',
    description: 'Constantly pushing boundaries to provide cutting-edge domain management solutions.'
  }
];

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    bio: 'With 15+ years in domain industry leadership'
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    bio: 'Expert in cloud infrastructure & security'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Customer Success',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
    bio: 'Dedicated to exceptional customer experiences'
  }
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Globe className="h-16 w-16 text-blue-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Our Story</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Since 2020, DomainFinder has been revolutionizing how businesses manage their online presence. 
            We're passionate about making domain management simple, secure, and powerful.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 text-center">
              <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              To empower businesses with innovative domain management solutions that simplify their digital presence
              and drive their online success. We believe in making enterprise-grade tools accessible to everyone.
            </p>
            <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <value.icon className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Driven by passion, powered by expertise
          </p>
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
                <img 
                  src={`${member.image}?auto=format&fit=crop&w=400&h=400&q=80`}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-blue-600 mb-2">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-300">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-blue-600 text-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-6">Join thousands of satisfied customers who trust DomainFinder</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
