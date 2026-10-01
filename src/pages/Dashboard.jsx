import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Dashboard({ data }) {
  if (!data) return null;

  const totalUnits = data.units.length;
  const totalTopics = data.units.reduce((acc, unit) => acc + unit.topics.length, 0);
  
  const getProgress = () => {
    let completed = 0;
    data.units.forEach(unit => {
      unit.topics.forEach(topic => {
        if (localStorage.getItem(`progress_${topic.id}`)) {
          completed++;
        }
      });
    });
    return completed;
  };
  
  const completedTopics = getProgress();
  const progressPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className="max-w-[760px] mx-auto px-4 py-8 md:px-8 md:py-12 animate-in fade-in duration-300">
      <div className="mb-12">
        <h2 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-2">MPC 101T</h2>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-4 leading-tight">
          {data.subject}
        </h1>
        <p className="text-[15px] font-medium text-slate-600 dark:text-slate-400">
          Semester {data.semester} &nbsp;·&nbsp; {totalUnits} Units &nbsp;·&nbsp; {totalTopics} Topics &nbsp;·&nbsp; {progressPercent}% Complete
        </p>
      </div>

      <div className="space-y-6">
        {data.units.map(unit => (
          <div key={unit.id} className="border-b border-slate-200 dark:border-slate-800/60 pb-6 group">
            <Link to={`/unit/${unit.id}`} className="block">
              <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">
                Unit {unit.number}
              </p>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">
                  {unit.title}
                </h3>
                <ChevronRight className="text-slate-300 group-hover:text-primary transition-colors" size={20} />
              </div>
              <p className="text-sm text-slate-500 mt-2">
                {unit.topics.length} topics
              </p>
            </Link>
          </div>
        ))}
        {data.units.length === 0 && (
          <p className="text-slate-500">No units parsed. Check your notes.md format.</p>
        )}
      </div>
    </div>
  );
}
