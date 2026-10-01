import fs from 'fs';
import path from 'path';

const topicDir = path.join(process.cwd(), 'data/mph101t/units/unit-1/topics/flame-aas');
const sectionsDir = path.join(topicDir, 'sections');
const diagramsDir = path.join(topicDir, 'diagrams');

[topicDir, sectionsDir, diagramsDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

['flame-emission', 'atomic-absorption', 'comparison'].forEach(subdir => {
  const p = path.join(sectionsDir, subdir);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

const topicJson = {
  id: "flame-aas",
  title: "Flame Emission & Atomic Absorption Spectroscopy",
  shortDescription: "Atomic spectroscopy techniques for quantitative elemental analysis using characteristic emission or absorption of radiation by free atoms.",
  sections: [
    { id: "introduction", title: "Introduction to Atomic Spectroscopy", path: "./sections/introduction.json", order: 1 },
    { id: "fe-intro", title: "Flame Emission Spectroscopy", path: "./sections/flame-emission/introduction.json", order: 2 },
    { id: "fe-principle", title: "Principle of Flame Emission", path: "./sections/flame-emission/principle.json", order: 3 },
    { id: "fe-instrumentation", title: "Flame Emission Instrumentation", path: "./sections/flame-emission/instrumentation.json", order: 4 },
    { id: "fe-interferences", title: "Flame Emission Interferences", path: "./sections/flame-emission/interferences.json", order: 5 },
    { id: "fe-applications", title: "Applications & Limitations of Flame Emission", path: "./sections/flame-emission/applications.json", order: 6 },
    { id: "aas-intro", title: "Atomic Absorption Spectroscopy", path: "./sections/atomic-absorption/introduction.json", order: 7 },
    { id: "aas-principle", title: "Principle of AAS", path: "./sections/atomic-absorption/principle.json", order: 8 },
    { id: "aas-radiation", title: "AAS Radiation Sources", path: "./sections/atomic-absorption/radiation-source.json", order: 9 },
    { id: "aas-atomization", title: "Atomization in AAS", path: "./sections/atomic-absorption/atomization.json", order: 10 },
    { id: "aas-optical", title: "AAS Optical System", path: "./sections/atomic-absorption/optical-system.json", order: 11 },
    { id: "aas-interferences", title: "AAS Interferences", path: "./sections/atomic-absorption/interferences.json", order: 12 },
    { id: "aas-calibration", title: "Calibration & Standard Addition", path: "./sections/atomic-absorption/calibration.json", order: 13 },
    { id: "aas-applications", title: "AAS Applications", path: "./sections/atomic-absorption/applications.json", order: 14 },
    { id: "comp-fe-aas", title: "Flame Emission vs AAS", path: "./sections/comparison/flame-vs-aas.json", order: 15 },
    { id: "comp-photometry", title: "Flame Photometry vs AAS", path: "./sections/comparison/photometry-vs-aas.json", order: 16 },
    { id: "pharmaceutical-significance", title: "Pharmaceutical Significance", path: "./sections/pharmaceutical-significance.json", order: 17 },
    { id: "practical-workflow", title: "Practical Analytical Workflow", path: "./sections/practical-workflow.json", order: 18 },
    { id: "quality-control", title: "Quality Control", path: "./sections/quality-control.json", order: 19 },
    { id: "terminology", title: "Important Terminology", path: "./sections/terminology.json", order: 20 },
    { id: "common-mistakes", title: "Common Errors Students Should Avoid", path: "./sections/common-mistakes.json", order: 21 },
    { id: "exam-summary", title: "Exam-Oriented High-Yield Points", path: "./sections/exam-summary.json", order: 22 },
    { id: "questions", title: "Important Questions, MCQs & Case Studies", path: "./sections/questions.json", order: 23 },
    { id: "references", title: "References", path: "./sections/references.json", order: 24 }
  ]
};
fs.writeFileSync(path.join(topicDir, 'topic.json'), JSON.stringify(topicJson, null, 2));

const sectionsData = {
  "introduction": {
    id: "introduction",
    title: "Introduction to Atomic Spectroscopy",
    blocks: [
      { type: "paragraph", content: "Atomic spectroscopy deals with the interaction of electromagnetic radiation with free atoms. When an atom absorbs or emits energy, electrons can move between quantized electronic energy levels." },
      { type: "bullet-list", items: [
        "Molecular spectroscopy: Studies molecules, involves molecular electronic/vibrational/rotational transitions, producing broader spectral bands.",
        "Atomic spectroscopy: Studies free atoms, involves atomic electronic transitions, producing characteristic narrow spectral lines."
      ]},
      { type: "definition", term: "Atomic spectroscopy", definition: "The study of absorption, emission, or fluorescence of electromagnetic radiation by free atoms or atomic species." },
      { type: "paragraph", content: "The difference between energy levels determines the characteristic wavelength:" },
      { type: "formula", latex: "\\Delta E = h\\nu", description: "ΔE = energy difference, h = Planck's constant, ν = frequency" },
      { type: "formula", latex: "\\Delta E = \\frac{hc}{\\lambda}", description: "c = speed of light, λ = wavelength" },
      { type: "paragraph", content: "Because electronic energy levels are unique to each element, the wavelengths of absorbed or emitted radiation are characteristic of that specific element." }
    ]
  },
  "flame-emission/introduction": {
    id: "fe-intro",
    title: "Flame Emission Spectroscopy",
    blocks: [
      { type: "paragraph", content: "Flame emission spectroscopy is an atomic emission technique in which atoms introduced into a flame become excited and emit radiation at characteristic wavelengths as they return to lower energy states." },
      { type: "paragraph", content: "Flame photometry is a simple form of this technique, particularly useful for readily excited elements such as sodium, potassium, lithium, and calcium. However, flame emission is not limited exclusively to these elements." }
    ]
  },
  "flame-emission/principle": {
    id: "fe-principle",
    title: "Principle of Flame Emission",
    blocks: [
      { type: "process-flow", id: "fe-principle-flow" },
      { type: "paragraph", content: "When atoms are thermally excited in a flame, some electrons move to higher electronic energy states. When excited atoms return to lower energy states, photons are emitted. The emitted wavelength is characteristic of the element." },
      { type: "paragraph", content: "The intensity of emission can be related to analyte concentration over an appropriate analytical range. Note that emission intensity is not universally linear with concentration over all ranges." },
      { type: "diagram", id: "atomic-emission-process" },
      { type: "paragraph", content: "Wavelength provides qualitative identification. Emission intensity provides quantitative information when the method is properly calibrated." }
    ]
  },
  "flame-emission/instrumentation": {
    id: "fe-instrumentation",
    title: "Flame Emission Instrumentation",
    blocks: [
      { type: "diagram", id: "fe-instrumentation-diagram" },
      { type: "subheading", content: "Nebulizer and Spray Chamber" },
      { type: "paragraph", content: "The nebulizer converts the liquid sample into a fine aerosol. This ensures efficient sample introduction, formation of small droplets, improved atomization, and reproducible transport. Sample uptake and aerosol formation strongly influence analytical precision." },
      { type: "paragraph", content: "The spray chamber removes large droplets and allows a more suitable fine aerosol to reach the flame." },
      { type: "diagram", id: "spray-chamber-diagram" },
      { type: "subheading", content: "Flame" },
      { type: "paragraph", content: "The flame provides desolvation, vaporization, atomization, and excitation. Flame composition and temperature affect analytical performance. Common flame systems include Air-Acetylene and Nitrous Oxide-Acetylene. The choice depends on the element and analytical requirements." },
      { type: "paragraph", content: "Flame zones conceptually include the primary reaction zone, interzonal region, and secondary reaction zone. Temperature and chemical composition vary across the flame, so the position of observation can affect the signal." },
      { type: "subheading", content: "Wavelength Selection & Detector" },
      { type: "paragraph", content: "A wavelength selector isolates the analytical emission line. Simple flame photometers may use interference filters; more advanced systems use monochromators. The detector (e.g., photomultiplier tube, photodiode) converts optical radiation into an electrical signal." }
    ]
  },
  "flame-emission/interferences": {
    id: "fe-interferences",
    title: "Flame Emission Interferences",
    blocks: [
      { type: "data-table", headers: ["Interference", "Cause", "Effect", "Possible Control"], rows: [
        ["Spectral", "Overlapping lines, molecular emission, or flame background", "Signal overlap / False high readings", "Higher resolution, alternative wavelength"],
        ["Chemical", "Stable compound formation (e.g. refractory oxides, phosphates)", "Reduced free atoms, negative error", "Releasing/protective agents, hotter flame"],
        ["Ionization", "Analyte ionizes at high flame temp (M ⇌ M+ + e⁻)", "Fewer neutral atoms, reduced emission", "Ionization suppressors (e.g. Potassium salts)"],
        ["Physical", "Changes in viscosity, surface tension, nebulization", "Altered transport rate, analytical error", "Matrix matching standards to samples"],
        ["Flame background", "Flame itself emits radiation", "Detector response includes background", "Blank/background correction"],
        ["Self-absorption", "Ground-state atoms absorb radiation from excited atoms in flame", "Observed emission decreases, non-linearity", "Dilute sample to linear range"]
      ]},
      { type: "subheading", content: "Key Details" },
      { type: "paragraph", content: "Chemical Interference: Formation of stable compounds like phosphates or sulfates prevents atomization. Releasing agents can preferentially bind the interfering species." },
      { type: "paragraph", content: "Ionization Interference: High temperatures ionize the analyte. Suppressors are easily ionized elements that increase the electron concentration in the flame, pushing the equilibrium back to neutral atoms." },
      { type: "paragraph", content: "Self-absorption: At higher concentrations, emitted radiation may be absorbed by cooler ground-state atoms in the outer flame edges, causing the calibration curve to flatten." }
    ]
  },
  "flame-emission/applications": {
    id: "fe-applications",
    title: "Applications & Limitations of Flame Emission",
    blocks: [
      { type: "subheading", content: "Applications" },
      { type: "paragraph", content: "Flame emission is used for elemental analysis where the analyte produces suitable atomic emission. Relevant applications include:" },
      { type: "bullet-list", items: [
        "Determination of sodium, potassium, lithium, and calcium",
        "Electrolyte analysis in biological samples and clinical chemistry",
        "Pharmaceutical raw materials and formulation analysis",
        "Water and food analysis"
      ]},
      { type: "subheading", content: "Limitations" },
      { type: "paragraph", content: "Limitations include a limited elemental range compared with more advanced atomic spectroscopy, susceptibility to matrix/chemical/ionization interferences, emission background, and relatively lower sensitivity for some elements." }
    ]
  },
  "atomic-absorption/introduction": {
    id: "aas-intro",
    title: "Atomic Absorption Spectroscopy",
    blocks: [
      { type: "definition", term: "Atomic Absorption Spectroscopy (AAS)", definition: "An analytical technique in which ground-state free atoms absorb radiation at characteristic wavelengths, and the decrease in radiation intensity is used for quantitative elemental analysis." },
      { type: "paragraph", content: "Fundamental difference:" },
      { type: "bullet-list", items: [
        "Flame emission: Atoms emit radiation after excitation.",
        "AAS: Ground-state atoms absorb radiation from an external source."
      ]}
    ]
  },
  "atomic-absorption/principle": {
    id: "aas-principle",
    title: "Principle of AAS",
    blocks: [
      { type: "process-flow", id: "aas-principle-flow" },
      { type: "paragraph", content: "AAS primarily measures absorption by ground-state atoms. The decrease in transmitted radiation follows the Beer-Lambert law." },
      { type: "formula", latex: "A = \\log_{10}\\left(\\frac{I_0}{I}\\right)", description: "A = absorbance, I0 = incident intensity, I = transmitted intensity" },
      { type: "diagram", id: "aas-energy-diagram" }
    ]
  },
  "atomic-absorption/radiation-source": {
    id: "aas-radiation",
    title: "AAS Radiation Sources",
    blocks: [
      { type: "paragraph", content: "AAS requires an element-specific radiation source to provide the exact characteristic wavelength for absorption. The main source is the Hollow Cathode Lamp (HCL)." },
      { type: "diagram", id: "hcl-diagram" },
      { type: "paragraph", content: "HCL Operation: An electrical discharge excites atoms sputtered from the cathode. These excited atoms emit characteristic radiation as they fall back to the ground state. This radiation is directed toward the atomized sample." },
      { type: "paragraph", content: "Electrodeless Discharge Lamps (EDL) can provide intense radiation for certain elements using high-frequency electromagnetic excitation without conventional electrodes, though they are not universally available for all elements." }
    ]
  },
  "atomic-absorption/atomization": {
    id: "aas-atomization",
    title: "Atomization in AAS",
    blocks: [
      { type: "paragraph", content: "The goal of atomization is the conversion of the sample into free gaseous atoms capable of absorbing analytical radiation." },
      { type: "subheading", content: "Flame Atomization" },
      { type: "paragraph", content: "Sequence: Nebulizer → Spray Chamber → Burner → Flame → Free atoms. It is relatively simple, rapid, and widely used. However, it may provide less sensitivity than electrothermal methods for some elements." },
      { type: "subheading", content: "Electrothermal (Graphite Furnace) Atomization" },
      { type: "paragraph", content: "Sequence: Small sample volume injected into Graphite tube → Drying → Ashing/pyrolysis → Atomization → Free atoms. Advantages include higher sensitivity and small sample volumes (trace analysis). Limitations include slower analysis, higher matrix sensitivity, and a more complex temperature program." }
    ]
  },
  "atomic-absorption/optical-system": {
    id: "aas-optical",
    title: "AAS Optical System",
    blocks: [
      { type: "diagram", id: "aas-optical-diagram" },
      { type: "subheading", content: "Chopper / Modulator" },
      { type: "paragraph", content: "The flame itself emits continuous radiation. If unmodulated, the detector would read lamp radiation + flame emission. The chopper pulses the lamp radiation. Electronic processing isolates the alternating lamp signal from the steady flame background." },
      { type: "subheading", content: "Monochromator & Detector" },
      { type: "paragraph", content: "The monochromator (typically a diffraction grating) isolates the analytical wavelength from unwanted source lines and flame emission. The detector (commonly a photomultiplier tube) converts transmitted optical radiation into an electrical signal." },
      { type: "subheading", content: "Single-Beam vs Double-Beam" },
      { type: "bullet-list", items: [
        "Single-Beam: Source → Atomizer → Monochromator → Detector. Simpler design, but source intensity drift influences measurements.",
        "Double-Beam: Radiation is divided into a reference path and a sample/atomizer path. This allows compensation for some source intensity fluctuations."
      ]},
      { type: "diagram", id: "aas-double-beam" }
    ]
  },
  "atomic-absorption/interferences": {
    id: "aas-interferences",
    title: "AAS Interferences",
    blocks: [
      { type: "paragraph", content: "Categories include spectral interference, chemical interference, ionization interference, physical/matrix interference, background absorption, and light scattering." },
      { type: "subheading", content: "Background Absorption & Light Scattering" },
      { type: "paragraph", content: "Molecular species in the flame may absorb radiation, or particles may scatter source radiation. The detector interprets reduced transmitted light as increased absorbance, leading to positive errors. Background correction techniques are used to compensate." },
      { type: "subheading", content: "Chemical Interference" },
      { type: "paragraph", content: "Analyte forms a stable compound (e.g. refractory oxides, phosphates) reducing free atom formation. Controlled using hotter atomization temperatures or releasing/protective agents." },
      { type: "subheading", content: "Ionization & Matrix Interferences" },
      { type: "paragraph", content: "Ionization reduces neutral ground-state atoms, requiring ionization suppressors. Physical properties (viscosity) affect nebulization, requiring matrix matching or standard addition." }
    ]
  },
  "atomic-absorption/calibration": {
    id: "aas-calibration",
    title: "Calibration & Standard Addition",
    blocks: [
      { type: "paragraph", content: "AAS uses a calibration curve of Absorbance vs Concentration. The relationship is valid only over the appropriate working range and is not linearly infinite." },
      { type: "subheading", content: "Standard Addition" },
      { type: "paragraph", content: "Standard addition compensates for certain matrix effects when the sample matrix is difficult to reproduce. Known increasing analyte additions are added to the unknown sample. The absorbance is plotted vs added concentration, and extrapolated to determine the original concentration." },
      { type: "subheading", content: "Background Correction" },
      { type: "paragraph", content: "Instruments may use Deuterium Lamp correction (broad-band continuum radiation to estimate background absorption) or Zeeman correction (using a magnetic field to distinguish atomic absorption from background)." }
    ]
  },
  "atomic-absorption/applications": {
    id: "aas-applications",
    title: "AAS Applications",
    blocks: [
      { type: "paragraph", content: "Pharmaceutical Analysis: Elemental determination in pharmaceutical substances, formulations, raw materials, excipients, and trace elemental impurities." },
      { type: "paragraph", content: "Elemental Impurity Analysis: Relevant to modern pharmaceutical quality control (e.g., lead, cadmium, arsenic, mercury, nickel, chromium, copper, iron). The exact method depends on the element, matrix, required detection limit, and regulatory requirements." },
      { type: "bullet-list", items: [
        "Biological Samples: Blood, serum, urine, tissues.",
        "Environmental Samples: Water, soil, wastewater.",
        "Food Analysis: Mineral elements, trace metals.",
        "Clinical Analysis: Selected metal determinations."
      ]}
    ]
  },
  "comparison/flame-vs-aas": {
    id: "comp-fe-aas",
    title: "Flame Emission vs AAS",
    blocks: [
      { type: "diagram", id: "flame-vs-aas-diagram" },
      { type: "data-table", headers: ["Parameter", "Flame Emission", "AAS"], rows: [
        ["Basic principle", "Atoms emit radiation after excitation", "Ground-state atoms absorb radiation"],
        ["Radiation source", "The flame (thermal energy)", "External element-specific lamp (e.g. HCL)"],
        ["Target population", "Excited atoms", "Ground-state atoms"],
        ["Element range", "Alkali and alkaline earth metals commonly", "Broad range of elements"],
        ["Selectivity", "Moderate", "High (due to specific source)"],
        ["Instrumentation complexity", "Simpler", "More complex (requires lamps, chopper)"]
      ]}
    ]
  },
  "comparison/photometry-vs-aas": {
    id: "comp-photometry",
    title: "Flame Photometry vs AAS",
    blocks: [
      { type: "data-table", headers: ["Feature", "Flame Photometry", "Atomic Absorption Spectroscopy"], rows: [
        ["Principle", "Atomic Emission", "Atomic Absorption"],
        ["Source", "Flame provides excitation", "Hollow Cathode Lamp provides radiation"],
        ["Measurement", "Intensity of emitted light", "Decrease in transmitted light"],
        ["Typical elements", "Na, K, Li, Ca", "Pb, As, Cu, Fe, and many trace metals"],
        ["Selectivity", "Lower", "Higher"],
        ["Applications", "Electrolyte determination", "Trace metal analysis, Pharmacopeial tests"]
      ]},
      { type: "paragraph", content: "Flame photometry is generally simpler. AAS uses an element-specific radiation source and can provide greater selectivity for many elemental determinations." }
    ]
  },
  "pharmaceutical-significance": {
    id: "pharmaceutical-significance",
    title: "Pharmaceutical Significance",
    blocks: [
      { type: "paragraph", content: "Atomic spectroscopy is crucial for elemental characterization, elemental impurities, raw material analysis, excipient analysis, formulation analysis, trace metals, biological samples, and quality control." },
      { type: "paragraph", content: "Distinction: UV/IR/Fluorescence methods are mainly used for molecular information (organic drug assay). AAS and Flame Emission provide strictly elemental information." }
    ]
  },
  "practical-workflow": {
    id: "practical-workflow",
    title: "Practical Analytical Workflow",
    blocks: [
      { type: "subheading", content: "A. Flame Emission Workflow" },
      { type: "process-flow", id: "fe-workflow" },
      { type: "subheading", content: "B. AAS Workflow" },
      { type: "process-flow", id: "aas-workflow" }
    ]
  },
  "quality-control": {
    id: "quality-control",
    title: "Quality Control",
    blocks: [
      { type: "bullet-list", items: [
        "Reagent blank and sample blank measurements.",
        "Proper calibration standards and calibration verification.",
        "Replicate measurements for precision.",
        "Matrix matching and standard addition where required.",
        "Instrument optimization (wavelength selection, flame parameters)."
      ]}
    ]
  },
  "terminology": {
    id: "terminology",
    title: "Important Terminology",
    blocks: [
      { type: "definition", term: "Atomization", definition: "Conversion of the sample into free gaseous atoms." },
      { type: "definition", term: "Nebulization", definition: "Conversion of a liquid sample into a fine aerosol." },
      { type: "definition", term: "Hollow cathode lamp", definition: "An element-specific radiation source used in AAS." },
      { type: "definition", term: "Chemical interference", definition: "Analyte forms a stable compound reducing free atom formation." },
      { type: "definition", term: "Standard addition", definition: "A calibration method that compensates for physical matrix effects." }
    ]
  },
  "common-mistakes": {
    id: "common-mistakes",
    title: "Common Errors Students Should Avoid",
    blocks: [
      { type: "bullet-list", items: [
        "Confusing emission with absorption.",
        "Thinking AAS measures excited atoms (it measures ground-state atoms).",
        "Forgetting that AAS requires an external radiation source.",
        "Assuming the flame itself is the radiation source in AAS.",
        "Confusing nebulization with atomization.",
        "Assuming every calibration curve is linear indefinitely.",
        "Confusing spectral interference with chemical interference."
      ]}
    ]
  },
  "exam-summary": {
    id: "exam-summary",
    title: "Exam-Oriented High-Yield Points",
    blocks: [
      { type: "bullet-list", items: [
        "Flame emission = emission from excited atoms. AAS = absorption by ground-state atoms.",
        "Flame emission principle: Atomization → Thermal Excitation → Emission.",
        "AAS principle: External Radiation → Ground-State Atoms → Absorption.",
        "HCL is the primary radiation source for AAS, providing a characteristic element-specific wavelength.",
        "A chopper in AAS modulates the lamp signal to distinguish it from continuous flame emission.",
        "Standard addition corrects for matrix effects but not spectral interferences."
      ]}
    ]
  },
  "questions": {
    id: "questions",
    title: "Important Questions, MCQs & Case Studies",
    blocks: [
      { type: "subheading", content: "Long-Answer Questions" },
      { type: "numbered-list", items: [
        "Explain the principle and instrumentation of flame emission spectroscopy.",
        "Discuss various interferences in flame emission spectroscopy.",
        "Explain the principle and instrumentation of AAS.",
        "Describe the construction and working of a hollow cathode lamp.",
        "Discuss flame and graphite furnace atomization.",
        "Compare flame emission spectroscopy and AAS."
      ]},
      { type: "subheading", content: "Case Studies" },
      { type: "case-study", text: "A sample matrix causes significant background absorption in an AAS analysis. What type of interference is this and how might it be controlled?", explanation: "This is background absorption/spectral interference. It can be controlled using background correction techniques (like Deuterium lamp or Zeeman correction) to separate atomic absorption from broadband matrix absorption." },
      { type: "case-study", text: "A sample gives a lower AAS signal than expected because a stable refractory phosphate compound forms in the flame. What type of interference is involved?", explanation: "This is chemical interference. A stable compound prevents complete atomization, reducing ground-state free atoms. Adding a releasing agent like Lanthanum can preferentially bind the phosphate." },
      { type: "subheading", content: "MCQs" },
      { type: "mcq", question: "In Atomic Absorption Spectroscopy, what is the primary target that absorbs the incident radiation?", options: ["Excited atoms", "Ground-state atoms", "Molecules", "Ions"], answer: "Ground-state atoms", explanation: "AAS measures the absorption of characteristic radiation by free, neutral, ground-state atoms in the atomizer." },
      { type: "mcq", question: "What is the primary function of the chopper in an Atomic Absorption Spectrometer?", options: ["To atomize the sample", "To modulate the lamp signal", "To select the wavelength", "To suppress ionization"], answer: "To modulate the lamp signal", explanation: "The chopper modulates the source lamp radiation, allowing the detector electronics to distinguish the lamp signal from continuous unmodulated flame emission." },
      { type: "mcq", question: "Which technique is most appropriate to correct for physical matrix interferences (e.g., changes in viscosity) when standard and sample matrices are very different?", options: ["Deuterium background correction", "Ionization suppressors", "Standard addition", "Using a hotter flame"], answer: "Standard addition", explanation: "Standard addition builds the calibration directly in the sample matrix, compensating for physical differences in nebulization and transport efficiency." }
    ]
  },
  "references": {
    id: "references",
    title: "References",
    blocks: [
      { type: "numbered-list", items: [
        "Pharmacy Council of India: M.Pharm syllabus (Official syllabus structure).",
        "Chemistry LibreTexts: Atomic Absorption Spectrometry.",
        "Chemistry LibreTexts: Atomic Absorption Instrumentation.",
        "Chemistry LibreTexts: Interferences in Absorption Spectroscopy."
      ]}
    ]
  }
};

Object.entries(sectionsData).forEach(([key, data]) => {
  const dir = path.dirname(path.join(sectionsDir, `${key}.json`));
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(sectionsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

const diagramsData = {
  "fe-principle-flow": {
    id: "fe-principle-flow",
    type: "process-flow",
    nodes: ["Sample solution", "Nebulization", "Aerosol", "Desolvation", "Vaporization", "Atomization", "Excitation by flame", "Emission of characteristic radiation"]
  },
  "atomic-emission-process": {
    id: "atomic-emission-process",
    type: "hierarchy",
    title: "Atomic Emission Energy Levels",
    nodes: [{ id: "e1", label: "Excited state E1", children: [{ id: "e0", label: "Ground state E0 (Emission of hν)" }] }]
  },
  "fe-instrumentation-diagram": {
    id: "fe-instrumentation-diagram",
    type: "process-flow",
    nodes: ["Sample Solution", "Nebulizer", "Spray Chamber", "Burner + Flame", "Excited Atoms", "Characteristic Emission", "Optical System", "Wavelength Selector", "Detector", "Signal Processor", "Display"]
  },
  "spray-chamber-diagram": {
    id: "spray-chamber-diagram",
    type: "process-flow",
    nodes: ["Sample Aerosol", "Spray Chamber", "Large droplets → Waste / Fine aerosol → Burner"]
  },
  "aas-principle-flow": {
    id: "aas-principle-flow",
    type: "process-flow",
    nodes: ["Nebulization", "Atomization", "Free ground-state atoms", "Lamp radiation passes through atom cloud", "Atoms absorb characteristic wavelength", "Transmitted radiation decreases", "Detector measures decrease", "Absorbance calculated"]
  },
  "aas-energy-diagram": {
    id: "aas-energy-diagram",
    type: "hierarchy",
    title: "Atomic Absorption Energy Levels",
    nodes: [{ id: "e0-abs", label: "Ground state E0", children: [{ id: "e1-abs", label: "Excited state E1 (Absorption of hν)" }] }]
  },
  "hcl-diagram": {
    id: "hcl-diagram",
    type: "process-flow",
    nodes: ["Cathode & Anode", "Inert Gas", "Electrical Discharge", "Sputtering of Cathode Atoms", "Characteristic Radiation Emission", "Optical Window"]
  },
  "aas-optical-diagram": {
    id: "aas-optical-diagram",
    type: "process-flow",
    nodes: ["Element-specific lamp", "Chopper/modulator", "Atomizer", "Monochromator", "Detector", "Signal processor", "Display"]
  },
  "aas-double-beam": {
    id: "aas-double-beam",
    type: "process-flow",
    nodes: ["Lamp", "Beam Splitter", "Reference Path / Sample Path", "Recombination", "Detector"]
  },
  "flame-vs-aas-diagram": {
    id: "flame-vs-aas-diagram",
    type: "hierarchy",
    title: "Core Distinction",
    nodes: [
      { id: "fe", label: "Flame Emission: Thermal energy → Ground-state atom → Excited atom → Emission → Detector" },
      { id: "aas", label: "AAS: External radiation → Ground-state atom → Absorption → Reduced transmission → Detector" }
    ]
  },
  "fe-workflow": {
    id: "fe-workflow",
    type: "process-flow",
    nodes: ["Sample prep", "Nebulization", "Flame atomization/excitation", "Emission measurement", "Calibration", "Concentration determination"]
  },
  "aas-workflow": {
    id: "aas-workflow",
    type: "process-flow",
    nodes: ["Sample prep", "Select element lamp", "Optimize atomization", "Blank measurement", "Measure Standards/Sample", "Concentration determination"]
  }
};

Object.entries(diagramsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(diagramsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

console.log("✅ Successfully injected structured Flame Emission & AAS data into data/mph101t/units/unit-1/topics/flame-aas");
