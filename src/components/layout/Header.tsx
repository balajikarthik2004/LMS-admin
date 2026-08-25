import React from 'react';
import { Menu, Search, Bell, Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface-container-lowest h-16 border-b border-secondary-container shadow-sm flex justify-between items-center px-xl sticky top-0 z-10">
      <div className="md:hidden flex items-center mr-lg">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOBcwdzpqTSAMbOHARIv5o_9Jczk9ihoSP3cj59cxmKalm9oa7N7gCzdFtS5x2vpsLo_ikFlns3OxetBlc4etTPUA906mTT9YzUqITq9YPUABjX4CR8BIZv4LA4jx7lkohrHTHsZwEdIdoE5ue0EH8358htypyKu5JJOXzaSvgEV1kHb7uxqP-GTqhRl0xGUPBUBJtKji4Nxe-RqOudkYtK2nuBl4egjFr-jsSrKiiiDYDd8QEN9aSNKdM-9DqL3vm4w" alt="TeqCertify Logo" className="h-8 w-auto object-contain" />
      </div>
      <div className="flex items-center gap-xl">
        {/* Mobile Menu Button */}
        <button className="md:hidden text-secondary">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex items-center bg-surface-container-low px-md py-sm rounded border border-secondary-container focus-within:border-primary-container transition-colors">
          <Search className="w-5 h-5 text-secondary mr-sm" />
          <input className="bg-transparent border-none outline-none focus:ring-0 text-body-sm p-0 w-64 text-on-surface placeholder:text-secondary" placeholder="Search..." type="text" />
        </div>
      </div>
      <div className="flex items-center gap-lg">
        <button className="text-secondary hover:text-primary transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="text-secondary hover:text-primary transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-secondary-container overflow-hidden ml-sm border border-secondary-container cursor-pointer">
          <img className="w-full h-full object-cover" alt="User Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQUvSjpPaBMvPl2IqCuJXw07ZXmV2dkh_xkcV7N2XO-hzPteK4csmyseO9uzR3V26IF9kEbvPbZq0I2Jt13GsnrWLnO4Wuxni7SXYKt9Nr6ZLdOiUtQVPtfxrJ7rPgmpC2rKjthJqX76zW9vXhuUSs_RRVn8FmA_cUWsro8TaxM2hXTBvvonBiLPtgybho30ycC5lyfoSvSPh2zRGJ756oV4OkXzgVBn_CBktLoCLo6PFutQeXclkw" />
        </div>
      </div>
    </header>
  );
}
