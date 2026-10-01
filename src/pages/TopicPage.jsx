import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, ArrowRight, CheckCircle, Circle } from 'lucide-react';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function TopicPage({ data }) {
  const { unitId, topicId } = useParams();
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('');
  
  if (!data) return null;
  
  const unit = data.units.find(u => u.id === unitId);
  const unitIndex = data.units.findIndex(u => u.id === unitId);
  const topic = unit?.topics.find(t => t.id === topicId);
  const topicIndex = unit?.topics.findIndex(t => t.id === topicId);
  
  useEffect(() => {
    if (topic) {
      setIsCompleted(!!localStorage.getItem(`progress_${topic.id}`));
      window.scrollTo(0, 0);
    }
  }, [topicId, topic]);

  // Set up intersection observer for TOC highlighting
  useEffect(() => {
    if (!topic || !topic.sections) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSectionId(entry.target.id);
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    
    topic.sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, [topic]);

  if (!unit || !topic) {
    return (
      <div className="p-10 text-center text-slate-500">
        <h2 className="text-2xl font-bold mb-4">Topic not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  const toggleComplete = () => {
    if (isCompleted) {
      localStorage.removeItem(`progress_${topic.id}`);
    } else {
      localStorage.setItem(`progress_${topic.id}`, 'true');
    }
    setIsCompleted(!isCompleted);
  };

  // Determine prev/next topics for navigation
  let prevLink = null;
  let nextLink = null;

  if (topicIndex > 0) {
    prevLink = { unit: unit, topic: unit.topics[topicIndex - 1] };
  } else if (unitIndex > 0) {
    const prevUnit = data.units[unitIndex - 1];
    if (prevUnit.topics.length > 0) {
      prevLink = { unit: prevUnit, topic: prevUnit.topics[prevUnit.topics.length - 1] };
    }
  }

  if (topicIndex < unit.topics.length - 1) {
    nextLink = { unit: unit, topic: unit.topics[topicIndex + 1] };
  } else if (unitIndex < data.units.length - 1) {
    const nextUnit = data.units[unitIndex + 1];
    if (nextUnit.topics.length > 0) {
      nextLink = { unit: nextUnit, topic: nextUnit.topics[0] };
    }
  }

  return (
    <div className="flex flex-col xl:flex-row max-w-7xl mx-auto animate-in fade-in duration-500 relative">
      
      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 min-w-0 pb-32">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-8 overflow-x-auto whitespace-nowrap hide-scrollbar">
          <Link to="/" className="hover:text-primary transition-colors">MPAT</Link>
          <ChevronRight size={16} className="mx-2 flex-shrink-0" />
          <Link to={`/unit/${unit.id}`} className="hover:text-primary transition-colors">Unit {unit.number}</Link>
          <ChevronRight size={16} className="mx-2 flex-shrink-0" />
          <span className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-[200px]">{topic.title}</span>
        </nav>
        
        {/* Actions */}
        <div className="flex justify-end mb-4">
          <button 
            onClick={toggleComplete}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isCompleted ? <CheckCircle size={16} /> : <Circle size={16} />}
            {isCompleted ? 'Completed' : 'Mark as Complete'}
          </button>
        </div>

        {/* Markdown Content */}
        <div className="bg-white/50 dark:bg-[#0f111a]/50 p-6 md:p-10 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
          <MarkdownRenderer content={topic.content} />
        </div>

        {/* Previous / Next Navigation */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {prevLink ? (
            <Link 
              to={`/unit/${prevLink.unit.id}/topic/${prevLink.topic.id}`}
              className="glass-panel p-4 rounded-xl flex items-center justify-between hover:border-primary/50 group transition-all"
            >
              <div className="flex items-center gap-3">
                <ArrowLeft className="text-slate-400 group-hover:text-primary transition-colors" />
                <div className="text-left">
                  <p className="text-xs font-medium text-slate-500 uppercase">Previous</p>
                  <p className="font-semibold text-slate-800 dark:text-white truncate max-w-[200px]">{prevLink.topic.title}</p>
                </div>
              </div>
            </Link>
          ) : <div></div>}
          
          {nextLink ? (
            <Link 
              to={`/unit/${nextLink.unit.id}/topic/${nextLink.topic.id}`}
              className="glass-panel p-4 rounded-xl flex items-center justify-between hover:border-primary/50 group transition-all text-right"
            >
              <div className="flex items-center justify-end gap-3 w-full">
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500 uppercase">Next</p>
                  <p className="font-semibold text-slate-800 dark:text-white truncate max-w-[200px]">{nextLink.topic.title}</p>
                </div>
                <ArrowRight className="text-slate-400 group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ) : <div></div>}
        </div>
      </div>

      {/* Right Sidebar - Table of Contents */}
      {topic.sections && topic.sections.length > 0 && (
        <div className="hidden xl:block w-72 flex-shrink-0 relative">
          <div className="sticky top-24 pt-6 pl-6 pr-4 h-[calc(100vh-6rem)] overflow-y-auto">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
              On This Page
            </h4>
            <nav className="space-y-3">
              {topic.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`block text-sm leading-tight transition-colors pl-3 border-l-2 ${
                    activeSectionId === section.id
                      ? 'border-primary text-primary font-medium'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                    setActiveSectionId(section.id);
                  }}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
