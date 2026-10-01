import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data', 'mph101t');

function writeJson(filePath, data) {
  const fullPath = path.join(dataDir, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
}

// Write a generic section stub
function writeSectionStub(unitId, topicId, sectionId, title, order) {
  writeJson(`units/${unitId}/topics/${topicId}/sections/${sectionId}.json`, {
    id: sectionId,
    title: title,
    order: order,
    blocks: [
      { type: "paragraph", content: `Content for ${title} goes here.` }
    ]
  });
  return { id: sectionId, path: `./sections/${sectionId}.json` };
}

console.log("Generating complete syllabus structure...");

// 1. UV-Visible
const uvSectionsList = [
  "Introduction", "Theory", "Laws", "Beer-Lambert Law", "Instrumentation",
  "Choice of Solvents", "Solvent Effect", "Applications", "Difference Spectroscopy", "Derivative Spectroscopy"
];
const uvSections = uvSectionsList.map((title, i) => 
  writeSectionStub('unit-1', 'uv-visible', title.toLowerCase().replace(/ /g, '-'), title, i + 1)
);

writeJson('units/unit-1/topics/uv-visible/topic.json', {
  id: "uv-visible",
  title: "UV-Visible Spectroscopy",
  shortDescription: "Electronic transitions, Beer-Lambert law, instrumentation, solvents and applications.",
  sections: uvSections
});

// 2. IR Spectroscopy
const irSectionsList = [
  "Theory", "Molecular Vibrations", "Sample Handling", "Dispersive IR Instrumentation",
  "FT-IR Instrumentation", "Factors Affecting Vibrational Frequencies", "Applications", "Data Interpretation"
];
const irSections = irSectionsList.map((title, i) => 
  writeSectionStub('unit-1', 'ir', title.toLowerCase().replace(/ /g, '-'), title, i + 1)
);

writeJson('units/unit-1/topics/ir/topic.json', {
  id: "ir",
  title: "IR Spectroscopy",
  shortDescription: "Molecular vibrations, instrumentation, FTIR, and interpretation.",
  sections: irSections
});

// Write the detailed molecular vibrations diagram again for IR
writeJson('units/unit-1/topics/ir/diagrams/molecular-vibrations.json', {
  id: "molecular-vibrations",
  type: "hierarchy",
  title: "Molecular Vibrations",
  nodes: [
    {
      id: "molecular-vibrations",
      label: "Molecular Vibrations",
      children: [
        {
          id: "stretching", label: "Stretching",
          children: [ { id: "symmetric-stretching", label: "Symmetric stretching" }, { id: "asymmetric-stretching", label: "Asymmetric stretching" } ]
        },
        {
          id: "bending", label: "Bending",
          children: [ { id: "scissoring", label: "Scissoring" }, { id: "rocking", label: "Rocking" }, { id: "wagging", label: "Wagging" }, { id: "twisting", label: "Twisting" } ]
        }
      ]
    }
  ]
});
// Override molecular-vibrations section to include the diagram
writeJson('units/unit-1/topics/ir/sections/molecular-vibrations.json', {
  id: "molecular-vibrations",
  title: "Molecular Vibrations",
  order: 2,
  blocks: [
    { type: "paragraph", content: "Molecules are not completely rigid; their bonds undergo continuous stretching and bending." },
    { type: "diagram", id: "molecular-vibrations" }
  ]
});

// 3. Spectrofluorimetry
const spectroSectionsList = [
  "Theory of Fluorescence", "Factors Affecting Fluorescence", "Drugs Analysed by Fluorimetry",
  "Quenchers", "Instrumentation", "Applications"
];
const spectroSections = spectroSectionsList.map((title, i) => 
  writeSectionStub('unit-1', 'spectrofluorimetry', title.toLowerCase().replace(/ /g, '-'), title, i + 1)
);

writeJson('units/unit-1/topics/spectrofluorimetry/topic.json', {
  id: "spectrofluorimetry",
  title: "Spectrofluorimetry",
  shortDescription: "Fluorescence, phosphorescence, quenching, instrumentation and applications.",
  sections: spectroSections
});

// 4. Flame Emission
const flameSectionsList = ["Principle", "Instrumentation", "Interferences", "Applications"];
const flameSections = flameSectionsList.map((title, i) => 
  writeSectionStub('unit-1', 'flame-emission', title.toLowerCase().replace(/ /g, '-'), title, i + 1)
);

writeJson('units/unit-1/topics/flame-emission/topic.json', {
  id: "flame-emission",
  title: "Flame Emission Spectroscopy",
  shortDescription: "Principle of atomic emission, instrumentation, interferences, and applications.",
  sections: flameSections
});

// 5. AAS
const aasSectionsList = ["Principle", "Instrumentation", "Interferences", "Applications"];
const aasSections = aasSectionsList.map((title, i) => 
  writeSectionStub('unit-1', 'aas', title.toLowerCase().replace(/ /g, '-'), title, i + 1)
);

writeJson('units/unit-1/topics/aas/topic.json', {
  id: "aas",
  title: "Atomic Absorption Spectroscopy",
  shortDescription: "Principle of atomic absorption, hollow cathode lamp, atomization.",
  sections: aasSections
});

console.log("✅ Full syllabus generated successfully.");