import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function MainLayout() {
  return (
    <div className="bg-surface-container-low text-on-surface h-full min-h-screen flex antialiased">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-[280px] min-h-screen">
        <Header />
        <main className="flex-1 p-container-margin md:p-xxl overflow-x-hidden max-w-[1280px] mx-auto w-full space-y-xxl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
