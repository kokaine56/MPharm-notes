// src/utils/markdownParser.js

export async function fetchAndParseNotes() {
  try {
    const response = await fetch('/notes.md');
    if (!response.ok) {
      throw new Error('Failed to fetch notes.md');
    }
    const text = await response.text();
    return parseMarkdownStructure(normalizeMarkdown(text));
  } catch (error) {
    console.error('Error fetching notes:', error);
    return null;
  }
}

export function normalizeMarkdown(text) {
  let normalized = text;

  // 1. Convert Math Blocks: [\n ... \n] to $$\n ... \n$$
  normalized = normalized.replace(/\[\n([\s\S]*?)\n\]/g, (match, mathContent) => {
    return `$$\n${mathContent.trim()}\n$$`;
  });

  // 2. Fix inline electronic transitions: \sigma \rightarrow \sigma^* to σ → σ*
  normalized = normalized.replace(/\\sigma\s*\\rightarrow\s*\\sigma\^*/g, 'σ → σ*');
  normalized = normalized.replace(/n\s*\\rightarrow\s*\\sigma\^*/g, 'n → σ*');
  normalized = normalized.replace(/\\pi\s*\\rightarrow\s*\\pi\^*/g, 'π → π*');
  normalized = normalized.replace(/n\s*\\rightarrow\s*\\pi\^*/g, 'n → π*');
  normalized = normalized.replace(/σ\s*→\s*σ\s*\*/g, 'σ → σ*');
  normalized = normalized.replace(/n\s*→\s*σ\s*\*/g, 'n → σ*');
  normalized = normalized.replace(/π\s*→\s*π\s*\*/g, 'π → π*');
  normalized = normalized.replace(/n\s*→\s*π\s*\*/g, 'n → π*');

  // 3. Normal text symbols (outside of $$ blocks)
  const mathBlocks = [];
  normalized = normalized.replace(/\$\$(.*?)\$\$/gs, (match) => {
    mathBlocks.push(match);
    return `__MATH_BLOCK_${mathBlocks.length - 1}__`;
  });

  const unicodeMap = {
    '\\\\lambda_?\\{?max\\}?': 'λmax',
    '\\\\lambda': 'λ',
    '\\\\Delta E': 'ΔE',
    '\\\\Delta': 'Δ',
    '\\\\varepsilon': 'ε',
    '\\\\nu': 'ν',
    '\\\\mu': 'μ',
    '\\\\pi': 'π',
    '\\\\sigma\\^\\*': 'σ*',
    '\\\\sigma': 'σ',
    '\\\\pi\\^\\*': 'π*',
    '\\\\propto': '∝',
    '\\\\rightarrow': '→',
    '\\\\bar\\{\\\\nu\\}': 'ν̄'
  };

  for (const [key, value] of Object.entries(unicodeMap)) {
    normalized = normalized.replace(new RegExp(key, 'g'), value);
  }

  normalized = normalized.replace(/__MATH_BLOCK_(\d+)__/g, (match, index) => {
    return mathBlocks[parseInt(index, 10)];
  });

  // 4. Diagram Replacements
  
  // Double-beam UV spectrophotometer
  normalized = normalized.replace(/Basic diagram\s*\n\s*┌──→ Reference cell ──→ Detector[\s\S]*?Display/g, '```double-beam\n```');
  
  // Michelson Interferometer specific diagram replacement (if it exists as ascii)
  const michelsonRegex = /Fixed Mirror\s*\n\s*↑\s*\n\s*│\s*\nIR Source → Beam Splitter\s*\n\s*│\s*\n\s*↓\s*\n\s*Moving Mirror/g;
  normalized = normalized.replace(michelsonRegex, '```michelson\n```');

  // Molecular Vibrations Tree
  const molVibJson = JSON.stringify({
    title: "Classification of Molecular Vibrations",
    root: "Molecular Vibrations",
    branches: [
      {
        label: "Stretching",
        children: ["Symmetric stretching", "Asymmetric stretching"]
      },
      {
        label: "Bending",
        children: ["Scissoring", "Rocking", "Wagging", "Twisting"]
      }
    ]
  }, null, 2);
  normalized = normalized.replace(/Simple classification\s*\n\s*Molecular vibration[\s\S]*?Twisting/g, `\`\`\`tree\n${molVibJson}\n\`\`\``);

  // Memory Map Tree
  const memoryMapJson = JSON.stringify({
    title: "UNIT I — MEMORY MAP",
    root: "SPECTROSCOPIC TECHNIQUES",
    branches: [
      {
        label: "UV-Visible",
        children: ["Electronic transitions"]
      },
      {
        label: "IR",
        children: ["Molecular vibrations"]
      },
      {
        label: "Spectrofluorimetry",
        children: ["Fluorescence emission"]
      },
      {
        label: "Atomic Spectroscopy",
        children: ["Flame emission (Excited atoms)", "AAS (Ground-state atoms)"]
      }
    ]
  }, null, 2);
  normalized = normalized.replace(/UNIT I — ONE-PAGE MEMORY MAP[\s\S]*?Ground-state atoms/g, `\`\`\`tree\n${memoryMapJson}\n\`\`\``);

  // Linear Flow Diagrams (A \n ↓ \n B \n ↓ \n C)
  // We use a stricter regex that avoids matching lines with ascii structural characters.
  normalized = normalized.replace(/(?:^([^┌│└┼\n]+)\n\s*↓\s*\n)+([^┌│└┼\n]+)$/gm, (match) => {
    const steps = match.split(/\n\s*↓\s*\n/).map(s => s.trim());
    return '```flow\n' + steps.join('\n') + '\n```';
  });

  return normalized;
}

export function parseMarkdownStructure(markdownText) {
  const lines = markdownText.split('\n');
  
  const subjectMatch = lines.find(line => line.match(/^[A-Z0-9\s]+—\s+([A-Z\s]+)$/i) || line.match(/^#\s+(.+)/));
  const subject = subjectMatch ? subjectMatch.replace(/^#\s+/, '').trim() : 'M.Pharm Study Notes';

  const units = [];
  let currentUnit = null;
  let currentTopic = null;
  let currentTopicContent = [];

  const saveCurrentTopic = () => {
    if (currentTopic && currentUnit) {
      currentTopic.content = currentTopicContent.join('\n').trim();
      currentUnit.topics.push(currentTopic);
    }
  };

  const unitRegex = /^#?\s*UNIT\s+([IVXLCDM]+)(?:\s*[—\-\:]\s*(.*))?$/i;
  const topicRegex = /^(?:##\s+(.+)|(\d+)\.\s+([A-Z0-9\s\-]+))$/;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    const unitMatch = line.match(unitRegex);
    if (unitMatch) {
      saveCurrentTopic();
      
      const unitNumber = unitMatch[1].toUpperCase();
      const unitTitle = unitMatch[2] ? unitMatch[2].trim() : `Unit ${unitNumber}`;
      
      currentUnit = {
        id: `unit-${unitNumber.toLowerCase()}`,
        number: unitNumber,
        title: unitTitle,
        topics: []
      };
      units.push(currentUnit);
      currentTopic = null;
      currentTopicContent = [];
      continue;
    }

    if (currentUnit) {
      const topicMatch = line.match(topicRegex);
      if (topicMatch) {
        saveCurrentTopic();
        
        let topicTitle = '';
        if (topicMatch[1]) {
          topicTitle = topicMatch[1].trim();
        } else {
          topicTitle = topicMatch[3].trim();
        }
        
        const safeId = topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        
        currentTopic = {
          id: safeId,
          title: topicTitle,
          content: ''
        };
        currentTopicContent = [];
        
        currentTopicContent.push(`## ${topicTitle}`);
        continue;
      }
      
      if (currentTopic) {
        currentTopicContent.push(line);
      }
    }
  }
  
  saveCurrentTopic();

  units.forEach(unit => {
    unit.topics.forEach(topic => {
      topic.sections = extractSections(topic.content);
    });
  });

  return {
    subject,
    semester: 1,
    units
  };
}

function extractSections(content) {
  const lines = content.split('\n');
  const sections = [];
  const sectionRegex = /^(?:###\s+(.+)|(\d+\.\d+)\s+([A-Z0-9\s\-]+))$/i;
  
  lines.forEach((line) => {
    const match = line.match(sectionRegex);
    if (match) {
      const title = match[1] || match[3];
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      sections.push({ id, title: title.trim() });
    }
  });
  
  return sections;
}
