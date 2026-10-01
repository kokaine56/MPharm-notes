import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';

export default function Sidebar({ data, isMobile, closeSidebar }) {
  const { pathname } = useLocation();
  const [expandedUnits, setExpandedUnits] = useState({});

  if (!data) return null;

  const toggleUnit = (unitId) => {
    setExpandedUnits(prev => ({
      ...prev,
      [unitId]: !prev[unitId]
    }));
  };

  React.useEffect(() => {
    const currentUnitMatch = pathname.match(/\/unit\/([^/]+)/);
    if (currentUnitMatch) {
      setExpandedUnits(prev => ({
        ...prev,
        [currentUnitMatch[1]]: true
      }));
    }
  }, [pathname]);

  return (
    <div className="h-full flex flex-col pt-6 pb-20 overflow-y-auto w-full">
      <div className="px-5 mb-8">
        <Link 
          to="/" 
          onClick={() => isMobile && closeSidebar()}
          className="text-slate-800 dark:text-slate-100 font-bold tracking-tight hover:text-primary transition-colors"
        >
          MPAT Contents
        </Link>
      </div>

      <div className="flex-1 px-3">
        <nav className="space-y-4">
          {data.units.map((unit) => {
            const isExpanded = expandedUnits[unit.id] !== false; // Default expanded for current unit
            
            return (
              <div key={unit.id}>
                <button
                  onClick={() => toggleUnit(unit.id)}
                  className="w-full text-left px-2 py-1 mb-1"
                >
                  <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
                    Unit {unit.number}
                  </p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {unit.title}
                  </p>
                </button>
                
                {isExpanded && (
                  <div className="mt-1 space-y-0.5">
                    <NavLink
                      to={`/unit/${unit.id}`}
                      onClick={() => isMobile && closeSidebar()}
                      end
                      className={({ isActive }) => clsx(
                        "block px-3 py-1.5 text-sm transition-colors border-l-2",
                        isActive 
                          ? "border-primary text-primary font-medium bg-primary/5" 
                          : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      )}
                    >
                      Overview
                    </NavLink>
                    
                    {unit.topics.map((topic, index) => {
                      const topicNumber = String(index + 1).padStart(2, '0');
                      return (
                        <NavLink
                          key={topic.id}
                          to={`/unit/${unit.id}/topic/${topic.id}`}
                          onClick={() => isMobile && closeSidebar()}
                          className={({ isActive }) => clsx(
                            "flex px-3 py-1.5 text-[14px] transition-colors border-l-2 leading-snug",
                            isActive 
                              ? "border-primary text-primary font-medium bg-primary/5" 
                              : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                          )}
                        >
                          <span className="opacity-50 mr-2 text-[12px] font-mono mt-0.5">{topicNumber}</span>
                          <span>{topic.title}</span>
                        </NavLink>
                      )
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
