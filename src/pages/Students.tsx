import React from 'react';

export function Students() {
  return (
    <>
      {/* Page Header */}
      
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mt-sm">
<div>
<h2 className="font-display-sm text-display-sm text-on-background">Learners Directory</h2>
<p className="font-body-sm text-body-sm text-secondary mt-xs">Manage and monitor student progress across all active cohorts.</p>
</div>
<div className="flex items-center gap-md">
<button className="flex items-center gap-sm px-md py-2 bg-surface-container-lowest border border-secondary-container rounded-md font-body-sm text-body-sm text-on-surface hover:bg-surface-container-high transition-colors shadow-[0_1px_2px_rgba(31,30,29,0.04)]">
<span className="material-symbols-outlined text-[18px]">filter_list</span>
                        Filter
                    </button>
<button className="flex items-center gap-sm px-md py-2 bg-surface-container-lowest border border-secondary-container rounded-md font-body-sm text-body-sm text-on-surface hover:bg-surface-container-high transition-colors shadow-[0_1px_2px_rgba(31,30,29,0.04)]">
<span className="material-symbols-outlined text-[18px]">download</span>
                        Export
                    </button>
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl border border-secondary-container shadow-[0_1px_2px_rgba(31,30,29,0.04)] overflow-hidden flex flex-col">

<div className="grid grid-cols-12 gap-md px-lg py-md border-b border-secondary-container bg-surface-container-lowest font-label-caps text-label-caps text-on-secondary-container items-center">
<div className="col-span-5 sm:col-span-4">Learner Name</div>
<div className="col-span-3 hidden sm:block">Cohort</div>
<div className="col-span-3 hidden md:block">Overall Progress</div>
<div className="col-span-3 sm:col-span-2 hidden sm:block">Last Active</div>
<div className="col-span-7 sm:col-span-3 text-right">Status</div>
</div>

<div className="flex flex-col divide-y divide-secondary-container">

<div className="grid grid-cols-12 gap-md px-lg py-md items-center hover:bg-[#F5F4EE] transition-colors cursor-pointer group" onclick="toggleSidePanel('Eleanor Vance')">
<div className="col-span-5 sm:col-span-4 flex items-center gap-md">
<div className="w-10 h-10 rounded-full overflow-hidden border border-secondary-container shrink-0">
<img className="w-full h-full object-cover" data-alt="Portrait of a young female student, early 20s, with curly hair, looking directly at the camera with a subtle, determined expression. Soft, warm natural lighting from a nearby window illuminates her face. The background is a clean, out-of-focus white wall, maintaining a calm, editorial portrait style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqxw2DPaVJ4y-aiRnXMlemrqhOq7nfQGWf2KHcThxVGVwpcoiQivbRSwiTLZ7MdrBwCbf7dYBjmFqrNqz6ocODopN8tGPK2tDmqnfrE38PK64TYHxSH5STKarwysnUOI5UjL3UvYmzdR-Hd38fOCm-FDsxBgshsjp-yn7xtrxLn_-u4egytvj8rQH8Nm6o73cBeWcwhTyKxfnLZvsJR-gtEYVsf94JQWyJHkN9OVdj2wPVC3uVl9-d" />
</div>
<div className="flex flex-col">
<span className="font-body-sm text-body-sm font-medium text-on-background group-hover:text-primary transition-colors">Eleanor Vance</span>
<span className="font-code text-code text-secondary-fixed-dim">ID: #94821</span>
</div>
</div>
<div className="col-span-3 hidden sm:flex items-center">
<span className="px-2 py-1 bg-[#F0EBE0] text-[#6B6862] rounded font-label-caps text-[10px]">Fall 2024</span>
</div>
<div className="col-span-3 hidden md:flex flex-col gap-xs pr-lg">
<div className="flex justify-between font-code text-[11px] text-secondary">
<span className="">78%</span>
<span className="">On Track</span>
</div>
<div className="w-full bg-secondary-container rounded-full h-[6px] overflow-hidden">
<div className="bg-primary-container h-full rounded-full" ></div>
</div>
</div>
<div className="col-span-3 sm:col-span-2 hidden sm:flex items-center font-body-sm text-body-sm text-secondary">
                            2 hours ago
                        </div>
<div className="col-span-7 sm:col-span-3 flex justify-end items-center gap-md">
<span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full font-label-caps text-[11px] border border-outline-variant/30">Active</span>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</div>
</div>

<div className="grid grid-cols-12 gap-md px-lg py-md items-center hover:bg-[#F5F4EE] transition-colors cursor-pointer group" onclick="toggleSidePanel('Marcus Chen')">
<div className="col-span-5 sm:col-span-4 flex items-center gap-md">
<div className="w-10 h-10 rounded-full overflow-hidden border border-error-container shrink-0">
<img className="w-full h-full object-cover" data-alt="Portrait of a young male student, mid-20s, with short dark hair and glasses. He appears slightly contemplative or stressed. The lighting is slightly cooler, casting soft shadows to emphasize a serious mood. The background is a minimal, muted studio grey, fitting an editorial style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOKPJZY_QhYihuKBXncMzyj5iWcXeNLXTtjh9nOM3-CpJp_-7F3r8idn6jqDI_gTcu1iWBYsDTddf-NaOYcFLnoM3y5XwG-dsy8vPESAGaAgedZkXumecaRVCUj6jQTRZZdfbk00A0aGLaVDLQ0ghkfco_2Vg38dZoJBM1QwKlYLvibhkbnSxjK5GNc_eWUxetX95zGfp51XD9k-mVKfUSh3biouY6p_zuQLNRk1Q86417GQdxSpPo" />
</div>
<div className="flex flex-col">
<span className="font-body-sm text-body-sm font-medium text-on-background group-hover:text-primary transition-colors">Marcus Chen</span>
<span className="font-code text-code text-secondary-fixed-dim">ID: #94855</span>
</div>
</div>
<div className="col-span-3 hidden sm:flex items-center">
<span className="px-2 py-1 bg-[#F0EBE0] text-[#6B6862] rounded font-label-caps text-[10px]">Fall 2024</span>
</div>
<div className="col-span-3 hidden md:flex flex-col gap-xs pr-lg">
<div className="flex justify-between font-code text-[11px] text-error">
<span className="">32%</span>
<span className="">Falling Behind</span>
</div>
<div className="w-full bg-secondary-container rounded-full h-[6px] overflow-hidden">
<div className="bg-error h-full rounded-full" ></div>
</div>
</div>
<div className="col-span-3 sm:col-span-2 hidden sm:flex items-center font-body-sm text-body-sm text-error">
                            14 days ago
                        </div>
<div className="col-span-7 sm:col-span-3 flex justify-end items-center gap-md">
<span className="px-3 py-1 bg-error-container text-on-error-container rounded-full font-label-caps text-[11px] flex items-center gap-xs border border-error/20">
<span className="material-symbols-outlined text-[14px]">warning</span>
                                At Risk
                            </span>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</div>
</div>

<div className="grid grid-cols-12 gap-md px-lg py-md items-center hover:bg-[#F5F4EE] transition-colors cursor-pointer group">
<div className="col-span-5 sm:col-span-4 flex items-center gap-md">
<div className="w-10 h-10 rounded-full overflow-hidden border border-secondary-container shrink-0">
<img className="w-full h-full object-cover" data-alt="A bright, optimistic portrait of an adult female student, 30s, wearing casual professional attire. She is smiling confidently. The lighting is warm and airy, creating a fresh, clean aesthetic. The background is a soft, minimal cream wall with a hint of natural plant shadow, maintaining a calm tone." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOIJ8Fw6uOa4cjUMWAayvbG-tmXyydkR0kT8OrEXO9epKsdhAbb7pbzRxocUt70K89P5rBzU8MlM7RZk8xgfQVICp6ZrMGlmdgA5nRSW7OGMdDBO3rh-rvWVN96h9SjEuHN9eiUfk2onr9aOrBJ5J17MRtYhzHLSvZLzkPGsUefzED59Tkk50i43WsVUMfQ4re8p_JgwW5LbURVElT97c0dSoz246O55UQGafKT_hJ2WdaDa20gP1_" />
</div>
<div className="flex flex-col">
<span className="font-body-sm text-body-sm font-medium text-on-background group-hover:text-primary transition-colors">Sarah Jenkins</span>
<span className="font-code text-code text-secondary-fixed-dim">ID: #94902</span>
</div>
</div>
<div className="col-span-3 hidden sm:flex items-center">
<span className="px-2 py-1 bg-[#F0EBE0] text-[#6B6862] rounded font-label-caps text-[10px]">Spring 2024</span>
</div>
<div className="col-span-3 hidden md:flex flex-col gap-xs pr-lg">
<div className="flex justify-between font-code text-[11px] text-tertiary">
<span className="">95%</span>
<span className="">Excelling</span>
</div>
<div className="w-full bg-secondary-container rounded-full h-[6px] overflow-hidden">
<div className="bg-tertiary-container h-full rounded-full" ></div>
</div>
</div>
<div className="col-span-3 sm:col-span-2 hidden sm:flex items-center font-body-sm text-body-sm text-secondary">
                            Just now
                        </div>
<div className="col-span-7 sm:col-span-3 flex justify-end items-center gap-md">
<span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full font-label-caps text-[11px] border border-tertiary/20">Active</span>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</div>
</div>
</div>
</div>

<div className="flex justify-between items-center mt-md">
<span className="font-body-sm text-body-sm text-secondary">Showing 1 to 3 of 124 learners</span>
<div className="flex gap-xs">
<button className="w-8 h-8 flex items-center justify-center rounded border border-secondary-container bg-surface-container-lowest text-secondary hover:bg-surface-container-high disabled:opacity-50" disabled="">
<span className="material-symbols-outlined text-[18px]">chevron_left</span>
</button>
<button className="w-8 h-8 flex items-center justify-center rounded border border-secondary-container bg-surface-container-lowest text-secondary hover:bg-surface-container-high">
<span className="material-symbols-outlined text-[18px]">chevron_right</span>
</button>
</div>
</div>

    </>
  );
}
