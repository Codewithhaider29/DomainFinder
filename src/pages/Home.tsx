import React from 'react';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import TrendingDomains from '../components/TrendingDomains';
import AIDomainSuggestions from './AIDomainSuggestions';
import Blog from './Blog';
import CaseStudies from './CaseStudies';
import PartnerProgram from './PartnerProgram';
import SubdomainsManagement from './SubdomainsManagement';
import EmailHosting from './EmailHosting';
import Support from './Support';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SearchBar onSearch={handleSearch} />
      </div>
      <TrendingDomains />
      <AIDomainSuggestions />
      <Blog />
      <CaseStudies />
      <PartnerProgram />
      <SubdomainsManagement />
      <EmailHosting />
      <Support />
    </div>
  );
};

export default Home;