import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ChevronRight, ChevronDown, BookOpen, Layers } from 'lucide-react';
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

  // Auto-expand current unit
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
      <div className="px-6 mb-6">
        <Link 
          to="/" 
          onClick={() => isMobile && closeSidebar()}
          className="flex items-center gap-3 text-slate-800 dark:text-white font-bold text-lg hover:text-primary transition-colors"
        >
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <BookOpen size={20} />
          </div>
          <span>MPAT Dashboard</span>
        </Link>
      </div>

      <div className="flex-1 px-4">
        <p className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
          Course Content
        </p>

        <nav className="space-y-1">
          {data.units.map((unit) => {
            const isExpanded = expandedUnits[unit.id];
            
            return (
              <div key={unit.id} className="mb-2">
                <button
                  onClick={() => toggleUnit(unit.id)}
                  className="w-full flex items-center justify-between p-2 rounded-lg text-left text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-2 truncate">
                    <Layers size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="font-semibold text-sm truncate">
                      Unit {unit.number}: {unit.title}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronRight size={16} className="text-slate-400 flex-shrink-0" />
                  )}
                </button>
                
                {isExpanded && (
                  <div className="mt-1 ml-4 pl-3 border-l border-slate-200 dark:border-slate-800 space-y-1">
                    <NavLink
                      to={`/unit/${unit.id}`}
                      onClick={() => isMobile && closeSidebar()}
                      className={({ isActive }) => clsx(
                        "block px-3 py-1.5 text-sm rounded-md transition-colors",
                        isActive 
                          ? "bg-primary/10 text-primary font-medium" 
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                      )}
                    >
                      Unit Overview
                    </NavLink>
                    
                    {unit.topics.map((topic) => (
                      <NavLink
                        key={topic.id}
                        to={`/unit/${unit.id}/topic/${topic.id}`}
                        onClick={() => isMobile && closeSidebar()}
                        className={({ isActive }) => clsx(
                          "block px-3 py-1.5 text-sm rounded-md transition-colors truncate",
                          isActive 
                            ? "bg-primary text-white shadow-sm font-medium" 
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                        )}
                        title={topic.title}
                      >
                        {topic.title}
                      </NavLink>
                    ))}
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
