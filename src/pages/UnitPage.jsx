import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, FileText, ArrowLeft } from 'lucide-react';

export default function UnitPage({ data }) {
  const { unitId } = useParams();
  
  if (!data) return null;
  
  const unit = data.units.find(u => u.id === unitId);
  
  if (!unit) {
    return (
      <div className="p-10 text-center text-slate-500">
        <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Unit not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500 dark:text-slate-400 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-primary transition-colors">MPAT</Link>
        <ChevronRight size={16} className="mx-2 flex-shrink-0" />
        <span className="text-slate-800 dark:text-slate-200 font-medium">Unit {unit.number}</span>
      </nav>

      <div className="mb-12">
        <p className="text-primary font-bold tracking-wider uppercase mb-2">Unit {unit.number}</p>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
          {unit.title}
        </h1>
        <div className="h-1 w-20 bg-primary rounded-full"></div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          <FileText size={20} className="text-primary" />
          Topics in this unit
        </h2>
        
        {unit.topics.length === 0 ? (
          <div className="glass-panel p-8 text-center rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400">No topics parsed for this unit yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {unit.topics.map((topic, index) => {
              const isCompleted = localStorage.getItem(`progress_${topic.id}`);
              
              return (
                <Link
                  key={topic.id}
                  to={`/unit/${unit.id}/topic/${topic.id}`}
                  className="glass-panel p-5 rounded-xl flex items-center justify-between group hover:border-primary/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      {index + 1}
                    </div>
                    <span className="font-medium text-lg text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">
                      {topic.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {isCompleted && (
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
                        Completed
                      </span>
                    )}
                    <ChevronRight className="text-slate-400 group-hover:text-primary transition-colors" size={20} />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      
      <div className="mt-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
