import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data', 'mph101t');

function inject(topicId, sectionId, blocks) {
  const p = path.join(dataDir, `units/unit-1/topics/${topicId}/sections/${sectionId}.json`);
  if (!fs.existsSync(p)) return;
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  data.blocks = blocks;
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
}

// --- UV VISIBLE ---

inject('uv-visible', 'theory', [
  { type: "paragraph", content: "Absorption of UV-Visible radiation results in the excitation of electrons from lower energy molecular orbitals (bonding or non-bonding) to higher energy antibonding orbitals." },
  { type: "formula", latex: "\\Delta E = h\\nu = \\frac{hc}{\\lambda}", description: "Energy gap relation to wavelength" },
  { type: "subheading", content: "Electronic Transitions" },
  { type: "bullet-list", items: [
    "σ → σ*: High energy (vacuum UV <150 nm). Found in alkanes (e.g., Methane).",
    "n → σ*: Lower energy (150-250 nm). Found in saturated compounds with heteroatoms (O, N, S, Halogens).",
    "π → π*: Occurs in unsaturated compounds (double/triple bonds). Peak around 170-200 nm, heavily bathochromically shifted by conjugation.",
    "n → π*: Occurs in compounds with multiple bonds containing heteroatoms (e.g., C=O). Lowest energy transition (longest wavelength)."
  ]},
  { type: "definition", term: "Chromophore", definition: "A covalently bonded group of atoms that absorbs characteristic UV/Vis radiation regardless of whether color is produced (e.g., C=C, C=O, -NO2)." },
  { type: "definition", term: "Auxochrome", definition: "A saturated functional group with non-bonding electrons that, when attached to a chromophore, alters both the wavelength (bathochromic shift) and intensity (hyperchromic effect) of absorption (e.g., -OH, -NH2)." }
]);

inject('uv-visible', 'beer-lambert-law', [
  { type: "paragraph", content: "The Beer-Lambert Law is the fundamental principle of quantitative spectrophotometry." },
  { type: "formula", latex: "A = \\varepsilon b c", description: "Beer's Law" },
  { type: "bullet-list", items: [
    "A = Absorbance (no units)",
    "ε = Molar absorptivity (L·mol⁻¹·cm⁻¹)",
    "b = Path length (usually 1 cm)",
    "c = Concentration of the analyte (mol/L)"
  ]},
  { type: "formula", latex: "A = -\\log_{10}(T) = 2 - \\log_{10}(\\%T)", description: "Relation of Absorbance to Transmittance" },
  { type: "subheading", content: "Deviations from Beer's Law" },
  { type: "numbered-list", items: [
    "Real Deviations: Occur at high concentrations (>0.01M) where electrostatic interactions alter absorptivity.",
    "Chemical Deviations: Analyte dissociates, associates, or reacts with the solvent.",
    "Instrumental Deviations: Polychromatic light, stray light, mismatched cuvettes."
  ]}
]);

inject('uv-visible', 'instrumentation', [
  { type: "process-flow", id: "uv-vis-flow" },
  { type: "bullet-list", items: [
    "Radiation Sources: Deuterium lamp (UV), Tungsten-halogen lamp (Visible).",
    "Monochromator: Gratings or prisms used to isolate a narrow waveband.",
    "Sample Cells (Cuvettes): Quartz/fused silica (UV transparent), glass/plastic (visible only).",
    "Detectors: Photomultiplier Tube (PMT), Photodiode Array (PDA)."
  ]}
]);

inject('uv-visible', 'solvent-effect', [
  { type: "paragraph", content: "The polarity of the solvent heavily influences electronic transitions." },
  { type: "bullet-list", items: [
    "Bathochromic shift (Red shift): π → π* transitions shift to longer wavelengths in polar solvents due to stabilization of the excited state.",
    "Hypsochromic shift (Blue shift): n → π* transitions shift to shorter wavelengths in polar solvents because hydrogen bonding stabilizes the ground state (n electrons) more than the excited state."
  ]}
]);

// --- IR SPECTROSCOPY ---

inject('ir', 'theory', [
  { type: "paragraph", content: "Infrared spectroscopy measures the absorption of IR radiation which corresponds to the energy required to cause vibrational transitions in molecules." },
  { type: "key-points", items: [
    "Condition for IR activity: The molecular vibration MUST produce a net change in the dipole moment.",
    "IR active: H2O, CO2, HCl.",
    "IR inactive: Symmetrical homonuclear diatomics like O2, N2, Cl2."
  ]},
  { type: "data-table", headers: ["Region", "Wavenumber Range (cm⁻¹)"], rows: [
    ["Near IR", "12,500 - 4,000"],
    ["Mid IR (Analytical)", "4,000 - 400"],
    ["Far IR", "400 - 10"]
  ]}
]);

inject('ir', 'factors-affecting-vibrational-frequencies', [
  { type: "formula", latex: "\\bar{\\nu} = \\frac{1}{2\\pi c} \\sqrt{\\frac{k}{\\mu}}", description: "Hooke's Law for vibrational frequency" },
  { type: "paragraph", content: "Where k is the force constant (bond strength) and μ is the reduced mass of the atoms." },
  { type: "bullet-list", items: [
    "Bond Strength: Stronger bonds (triple > double > single) have higher force constants and absorb at higher wavenumbers.",
    "Mass: Lighter atoms vibrate at higher frequencies (C-H is ~3000 cm⁻¹, while C-O is ~1100 cm⁻¹).",
    "Hydrogen Bonding: Broadens peaks and shifts X-H stretching to lower wavenumbers.",
    "Conjugation: Lowers the wavenumber of C=O and C=C stretching by decreasing double-bond character."
  ]}
]);

// --- FLAME EMISSION & AAS ---

inject('flame-emission', 'principle', [
  { type: "paragraph", content: "Flame Emission Spectroscopy (FES) measures the radiation emitted by thermally excited atoms as they return to the ground state. It is primarily used for alkali metals (Na, K, Li)." },
  { type: "process-flow", id: "fes-flow" },
  { type: "bullet-list", items: [
    "Nebulization: Sample converted to aerosol.",
    "Desolvation: Solid salt particles form.",
    "Vaporization: Gaseous molecules form.",
    "Atomization: Neutral ground-state atoms are produced.",
    "Excitation & Emission: Flame thermal energy excites atoms, which emit characteristic photons."
  ]}
]);

inject('aas', 'principle', [
  { type: "paragraph", content: "Atomic Absorption Spectroscopy (AAS) measures the absorption of characteristic resonance radiation by unexcited ground-state atoms in a gaseous cloud." },
  { type: "bullet-list", items: [
    "Source: Hollow Cathode Lamp (HCL) made of the target element provides the highly specific characteristic radiation.",
    "Atomizer: Flame (Air-Acetylene) or Electrothermal (Graphite Furnace).",
    "Detection: Monochromator is placed AFTER the flame to block flame emission and only measure transmitted HCL radiation."
  ]}
]);

console.log("✅ Detailed scientific content injected.");
