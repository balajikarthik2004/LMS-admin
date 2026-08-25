import React from 'react';

export function Courses() {
  return (
    <>
      {/* Page Header */}
      
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-xl">
<div>
<h2 className="font-display-sm text-display-sm font-semibold text-on-surface">Courses</h2>
<p className="font-body-sm text-body-sm text-secondary mt-1">Manage and organize your institution's curriculum.</p>
</div>
<button className="bg-primary-container hover:bg-[#C56545] text-white font-body-sm text-body-sm font-medium py-2 px-xl rounded-lg transition-colors inline-flex items-center gap-2 self-start sm:self-auto">
<span className="material-symbols-outlined text-[18px]">add</span>
                    Create Course
                </button>
</div>

<div className="bg-white border border-[#E8E6DC] rounded-xl shadow-[0_1px_2px_rgba(31,30,29,0.04)] overflow-hidden flex flex-col">

<div className="p-xl border-b border-[#E8E6DC] bg-surface-container-lowest flex flex-col gap-md">

<div className="flex flex-wrap items-center justify-between gap-md">
<div className="flex flex-wrap items-center gap-sm">
<div className="relative w-full sm:w-72">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[18px]">search</span>
<input className="w-full pl-10 pr-4 py-2 bg-white border border-[#E8E6DC] rounded focus:border-primary-container focus:ring-1 focus:ring-primary-container font-body-sm text-body-sm transition-all" placeholder="Search courses..." type="text" />
</div>
<div className="h-8 border-l border-[#E8E6DC] mx-sm hidden sm:block"></div>

<button className="inline-flex items-center gap-xs px-md py-1.5 bg-[#F0EBE0] text-[#6B6862] hover:bg-secondary-container rounded-full font-body-sm text-body-sm transition-colors border border-transparent">
                                Status
                                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
</button>
<button className="inline-flex items-center gap-xs px-md py-1.5 bg-[#F0EBE0] text-[#6B6862] hover:bg-secondary-container rounded-full font-body-sm text-body-sm transition-colors border border-transparent">
                                Category
                                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
</button>
<button className="inline-flex items-center gap-xs px-md py-1.5 bg-[#F0EBE0] text-[#6B6862] hover:bg-secondary-container rounded-full font-body-sm text-body-sm transition-colors border border-transparent">
                                Instructor
                                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
</button>
</div>
<div className="flex items-center gap-sm">
<button className="p-2 text-secondary hover:bg-surface-container rounded transition-colors border border-transparent hover:border-[#E8E6DC]" title="Grid View">
<span className="material-symbols-outlined text-[20px]">grid_view</span>
</button>
<button className="p-2 text-primary bg-surface-container rounded transition-colors border border-[#E8E6DC]" title="List View">
<span className="material-symbols-outlined text-[20px]">view_list</span>
</button>
</div>
</div>

<div className="hidden items-center justify-between bg-surface-container-low py-sm px-md border border-[#E8E6DC] rounded-lg mt-sm" id="bulk-toolbar">
<div className="flex items-center gap-md">
<span className="font-label-caps text-label-caps text-primary">2 SELECTED</span>
</div>
<div className="flex items-center gap-sm">
<button className="text-secondary hover:text-on-surface font-body-sm text-body-sm px-md py-1">Archive</button>
<button className="text-secondary hover:text-on-surface font-body-sm text-body-sm px-md py-1">Change Status</button>
<button className="text-error hover:text-on-error-container font-body-sm text-body-sm px-md py-1 flex items-center gap-xs">
<span className="material-symbols-outlined text-[16px]">delete</span> Delete
                            </button>
</div>
</div>
</div>

<div className="overflow-x-auto">
<table className="w-full text-left border-collapse min-w-[800px]">
<thead>
<tr className="bg-surface-container-lowest border-b border-[#E8E6DC]">
<th className="py-md px-lg w-[48px]">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</th>
<th className="py-md px-lg font-label-caps text-label-caps text-secondary whitespace-nowrap font-semibold tracking-wider">COURSE NAME</th>
<th className="py-md px-lg font-label-caps text-label-caps text-secondary whitespace-nowrap font-semibold tracking-wider">CATEGORY</th>
<th className="py-md px-lg font-label-caps text-label-caps text-secondary whitespace-nowrap font-semibold tracking-wider">INSTRUCTOR</th>
<th className="py-md px-lg font-label-caps text-label-caps text-secondary whitespace-nowrap font-semibold tracking-wider">LAST UPDATED</th>
<th className="py-md px-lg font-label-caps text-label-caps text-secondary whitespace-nowrap font-semibold tracking-wider">STATUS</th>
<th className="py-md px-lg w-[64px]"></th>
</tr>
</thead>
<tbody className="font-body-sm text-body-sm text-on-surface">

<tr className="border-b border-[#E8E6DC] hover:bg-[#F5F4EE] transition-colors group">
<td className="py-md px-lg">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</td>
<td className="py-md px-lg">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded bg-tertiary-fixed border border-[#E8E6DC] flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-tertiary text-[20px]">science</span>
</div>
<div>
<a className="font-medium text-on-surface hover:text-primary-container transition-colors" href="#">Introduction to Data Science</a>
<p className="text-secondary text-[13px] mt-0.5">DS-101 • 3 Credits</p>
</div>
</div>
</td>
<td className="py-md px-lg text-secondary">Computer Science</td>
<td className="py-md px-lg">
<div className="flex items-center gap-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container overflow-hidden shrink-0">
<img className="w-full h-full object-cover" data-alt="A professional headshot of a middle-aged man with short grey hair, wearing a navy blue collared shirt, against a bright white background with soft, neutral lighting. The mood is approachable and academic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7bfhrntRqOws1xyG1QG23H2kv_RuBtnaGySHtoGz5vxgfOPnUyHj67eJcwfOJaxKb8vgTkXRstULx7_8djMK695lR7NzuFUC7meDLQGoao4WIjwiYWHjgafHF9oU4uGr6_mel0Hm7PqgVA4_J2WdONye2bOmBl8peLq9M4a8Hx9mk7-vKSa-iDDK_gCHfsmCZcJgYwQo7aL3l-guxJJJiqJXa5QUr4vMoSL_ob3kFVNIRSvW4m2qJ" />
</div>
<span className="">Dr. Alan Turing</span>
</div>
</td>
<td className="py-md px-lg text-secondary">Oct 24, 2023</td>
<td className="py-md px-lg">
<span className="inline-flex items-center gap-xs px-2.5 py-1 rounded-full bg-tertiary-fixed-dim/30 text-tertiary border border-tertiary-fixed-dim font-medium text-[13px]">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                                        Live
                                    </span>
</td>
<td className="py-md px-lg text-right">
<button className="p-1.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container rounded">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>

<tr className="border-b border-[#E8E6DC] hover:bg-[#F5F4EE] transition-colors group">
<td className="py-md px-lg">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</td>
<td className="py-md px-lg">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded bg-primary-fixed border border-[#E8E6DC] flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-primary text-[20px]">palette</span>
</div>
<div>
<a className="font-medium text-on-surface hover:text-primary-container transition-colors" href="#">Advanced UI/UX Design</a>
<p className="text-secondary text-[13px] mt-0.5">DES-302 • 4 Credits</p>
</div>
</div>
</td>
<td className="py-md px-lg text-secondary">Design</td>
<td className="py-md px-lg">
<div className="flex items-center gap-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container overflow-hidden shrink-0">
<img className="w-full h-full object-cover" data-alt="A professional headshot of a young woman with shoulder-length brown hair, wearing a stylish olive green top, against a well-lit modern studio background. The mood is creative and friendly." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfnP7da1DoiEOUa6xTrwiCYRUyrqiwiYASkNbFI-X4ELQM3yoZ2uWWLRhGu6iiA3BWyvg3DbhVAZoTIosYOnn5gF_5UgkFFpxX9hDYr9A4zqKf1UpS06hG7-0dtKi6K7EzBOQMOgLZWeOhZohog92EtTIuRXXEcP2b0ha98mokqqGUYR2xuXPxyUHMyV64REQ0v5H-oU_9RDoLodTMpDDLcw-Plfw5LfaysLtJ6aeQHdlN9G8NhojQ" />
</div>
<span className="">Sarah Jenkins</span>
</div>
</td>
<td className="py-md px-lg text-secondary">Oct 22, 2023</td>
<td className="py-md px-lg">
<span className="inline-flex items-center gap-xs px-2.5 py-1 rounded-full bg-amber-100/50 text-amber-700 border border-amber-200 font-medium text-[13px]">
<span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                        Draft
                                    </span>
</td>
<td className="py-md px-lg text-right">
<button className="p-1.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container rounded">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>

<tr className="border-b border-[#E8E6DC] hover:bg-[#F5F4EE] transition-colors group">
<td className="py-md px-lg">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</td>
<td className="py-md px-lg">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded bg-surface-container-high border border-[#E8E6DC] flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-secondary text-[20px]">history_edu</span>
</div>
<div>
<a className="font-medium text-on-surface hover:text-primary-container transition-colors" href="#">World History: 20th Century</a>
<p className="text-secondary text-[13px] mt-0.5">HIS-205 • 3 Credits</p>
</div>
</div>
</td>
<td className="py-md px-lg text-secondary">Humanities</td>
<td className="py-md px-lg">
<div className="flex items-center gap-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container overflow-hidden shrink-0 text-xs flex items-center justify-center text-on-secondary-container font-medium">
                                            MR
                                        </div>
<span className="">Michael Reed</span>
</div>
</td>
<td className="py-md px-lg text-secondary">Oct 15, 2023</td>
<td className="py-md px-lg">
<span className="inline-flex items-center gap-xs px-2.5 py-1 rounded-full bg-tertiary-fixed-dim/30 text-tertiary border border-tertiary-fixed-dim font-medium text-[13px]">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                                        Live
                                    </span>
</td>
<td className="py-md px-lg text-right">
<button className="p-1.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container rounded">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>

<tr className="border-b border-[#E8E6DC] hover:bg-[#F5F4EE] transition-colors group">
<td className="py-md px-lg">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</td>
<td className="py-md px-lg">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded bg-tertiary-fixed border border-[#E8E6DC] flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-tertiary text-[20px]">terminal</span>
</div>
<div>
<a className="font-medium text-on-surface hover:text-primary-container transition-colors" href="#">Full-Stack Web Development</a>
<p className="text-secondary text-[13px] mt-0.5">CS-405 • 6 Credits</p>
</div>
</div>
</td>
<td className="py-md px-lg text-secondary">Computer Science</td>
<td className="py-md px-lg">
<div className="flex items-center gap-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container overflow-hidden shrink-0 text-xs flex items-center justify-center text-on-secondary-container font-medium">
                                            EL
                                        </div>
<span className="">Elena Rodriguez</span>
</div>
</td>
<td className="py-md px-lg text-secondary">Oct 12, 2023</td>
<td className="py-md px-lg">
<span className="inline-flex items-center gap-xs px-2.5 py-1 rounded-full bg-tertiary-fixed-dim/30 text-tertiary border border-tertiary-fixed-dim font-medium text-[13px]">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                                        Live
                                    </span>
</td>
<td className="py-md px-lg text-right">
<button className="p-1.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container rounded">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr>

<tr className="border-b border-[#E8E6DC] hover:bg-[#F5F4EE] transition-colors group">
<td className="py-md px-lg">
<input className="rounded border-[#E8E6DC] text-primary-container focus:ring-primary-container w-4 h-4 cursor-pointer" type="checkbox" />
</td>
<td className="py-md px-lg">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded bg-surface-container-high border border-[#E8E6DC] flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-secondary text-[20px]">payments</span>
</div>
<div>
<a className="font-medium text-on-surface hover:text-primary-container transition-colors" href="#">Principles of Macroeconomics</a>
<p className="text-secondary text-[13px] mt-0.5">ECON-201 • 3 Credits</p>
</div>
</div>
</td>
<td className="py-md px-lg text-secondary">Business</td>
<td className="py-md px-lg">
<div className="flex items-center gap-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container overflow-hidden shrink-0">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyS4LCJiLWY2dkSwFEhXLNvaRzUG0vFffkmYSdNqtEmMvkznVMHpzdOfdWLMxzAUyk9VpOu--AwzOSAxWOAPthNQVdkUQRVW7SM-bdeeK-qK0cYbIUeAcndh7Ftaaz6EMwvpxSARk0r0_NHDdtT4rfcnRt6CyZQ7xfBB7ZWWLkQGqswrVr1vHNGkV5-Lo-z3hQtBT2-hwQLfsoe9aAuFIb91L_fsP1xu1KVu9-snGFIDwddlKWIZFi" alt="Instructor Profile" />
</div>
<span className="">Dr. Sarah Chen</span>
</div>
</td>
<td className="py-md px-lg text-secondary">Oct 08, 2023</td>
<td className="py-md px-lg">
<span className="inline-flex items-center gap-xs px-2.5 py-1 rounded-full bg-surface-container-high text-secondary border border-outline-variant font-medium text-[13px]">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                                        Archived
                                    </span>
</td>
<td className="py-md px-lg text-right">
<button className="p-1.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-container rounded">
<span className="material-symbols-outlined text-[20px]">more_vert</span>
</button>
</td>
</tr></tbody>
</table>
</div>

<div className="p-md border-t border-[#E8E6DC] bg-surface-container-lowest flex items-center justify-between">
<span className="font-body-sm text-body-sm text-secondary px-sm">Showing 1 to 3 of 42 courses</span>
<div className="flex items-center gap-xs">
<button className="px-3 py-1.5 border border-[#E8E6DC] rounded text-secondary hover:bg-surface-container transition-colors disabled:opacity-50" disabled="">Previous</button>
<button className="px-3 py-1.5 border border-[#E8E6DC] rounded bg-surface-container-high text-on-surface font-medium">1</button>
<button className="px-3 py-1.5 border border-transparent rounded text-secondary hover:bg-surface-container transition-colors">2</button>
<button className="px-3 py-1.5 border border-transparent rounded text-secondary hover:bg-surface-container transition-colors">3</button>
<span className="px-2 text-secondary">...</span>
<button className="px-3 py-1.5 border border-[#E8E6DC] rounded text-secondary hover:bg-surface-container transition-colors">Next</button>
</div>
</div>
</div>
</div>

    </>
  );
}
