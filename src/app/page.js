'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SearchBar from '@/components/SearchBar';
import CategoryCard from '@/components/CategoryCard';
import JobCard from '@/components/JobCard';
import { getJobs, getCategories } from '@/lib/api';
import { ArrowRight, ChevronRight } from 'lucide-react';

const POPULAR_SEARCHES = ['UI Designer', 'UX Researcher', 'Android', 'Admin'];

const COMPANY_LOGOS = [
  { name: 'Vodafone', letter: 'V', color: 'text-red-500' },
  { name: 'Intel', letter: 'I', color: 'text-blue-600' },
  { name: 'Tesla', letter: 'TESLA', color: 'text-gray-800' },
  { name: 'AMD', letter: 'AMD', color: 'text-gray-700' },
  { name: 'Talkit', letter: 'Talkit', color: 'text-purple-600' },
];

export default function HomePage() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [latestJobs, setLatestJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [jobsRes, catRes] = await Promise.all([getJobs({ limit: 8 }), getCategories()]);
        const jobs = jobsRes.data.data || [];
        setFeaturedJobs(jobs.filter((j) => j.featured).slice(0, 4));
        setLatestJobs(jobs.slice(0, 6));
        setCategories(catRes.data.data || []);
      } catch {
        // API might not be running; show empty state
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white pt-10 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left */}
            <div className="pb-10">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#25324B] leading-tight mb-5">
                Discover more than{' '}
                <span className="relative inline-block text-[#4640DE]">
                  5000+ Jobs
                  <span className="absolute -bottom-1 left-0 w-full h-1 rounded-full bg-[#4640DE]/30"></span>
                </span>
              </h1>
              <p className="text-[#515B6F] text-base leading-relaxed mb-8 max-w-md">
                Great platform for the job seeker that searching for new career heights and passionate about startups.
              </p>
              <div className="mb-6">
                <SearchBar />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-[#515B6F] font-medium">Popular:</span>
                {POPULAR_SEARCHES.map((s) => (
                  <Link
                    key={s}
                    href={`/jobs?search=${encodeURIComponent(s)}`}
                    className="text-sm text-[#25324B] border border-[#D6DDEB] rounded px-3 py-1 hover:border-[#4640DE] hover:text-[#4640DE] transition-colors"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right – decorative hero image placeholder */}
            <div className="relative hidden lg:flex items-end justify-center h-96">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Decorative background circles */}
                <div className="w-72 h-72 rounded-full bg-[#F8F8FD] absolute top-4 right-4" />
                <div className="w-48 h-48 rounded-full bg-[#EEEBFF] absolute top-12 right-20" />
              </div>
              <div className="relative z-10 bg-white rounded-2xl shadow-xl p-6 w-56 mr-8 mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#4640DE] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    QH
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#25324B]">Brand Designer</p>
                    <p className="text-xs text-[#7C8493]">Dropbox • Remote</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <span className="text-xs bg-[#EEEBFF] text-[#4640DE] px-2 py-0.5 rounded-full">Design</span>
                  <span className="text-xs bg-[#EEEBFF] text-[#4640DE] px-2 py-0.5 rounded-full">Full-time</span>
                </div>
              </div>
              <div className="relative z-10 bg-white rounded-2xl shadow-xl p-4 w-44 mb-24">
                <p className="text-xs font-semibold text-[#25324B] mb-1">10+ Applicants</p>
                <div className="flex -space-x-2">
                  {['bg-purple-400','bg-blue-400','bg-green-400','bg-orange-400'].map((c, i) => (
                    <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white`} />
                  ))}
                </div>
                <p className="text-xs text-[#7C8493] mt-2">Apply before Jan 31</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-8 border-y border-[#D6DDEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-[#7C8493] mb-6">Companies we helped grow</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {COMPANY_LOGOS.map((c) => (
              <span key={c.name} className={`font-bold text-xl sm:text-2xl tracking-wider ${c.color} opacity-60 hover:opacity-100 transition-opacity`}>
                {c.letter}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Explore by Category */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#25324B]">
                Explore by <span className="text-[#4640DE]">category</span>
              </h2>
            </div>
            <Link
              href="/jobs"
              className="flex items-center gap-1 text-sm font-semibold text-[#4640DE] hover:underline"
            >
              Show all jobs <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-20 rounded-lg bg-gray-100 animate-pulse" />
                ))
              : categories.slice(0, 8).map((cat, i) => (
                  <CategoryCard
                    key={cat._id}
                    category={cat._id}
                    count={cat.count}
                    active={i === 2}
                  />
                ))}
            {!loading && categories.length === 0 &&
              ['Design','Sales','Marketing','Finance','Technology','Engineering','Business','Human Resource'].map((cat, i) => (
                <CategoryCard key={cat} category={cat} count={Math.floor(Math.random()*300)+50} active={i===2} />
              ))
            }
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#4640DE] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-12">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Start posting jobs today
                </h2>
                <p className="text-white/80 text-sm mb-6">
                  Start posting jobs for only $10, connect with top talent instantly.
                </p>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 bg-white text-[#4640DE] font-semibold px-6 py-3 rounded hover:bg-[#EEEBFF] transition-colors text-sm"
                >
                  Sign up for free <ArrowRight size={16} />
                </Link>
              </div>
              <div className="hidden lg:flex justify-end">
                <div className="grid grid-cols-2 gap-3 opacity-90">
                  {[
                    { title: 'UI Designer', company: 'Dropbox', jobs: '45' },
                    { title: 'Frontend Dev', company: 'Stripe', jobs: '23' },
                    { title: 'Brand Manager', company: 'Spotify', jobs: '67' },
                    { title: 'Data Analyst', company: 'Google', jobs: '89' },
                  ].map((item) => (
                    <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <p className="text-white text-xs font-semibold">{item.title}</p>
                      <p className="text-white/70 text-xs">{item.company}</p>
                      <p className="text-white/60 text-xs">{item.jobs} applicants</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      {(featuredJobs.length > 0 || loading) && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#25324B]">
                Featured <span className="text-[#4640DE]">jobs</span>
              </h2>
              <Link href="/jobs" className="flex items-center gap-1 text-sm font-semibold text-[#4640DE] hover:underline">
                Show all jobs <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-48 rounded-lg bg-gray-100 animate-pulse" />
                  ))
                : featuredJobs.map((job) => <JobCard key={job._id} job={job} />)}
            </div>
          </div>
        </section>
      )}

      {/* Latest Jobs Open */}
      <section className="py-12 bg-[#F8F8FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#25324B]">
              Latest <span className="text-[#4640DE]">jobs open</span>
            </h2>
            <Link href="/jobs" className="flex items-center gap-1 text-sm font-semibold text-[#4640DE] hover:underline">
              Show all jobs <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-lg bg-white animate-pulse" />
                ))
              : latestJobs.map((job) => <JobCard key={job._id} job={job} variant="list" />)}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 border border-[#4640DE] text-[#4640DE] font-semibold px-8 py-3 rounded hover:bg-[#4640DE] hover:text-white transition-colors text-sm"
            >
              Browse all jobs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
