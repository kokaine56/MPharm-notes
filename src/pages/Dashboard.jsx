import React from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Clock, BookOpen } from 'lucide-react';

export default function Dashboard({ data }) {
  if (!data) return null;

  const totalUnits = data.units.length;
  const totalTopics = data.units.reduce((acc, unit) => acc + unit.topics.length, 0);
  
  // Calculate read progress simply by checking localStorage for visited topics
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
    <div className="max-w-5xl mx-auto p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 mb-4">
          {data.subject}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Semester {data.semester} Study Dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border-l-4 border-l-primary">
          <div className="p-3 bg-primary/10 rounded-full text-primary">
            <Book size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Units</p>
            <p className="text-3xl font-bold text-slate-800 dark:text-white">{totalUnits}</p>
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border-l-4 border-l-blue-500">
          <div className="p-3 bg-blue-500/10 rounded-full text-blue-500">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Available Topics</p>
            <p className="text-3xl font-bold text-slate-800 dark:text-white">{totalTopics}</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border-l-4 border-l-emerald-500">
          <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-500">
            <CheckCircle size={24} />
          </div>
          <div className="w-full">
            <div className="flex justify-between items-end mb-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Progress</p>
              <p className="text-lg font-bold text-slate-800 dark:text-white">{progressPercent}%</p>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Course Units</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.units.map(unit => (
          <Link 
            to={`/unit/${unit.id}`} 
            key={unit.id}
            className="group glass-panel p-6 rounded-2xl hover:shadow-lg hover:border-primary/50 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">
                  Unit {unit.number}
                </p>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors">
                  {unit.title}
                </h3>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mt-6">
              <div className="flex items-center gap-1.5">
                <BookOpen size={16} />
                <span>{unit.topics.length} Topics</span>
              </div>
            </div>
          </Link>
        ))}
        {data.units.length === 0 && (
          <div className="col-span-full text-center py-12 glass-panel rounded-2xl">
            <p className="text-slate-500 dark:text-slate-400">No units parsed. Check your notes.md format.</p>
          </div>
        )}
      </div>
    </div>
  );
}
