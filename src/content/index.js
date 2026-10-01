// This file aggregates all JSON files stored in the /data directory
// using Vite's import.meta.glob feature, structuring them back into the expected object.

export async function fetchStudyData() {
  try {
    // 1. Fetch Root Index and Course Metadata
    const courseModules = import.meta.glob('../../data/mph101t/course.json');
    const indexModules = import.meta.glob('../../data/mph101t/index.json');
    
    let studyData = { subject: 'MPH101T', semester: 1, units: [] };
    
    if (courseModules['../../data/mph101t/course.json']) {
      const courseReq = await courseModules['../../data/mph101t/course.json']();
      const courseJson = courseReq.default;
      studyData.subject = `${courseJson.courseCode} — ${courseJson.courseName}`;
      studyData.semester = courseJson.semester;
    }
    
    if (indexModules['../../data/mph101t/index.json']) {
      const indexReq = await indexModules['../../data/mph101t/index.json']();
      const indexJson = indexReq.default;
      
      // 2. Fetch all Unit JSONs
      const unitModules = import.meta.glob('../../data/mph101t/units/*/unit.json');
      const topicModules = import.meta.glob('../../data/mph101t/units/*/topics/*/topic.json');
      const sectionModules = import.meta.glob('../../data/mph101t/units/*/topics/*/sections/*.json');
      const diagramModules = import.meta.glob('../../data/mph101t/units/*/topics/*/diagrams/*.json');

      for (const unitMeta of indexJson.units) {
        const unitPath = `../../data/mph101t/${unitMeta.path.replace('./', '')}`;
        if (unitModules[unitPath]) {
          const unitReq = await unitModules[unitPath]();
          const unitJson = unitReq.default;
          
          // Assemble Topics
          const topics = [];
          for (const topicMeta of unitJson.topics) {
            const topicPath = `../../data/mph101t/units/${unitJson.id}/${topicMeta.path.replace('./', '')}`;
            if (topicModules[topicPath]) {
              const topicReq = await topicModules[topicPath]();
              const topicJson = topicReq.default;
              
              // Assemble Sections
              const sections = [];
              for (const sectionMeta of topicJson.sections) {
                const sectionPath = `../../data/mph101t/units/${unitJson.id}/topics/${topicJson.id}/${sectionMeta.path.replace('./', '')}`;
                if (sectionModules[sectionPath]) {
                  const sectionReq = await sectionModules[sectionPath]();
                  const sectionJson = sectionReq.default;
                  
                  // We no longer convert blocks into a raw markdown string.
                  // We preserve the structured data and resolve any external diagram references
                  // directly onto the block itself.
                  const populatedBlocks = [];
                  for (const block of sectionJson.blocks) {
                    if (block.type === 'diagram' || block.type === 'process-flow') {
                      const diagPath = `../../data/mph101t/units/${unitJson.id}/topics/${topicJson.id}/diagrams/${block.id}.json`;
                      if (diagramModules[diagPath]) {
                        const diagReq = await diagramModules[diagPath]();
                        populatedBlocks.push({ ...block, data: diagReq.default });
                      } else {
                        populatedBlocks.push(block); // Missing diagram data
                      }
                    } else {
                      populatedBlocks.push(block);
                    }
                  }
                  sections.push({ ...sectionJson, blocks: populatedBlocks });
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
