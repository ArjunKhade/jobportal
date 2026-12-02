import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useJobsData } from '../contexts/JobsDataContext'

const JobsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeFilter, setActiveFilter] = useState('Recent')
  const [displayCount, setDisplayCount] = useState(6)
  const navigate = useNavigate()
  const { jobs, loading } = useJobsData()

  const categories = ['All', 'Technology', 'Design', 'Marketing', 'Sales', 'Finance', 'Healthcare']
  const filters = ['Recent', 'Popular', 'Salary', 'Remote']

  // Filter and sort jobs based on selected filters
  const filteredJobs = useMemo(() => {
    let filtered = jobs

    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(job => job.category === activeCategory)
    }

    // Sort by filter
    switch (activeFilter) {
      case 'Recent':
        filtered = [...filtered].sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
        break
      case 'Popular':
        filtered = [...filtered].sort((a, b) => b.applicationsCount - a.applicationsCount)
        break
      case 'Salary':
        filtered = [...filtered].sort((a, b) => b.salary.max - a.salary.max)
        break
      case 'Remote':
        filtered = filtered.filter(job => job.remote)
        break
      default:
        break
    }

    return filtered
  }, [jobs, activeCategory, activeFilter])

  const displayedJobs = filteredJobs.slice(0, displayCount)
  
  const formatSalary = (min, max) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`
  }

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  const loadMoreJobs = () => {
    setDisplayCount(prev => Math.min(prev + 6, filteredJobs.length))
  }

  // Show loading skeleton
  if (loading) {
    return (
      <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="h-4 w-32 bg-slate-200 dark:bg-gray-800 rounded mb-3 animate-pulse" />
            <div className="h-9 w-64 bg-slate-200 dark:bg-gray-800 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-2xl p-6 h-64" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 md:py-20 bg-slate-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-2">
              Open Positions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Featured Jobs
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Discover your next career opportunity from our curated list of openings at top companies worldwide.
            </p>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors self-start md:self-auto"
          >
            Browse all jobs
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Category Tabs & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-5 border-b border-slate-200 dark:border-gray-800">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                    : 'bg-white dark:bg-gray-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-gray-800 hover:border-slate-300 dark:hover:border-gray-700 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Showing {displayedJobs.length} of {filteredJobs.length} jobs
            </span>
            <div className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayedJobs.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="group flex flex-col justify-between bg-white dark:bg-gray-900 rounded-2xl p-6 border border-slate-200 dark:border-gray-800 hover:border-primary-500/60 dark:hover:border-primary-500/60 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/30 transition-all duration-200"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 dark:bg-gray-800 border border-slate-200/80 dark:border-gray-700/80 flex items-center justify-center p-2">
                      <img
                        src={job.companyLogo}
                        alt={`${job.company} logo`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="text-lg font-bold text-primary-600 dark:text-primary-400 hidden w-full h-full items-center justify-center">
                        {job.company.charAt(0)}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                        {job.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 truncate">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  {job.workType === 'Remote' && (
                    <span className="inline-flex items-center gap-1.5 flex-shrink-0 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-200/80 dark:border-emerald-800/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Remote
                    </span>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{job.jobType}</span>
                  </div>
                </div>

                {/* Salary */}
                <div className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {formatSalary(job.salary.min, job.salary.max)}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-1">/ yr</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {job.skills && job.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-slate-300 text-xs font-medium px-2.5 py-1 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-gray-800">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {getTimeAgo(job.postedDate)}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:translate-x-0.5 transition-transform">
                  Apply Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {displayCount < filteredJobs.length && (
          <div className="text-center mt-12">
            <button
              onClick={loadMoreJobs}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-white dark:bg-gray-900 text-slate-900 dark:text-white border border-slate-300 dark:border-gray-700 hover:border-primary-600 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 rounded-xl font-semibold text-sm transition-colors shadow-sm cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Load More Jobs ({filteredJobs.length - displayCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default JobsSection