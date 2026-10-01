// This file aggregates all JSON files stored in the /data directory
// using Vite's import.meta.glob feature, structuring them back into the expected object.

export async function fetchStudyData() {
  try {
    // 1. Fetch Root Index
    const indexModules = import.meta.glob('../../data/index.json');
    let studyData = { subject: 'MPC 101T — Modern Pharmaceutical Analytical Techniques', semester: 1, units: [] };
    
    if (indexModules['../../data/index.json']) {
      const indexReq = await indexModules['../../data/index.json']();
      const indexJson = indexReq.default;
      
      // 2. Fetch all Unit JSONs
      const unitModules = import.meta.glob('../../data/units/*/unit.json');
      const topicModules = import.meta.glob('../../data/units/*/topics/*/topic.json');
      const sectionModules = import.meta.glob('../../data/units/*/topics/*/sections/*.json');
      const diagramModules = import.meta.glob('../../data/units/*/topics/*/diagrams/*.json');

      for (const unitMeta of indexJson.units) {
        const unitPath = `../../data/${unitMeta.path.replace('./', '')}`;
        if (unitModules[unitPath]) {
          const unitReq = await unitModules[unitPath]();
          const unitJson = unitReq.default;
          
          // Assemble Topics
          const topics = [];
          for (const topicMeta of unitJson.topics) {
            const topicPath = `../../data/units/${unitJson.id}/${topicMeta.path.replace('./', '')}`;
            if (topicModules[topicPath]) {
              const topicReq = await topicModules[topicPath]();
              const topicJson = topicReq.default;
              
              // Assemble Sections
              const sections = [];
              for (const sectionMeta of topicJson.sections) {
                const sectionPath = `../../data/units/${unitJson.id}/topics/${topicJson.id}/${sectionMeta.path.replace('./', '')}`;
                if (sectionModules[sectionPath]) {
                  const sectionReq = await sectionModules[sectionPath]();
                  const sectionJson = sectionReq.default;
                  
                  // In the JSON architecture, a section has a list of 'blocks'. We need to convert it 
                  // to the string format expected by our UI MarkdownRenderer, or we adapt the UI. 
                  // For now, we will construct the markdown string dynamically.
                  let markdownContent = '';
                  for (const block of sectionJson.blocks) {
                    switch(block.type) {
                      case 'paragraph': markdownContent += block.content + '\\n\\n'; break;
                      case 'subheading': markdownContent += '### ' + block.content + '\\n\\n'; break;
                      case 'bullet-list': 
                        block.items.forEach(item => markdownContent += '* ' + item + '\\n');
                        markdownContent += '\\n';
                        break;
                      case 'numbered-list':
                        block.items.forEach((item, i) => markdownContent += (i+1) + '. ' + item + '\\n');
                        markdownContent += '\\n';
                        break;
                      case 'definition': markdownContent += `**${block.term}:** ${block.definition}\\n\\n`; break;
                      case 'formula': markdownContent += `\\n$$ \\n${block.latex}\\n $$\\n*${block.description}*\\n\\n`; break;
                      case 'key-points':
                        markdownContent += '**Key Points:**\\n';
                        block.items.forEach(item => markdownContent += '* ' + item + '\\n');
                        markdownContent += '\\n';
                        break;
                      case 'data-table':
                        markdownContent += '| ' + block.headers.join(' | ') + ' |\\n';
                        markdownContent += '|' + block.headers.map(() => '---').join('|') + '|\\n';
                        block.rows.forEach(row => markdownContent += '| ' + row.join(' | ') + ' |\\n');
                        markdownContent += '\\n';
                        break;
                      case 'process-flow':
                      case 'diagram':
                        const diagPath = `../../data/units/${unitJson.id}/topics/${topicJson.id}/diagrams/${block.id}.json`;
                        if (diagramModules[diagPath]) {
                          const diagReq = await diagramModules[diagPath]();
                          const diagJson = diagReq.default;
                          markdownContent += `\\n\`\`\`${block.type === 'process-flow' ? 'flow' : 'tree'}\\n${JSON.stringify(diagJson, null, 2)}\\n\`\`\`\\n\\n`;
                        }
                        break;
                    }
                  }
                  sections.push({ ...sectionJson, content: markdownContent });
                }
              }
              topics.push({ ...topicJson, sections: sections.sort((a,b) => a.order - b.order) });
            }
          }
          studyData.units.push({ ...unitJson, topics });
        }
      }
    }
    return studyData;
  } catch (error) {
    console.error("Failed to load study data from /data JSONs:", error);
    return null;
  }
}
