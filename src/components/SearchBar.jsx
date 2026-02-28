'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';

export default function SearchBar({ initialQuery = '', initialLocation = '' }) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('search', query.trim());
    if (location.trim()) params.set('location', location.trim());
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-col sm:flex-row items-stretch gap-0 bg-white rounded-lg shadow-lg overflow-hidden border border-[#D6DDEB]"
    >
      <div className="flex items-center gap-3 flex-1 px-4 py-3 sm:border-r border-[#D6DDEB]">
        <Search size={18} className="text-[#7C8493] flex-shrink-0" />
        <input
          type="text"
          placeholder="Job title or keyword"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full outline-none text-sm text-[#25324B] placeholder:text-[#A8B3BD] bg-transparent"
        />
      </div>
      <div className="flex items-center gap-3 flex-1 px-4 py-3 sm:border-r border-[#D6DDEB] border-t sm:border-t-0">
        <MapPin size={18} className="text-[#7C8493] flex-shrink-0" />
        <input
          type="text"
          placeholder="Florence, Italy"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full outline-none text-sm text-[#25324B] placeholder:text-[#A8B3BD] bg-transparent"
        />
      </div>
      <div className="px-2 py-2">
        <button
          type="submit"
          className="w-full sm:w-auto bg-[#4640DE] hover:bg-[#3830c2] text-white text-sm font-semibold px-6 py-2.5 rounded transition-colors whitespace-nowrap"
        >
          Search my job
        </button>
      </div>
    </form>
  );
}
