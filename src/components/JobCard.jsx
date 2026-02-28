import Link from 'next/link';
import { MapPin, Bookmark } from 'lucide-react';

const COMPANY_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-teal-100 text-teal-700',
];

const TYPE_COLORS = {
  'Full-time': 'text-[#4640DE] bg-[#EEEBFF]',
  'Part-time': 'text-[#7B61FF] bg-[#F1EEFF]',
  Remote: 'text-[#56CDAD] bg-[#DEFFE3]',
  Contract: 'text-[#FFB836] bg-[#FFF5E0]',
  Internship: 'text-[#FF6550] bg-[#FFF0EE]',
};

function CompanyInitials({ company }) {
  const initials = company
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const colorIdx = company.charCodeAt(0) % COMPANY_COLORS.length;
  return (
    <div
      className={`w-12 h-12 rounded flex items-center justify-center font-bold text-sm flex-shrink-0 ${COMPANY_COLORS[colorIdx]}`}
    >
      {initials}
    </div>
  );
}

export default function JobCard({ job, variant = 'default' }) {
  const typeClass = TYPE_COLORS[job.type] || 'text-[#4640DE] bg-[#EEEBFF]';

  if (variant === 'list') {
    return (
      <Link
        href={`/jobs/${job._id}`}
        className="flex items-start gap-4 p-5 border border-[#D6DDEB] rounded-lg bg-white hover:border-[#4640DE] hover:shadow-sm transition-all group"
      >
        <CompanyInitials company={job.company} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-semibold text-[#25324B] group-hover:text-[#4640DE] transition-colors text-sm sm:text-base">
              {job.title}
            </h3>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${typeClass}`}>
              {job.type}
            </span>
          </div>
          <p className="text-sm text-[#515B6F] mb-2">
            {job.company}
            <span className="mx-2 text-[#D6DDEB]">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} /> {job.location}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {job.tags?.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs border border-[#D6DDEB] text-[#515B6F] px-2.5 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/jobs/${job._id}`}
      className="flex flex-col p-6 border border-[#D6DDEB] rounded-lg bg-white hover:border-[#4640DE] hover:shadow-md transition-all group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <CompanyInitials company={job.company} />
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${typeClass}`}>
            {job.type}
          </span>
          <button
            className="text-[#A8B3BD] hover:text-[#4640DE] transition-colors"
            onClick={(e) => e.preventDefault()}
            aria-label="Save job"
          >
            <Bookmark size={18} />
          </button>
        </div>
      </div>
      <h3 className="font-semibold text-[#25324B] mb-1 group-hover:text-[#4640DE] transition-colors">
        {job.title}
      </h3>
      <p className="text-sm text-[#515B6F] mb-1">{job.company}</p>
      <p className="text-sm text-[#7C8493] flex items-center gap-1 mb-4">
        <MapPin size={14} /> {job.location}
      </p>
      <p className="text-sm text-[#515B6F] line-clamp-2 mb-4 flex-1">{job.description}</p>
      <div className="flex flex-wrap gap-2">
        {job.tags?.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs border border-[#D6DDEB] text-[#515B6F] px-2.5 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
