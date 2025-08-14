import React from "react";
import { useNavigate } from "react-router-dom";

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-r from-blue-700 to-indigo-800 py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
            Secure Your <span className="text-yellow-300">Perfect Domain</span>
            <span className="block text-blue-200">Before Someone Else Does</span>
          </h1>

          <p className="mt-4 max-w-lg mx-auto text-lg text-blue-100 sm:text-xl md:max-w-2xl">
            Find premium domains, check availability instantly, and secure the best name for your business in just a few clicks.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => navigate("/search")} className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg shadow-md transition">
              Search Domains
            </button>
            <button onClick={() => navigate("/premiumdomains")} className="px-6 py-3 bg-transparent border border-white text-white hover:bg-white hover:text-blue-700 rounded-lg transition">
              View Premium Domains
            </button>
            <button onClick={() => navigate("/pricing")} className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition">
              See Pricing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
