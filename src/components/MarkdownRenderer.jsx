import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

export default function MarkdownRenderer({ content }) {
  // We can pre-process content here to format special blocks if needed
  // For example, mapping "IMPORTANT" to a specific blockquote structure
  // But let's keep it simple and use a custom components map.
  
  // Custom components for Markdown
  const components = {
    // Custom wrapper for tables to allow horizontal scrolling on mobile
    table: ({node, ...props}) => (
      <div className="markdown-table-wrapper">
        <table className="markdown-table" {...props} />
      </div>
    ),
    
    // Add anchor links to headings
    h3: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h3 id={id} className="scroll-mt-24 font-bold text-xl mt-8 mb-4 text-slate-800 dark:text-slate-100" {...props} />
    },
    
    h2: ({node, ...props}) => {
      const id = props.children[0]?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return <h2 id={id} className="scroll-mt-24 font-extrabold text-2xl mt-10 mb-6 pb-2 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white" {...props} />
    },

    h1: ({node, ...props}) => (
      <h1 className="font-extrabold text-3xl md:text-4xl mt-6 mb-8 text-primary" {...props} />
    ),

    p: ({node, children, ...props}) => {
      // Check for callouts like "IMPORTANT", "DEFINITION", etc.
      // Usually these are just paragraphs starting with the word
      const text = children?.[0]?.toString();
      if (typeof text === 'string') {
        const isImportant = text.trim() === 'IMPORTANT' || text.startsWith('IMPORTANT:');
        const isDefinition = text.trim() === 'DEFINITION' || text.startsWith('DEFINITION:');
        const isNote = text.trim() === 'NOTE' || text.startsWith('NOTE:');
        
        if (isImportant || isDefinition || isNote) {
           let type = 'note';
           if (isImportant) type = 'important';
           if (isDefinition) type = 'definition';
           
           return (
             <div className={`callout callout-${type}`}>
               <strong>{text}</strong>
               {children.slice(1)}
             </div>
           );
        }
      }
      return <p className="leading-relaxed mb-4 text-slate-700 dark:text-slate-300" {...props}>{children}</p>
    },
    
    pre: ({node, ...props}) => (
      <pre className="bg-slate-100 dark:bg-slate-900 p-4 rounded-lg overflow-x-auto my-4 text-sm border border-slate-200 dark:border-slate-800" {...props} />
    ),

    blockquote: ({node, ...props}) => (
      <blockquote className="border-l-4 border-primary pl-4 italic text-slate-600 dark:text-slate-400 my-4 bg-slate-50 dark:bg-slate-900/50 py-2 rounded-r" {...props} />
    )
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
