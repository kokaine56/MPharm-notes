import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function TopicPage({ data }) {
  const { unitId, topicId } = useParams();
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  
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

  useEffect(() => {
    if (!topic || !topic.sections) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSectionId(entry.target.id);
        }
      });
    }, { rootMargin: '-10% 0px -80% 0px' });
    
    topic.sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, [topic]);

  if (!unit || !topic) {
    return (
      <div className="p-10 text-center text-slate-500">
        <h2 className="text-xl font-bold mb-4">Topic not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Contents</Link>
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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setActiveSectionId(id);
    setMobileTocOpen(false);
  };

  return (
    <div className="flex flex-col xl:flex-row max-w-[1200px] mx-auto animate-in fade-in duration-300 relative">
      
      {/* Main Reading Column */}
      <div className="flex-1 px-4 md:px-8 py-8 md:py-12 min-w-0 max-w-[850px] mx-auto w-full pb-32">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-4">
          <Link to={`/unit/${unit.id}`} className="text-sm font-semibold text-slate-400 hover:text-primary transition-colors">
            ← Back to Unit {unit.number} Overview
          </Link>
        </div>

        {/* Subtle Header */}
        <div className="mb-8 pb-4 border-b border-slate-200 dark:border-slate-800/60 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              {topic.title}
            </h1>
            {topic.shortDescription && (
              <p className="text-slate-500 text-[15px]">{topic.shortDescription}</p>
            )}
          </div>
          
          <button 
            onClick={toggleComplete}
            className={`text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full transition-colors border whitespace-nowrap ${
              isCompleted 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-800/50 dark:text-emerald-400' 
                : 'bg-transparent border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {isCompleted ? '✓ Completed' : 'Mark Complete'}
          </button>
        </div>

        {/* Mobile Expandable TOC */}
        {topic.sections && topic.sections.length > 0 && (
          <div className="xl:hidden mb-10">
            <button 
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0a0c10] border border-slate-200 dark:border-slate-800 rounded-lg text-left"
            >
              <span className="font-bold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wide">Contents</span>
              <span className={`text-slate-400 transition-transform duration-200 ${mobileTocOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>
            
            {mobileTocOpen && (
              <div className="mt-2 p-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-background">
                <nav className="flex flex-col">
                  {topic.sections.map((section, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`flex items-start text-left p-3 rounded-md transition-colors ${
                          activeSectionId === section.id
                            ? 'bg-primary/5 text-primary font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <span className="text-slate-400 font-mono text-[11px] mt-0.5 mr-3">{num}</span>
                        <span className="text-[14px] leading-snug">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}
          </div>
        )}

        {/* Structured Content Rendering */}
        <div className="study-content space-y-16">
          {topic.sections ? topic.sections.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 pb-2 border-b border-slate-100 dark:border-slate-800/60">
                {section.title}
              </h2>
              {section.content ? (
                <MarkdownRenderer content={section.content} />
              ) : (
                <div className="p-4 bg-red-50 text-red-600 border border-red-200 rounded-md text-sm">
                  ⚠️ <strong>Missing Content:</strong> Section data for "{section.title}" is missing or empty.
                </div>
              )}
            </div>
          )) : (
            <div className="p-4 bg-amber-50 text-amber-700 border border-amber-200 rounded-md">
              No sections found for this topic.
            </div>
          )}
        </div>

        {/* Minimal Previous / Next Navigation */}
        <div className="mt-16 pt-6 pb-8 border-t border-slate-200 dark:border-slate-800/60 flex flex-col sm:flex-row gap-3 sm:gap-6">
          {prevLink ? (
            <Link 
              to={`/unit/${prevLink.unit.id}/topic/${prevLink.topic.id}`}
              className="flex-1 flex flex-col items-start p-4 sm:p-5 rounded-xl border border-transparent hover:bg-slate-50 hover:border-slate-200 dark:hover:bg-[#0a0c10] dark:hover:border-slate-800 transition-all duration-200 group text-left"
              aria-label={`Previous topic: ${prevLink.topic.title}`}
            >
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 group-hover:-translate-x-1 transition-transform duration-300">
                <span aria-hidden="true" className="mr-1.5">←</span> Previous topic
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-snug">
                {prevLink.topic.title}
              </div>
            </Link>
          ) : (
            <div className="flex-1"></div>
          )}
          
          {nextLink ? (
            <Link 
              to={`/unit/${nextLink.unit.id}/topic/${nextLink.topic.id}`}
              className="flex-1 flex flex-col items-start sm:items-end p-4 sm:p-5 rounded-xl border border-transparent hover:bg-slate-50 hover:border-slate-200 dark:hover:bg-[#0a0c10] dark:hover:border-slate-800 transition-all duration-200 group text-left sm:text-right"
              aria-label={`Next topic: ${nextLink.topic.title}`}
            >
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 group-hover:translate-x-1 transition-transform duration-300">
                Next topic <span aria-hidden="true" className="ml-1.5">→</span>
              </div>
              <div className="text-[15px] sm:text-[16px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-snug">
                {nextLink.topic.title}
              </div>
            </Link>
          ) : (
            <div className="flex-1"></div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Desktop Table of Contents */}
      {topic.sections && topic.sections.length > 0 && (
        <div className="hidden xl:block w-64 flex-shrink-0 relative">
          <div className="sticky top-20 pt-12 pl-4 pr-4 h-[calc(100vh-6rem)] overflow-y-auto">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4">
              Contents
            </h4>
            <nav className="space-y-2.5">
              {topic.sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`block w-full text-left text-[13px] leading-snug transition-colors pl-3 border-l ${
                    activeSectionId === section.id
                      ? 'border-slate-800 text-slate-900 font-semibold dark:border-slate-200 dark:text-white'
                      : 'border-slate-200 text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
