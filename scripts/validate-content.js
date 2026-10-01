import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data', 'mph101t');

let errors = 0;

console.log("==========================================");
console.log("CONTENT VALIDATION");
console.log("==========================================\n");

if (!fs.existsSync(dataDir)) {
  console.error("❌ ERROR: /data directory is missing.");
  process.exit(1);
}

const indexPath = path.join(dataDir, 'index.json');
if (!fs.existsSync(indexPath)) {
  console.error("❌ ERROR: data/index.json is missing.");
  process.exit(1);
}

const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));

indexData.units.forEach(unitMeta => {
  const unitPath = path.join(dataDir, unitMeta.path);
  if (!fs.existsSync(unitPath)) {
    console.error(`❌ ERROR: Unit file missing at ${unitPath}`);
    errors++;
    return;
  }
  
  const unit = JSON.parse(fs.readFileSync(unitPath, 'utf-8'));
  console.log(`UNIT ${unit.number} - ${unit.title}`);
  
  if (!unit.title) { console.error("  ❌ Missing unit title"); errors++; }
  if (!unit.topics || unit.topics.length === 0) { console.error("  ❌ Unit has no topics"); errors++; }
  
  unit.topics.forEach(topicMeta => {
    let topicErrors = 0;
    const topicPath = path.join(path.dirname(unitPath), topicMeta.path);
    if (!fs.existsSync(topicPath)) {
      console.error(`  ❌ ERROR: Topic file missing at ${topicPath}`);
      topicErrors++; errors++;
      return;
    }
    
    const topic = JSON.parse(fs.readFileSync(topicPath, 'utf-8'));
    
    if (!topic.title) { console.error(`    ❌ Topic ${topic.id} missing title`); topicErrors++; errors++; }
    if (!topic.sections || topic.sections.length === 0) { console.error(`    ❌ Topic ${topic.id} has no sections`); topicErrors++; errors++; }
    
    topic.sections?.forEach(sectionMeta => {
      const sectionPath = path.join(path.dirname(topicPath), sectionMeta.path);
      if (!fs.existsSync(sectionPath)) {
        console.error(`    ❌ ERROR: Section file missing at ${sectionPath}`);
        topicErrors++; errors++;
        return;
      }
      
      const section = JSON.parse(fs.readFileSync(sectionPath, 'utf-8'));
      
      if (!section.title) { console.error(`      ❌ Section ${section.id} missing title`); topicErrors++; errors++; }
      if (!section.blocks || section.blocks.length === 0) {
        console.error(`      ❌ Section ${section.id} in topic ${topic.id} is EMPTY or missing blocks.`);
        topicErrors++; errors++;
      }
      
      // Diagram validation
      section.blocks?.forEach(block => {
        if (block.type === 'diagram' || block.type === 'process-flow') {
          const diagPath = path.join(path.dirname(topicPath), 'diagrams', `${block.id}.json`);
          if (!fs.existsSync(diagPath)) {
            console.error(`      ❌ ERROR: Diagram file missing for block ${block.id} at ${diagPath}`);
            topicErrors++; errors++;
            return;
          }
          const diag = JSON.parse(fs.readFileSync(diagPath, 'utf-8'));
          if (!diag.id || !diag.nodes || diag.nodes.length === 0) {
            console.error(`      ❌ ERROR: Diagram ${block.id} is invalid or has no nodes.`);
            topicErrors++; errors++;
          }
        }
      });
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
