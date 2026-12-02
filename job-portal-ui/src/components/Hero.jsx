import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [jobSearch, setJobSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const searchParams = new URLSearchParams();
    if (jobSearch) searchParams.set("search", jobSearch);
    if (location) searchParams.set("location", location);

    navigate(`/jobs?${searchParams.toString()}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-950 border-b border-slate-200/80 dark:border-gray-800/80">
      {/* Subtle Modern Grid & Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-[44rem] rounded-full bg-gradient-to-r from-primary-500/15 via-indigo-500/15 to-sky-500/15 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 border border-primary-200/70 dark:border-primary-800/60">
            <span className="h-2 w-2 rounded-full bg-primary-600 dark:bg-primary-400" />
            Join 50,000+ professionals finding their dream jobs
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.05]">
            Find Your{" "}
            <span className="text-primary-600 dark:text-primary-400">
              Dream Job
            </span>{" "}
            Today
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover thousands of curated job opportunities with transparent salaries, verified companies, and one-click applications.
          </p>

          {/* Unified Command-Bar Search */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-black/40 border border-slate-200 dark:border-gray-800 p-2">
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0">
                {/* Keyword Input */}
                <div className="flex-1 relative flex items-center">
                  <svg
                    className="h-5 w-5 text-slate-400 ml-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    className="w-full px-3.5 py-3.5 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base font-medium focus:outline-none"
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                </div>

                {/* Vertical Divider */}
                <div className="hidden md:block w-px h-8 bg-slate-200 dark:bg-gray-800 mx-1" />

                {/* Location Input */}
                <div className="flex-1 relative flex items-center border-t md:border-t-0 border-slate-100 dark:border-gray-800 pt-2 md:pt-0">
                  <svg
                    className="h-5 w-5 text-slate-400 ml-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="City, state, or remote"
                    className="w-full px-3.5 py-3.5 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base font-medium focus:outline-none"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  className="md:ml-2 inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-xl font-semibold text-base transition-colors shadow-sm cursor-pointer flex-shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  Search Jobs
                </button>
              </div>
            </div>
          </div>

          {/* Clean Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-gray-800 max-w-3xl mx-auto rounded-2xl border border-slate-200/80 dark:border-gray-800 bg-slate-50/70 dark:bg-gray-900/50 backdrop-blur-sm">
            <div className="px-6 py-5 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                50K+
              </div>
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                Jobs Available
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Updated daily
              </div>
            </div>
            <div className="px-6 py-5 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                10K+
              </div>
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                Active Companies
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Top employers
              </div>
            </div>
            <div className="px-6 py-5 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                5K+
              </div>
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                Success Stories
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Happy professionals
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
