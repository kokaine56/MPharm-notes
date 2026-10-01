import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { clsx } from 'clsx';

export default function StudyLayout({ data }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-[#07080C] transition-colors duration-200">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        "w-[260px] bg-slate-50 dark:bg-[#0a0c10] border-r border-slate-200 dark:border-white/5 flex-shrink-0 transition-transform duration-300 ease-in-out",
        "fixed inset-y-0 left-0 z-50 lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <Sidebar data={data} isMobile={true} closeSidebar={() => setSidebarOpen(false)} />
      </aside>

      {/* Main Content Area - Natural Viewport Flow */}
      <main className="flex-1 min-w-0 flex flex-col min-h-screen relative">
        
        {/* Compact Header (52px) */}
        <header className="h-[52px] glass-header flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button 
              className="p-1.5 -ml-1.5 rounded-md lg:hidden text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <div className="font-semibold text-sm text-slate-800 dark:text-slate-200 tracking-tight">
              <span className="hidden sm:inline">M.Pharm | Semester 1 | MPAT</span>
              <span className="sm:hidden">MPAT</span>
            </div>
          </div>
          
          <button 
            onClick={toggleTheme}
            className="p-1.5 -mr-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Theme"
            aria-label="Toggle dark/light theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        {/* Page Content - Native Viewport Scroll */}
        <div className="flex-1">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
