import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          {/* Add other routes here in the future */}
          <Route path="*" element={<div className="flex items-center justify-center h-full"><p className="text-secondary">Page under construction</p></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
