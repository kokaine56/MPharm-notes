import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '..', 'data');

// Helper to write JSON files
function writeJson(filePath, data) {
  const fullPath = path.join(dataDir, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
}

console.log("Generating M.Pharm Study Content...");

// 1. Root Index
const indexData = {
  units: [
    {
      id: "unit-1",
      code: "UNIT I",
      title: "Spectroscopic Techniques",
      status: "available",
      path: "./units/unit-1/unit.json"
    }
  ]
};
writeJson('index.json', indexData);

// 2. Unit 1 Overview
const unit1Data = {
  id: "unit-1",
  number: "I",
  code: "UNIT I",
  title: "Spectroscopic Techniques",
  description: "A comprehensive study of major spectroscopic analytical techniques including UV-Visible, IR, Spectrofluorimetry, Flame Emission, and Atomic Absorption Spectroscopy.",
  learningObjectives: [
    "Understand the interaction of electromagnetic radiation with matter.",
    "Explain the principles, theory, and laws governing spectroscopic techniques.",
    "Describe the instrumentation and components of various spectrometers.",
    "Understand the factors affecting spectra and spectral shifts.",
    "Apply spectroscopic techniques for quantitative and qualitative pharmaceutical analysis."
  ],
  importantConcepts: [
    "Electromagnetic radiation", "Electronic transitions", "Beer-Lambert law", 
    "Molecular vibrations", "FTIR", "Fluorescence", "Atomic emission", "Atomic absorption"
  ],
  examPreparation: {
    formulas: ["A = εbc", "ΔE = hν", "ν̄ = 1/(2πc) √(k/μ)"],
    longAnswerTopics: ["Instrumentation of double beam UV spectrophotometer", "Principle and instrumentation of FTIR", "Factors affecting fluorescence"]
  },
  topics: [
    { id: "uv-visible", title: "UV-Visible Spectroscopy", path: "./topics/uv-visible/topic.json" },
    { id: "ir", title: "IR Spectroscopy", path: "./topics/ir/topic.json" },
    { id: "spectrofluorimetry", title: "Spectrofluorimetry", path: "./topics/spectrofluorimetry/topic.json" },
    { id: "flame-emission", title: "Flame Emission Spectroscopy", path: "./topics/flame-emission/topic.json" },
    { id: "aas", title: "Atomic Absorption Spectroscopy", path: "./topics/aas/topic.json" }
  ]
};
writeJson('units/unit-1/unit.json', unit1Data);

// 3. Topic 1: UV-Visible
const uvTopic = {
  id: "uv-visible",
  title: "UV-Visible Spectroscopy",
  shortDescription: "Electronic transitions, Beer-Lambert law, instrumentation, solvents and applications.",
  sections: [
    { id: "introduction", path: "./sections/introduction.json" },
    { id: "theory", path: "./sections/theory.json" },
    { id: "beer-lambert", path: "./sections/beer-lambert.json" },
    { id: "instrumentation", path: "./sections/instrumentation.json" }
  ]
};
writeJson('units/unit-1/topics/uv-visible/topic.json', uvTopic);

writeJson('units/unit-1/topics/uv-visible/sections/introduction.json', {
  id: "introduction",
  title: "Introduction",
  order: 1,
  blocks: [
    { type: "paragraph", content: "UV-Visible spectroscopy is an analytical technique that measures the absorption of ultraviolet and visible radiation by a substance." },
    { type: "paragraph", content: "Absorption occurs when molecules gain energy and undergo electronic transitions from the ground state to an excited state." },
    { type: "data-table", headers: ["Region", "Approximate Wavelength"], rows: [["Ultraviolet (UV)", "200–400 nm"], ["Visible", "400–700 nm"]] }
  ]
});

writeJson('units/unit-1/topics/uv-visible/sections/theory.json', {
  id: "theory",
  title: "Theory",
  order: 2,
  blocks: [
    { type: "paragraph", content: "When a molecule absorbs UV or visible radiation, valence electrons are promoted to higher energy molecular orbitals." },
    { type: "formula", latex: "\\Delta E = h\\nu = \\frac{hc}{\\lambda}", description: "Energy equation" },
    { type: "subheading", content: "Electronic Transitions" },
    { type: "bullet-list", items: [
      "σ → σ*: Occurs in alkanes. Requires very high energy (Vacuum UV, <150 nm).",
      "n → σ*: Occurs in saturated compounds with heteroatoms. Peaks at 150-250 nm.",
      "π → π*: Occurs in unsaturated compounds. Strong absorption, very useful analytically.",
      "n → π*: Occurs in unsaturated compounds containing heteroatoms. Lowest energy requirement."
    ]},
    { type: "definition", term: "Chromophore", definition: "A covalently bonded group of atoms responsible for the absorption of UV or visible radiation (e.g., C=C, C=O, -NO₂)." },
    { type: "definition", term: "Auxochrome", definition: "A saturated group with non-bonding electrons that alters both wavelength and intensity of absorption when attached to a chromophore (e.g., -OH, -NH₂)." }
  ]
});

writeJson('units/unit-1/topics/uv-visible/sections/beer-lambert.json', {
  id: "beer-lambert",
  title: "Beer-Lambert Law",
  order: 3,
  blocks: [
    { type: "formula", latex: "A = \\varepsilon b c", description: "Beer-Lambert Law fundamental equation" },
    { type: "bullet-list", items: [
      "A: Absorbance (unitless)",
      "ε: Molar absorptivity (L mol⁻¹ cm⁻¹)",
      "b: Path length (usually 1 cm)",
      "c: Concentration (mol/L)"
    ]},
    { type: "formula", latex: "A = 2 - \\log_{10}(\\%T)", description: "Absorbance from % Transmittance" },
    { type: "subheading", content: "Deviations from Beer-Lambert Law" },
    { type: "numbered-list", items: [
      "Real Deviations: Occur at high concentrations (>0.01 M) due to electrostatic interactions.",
      "Chemical Deviations: Due to association, dissociation, or reaction with the solvent.",
      "Instrumental Deviations: Due to polychromatic light, stray light, or mismatched cells."
    ]}
  ]
});

writeJson('units/unit-1/topics/uv-visible/sections/instrumentation.json', {
  id: "instrumentation",
  title: "Instrumentation",
  order: 4,
  blocks: [
    { type: "process-flow", id: "uv-vis-flow" },
    { type: "subheading", content: "Components" },
    { type: "bullet-list", items: [
      "Sources: Deuterium discharge lamp (UV), Tungsten halogen lamp (Visible).",
      "Monochromator: Resolves polychromatic radiation into monochromatic radiation.",
      "Sample Cells: Quartz or fused silica (UV), Glass or plastic (Visible).",
      "Detectors: Photomultiplier tube (PMT), Photodiode array (PDA)."
    ]}
  ]
});

writeJson('units/unit-1/topics/uv-visible/diagrams/uv-vis-flow.json', {
  id: "uv-vis-flow",
  type: "flow",
  title: "UV-Visible Spectrophotometer Components",
  nodes: [
    "Source", "Monochromator", "Sample Cell", "Detector", "Amplifier & Readout"
  ]
});

// 4. Topic 2: IR Spectroscopy
const irTopic = {
  id: "ir",
  title: "IR Spectroscopy",
  shortDescription: "Molecular vibrations, instrumentation, FTIR, and interpretation.",
  sections: [
    { id: "theory", path: "./sections/theory.json" },
    { id: "molecular-vibrations", path: "./sections/molecular-vibrations.json" },
    { id: "instrumentation", path: "./sections/instrumentation.json" }
  ]
};
writeJson('units/unit-1/topics/ir/topic.json', irTopic);

writeJson('units/unit-1/topics/ir/sections/theory.json', {
  id: "theory",
  title: "Theory and Principle",
  order: 1,
  blocks: [
    { type: "paragraph", content: "Infrared (IR) spectroscopy deals with the infrared region of the electromagnetic spectrum. Absorption of IR radiation causes changes in the vibrational and rotational energy of molecules." },
    { type: "key-points", items: [
      "Dipole Moment Requirement: For a molecule to be IR active, the vibration must produce a change in the dipole moment.",
      "IR Active: HCl, CO₂, H₂O.",
      "IR Inactive: O₂, N₂, Cl₂."
    ]},
    { type: "data-table", headers: ["Region", "Wavelength", "Wavenumber"], rows: [
      ["Near IR", "0.8 – 2.5 µm", "12,500 – 4,000 cm⁻¹"],
      ["Mid IR (Analytical)", "2.5 – 25 µm", "4,000 – 400 cm⁻¹"],
      ["Far IR", "25 – 1000 µm", "400 – 10 cm⁻¹"]
    ]}
  ]
});

writeJson('units/unit-1/topics/ir/sections/molecular-vibrations.json', {
  id: "molecular-vibrations",
  title: "Molecular Vibrations",
  order: 2,
  blocks: [
    { type: "paragraph", content: "Molecules are not completely rigid; their bonds undergo continuous stretching and bending." },
    { type: "diagram", id: "vibrations-tree" },
    { type: "definition", term: "Stretching", definition: "Change in bond length without change in bond angle. Includes Symmetric and Asymmetric stretching." },
    { type: "definition", term: "Bending", definition: "Change in bond angle without change in bond length. Includes Scissoring, Rocking, Wagging, and Twisting." }
  ]
});

writeJson('units/unit-1/topics/ir/diagrams/vibrations-tree.json', {
  id: "vibrations-tree",
  type: "hierarchy",
  title: "Molecular Vibrations",
  nodes: [
    {
      id: "molecular-vibrations",
      label: "Molecular Vibrations",
      children: [
        {
          id: "stretching",
          label: "Stretching",
          children: [
            { id: "symmetric", label: "Symmetric stretching" },
            { id: "asymmetric", label: "Asymmetric stretching" }
          ]
        },
        {
          id: "bending",
          label: "Bending",
          children: [
            { id: "scissoring", label: "Scissoring" },
            { id: "rocking", label: "Rocking" },
            { id: "wagging", label: "Wagging" },
            { id: "twisting", label: "Twisting" }
          ]
        }
      ]
    }
  ]
});

console.log("✅ Successfully generated structured data in /data/");
