// src/utils/markdownParser.js
export async function fetchAndParseNotes() {
  try {
    const response = await fetch('/notes.md');
    if (!response.ok) {
      throw new Error('Failed to fetch notes.md');
    }
    const text = await response.text();
    return parseMarkdownStructure(text);
  } catch (error) {
    console.error('Error fetching notes:', error);
    return null;
  }
}

export function parseMarkdownStructure(markdownText) {
  const lines = markdownText.split('\n');
  
  const subjectMatch = lines.find(line => line.match(/^[A-Z0-9\s]+—\s+([A-Z\s]+)$/i) || line.match(/^#\s+(.+)/));
  const subject = subjectMatch ? subjectMatch.replace(/^#\s+/, '').trim() : 'M.Pharm Study Notes';

  const units = [];
  let currentUnit = null;
  let currentTopic = null;
  let currentTopicContent = [];

  // Helper to save the current topic
  const saveCurrentTopic = () => {
    if (currentTopic && currentUnit) {
      currentTopic.content = currentTopicContent.join('\n').trim();
      currentUnit.topics.push(currentTopic);
    }
  };

  const unitRegex = /^#?\s*UNIT\s+([IVXLCDM]+)(?:\s*[—\-\:]\s*(.*))?$/i;
  // Topic matches "## Topic Name" OR "1. ALL CAPS TOPIC"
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
        // Exclude lines that are actually subsections, like "1.1 SOMETHING" if we didn't use ^\d+\. but we did
        saveCurrentTopic();
        
        let topicTitle = '';
        if (topicMatch[1]) {
          topicTitle = topicMatch[1].trim(); // From "## Title"
        } else {
          topicTitle = topicMatch[3].trim(); // From "1. TITLE"
        }
        
        const safeId = topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        
        currentTopic = {
          id: safeId,
          title: topicTitle,
          content: ''
        };
        currentTopicContent = [];
        
        // Include the topic heading itself in the content so it renders
        currentTopicContent.push(`## ${topicTitle}`);
        continue;
      }
      
      if (currentTopic) {
        currentTopicContent.push(line);
      }
    }
  }
  
  saveCurrentTopic();

  // Extract sections (H3/H4 or "1.1 TITLE") for the Table of Contents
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
  
  lines.forEach((line, index) => {
    const match = line.match(sectionRegex);
    if (match) {
      const title = match[1] || match[3];
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      sections.push({ id, title: title.trim() });
    }
  });
  
  return sections;
}
