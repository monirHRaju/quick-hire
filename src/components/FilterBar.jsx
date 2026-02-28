'use client';

const CATEGORIES = [
  'Design', 'Sales', 'Marketing', 'Finance',
  'Technology', 'Engineering', 'Business', 'Human Resource', 'Other',
];

const JOB_TYPES = ['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'];

export default function FilterBar({ filters, onChange }) {
  const handleCategory = (cat) => {
    onChange({ ...filters, category: filters.category === cat ? '' : cat });
  };

  const handleType = (type) => {
    onChange({ ...filters, type: filters.type === type ? '' : type });
  };

  const handleClear = () => {
    onChange({ category: '', type: '', location: '' });
  };

  const hasFilters = filters.category || filters.type;

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-[#25324B]">Filter by</h3>
        {hasFilters && (
          <button
            onClick={handleClear}
            className="text-sm text-[#4640DE] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[#25324B] mb-3">Category</h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.category === cat}
                onChange={() => handleCategory(cat)}
                className="w-4 h-4 accent-[#4640DE] cursor-pointer"
              />
              <span className="text-sm text-[#515B6F] group-hover:text-[#25324B] transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div>
        <h4 className="text-sm font-semibold text-[#25324B] mb-3">Job Type</h4>
        <div className="space-y-2">
          {JOB_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.type === type}
                onChange={() => handleType(type)}
                className="w-4 h-4 accent-[#4640DE] cursor-pointer"
              />
              <span className="text-sm text-[#515B6F] group-hover:text-[#25324B] transition-colors">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
