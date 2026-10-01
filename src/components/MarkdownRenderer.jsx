import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Info, AlertTriangle, BookOpen, Lightbulb, PenTool, CheckCircle, Flame } from 'lucide-react';

const ProcessFlow = ({ steps }) => {
  return (
    <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-2 md:gap-3 my-8 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="px-5 py-3 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg shadow-sm font-medium text-center text-sm lg:text-base text-slate-800 dark:text-slate-200">
            {step}
          </div>
          {i < steps.length - 1 && (
            <div className="text-slate-400 dark:text-slate-500 font-bold">
              <span className="hidden md:inline text-xl">→</span>
              <span className="md:hidden text-xl">↓</span>
            </div>
          )}
        </React.Fragment>
      ))}
      <div className="sr-only">
        Process flow: {steps.join(' followed by ')}
      </div>
    </div>
  );
};

const DoubleBeamDiagram = () => (
  <div className="my-8 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
    <h4 className="font-bold mb-6 text-center text-slate-800 dark:text-slate-200">Double-Beam UV Spectrophotometer</h4>
    <div className="min-w-[700px] flex items-center justify-center font-medium text-sm text-slate-800 dark:text-slate-200">
      
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Source</div>
        <div className="text-slate-400">→</div>
        <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Monochromator</div>
        <div className="text-slate-400">→</div>
        <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-primary text-primary rounded-lg shadow-sm">Beam Splitter</div>
        
        <div className="flex flex-col gap-4 ml-2">
           <div className="flex items-center gap-2">
             <div className="text-slate-400 text-xs font-bold">↗ Reference</div>
             <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Reference Cell</div>
             <div className="text-slate-400 text-xs font-bold">↘</div>
           </div>
           <div className="flex items-center gap-2">
             <div className="text-slate-400 text-xs font-bold">↘ Sample</div>
             <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Sample Cell</div>
             <div className="text-slate-400 text-xs font-bold">↗</div>
           </div>
        </div>

        <div className="ml-2 flex items-center gap-3">
          <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Detector</div>
          <div className="text-slate-400">→</div>
          <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">Display</div>
        </div>
      </div>
    </div>
    <div className="sr-only">
      The UV-Visible double-beam spectrophotometer consists of a radiation source, monochromator, beam splitter that divides light into reference and sample paths, detector, and display.
    </div>
  </div>
);

const MichelsonInterferometer = () => (
  <div className="my-8 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
    <h4 className="font-bold mb-6 text-center text-slate-800 dark:text-slate-200">Michelson Interferometer</h4>
    <div className="min-w-[400px] flex flex-col items-center justify-center font-medium text-sm text-slate-800 dark:text-slate-200">
      
      <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg mb-2">Fixed Mirror</div>
      <div className="text-slate-400 font-bold mb-2">↑<br/>│</div>
      
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg">IR Source</div>
        <div className="text-slate-400 font-bold">→</div>
        <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-primary text-primary rounded-lg shadow-sm">Beam Splitter</div>
      </div>
      
      <div className="text-slate-400 font-bold mt-2">│<br/>↓</div>
      <div className="px-4 py-2 bg-white dark:bg-[#0f111a] border border-slate-300 dark:border-slate-700 rounded-lg mt-2">Moving Mirror</div>
    </div>
    <div className="sr-only">
      Michelson Interferometer diagram showing an IR Source pointing to a Beam Splitter, which splits light to a Fixed Mirror above and a Moving Mirror below.
    </div>
  </div>
);

const CalloutCard = ({ type, title, children }) => {
  let Icon = Info;
  let bgClass = "bg-blue-50 dark:bg-blue-900/10";
  let borderClass = "border-blue-500";
  let textClass = "text-blue-900 dark:text-blue-200";
  let iconClass = "text-blue-500";

  switch (type) {
    case 'important':
    case 'warning':
      Icon = AlertTriangle;
      bgClass = "bg-red-50 dark:bg-red-900/10";
      borderClass = "border-red-500";
      textClass = "text-red-900 dark:text-red-200";
      iconClass = "text-red-500";
      break;
    case 'exam-point':
    case 'quick-revision':
    case 'remember':
      Icon = Flame;
      bgClass = "bg-orange-50 dark:bg-orange-900/10";
      borderClass = "border-orange-500";
      textClass = "text-orange-900 dark:text-orange-200";
      iconClass = "text-orange-500";
      break;
    case 'definition':
      Icon = BookOpen;
      bgClass = "bg-emerald-50 dark:bg-emerald-900/10";
      borderClass = "border-emerald-500";
      textClass = "text-emerald-900 dark:text-emerald-200";
      iconClass = "text-emerald-500";
      break;
    case 'formula':
    case 'example':
      Icon = Lightbulb;
      bgClass = "bg-purple-50 dark:bg-purple-900/10";
      borderClass = "border-purple-500";
      textClass = "text-purple-900 dark:text-purple-200";
      iconClass = "text-purple-500";
      break;
  }

  return (
    <div className={`my-6 p-5 rounded-xl border-l-4 ${bgClass} ${borderClass} ${textClass} shadow-sm flex gap-4 items-start`}>
      <Icon size={24} className={`flex-shrink-0 mt-0.5 ${iconClass}`} />
      <div className="flex-1">
        <h4 className="font-bold text-sm uppercase tracking-wider mb-2 opacity-80">{title}</h4>
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

export default function MarkdownRenderer({ content }) {
  const components = {
    table: ({node, ...props}) => (
      <div className="w-full overflow-x-auto my-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-left border-collapse min-w-[500px]" {...props} />
      </div>
    ),
    th: ({node, ...props}) => (
      <th className="bg-slate-50 dark:bg-slate-900/80 p-4 font-bold border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200" {...props} />
    ),
    td: ({node, ...props}) => (
      <td className="p-4 border-b border-slate-200 dark:border-slate-800/50 text-slate-700 dark:text-slate-300 align-top" {...props} />
    ),
    
    h3: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h3 id={id} className="scroll-mt-24 font-bold text-2xl mt-10 mb-4 text-slate-800 dark:text-slate-100" {...props} />
    },
    
    h2: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h2 id={id} className="scroll-mt-24 font-extrabold text-3xl mt-12 mb-6 pb-2 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white" {...props} />
    },

    p: ({node, children, ...props}) => {
      const text = children?.[0]?.toString();
      if (typeof text === 'string') {
        const calloutTypes = ['IMPORTANT', 'EXAM POINT', 'REMEMBER', 'FORMULA', 'DEFINITION', 'EXAMPLE', 'WARNING', 'QUICK REVISION'];
        
        for (const cType of calloutTypes) {
          if (text.trim().toUpperCase().startsWith(cType)) {
             // Remove the prefix from the first child text
             const cleanText = text.replace(new RegExp(`^${cType}:?\\s*`, 'i'), '');
             const newChildren = [cleanText, ...children.slice(1)];
             return <CalloutCard type={cType.toLowerCase().replace(' ', '-')} title={cType}>{newChildren}</CalloutCard>;
          }
        }
      }
      return <p className="leading-relaxed mb-5 text-[16px] md:text-[17px] text-slate-700 dark:text-slate-300" {...props}>{children}</p>
    },
    
    code: ({node, inline, className, children, ...props}) => {
      const match = /language-(\w+)/.exec(className || '');
      
      if (!inline && match && match[1] === 'flow') {
        const steps = String(children).replace(/\n$/, '').split('\n');
        return <ProcessFlow steps={steps} />;
      }
      
      if (!inline && match && match[1] === 'double-beam') {
        return <DoubleBeamDiagram />;
      }

      if (!inline && match && match[1] === 'michelson') {
        return <MichelsonInterferometer />;
      }
      
      return !inline ? (
        <pre className="bg-slate-100 dark:bg-[#0a0c10] p-5 rounded-xl overflow-x-auto my-6 text-sm border border-slate-200 dark:border-slate-800 shadow-inner" {...props}>
          <code className={className} {...props}>{children}</code>
        </pre>
      ) : (
        <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-primary text-sm font-mono" {...props}>
          {children}
        </code>
      );
    },

    blockquote: ({node, ...props}) => (
      <blockquote className="border-l-4 border-primary pl-5 italic text-slate-600 dark:text-slate-400 my-6 bg-slate-50 dark:bg-slate-900/30 py-3 rounded-r-xl" {...props} />
    ),

    ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-5 space-y-2 text-[16px] md:text-[17px] text-slate-700 dark:text-slate-300" {...props} />,
    ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-5 space-y-2 text-[16px] md:text-[17px] text-slate-700 dark:text-slate-300" {...props} />,
    li: ({node, ...props}) => <li className="pl-1" {...props} />,
  };

  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={components}
      >
        {content}
      </Markdown>
    </div>
  );
}
