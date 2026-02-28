'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import { getJobs } from '@/lib/api';
import { SlidersHorizontal, X } from 'lucide-react';

function JobsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    type: searchParams.get('type') || '',
  });

  const search = searchParams.get('search') || '';
  const location = searchParams.get('location') || '';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await getJobs({
          search,
          location,
          category: filters.category,
          type: filters.type,
          page,
          limit: 9,
        });
        setJobs(res.data.data || []);
        setPagination(res.data.pagination);
      } catch {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [search, location, filters, page]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (location) params.set('location', location);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.type) params.set('type', newFilters.type);
    router.push(`/jobs?${params.toString()}`);
  };

  const goPage = (p) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', p);
    router.push(`/jobs?${params.toString()}`);
  };

  const hasActiveFilters = search || location || filters.category || filters.type;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-[#D6DDEB] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-[#25324B] mb-4">Find your perfect job</h1>
          <SearchBar initialQuery={search} initialLocation={location} />
        </div>
      </div>

      <div className="flex-1 bg-[#F8F8FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Active filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-6 items-center">
              <span className="text-sm text-[#515B6F]">Filters:</span>
              {search && (
                <span className="bg-[#EEEBFF] text-[#4640DE] text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  "{search}" <X size={12} className="cursor-pointer" onClick={() => router.push('/jobs')} />
                </span>
              )}
              {filters.category && (
                <span className="bg-[#EEEBFF] text-[#4640DE] text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  {filters.category} <X size={12} className="cursor-pointer" onClick={() => handleFilterChange({ ...filters, category: '' })} />
                </span>
              )}
              {filters.type && (
                <span className="bg-[#EEEBFF] text-[#4640DE] text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  {filters.type} <X size={12} className="cursor-pointer" onClick={() => handleFilterChange({ ...filters, type: '' })} />
                </span>
              )}
            </div>
          )}

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white rounded-lg border border-[#D6DDEB] p-6 sticky top-20">
                <FilterBar filters={filters} onChange={handleFilterChange} />
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile filter toggle */}
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <p className="text-sm text-[#515B6F]">
                  {pagination ? `${pagination.total} jobs found` : ''}
                </p>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 text-sm font-semibold text-[#25324B] border border-[#D6DDEB] bg-white px-4 py-2 rounded"
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
              </div>

              {/* Mobile Filters */}
              {showFilters && (
                <div className="mb-4 bg-white rounded-lg border border-[#D6DDEB] p-6 lg:hidden">
                  <FilterBar filters={filters} onChange={(f) => { handleFilterChange(f); setShowFilters(false); }} />
                </div>
              )}

              <div className="hidden lg:flex items-center justify-between mb-4">
                <p className="text-sm text-[#515B6F]">
                  {pagination ? (
                    <><strong className="text-[#25324B]">{pagination.total}</strong> jobs found</>
                  ) : ''}
                </p>
                <p className="text-sm text-[#515B6F]">
                  Sort by: <span className="font-semibold text-[#25324B]">Most relevant</span>
                </p>
              </div>

              {/* Jobs Grid */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="h-56 rounded-lg bg-white animate-pulse border border-[#D6DDEB]" />
                  ))}
                </div>
              ) : jobs.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-16 h-16 bg-[#EEEBFF] rounded-full flex items-center justify-center mx-auto mb-4">
                    <SlidersHorizontal size={28} className="text-[#4640DE]" />
                  </div>
                  <h3 className="font-semibold text-[#25324B] mb-2">No jobs found</h3>
                  <p className="text-sm text-[#515B6F]">Try adjusting your search or filter criteria</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {jobs.map((job) => <JobCard key={job._id} job={job} />)}
                </div>
              )}

              {/* Pagination */}
              {pagination && pagination.pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => goPage(page - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 text-sm border border-[#D6DDEB] rounded disabled:opacity-40 hover:border-[#4640DE] hover:text-[#4640DE] transition-colors"
                  >
                    Previous
                  </button>
                  {Array.from({ length: pagination.pages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => goPage(i + 1)}
                      className={`w-9 h-9 text-sm rounded ${
                        page === i + 1
                          ? 'bg-[#4640DE] text-white'
                          : 'border border-[#D6DDEB] hover:border-[#4640DE] hover:text-[#4640DE]'
                      } transition-colors`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => goPage(page + 1)}
                    disabled={page === pagination.pages}
                    className="px-4 py-2 text-sm border border-[#D6DDEB] rounded disabled:opacity-40 hover:border-[#4640DE] hover:text-[#4640DE] transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#4640DE] border-t-transparent rounded-full animate-spin" /></div>}>
      <JobsContent />
    </Suspense>
  );
}
