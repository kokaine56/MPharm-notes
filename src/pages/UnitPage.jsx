import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function UnitPage({ data }) {
  const { unitId } = useParams();
  
  if (!data) return null;
  
  const unit = data.units.find(u => u.id === unitId);
  
  if (!unit) {
    return (
      <div className="p-10 text-center text-slate-500">
        <h2 className="text-xl font-bold mb-4">Unit not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Contents</Link>
      </div>
    );
  }

  const firstTopic = unit.topics[0];

  return (
    <div className="max-w-[760px] mx-auto px-4 py-8 md:px-8 md:py-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <p className="text-sm font-bold text-primary tracking-wider uppercase mb-2">Unit {unit.number}</p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-6 leading-tight">
          {unit.title}
        </h1>
        <p className="text-[16px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
          {unit.description}
        </p>
      </div>

      {/* Start Button */}
      {firstTopic && (
        <div className="mb-12">
          <Link
            to={`/unit/${unit.id}/topic/${firstTopic.id}`}
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white hover:text-white focus:text-white active:text-white px-6 py-3 rounded-lg font-bold text-[15px] transition-colors shadow-sm"
          >
            START STUDYING &nbsp;→
          </Link>
        </div>
      )}

      {/* Learning Objectives */}
      {unit.learningObjectives && unit.learningObjectives.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800/60 pb-2">What You Will Learn</h2>
          <ul className="space-y-2">
            {unit.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start text-[15px] text-slate-700 dark:text-slate-300">
                <span className="text-primary mr-3 font-bold">•</span> {obj}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Topic List */}
      <div className="mb-12">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800/60 pb-2">Topics</h2>
        <div className="space-y-4">
          {unit.topics.map((topic, index) => {
            const num = String(index + 1).padStart(2, '0');
            return (
              <Link
                key={topic.id}
                to={`/unit/${unit.id}/topic/${topic.id}`}
                className="block p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-[#0a0c10] transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl font-black text-slate-200 dark:text-slate-800 group-hover:text-primary/20 transition-colors mt-1">{num}</div>
                  <div>
                    <h3 className="font-bold text-[17px] text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors mb-1">
                      {topic.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 dark:text-slate-400 leading-snug">
                      {topic.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Important Concepts & Exam Prep */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        
        {/* Concepts */}
        {unit.importantConcepts && (
          <div>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800/60 pb-2">Important Concepts</h2>
            <div className="flex flex-wrap gap-2">
              {unit.importantConcepts.map((concept, i) => (
                <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[13px] px-2.5 py-1 rounded-md font-medium">
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Exam Prep */}
        {unit.examPreparation && (
          <div>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800/60 pb-2">Exam Preparation</h2>
            
            {unit.examPreparation.formulas && unit.examPreparation.formulas.length > 0 && (
              <div className="mb-4">
                <p className="text-[12px] font-bold text-slate-500 uppercase mb-2">Important Formulas</p>
                <div className="flex flex-col gap-1 text-[14px] text-slate-700 dark:text-slate-300 font-mono bg-slate-50 dark:bg-[#0a0c10] p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                  {unit.examPreparation.formulas.map((f, i) => (
                    <div key={i}>{f}</div>
                  ))}
                </div>
              </div>
            )}
            
            {unit.examPreparation.longAnswerTopics && unit.examPreparation.longAnswerTopics.length > 0 && (
              <div>
                <p className="text-[12px] font-bold text-slate-500 uppercase mb-2">Long Answer Questions</p>
                <ul className="space-y-1.5">
                  {unit.examPreparation.longAnswerTopics.map((topic, i) => (
                    <li key={i} className="flex items-start text-[14px] text-slate-700 dark:text-slate-300">
                      <span className="text-slate-300 dark:text-slate-600 mr-2">▪</span> {topic}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
          </div>
        )}
      </div>

    </div>
  );
}
