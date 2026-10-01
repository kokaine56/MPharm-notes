import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data');

function writeJson(filePath, data) {
  const fullPath = path.join(dataDir, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
}

console.log("Generating remaining content...");

// IR Instrumentation
writeJson('units/unit-1/topics/ir/sections/instrumentation.json', {
  id: "instrumentation",
  title: "Instrumentation",
  order: 3,
  blocks: [
    { type: "subheading", content: "FTIR and Michelson Interferometer" },
    { type: "paragraph", content: "Fourier Transform IR (FTIR) does not use a dispersing monochromator. Instead, it uses a Michelson Interferometer." },
    { type: "bullet-list", items: [
      "Fellgett's Advantage: All wavelengths measured simultaneously.",
      "Jacquinot's Advantage: High throughput, no slits.",
      "Connes' Advantage: High wavelength accuracy from internal laser reference."
    ]}
  ]
});

// Spectrofluorimetry
writeJson('units/unit-1/topics/spectrofluorimetry/topic.json', {
  id: "spectrofluorimetry",
  title: "Spectrofluorimetry",
  shortDescription: "Fluorescence, phosphorescence, quenching, instrumentation and applications.",
  sections: [
    { id: "theory", path: "./sections/theory.json" },
    { id: "instrumentation", path: "./sections/instrumentation.json" }
  ]
});

writeJson('units/unit-1/topics/spectrofluorimetry/sections/theory.json', {
  id: "theory",
  title: "Theory of Fluorescence",
  order: 1,
  blocks: [
    { type: "paragraph", content: "Fluorescence is a radiative transition from the lowest vibrational level of the first excited singlet state (S1) to the ground state (S0)." },
    { type: "definition", term: "Stokes Shift", definition: "The wavelength of emitted fluorescent light is always longer than the absorbed light." },
    { type: "subheading", content: "Quenching" },
    { type: "paragraph", content: "Quenching decreases fluorescence intensity (e.g. Oxygen)." }
  ]
});

writeJson('units/unit-1/topics/spectrofluorimetry/sections/instrumentation.json', {
  id: "instrumentation",
  title: "Instrumentation",
  order: 2,
  blocks: [
    { type: "paragraph", content: "Spectrofluorometers use 90-degree detection geometry to prevent the highly intense transmitted excitation light from directly entering the detector." },
    { type: "bullet-list", items: [
      "Source: Xenon arc lamp.",
      "Excitation Monochromator",
      "Sample Cell (4-sided clear quartz)",
      "Emission Monochromator",
      "Detector (PMT)"
    ]}
  ]
});

// Flame Emission
writeJson('units/unit-1/topics/flame-emission/topic.json', {
  id: "flame-emission",
  title: "Flame Emission Spectroscopy",
  shortDescription: "Principle of atomic emission, instrumentation, interferences, and applications.",
  sections: [
    { id: "principle", path: "./sections/principle.json" }
  ]
});

writeJson('units/unit-1/topics/flame-emission/sections/principle.json', {
  id: "principle",
  title: "Principle and Instrumentation",
  order: 1,
  blocks: [
    { type: "paragraph", content: "FES measures the characteristic emission of thermally excited atoms." },
    { type: "bullet-list", items: [
      "Used for Alkali metals (Na, K, Li, Ca).",
      "Sequence: Nebulization -> Desolvation -> Vaporization -> Atomization -> Excitation -> Emission"
    ]}
  ]
});

// AAS
writeJson('units/unit-1/topics/aas/topic.json', {
  id: "aas",
  title: "Atomic Absorption Spectroscopy",
  shortDescription: "Principle of atomic absorption, hollow cathode lamp, atomization.",
  sections: [
    { id: "principle", path: "./sections/principle.json" }
  ]
});

writeJson('units/unit-1/topics/aas/sections/principle.json', {
  id: "principle",
  title: "Principle and Instrumentation",
  order: 1,
  blocks: [
    { type: "paragraph", content: "AAS measures the absorption of light by free ground-state atoms." },
    { type: "bullet-list", items: [
      "Hollow Cathode Lamp: Provides element-specific resonance line.",
      "Atomizer: Flame or Graphite furnace.",
      "Monochromator: Placed AFTER the flame to isolate the specific resonance line."
    ]}
  ]
});

console.log("✅ Remaining content generated.");