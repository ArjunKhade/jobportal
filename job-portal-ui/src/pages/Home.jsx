import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Hero from '../components/Hero'
import JobsSection from '../components/JobsSection'
import CompaniesSection from '../components/CompaniesSection'

const Home = () => {
  const { user, isJobSeeker } = useAuth()

  return (
    <>
      <Hero />
      
      {/* Profile Completion Banner for Job Seekers */}
      {isJobSeeker && !user?.profileComplete && (
        <section className="bg-slate-50 dark:bg-gray-950 pt-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/90 dark:bg-amber-950/30 px-6 py-4 shadow-sm">
              <div className="flex items-start sm:items-center gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L12.732 4.5c-.77-.833-2.186-.833-2.954 0L2.857 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">
                    Complete Your Profile to Start Applying
                  </h3>
                  <p className="text-sm text-amber-700 dark:text-amber-300/80">
                    Add your resume, skills, and experience to unlock job applications and get discovered by employers.
                  </p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/profile"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
                >
                  Complete Profile
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
      
      <JobsSection />
      <CompaniesSection />
    </>
  )
}

export default Home