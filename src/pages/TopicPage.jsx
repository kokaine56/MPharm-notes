import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import MarkdownRenderer from '../components/MarkdownRenderer';

const SECTION_SLUG_MAP = {
  'introduction': 'introduction',
  'theory': 'theory',
  'electronic-transitions': 'electronic-transitions',
  'chromophores-shifts': 'chromophores-auxochromes-spectral-shifts',
  'laws-of-absorption': 'laws-of-light-absorption',
  'beer-lambert-law': 'beer-lambert-law',
  'deviations': 'deviations-from-beer-lambert-law',
  'instrumentation': 'instrumentation',
  'choice-of-solvents': 'choice-of-solvents',
  'solvent-effects': 'solvent-effects',
  'applications': 'pharmaceutical-applications',
  'difference-spectroscopy': 'difference-spectroscopy',
  'derivative-spectroscopy': 'derivative-spectroscopy',
  'formulas': 'important-formulas-constants',
  'exam-answers': 'ready-to-write-exam-answers',
  'exam-questions': 'important-exam-questions',
  'revision': 'last-minute-revision',
};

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
    }
  }, [topicId, topic]);

  // Active section tracking via IntersectionObserver
  // IMPORTANT: Only updates active highlight styling, does NOT scroll the Contents panel
  useEffect(() => {
    if (!topic || !topic.sections || topic.sections.length === 0) return;
    
    // Set initial active state from hash or first section
    if (window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      setActiveSectionId(hashId);
    } else if (topic.sections.length > 0) {
      const firstSlug = SECTION_SLUG_MAP[topic.sections[0].id] || topic.sections[0].id;
      setActiveSectionId(firstSlug);
    }

    const elements = topic.sections
      .map(s => {
        const slugId = SECTION_SLUG_MAP[s.id] || s.id;
        return document.getElementById(slugId) || document.getElementById(s.id);
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter(e => e.isIntersecting);
        if (visibleEntries.length > 0) {
          visibleEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveSectionId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-76px 0px -65% 0px',
        threshold: [0, 0.2]
      }
    );

    elements.forEach(el => observer.observe(el));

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

  const getNumberedTitle = (title, idx) => {
    if (/^\d+\./.test(title.trim())) {
      return title;
    }
    return `${idx + 1}. ${title}`;
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      
      {/* 2-Column Responsive Layout: Main Content (Left) & Contents TOC (Right) */}
      <div className="notes-layout grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-8 items-start">
        
        {/* Main Reading Column */}
        <div className="min-w-0 w-full pb-32">
          
          {/* Navigation Breadcrumb */}
          <div className="mb-4">
            <Link 
              to={`/unit/${unit.id}`} 
              className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-primary transition-colors"
            >
              ← Back to Unit {unit.number} Overview
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8 pb-4 border-b border-slate-200 dark:border-slate-800/60 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2 tracking-tight">
                {topic.title}
              </h1>
              {topic.shortDescription && (
                <p className="text-slate-500 dark:text-slate-400 text-[15px] leading-relaxed max-w-3xl">
                  {topic.shortDescription}
                </p>
              )}
            </div>
            
            <button 
              onClick={toggleComplete}
              className={`text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full transition-all border whitespace-nowrap self-start md:self-auto ${
                isCompleted 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-sm' 
                  : 'bg-transparent border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
              }`}
            >
              {isCompleted ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>

          {/* Mobile Expandable Contents (Visible on Mobile & Tablet < lg) */}
          {topic.sections && topic.sections.length > 0 && (
            <div className="lg:hidden mb-8">
              <button 
                onClick={() => setMobileTocOpen(!mobileTocOpen)}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50/80 dark:bg-[#0c0d14] border border-slate-200 dark:border-white/10 rounded-xl text-left shadow-sm backdrop-blur-md transition-all active:scale-[0.99]"
                aria-expanded={mobileTocOpen}
                aria-label="Toggle Table of Contents"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-xs text-slate-700 dark:text-slate-200 uppercase tracking-widest">
                    Contents
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-200/60 dark:bg-white/10 text-slate-600 dark:text-slate-400">
                    {topic.sections.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium">
                    {mobileTocOpen ? 'Hide' : 'Jump to section'}
                  </span>
                  <span className={`text-slate-400 text-xs transition-transform duration-200 ${mobileTocOpen ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </div>
              </button>
              
              {mobileTocOpen && (
                <div className="mt-2 p-2 border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-[#0c0d14] shadow-lg max-h-[60vh] overflow-y-auto custom-scrollbar">
                  <nav className="flex flex-col space-y-0.5">
                    {topic.sections.map((section, idx) => {
                      const slugId = SECTION_SLUG_MAP[section.id] || section.id;
                      const displayTitle = getNumberedTitle(section.title, idx);
                      const isActive = activeSectionId === slugId || activeSectionId === section.id;
                      
                      return (
                        <a
                          key={section.id}
                          href={`#${slugId}`}
                          onClick={() => {
                            setActiveSectionId(slugId);
                            setMobileTocOpen(false);
                          }}
                          className={`flex items-start text-left p-2.5 rounded-lg transition-colors text-[14px] leading-snug ${
                            isActive
                              ? 'bg-primary/10 text-primary dark:text-indigo-400 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
                          }`}
                        >
                          <span>{displayTitle}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
              )}
            </div>
          )}

          {/* Structured Content Rendering */}
          <div className="study-content space-y-16">
            {topic.sections ? topic.sections.map((section) => {
              const slugId = SECTION_SLUG_MAP[section.id] || section.id;
              
              return (
                <section key={section.id} id={slugId} className="notes-section scroll-mt-24">
                  {/* Anchor alias if slugId differs from original section.id */}
                  {slugId !== section.id && <span id={section.id} className="scroll-mt-24 -mt-24 block pointer-events-none" />}
                  
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 pb-2 border-b border-slate-100 dark:border-white/5">
                    {section.title}
                  </h2>
                  
                  {section.blocks ? (
                    <MarkdownRenderer blocks={section.blocks} />
                  ) : (
                    <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 rounded-md text-sm">
                      ⚠️ <strong>Missing Content:</strong> Section data for "{section.title}" is missing or empty.
                    </div>
                  )}
                </section>
              );
            }) : (
              <div className="p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 rounded-md">
                No sections found for this topic.
              </div>
            )}
          </div>

          {/* Previous / Next Navigation */}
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

        {/* Right Column - Desktop Table of Contents (Sticky, Top-Right) */}
        {topic.sections && topic.sections.length > 0 && (
          <aside className="contents-panel hidden lg:block w-[280px] sticky top-[76px] self-start z-20">
            <div className="max-h-[calc(100vh-6rem)] flex flex-col rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0c0d14]/80 backdrop-blur-md p-4 shadow-sm">
              
              {/* Contents Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80 dark:border-white/10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-700 dark:text-slate-300">
                  Contents
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-200/60 dark:bg-white/10 text-slate-500 dark:text-slate-400 font-medium">
                  {topic.sections.length}
                </span>
              </div>

              {/* Scrollable Navigation List with pure anchor links */}
              <nav 
                aria-label="Table of contents"
                className="contents-list overflow-y-auto pr-1 space-y-1 custom-scrollbar overscroll-contain"
              >
                {topic.sections.map((section, idx) => {
                  const slugId = SECTION_SLUG_MAP[section.id] || section.id;
                  const displayTitle = getNumberedTitle(section.title, idx);
                  const isActive = activeSectionId === slugId || activeSectionId === section.id;
                  
                  return (
                    <a
                      key={section.id}
                      href={`#${slugId}`}
                      className={`group flex items-start py-1.5 px-2.5 rounded-lg text-[13px] leading-snug transition-all ${
                        isActive
                          ? 'bg-primary/10 text-primary dark:text-indigo-400 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-white/5'
                      }`}
                      title={section.title}
                    >
                      <span className="line-clamp-2">{displayTitle}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>
        )}

      </div>
    </div>
  );
}
