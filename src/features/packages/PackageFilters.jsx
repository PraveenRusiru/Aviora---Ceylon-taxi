import { Search, X, SlidersHorizontal, Calendar, Tag, ArrowUpDown } from 'lucide-react';
import { packageCategories, durationFilterOptions } from '../../data/packagesData';

const PackageFilters = ({
  selectedTourType,
  onSelectTourType,
  selectedDuration,
  onSelectDuration,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
  filteredCount,
  onResetFilters,
  hasActiveFilters,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 lg:p-6 shadow-xs border border-slate-200/80 mb-10">
      {/* Top Row: Search & Sorting */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-5 border-b border-slate-100">
        {/* Search Bar */}
        <div className="md:col-span-8 relative">
          <label htmlFor="package-search" className="sr-only">
            Search packages by destination or keyword
          </label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" aria-hidden="true" />
            <input
              id="package-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by destination (e.g. Sigiriya, Kandy, Galle, Ella, Yala, Nuwara Eliya)..."
              className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md"
                aria-label="Clear search input"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sort Select */}
        <div className="md:col-span-4 flex items-center justify-end gap-2">
          <ArrowUpDown className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
          <label htmlFor="package-sort" className="text-xs font-medium text-slate-500 shrink-0">
            Sort by:
          </label>
          <select
            id="package-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full sm:w-auto py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            <option value="recommended">Featured / Recommended</option>
            <option value="duration-asc">Duration: Shortest First</option>
            <option value="duration-desc">Duration: Longest First</option>
          </select>
        </div>
      </div>

      <div className="pt-4 pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Tour type:</span>
        <div className="flex flex-wrap gap-2 mt-2" role="group" aria-label="Filter by tour type">
          {[["all", "All Tours"], ["city", "City Tours"], ["day", "Day Tours"], ["multi", "Multi-Day Tours"]].map(([value, label]) => (
            <button key={value} type="button" onClick={() => onSelectTourType(value)} aria-pressed={selectedTourType === value}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold ${selectedTourType === value ? 'bg-brand-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{label}</button>
          ))}
        </div>
      </div>
      {/* Middle Row: Duration Pills (Day Count) */}
      <div className="pt-4 pb-3">
        <div className="flex items-center gap-2 mb-2.5">
          <Calendar className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Select Day Count / Duration:
          </span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by duration in days">
          {durationFilterOptions.map((opt) => {
            const isActive = selectedDuration === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onSelectDuration(opt.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-900 text-white shadow-xs scale-102 ring-2 ring-brand-900'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
                aria-pressed={isActive}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Pills */}
      <div className="pt-3 pb-2 border-t border-slate-100">
        <div className="flex items-center gap-2 mb-2.5">
          <Tag className="h-4 w-4 text-gold-600" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Tour Style & Category:
          </span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tour category">
          {packageCategories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onSelectCategory(cat.value)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-gold-500 text-brand-950 font-bold shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
                aria-pressed={isActive}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Bar / Active Filters State */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>
            Showing <strong className="text-brand-900 font-bold">{filteredCount}</strong> of {totalCount} travel packages
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-900 font-semibold cursor-pointer underline hover:no-underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset all filters
          </button>
        )}
      </div>
    </div>
  );
};

export default PackageFilters;
