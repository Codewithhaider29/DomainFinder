import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import DomainCard from "../components/DomainCard";

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate(); // ✅ React Router ka use karein navigation ke liye
  const [results, setResults] = useState<
    Array<{ domain: string; available: boolean; price?: string }>
  >([]);

  useEffect(() => {
    const query = searchParams.get("q");
    if (query) {
      // Simulated search results
      const tlds = [".com", ".net", ".org", ".io"];
      const newResults = tlds.map((tld) => ({
        domain: query + tld,
        available: Math.random() > 0.5,
        price: Math.random() > 0.5 ? `$${Math.floor(Math.random() * 1000 + 10)}` : undefined,
      }));
      setResults(newResults);
    }
  }, [searchParams]);

  const handleSearch = (query: string) => {
    // ✅ URL update using React Router navigate
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleFilterChange = (filters: { [key: string]: any }) => {
    console.log("Filters:", filters);
    // ✅ Implement filter logic here (e.g., filter results based on available domains)
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Filters onFilterChange={handleFilterChange} />
        </div>

        <div className="lg:col-span-3">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((result, index) => (
                <DomainCard key={index} {...result} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No results found. Try searching for a domain.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
