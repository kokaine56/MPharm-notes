import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const ProcessFlow = ({ steps }) => {
  return (
    <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-start md:justify-center gap-1 md:gap-3 my-8">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md font-medium text-center text-[15px] text-slate-800 dark:text-slate-200 bg-transparent">
            {step}
          </div>
          {i < steps.length - 1 && (
            <div className="text-slate-400 dark:text-slate-500">
              <span className="hidden md:inline">→</span>
              <span className="md:hidden">↓</span>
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
  <div className="my-8 overflow-x-auto">
    <div className="min-w-[650px] flex items-center justify-center font-medium text-[15px] text-slate-800 dark:text-slate-200">
      
      <div className="flex items-center gap-2">
        <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Source</div>
        <div className="text-slate-400">→</div>
        <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Monochromator</div>
        <div className="text-slate-400">→</div>
        <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Beam Splitter</div>
        
        <div className="flex flex-col gap-4 ml-2">
           <div className="flex items-center gap-2">
             <div className="text-slate-400 text-[13px]">↗ Reference</div>
             <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Reference Cell</div>
             <div className="text-slate-400 text-[13px]">↘</div>
           </div>
           <div className="flex items-center gap-2">
             <div className="text-slate-400 text-[13px]">↘ Sample</div>
             <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Sample Cell</div>
             <div className="text-slate-400 text-[13px]">↗</div>
           </div>
        </div>

        <div className="ml-2 flex items-center gap-2">
          <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Detector</div>
          <div className="text-slate-400">→</div>
          <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Display</div>
        </div>
      </div>
    </div>
    <div className="sr-only">Double-beam spectrophotometer diagram.</div>
  </div>
);

const MichelsonInterferometer = () => (
  <div className="my-8 overflow-x-auto">
    <div className="min-w-[400px] flex flex-col items-center justify-center font-medium text-[15px] text-slate-800 dark:text-slate-200">
      <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md mb-2">Fixed Mirror</div>
      <div className="text-slate-400 mb-2 leading-none text-center">↑<br/>│</div>
      <div className="flex items-center gap-2">
        <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">IR Source</div>
        <div className="text-slate-400">→</div>
        <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md">Beam Splitter</div>
      </div>
      <div className="text-slate-400 mt-2 leading-none text-center">│<br/>↓</div>
      <div className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md mt-2">Moving Mirror</div>
    </div>
    <div className="sr-only">Michelson Interferometer diagram.</div>
  </div>
);

const TreeDiagram = ({ jsonString }) => {
  let data;
  try {
    data = JSON.parse(jsonString);
  } catch (e) {
    console.error('TreeDiagram error: Invalid JSON', e);
    return <div className="text-slate-500 my-4">[Diagram rendered as text due to invalid data] <pre>{jsonString}</pre></div>;
  }

  if (!data || !data.root || data.root.trim() === '') {
    console.error('TreeDiagram error: Invalid or empty diagram data', data);
    return <div className="text-slate-500 my-4">[Diagram rendered as text due to missing root] <pre>{jsonString}</pre></div>;
  }

  if (data.branches) {
    for (const b of data.branches) {
      if (!b.label || b.label.trim() === '') {
        console.error('TreeDiagram error: Branch missing label', data);
        return <div className="text-slate-500 my-4">[Diagram rendered as text due to missing branch label] <pre>{jsonString}</pre></div>;
      }
      if (b.children) {
        for (const c of b.children) {
          if (!c || c.trim() === '') {
            console.error('TreeDiagram error: Child missing label', data);
            return <div className="text-slate-500 my-4">[Diagram rendered as text due to missing child label] <pre>{jsonString}</pre></div>;
          }
        }
      }
    }
  }

  return (
    <div className="my-8 overflow-x-auto">
      {data.title && <h4 className="font-bold text-[12px] uppercase tracking-wider text-slate-500 mb-4">{data.title}</h4>}
      <div className="pl-2 min-w-[300px]">
         <div className="inline-block px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md font-medium text-slate-800 dark:text-slate-200">{data.root}</div>
         {data.branches && data.branches.map((branch, i) => (
            <div key={i} className="flex mt-2">
               <div className="w-6 border-l border-b border-slate-300 dark:border-slate-700 rounded-bl-lg mb-4 ml-4"></div>
               <div className="ml-2 flex flex-col">
                  <div className="inline-block px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md font-medium text-slate-800 dark:text-slate-200">{branch.label}</div>
                  {branch.children && branch.children.map((child, j) => (
                     <div key={j} className="flex mt-2">
                        <div className="w-6 border-l border-b border-slate-300 dark:border-slate-700 rounded-bl-lg mb-4 ml-4"></div>
                        <div className="ml-2 inline-block px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md text-[14px] text-slate-700 dark:text-slate-300">{child}</div>
                     </div>
                  ))}
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

const CalloutCard = ({ title, children }) => {
  return (
    <div className="my-5 py-2 pl-4 border-l-2 border-slate-300 dark:border-slate-700">
      <h4 className="font-bold text-[11px] uppercase tracking-wider mb-1 text-slate-500 dark:text-slate-400">{title}</h4>
      <div className="text-[16px] text-slate-700 dark:text-slate-300">{children}</div>
    </div>
  );
};

export default function MarkdownRenderer({ content }) {
  const components = {
    table: ({node, ...props}) => (
      <div className="markdown-table-wrapper">
        <table className="markdown-table" {...props} />
      </div>
    ),
    
    h2: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h2 id={id} className="scroll-mt-24 font-bold text-[22px] md:text-[24px] mt-10 mb-4 pb-1 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100" {...props} />
    },

    h3: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h3 id={id} className="scroll-mt-24 font-semibold text-[18px] md:text-[20px] mt-8 mb-3 text-slate-800 dark:text-slate-200" {...props} />
    },
    
    h4: ({node, ...props}) => {
      return <h4 className="font-semibold text-[16px] md:text-[17px] mt-6 mb-2 text-slate-700 dark:text-slate-300" {...props} />
    },

    p: ({node, children, ...props}) => {
      const text = children?.[0]?.toString();
      if (typeof text === 'string') {
        const calloutTypes = ['IMPORTANT', 'EXAM POINT', 'REMEMBER', 'FORMULA', 'DEFINITION', 'EXAMPLE', 'WARNING', 'QUICK REVISION', 'PRINCIPLE', 'APPLICATION'];
        
        for (const cType of calloutTypes) {
          if (text.trim().toUpperCase().startsWith(cType)) {
             const cleanText = text.replace(new RegExp(`^${cType}:?\\s*`, 'i'), '');
             const newChildren = [cleanText, ...children.slice(1)];
             return <CalloutCard title={cType}>{newChildren}</CalloutCard>;
          }
        }
      }
      return <p className="leading-[1.65] mb-4 text-[16px] text-slate-700 dark:text-slate-300" {...props}>{children}</p>
    },

    pre: ({node, children, ...props}) => {
      let isCustomDiagram = false;
      if (node.children && node.children.length === 1 && node.children[0].tagName === 'code') {
        const className = node.children[0].properties?.className || [];
        if (Array.isArray(className)) {
          if (className.includes('language-flow') || className.includes('language-double-beam') || className.includes('language-michelson') || className.includes('language-tree')) {
            isCustomDiagram = true;
          }
        }
      }
      
      if (isCustomDiagram) {
        return <>{children}</>;
      }

      return (
        <pre className="bg-slate-50 dark:bg-[#0a0c10] p-4 rounded overflow-x-auto my-4 text-[14px] border border-slate-200 dark:border-slate-800" {...props}>
          {children}
        </pre>
      );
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
      if (!inline && match && match[1] === 'tree') {
        return <TreeDiagram jsonString={String(children).replace(/\n$/, '')} />;
      }
      
      return !inline ? (
        <code className={className} {...props}>{children}</code>
      ) : (
        <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-sm font-mono text-slate-800 dark:text-slate-200" {...props}>
          {children}
        </code>
      );
    },

    blockquote: ({node, ...props}) => (
      <blockquote className="border-l-2 border-slate-300 dark:border-slate-700 pl-4 italic text-slate-600 dark:text-slate-400 my-5 py-1" {...props} />
    ),

    ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-1.5 text-[16px] text-slate-700 dark:text-slate-300" {...props} />,
    ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-1.5 text-[16px] text-slate-700 dark:text-slate-300" {...props} />,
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
