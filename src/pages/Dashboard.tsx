import React from 'react';
import { 
  Users, 
  LibraryBig, 
  CheckCircle2, 
  GraduationCap, 
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  Gavel,
  UserX
} from 'lucide-react';

export function Dashboard() {
  return (
    <>
      {/* Greeting Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div>
          <h2 className="font-display-lg text-display-lg text-on-surface">Good morning, Admin</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-sm">Here's what's happening in your learning platform today.</p>
        </div>
        <div className="text-right">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider block mb-xs">Platform Status</span>
          <span className="inline-flex items-center gap-xs bg-tertiary-fixed text-on-tertiary-fixed px-md py-xs rounded-full font-body-sm text-body-sm font-medium border border-tertiary-container">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            All Systems Operational
          </span>
        </div>
      </section>

      {/* KPI Tiles */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {/* Tile 1 */}
        <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary-container"></div>
          <div className="flex justify-between items-start mb-md">
            <p className="font-label-caps text-label-caps text-secondary uppercase">Active Learners</p>
            <Users className="text-secondary opacity-50 w-5 h-5" />
          </div>
          <div className="flex items-baseline gap-sm">
            <h3 className="font-display-sm text-display-sm text-on-surface">12,482</h3>
            <span className="font-body-sm text-body-sm text-tertiary flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" /> (+4.2%)
            </span>
          </div>
        </div>

        {/* Tile 2 */}
        <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] relative overflow-hidden group">
          <div className="flex justify-between items-start mb-md">
            <p className="font-label-caps text-label-caps text-secondary uppercase">Courses Live</p>
            <LibraryBig className="text-secondary opacity-50 w-5 h-5" />
          </div>
          <div className="flex items-baseline gap-sm">
            <h3 className="font-display-sm text-display-sm text-on-surface">348</h3>
            <span className="font-body-sm text-body-sm text-secondary flex items-center">
              <Minus className="w-4 h-4 mr-1" /> 0%
            </span>
          </div>
        </div>

        {/* Tile 3 */}
        <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] relative overflow-hidden group">
          <div className="flex justify-between items-start mb-md">
            <p className="font-label-caps text-label-caps text-secondary uppercase">Completion Rate</p>
            <CheckCircle2 className="text-secondary opacity-50 w-5 h-5" />
          </div>
          <div className="flex items-baseline gap-sm">
            <h3 className="font-display-sm text-display-sm text-on-surface">78.5%</h3>
            <span className="font-body-sm text-body-sm text-tertiary flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" /> 1.2%
            </span>
          </div>
        </div>

        {/* Tile 4 */}
        <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] relative overflow-hidden group">
          <div className="flex justify-between items-start mb-md">
            <p className="font-label-caps text-label-caps text-secondary uppercase">Avg. Assessment Score</p>
            <GraduationCap className="text-secondary opacity-50 w-5 h-5" />
          </div>
          <div className="flex items-baseline gap-sm">
            <h3 className="font-display-sm text-display-sm text-on-surface">84.2</h3>
            <span className="font-body-sm text-body-sm text-error flex items-center">
              <TrendingDown className="w-4 h-4 mr-1" /> 0.5%
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area: 2/3 and 1/3 Split */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
        {/* Left Column (Chart Area) */}
        <div className="lg:col-span-2 space-y-xl">
          <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] flex flex-col h-full min-h-[400px]">
            <div className="flex justify-between items-center mb-xl border-b border-[#E8E6DC] pb-md">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Enrollment Trends</h3>
              <select className="bg-surface-container-low border border-secondary-container rounded-lg px-md py-xs font-body-sm text-body-sm text-secondary focus:border-primary-container focus:ring-0 outline-none cursor-pointer">
                <option>Last 30 Days</option>
                <option>Last Quarter</option>
                <option>Year to Date</option>
              </select>
            </div>
            {/* Pseudo Chart Area */}
            <div className="flex-1 relative flex items-end justify-between px-md pb-xl pt-xxl">
              {/* Y-Axis Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pb-xl z-0">
                <div className="border-t border-dashed border-secondary-container w-full h-0"></div>
                <div className="border-t border-dashed border-secondary-container w-full h-0"></div>
                <div className="border-t border-dashed border-secondary-container w-full h-0"></div>
                <div className="border-t border-dashed border-secondary-container w-full h-0"></div>
                <div className="border-t border-solid border-secondary-container w-full h-0"></div>
              </div>
              {/* Chart Content (SVG line representation) */}
              <svg className="absolute inset-0 w-full h-full pb-xl z-10 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                <polyline fill="none" points="0,90 10,85 20,88 30,70 40,65 50,40 60,45 70,25 80,35 90,15 100,10" stroke="#D97757" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M0,90 L10,85 L20,88 L30,70 L40,65 L50,40 L60,45 L70,25 L80,35 L90,15 L100,10 L100,100 L0,100 Z" fill="url(#chartGradient)" opacity="0.2" />
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#D97757" stopOpacity="1" />
                    <stop offset="100%" stopColor="#D97757" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <circle cx="30" cy="70" fill="#ffffff" r="1.5" stroke="#D97757" strokeWidth="0.5" />
                <circle cx="50" cy="40" fill="#ffffff" r="1.5" stroke="#D97757" strokeWidth="0.5" />
                <circle cx="70" cy="25" fill="#ffffff" r="1.5" stroke="#D97757" strokeWidth="0.5" />
                <circle cx="90" cy="15" fill="#ffffff" r="1.5" stroke="#D97757" strokeWidth="0.5" />
              </svg>
              {/* X-Axis Labels */}
              <div className="absolute bottom-0 left-0 w-full flex justify-between px-md text-secondary font-label-caps text-[10px]">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column (Needs Attention) */}
        <div className="lg:col-span-1 space-y-xl">
          <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-lg p-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] h-full">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-lg border-b border-[#E8E6DC] pb-md flex items-center gap-sm">
              <AlertTriangle className="text-primary-container w-5 h-5" />
              Needs Attention
            </h3>
            <div className="space-y-md">
              {/* Alert Item */}
              <div className="p-md rounded-lg border border-error-container bg-surface-bright flex gap-md hover:bg-[#F5F4EE] transition-colors cursor-pointer group">
                <div className="mt-xs">
                  <Gavel className="text-error w-5 h-5" />
                </div>
                <div>
                  <p className="font-body-sm text-body-sm text-on-surface font-medium group-hover:text-primary transition-colors">Overdue Course Reviews (12 courses)</p>
                  <p className="font-body-sm text-body-sm text-secondary text-xs mt-xs">12 courses pending review for &gt; 5 days.</p>
                </div>
              </div>
              
              {/* Alert Item */}
              <div className="p-md rounded-lg border border-secondary-container bg-surface-container-lowest flex gap-md hover:bg-[#F5F4EE] transition-colors cursor-pointer group">
                <div className="mt-xs">
                  <TrendingDown className="text-primary-container w-5 h-5" />
                </div>
                <div>
                  <p className="font-body-sm text-body-sm text-on-surface font-medium group-hover:text-primary transition-colors">Low-Completion Cohort: Leadership 101</p>
                  <p className="font-body-sm text-body-sm text-secondary text-xs mt-xs">'Leadership 101' Fall batch dropping off.</p>
                </div>
              </div>
              
              {/* Alert Item */}
              <div className="p-md rounded-lg border border-secondary-container bg-surface-container-lowest flex gap-md hover:bg-[#F5F4EE] transition-colors cursor-pointer group">
                <div className="mt-xs">
                  <UserX className="text-secondary w-5 h-5" />
                </div>
                <div>
                  <p className="font-body-sm text-body-sm text-on-surface font-medium group-hover:text-primary transition-colors">Inactive Instructors (3)</p>
                  <p className="font-body-sm text-body-sm text-secondary text-xs mt-xs">3 instructors haven't logged in this month.</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-lg py-sm border border-[#E8E6DC] text-secondary font-body-sm text-body-sm rounded-lg hover:bg-[#F5F4EE] transition-colors cursor-pointer">
              View All Alerts
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
