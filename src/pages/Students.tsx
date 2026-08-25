import React from 'react';
import { UserPlus, Search, Filter, Users } from 'lucide-react';

export function Students() {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-xl">
        <div>
          <h2 className="font-display-sm text-display-sm font-semibold text-on-surface">Learners Directory</h2>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Manage student profiles, enrollments, and progress.</p>
        </div>
        <button className="bg-primary-container hover:bg-[#C56545] text-white font-body-sm text-body-sm font-medium py-2 px-xl rounded-lg transition-colors inline-flex items-center gap-2 self-start sm:self-auto">
          <UserPlus className="w-5 h-5" />
          Invite Student
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] overflow-hidden flex flex-col">
        <div className="p-xl border-b border-[#E8E6DC] bg-surface-container-low flex flex-col sm:flex-row justify-between items-center gap-md">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
            <input 
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-[#E8E6DC] rounded font-body-sm text-body-sm text-on-surface placeholder:text-secondary focus:outline-none focus:border-primary-container" 
              placeholder="Search students..." 
              type="text" 
            />
          </div>
          <button className="flex items-center gap-2 px-md py-sm border border-[#E8E6DC] bg-surface-container-lowest rounded text-secondary font-body-sm text-body-sm hover:bg-[#F5F4EE] transition-colors">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
        
        <div className="p-xxl flex flex-col items-center justify-center text-center min-h-[400px]">
          <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mb-md">
            <Users className="w-8 h-8 text-secondary" />
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium mb-xs">No students found</h3>
          <p className="font-body-sm text-body-sm text-secondary max-w-sm">There are no students enrolled in the platform yet. Invite students to get started.</p>
        </div>
      </div>
    </>
  );
}
