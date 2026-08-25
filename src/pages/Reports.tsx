import React from 'react';
import { Download, BarChart3 } from 'lucide-react';

export function Reports() {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-xl">
        <div>
          <h2 className="font-display-sm text-display-sm font-semibold text-on-surface">Analytics & Insights</h2>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Track platform performance and generate detailed reports.</p>
        </div>
        <button className="bg-primary-container hover:bg-[#C56545] text-white font-body-sm text-body-sm font-medium py-2 px-xl rounded-lg transition-colors inline-flex items-center gap-2 self-start sm:self-auto">
          <Download className="w-5 h-5" />
          Export Data
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-[#E8E6DC] rounded-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] overflow-hidden flex flex-col">
        <div className="p-xl border-b border-[#E8E6DC] bg-surface-container-low flex items-center gap-md">
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">Report Generation</h3>
        </div>
        
        <div className="p-xxl flex flex-col items-center justify-center text-center min-h-[400px]">
          <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mb-md">
            <BarChart3 className="w-8 h-8 text-secondary" />
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium mb-xs">No reports generated</h3>
          <p className="font-body-sm text-body-sm text-secondary max-w-sm">Select data parameters and timeframes to generate a new analytics report.</p>
        </div>
      </div>
    </>
  );
}
