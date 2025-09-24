import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchInputProps {
  onSearch: (city: string) => void;
  onLocationRequest: () => void;
  loading: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({ 
  onSearch, 
  onLocationRequest, 
  loading 
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            disabled={loading}
            className="w-full pl-10 pr-12 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all duration-300"
          />
          <button
            type="button"
            onClick={onLocationRequest}
            disabled={loading}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white hover:scale-110 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Use current location"
          >
            <MapPin className={`w-5 h-5 ${loading ? 'animate-pulse' : ''}`} />
          </button>
        </div>
      </form>
    </div>
  );
};