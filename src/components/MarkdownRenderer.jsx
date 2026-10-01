import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

const ProcessFlow = ({ steps }) => {
  if (!steps || !steps.length) return null;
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
    </div>
  );
};

const TreeDiagram = ({ data }) => {
  if (!data || !data.nodes || !data.nodes.length) {
    return <div className="text-red-500 my-4">[Invalid Diagram Data]</div>;
  }

  const rootNode = data.nodes[0]; // Assuming first node is root for now based on data structure

  const renderNode = (node) => {
    return (
      <div className="ml-2 flex flex-col" key={node.id}>
        <div className="inline-block px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md font-medium text-slate-800 dark:text-slate-200">
          {node.label}
        </div>
        {node.children && node.children.map((child, j) => (
          <div key={j} className="flex mt-2">
            <div className="w-6 border-l border-b border-slate-300 dark:border-slate-700 rounded-bl-lg mb-4 ml-4"></div>
            {renderNode(child)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="my-8 overflow-x-auto">
      {data.title && <h4 className="font-bold text-[12px] uppercase tracking-wider text-slate-500 mb-4">{data.title}</h4>}
      <div className="pl-2 min-w-[300px]">
         <div className="inline-block px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-md font-medium text-slate-800 dark:text-slate-200">
           {rootNode.label}
         </div>
         {rootNode.children && rootNode.children.map((branch, i) => (
            <div key={i} className="flex mt-2">
               <div className="w-6 border-l border-b border-slate-300 dark:border-slate-700 rounded-bl-lg mb-4 ml-4"></div>
               {renderNode(branch)}
            </div>
         ))}
      </div>
    </div>
  );
};

const CalloutCard = ({ title, children }) => (
  <div className="my-5 py-2 pl-4 border-l-2 border-slate-300 dark:border-slate-700">
    <h4 className="font-bold text-[11px] uppercase tracking-wider mb-1 text-slate-500 dark:text-slate-400">{title}</h4>
    <div className="text-[16px] text-slate-700 dark:text-slate-300">{children}</div>
  </div>
);

// We keep the old name so we don't have to rename imports
export default function MarkdownRenderer({ blocks }) {
  if (!blocks || !Array.isArray(blocks)) return null;

  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return <p key={index} className="leading-[1.65] mb-4 text-[16px] text-slate-700 dark:text-slate-300">{block.content}</p>;
          
          case 'subheading':
            return <h3 key={index} className="scroll-mt-24 font-semibold text-[18px] md:text-[20px] mt-8 mb-3 text-slate-800 dark:text-slate-200">{block.content}</h3>;
          
          case 'bullet-list':
            return (
              <ul key={index} className="list-disc pl-5 mb-4 space-y-1.5 text-[16px] text-slate-700 dark:text-slate-300">
                {block.items.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            );
            
          case 'numbered-list':
            return (
              <ol key={index} className="list-decimal pl-5 mb-4 space-y-1.5 text-[16px] text-slate-700 dark:text-slate-300">
                {block.items.map((item, i) => <li key={i}>{item}</li>)}
              </ol>
            );

          case 'definition':
            return (
              <p key={index} className="leading-[1.65] mb-4 text-[16px] text-slate-700 dark:text-slate-300">
                <strong>{block.term}:</strong> {block.definition}
              </p>
            );

          case 'key-points':
            return (
              <CalloutCard key={index} title="Key Points">
                <ul className="list-disc pl-5 mb-4 space-y-1.5 text-[16px] text-slate-700 dark:text-slate-300">
                  {block.items.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </CalloutCard>
            );

          case 'formula':
            return (
              <div key={index} className="my-6">
                <BlockMath math={block.latex} />
                {block.description && <p className="text-center text-sm text-slate-500 italic mt-2">{block.description}</p>}
              </div>
            );

          case 'data-table':
            return (
              <div key={index} className="markdown-table-wrapper my-6 overflow-x-auto">
                <table className="markdown-table w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800">
                      {block.headers.map((h, i) => (
                        <th key={i} className="border border-slate-300 dark:border-slate-700 p-2 text-left">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="border border-slate-300 dark:border-slate-700 p-2">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'diagram':
            if (!block.data) return <div key={index} className="text-red-500">Missing diagram data for {block.id}</div>;
            if (block.data.type === 'hierarchy') {
              return <TreeDiagram key={index} data={block.data} />;
            }
            return <div key={index} className="text-amber-500">Unsupported diagram type: {block.data.type}</div>;

          case 'process-flow':
            if (!block.data) return <div key={index} className="text-red-500">Missing process flow data for {block.id}</div>;
            return <ProcessFlow key={index} steps={block.data.nodes} />;

          default:
            return <div key={index} className="p-4 bg-amber-50 text-amber-700 rounded-md">Unsupported block type: {block.type}</div>;
        }
      })}
    </div>
  );
}
