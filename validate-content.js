import { studyData } from './src/content/index.js';

let errors = 0;

console.log("==========================================");
console.log("CONTENT VALIDATION");
console.log("==========================================\n");

if (!studyData) {
  console.error("❌ ERROR: studyData is undefined.");
  process.exit(1);
}

studyData.units.forEach(unit => {
  console.log(`UNIT ${unit.number} - ${unit.title}`);
  
  if (!unit.title) { console.error("  ❌ Missing unit title"); errors++; }
  if (!unit.topics || unit.topics.length === 0) { console.error("  ❌ Unit has no topics"); errors++; }
  
  unit.topics.forEach(topic => {
    let topicErrors = 0;
    if (!topic.title) { console.error(`    ❌ Topic ${topic.id} missing title`); topicErrors++; errors++; }
    if (!topic.sections || topic.sections.length === 0) { console.error(`    ❌ Topic ${topic.id} has no sections`); topicErrors++; errors++; }
    
    topic.sections?.forEach(section => {
      if (!section.title) { console.error(`      ❌ Section ${section.id} missing title`); topicErrors++; errors++; }
      if (!section.content || section.content.trim() === '') {
        console.error(`      ❌ Section ${section.id} in topic ${topic.id} is EMPTY or missing content.`);
        topicErrors++;
        errors++;
      }
    });

    if (topicErrors === 0) {
      console.log(`  ✓ ${topic.title}`);
    } else {
      console.log(`  ⚠ ${topic.title} — missing or malformed content`);
    }
  });
  console.log("\n");
});

if (errors === 0) {
  console.log("✅ All content passed validation.");
} else {
  console.log(`❌ Validation failed with ${errors} error(s).`);
  process.exit(1);
}
