import { Link } from 'react-router-dom'
import { useCompanies } from '../contexts/CompaniesContext'
import { useJobsData } from '../contexts/JobsDataContext'

const CompaniesSection = () => {
  const { companies, loading } = useCompanies()
  const { jobs } = useJobsData()

  // Get job counts for each company
  const companiesWithJobCounts = companies.slice(0, 8).map(company => ({
    ...company,
    jobCount: jobs.filter(job => job.company === company.name).length
  }))
  
  // Add gradient colors based on industry
  const getGradient = (industry) => {
    switch (industry) {
      case 'Technology': return 'from-blue-500 to-purple-500'
      case 'E-commerce': return 'from-orange-500 to-yellow-500'
      case 'Automotive': return 'from-red-600 to-red-800'
      case 'Entertainment': return 'from-red-600 to-pink-600'
      case 'Music': return 'from-green-500 to-green-600'
      case 'Travel': return 'from-pink-500 to-rose-500'
      case 'Fintech': return 'from-purple-500 to-indigo-500'
      case 'Cryptocurrency': return 'from-yellow-500 to-orange-500'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-gray-900 border-t border-slate-200/80 dark:border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-2">
              Industry Leaders
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Top Companies Hiring
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Join innovative teams and accelerate your career growth with verified employers actively hiring.
            </p>
          </div>
          <Link
            to="/companies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors self-start md:self-auto"
          >
            View all companies ({companies.length})
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-slate-50 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-2xl p-6 h-56" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {companiesWithJobCounts.map((company) => (
              <Link
                key={company.name}
                to={`/companies/${company.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                className="group relative flex flex-col justify-between bg-slate-50/70 dark:bg-gray-950/60 hover:bg-white dark:hover:bg-gray-950 rounded-2xl p-6 border border-slate-200 dark:border-gray-800 hover:border-primary-500/60 dark:hover:border-primary-500/60 shadow-sm hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/30 transition-all duration-200"
              >
                <div>
                  {/* Top Row: Logo + Rating */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className={`p-0.5 rounded-xl bg-gradient-to-br ${getGradient(company.industry)} shadow-sm`}>
                      <div className="bg-white dark:bg-gray-900 rounded-[10px] p-2.5 w-14 h-14 flex items-center justify-center">
                        <img
                          src={company.logo}
                          alt={`${company.name} logo`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div className="text-xl font-bold text-primary-600 dark:text-primary-400 hidden w-full h-full items-center justify-center">
                          {company.name.charAt(0)}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                      <svg className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {company.rating}
                    </div>
                  </div>

                  {/* Company Name & Industry */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-1 truncate">
                    {company.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    {company.industry}
                    {company.employees ? ` • ${company.employees.toLocaleString()} employees` : ''}
                  </p>
                </div>

                {/* Footer: Open Positions */}
                <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-200/80 dark:border-gray-800">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      {company.jobCount}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      open positions
                    </span>
                  </div>
                  <svg
                    className="w-4 h-4 text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:translate-x-0.5 transition-all"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/companies"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            View All Companies ({companies.length})
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CompaniesSection