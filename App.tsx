import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import GuestList from './pages/GuestList';
import VisionBoard from './pages/VisionBoard';
import VendorDirectory from './pages/VendorDirectory';
import ToDoList from './pages/ToDoList';
import Budget from './pages/Budget';
import CompareVendors from './pages/CompareVendors';

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'text-primary font-bold bg-primary/10' : 'text-gray-500 hover:text-primary font-medium';

  return (
    <nav className="flex items-center gap-1 md:gap-2">
      {[
        { path: '/', label: 'Dashboard' },
        { path: '/guests', label: 'Guests' },
        { path: '/vision', label: 'Vision' },
        { path: '/vendors', label: 'Vendors' },
        { path: '/compare', label: 'Compare' },
        { path: '/todo', label: 'Checklist' },
        { path: '/budget', label: 'Budget' },
      ].map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`px-3 py-2 rounded-lg text-sm transition-colors ${isActive(link.path)}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 lg:px-10 py-3 shadow-sm">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="size-9 flex items-center justify-center text-primary bg-primary/10 rounded-xl">
              <span className="material-symbols-outlined text-2xl">diamond</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">WedPlan</h2>
          </Link>
        </div>

        <div className="hidden lg:flex">
          <Navigation />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
             <span className="material-symbols-outlined text-gray-400 text-[20px]">search</span>
             <input className="bg-transparent border-none text-sm ml-2 focus:ring-0 w-32 md:w-48" placeholder="Search..." />
          </div>
          <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="size-10 rounded-full bg-gray-200 overflow-hidden ring-2 ring-primary/20">
            <img src="https://picsum.photos/id/64/200/200" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      {/* Mobile Nav */}
      <div className="lg:hidden mt-4 overflow-x-auto pb-2">
        <Navigation />
      </div>
    </header>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
      <Header />
      <main className="flex-1 w-full max-w-[1440px] mx-auto p-4 lg:p-8">
        {children}
      </main>
    </div>
  );
};

const DashboardRedirect = () => {
    // Simple placeholder for dashboard, redirecting to Vision Board for this demo
    return <VisionBoard />;
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardRedirect />} />
          <Route path="/guests" element={<GuestList />} />
          <Route path="/vision" element={<VisionBoard />} />
          <Route path="/vendors" element={<VendorDirectory />} />
          <Route path="/compare" element={<CompareVendors />} />
          <Route path="/todo" element={<ToDoList />} />
          <Route path="/budget" element={<Budget />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
