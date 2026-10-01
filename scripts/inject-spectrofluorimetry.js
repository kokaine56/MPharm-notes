import fs from 'fs';
import path from 'path';

const topicDir = path.join(process.cwd(), 'data/mph101t/units/unit-1/topics/spectrofluorimetry');
const sectionsDir = path.join(topicDir, 'sections');
const diagramsDir = path.join(topicDir, 'diagrams');

[topicDir, sectionsDir, diagramsDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const topicJson = {
  id: "spectrofluorimetry",
  title: "Spectrofluorimetry",
  shortDescription: "An analytical technique measuring fluorescence intensity as a function of wavelength, used for qualitative and quantitative analysis of fluorescent substances.",
  sections: [
    { id: "introduction", title: "Introduction to Spectrofluorimetry", path: "./sections/introduction.json", order: 1 },
    { id: "theory", title: "Theory of Fluorescence", path: "./sections/theory.json", order: 2 },
    { id: "stokes-shift", title: "Stokes Shift", path: "./sections/stokes-shift.json", order: 3 },
    { id: "quantum-yield", title: "Fluorescence Quantum Yield", path: "./sections/quantum-yield.json", order: 4 },
    { id: "factors", title: "Factors Affecting Fluorescence", path: "./sections/factors.json", order: 5 },
    { id: "spectra", title: "Excitation and Emission Spectra", path: "./sections/spectra.json", order: 6 },
    { id: "drugs", title: "Drugs Analysed by Fluorimetry", path: "./sections/drugs.json", order: 7 },
    { id: "derivatization", title: "Fluorescence Derivatization", path: "./sections/derivatization.json", order: 8 },
    { id: "quenchers", title: "Quenchers and Fluorescence Quenching", path: "./sections/quenchers.json", order: 9 },
    { id: "instrumentation", title: "Instrumentation of Spectrofluorimeter", path: "./sections/instrumentation.json", order: 10 },
    { id: "inner-filter", title: "Inner Filter Effect", path: "./sections/inner-filter.json", order: 11 },
    { id: "applications", title: "Applications of Spectrofluorimetry", path: "./sections/applications.json", order: 12 },
    { id: "synchronous", title: "Synchronous Fluorescence", path: "./sections/synchronous.json", order: 13 },
    { id: "advantages-limitations", title: "Advantages and Limitations", path: "./sections/advantages-limitations.json", order: 14 },
    { id: "terms", title: "Important Terminology", path: "./sections/terms.json", order: 15 },
    { id: "workflow", title: "Practical Analytical Workflow", path: "./sections/workflow.json", order: 16 },
    { id: "errors", title: "Common Errors Students Should Avoid", path: "./sections/errors.json", order: 17 },
    { id: "exam-summary", title: "Exam-Oriented High-Yield Points", path: "./sections/exam-summary.json", order: 18 },
    { id: "questions", title: "Important Questions & MCQs", path: "./sections/questions.json", order: 19 },
    { id: "references", title: "References", path: "./sections/references.json", order: 20 }
  ]
};
fs.writeFileSync(path.join(topicDir, 'topic.json'), JSON.stringify(topicJson, null, 2));

const sectionsData = {
  "introduction": {
    id: "introduction",
    title: "Introduction to Spectrofluorimetry",
    blocks: [
      { type: "paragraph", content: "Fluorescence is a photoluminescence process in which a molecule absorbs electromagnetic radiation and is promoted to an electronically excited state, followed by emission of radiation as it returns toward the ground electronic state." },
      { type: "paragraph", content: "This process generally involves an allowed transition with a relatively short lifetime, commonly on the nanosecond scale. Competing non-radiative processes may occur, which is why not every excited molecule fluoresces." },
      { type: "definition", term: "Spectrofluorimetry", definition: "An analytical technique that measures fluorescence intensity as a function of wavelength and is used for qualitative and quantitative analysis of fluorescent substances." },
      { type: "paragraph", content: "Basic Principles:" },
      { type: "bullet-list", items: [
        "Excitation wavelength: The wavelength used to excite the analyte.",
        "Emission wavelength: The wavelength of fluorescence emitted by the analyte.",
        "Fluorescence intensity: The measured emitted radiation used for analysis."
      ]},
      { type: "paragraph", content: "Fluorescence methods can be highly sensitive and are useful in pharmaceutical analysis because they can selectively measure fluorescent drugs or derivatives even at trace levels." }
    ]
  },
  "theory": {
    id: "theory",
    title: "Theory of Fluorescence",
    blocks: [
      { type: "paragraph", content: "Absorption of a photon can promote a molecule from the ground electronic state to an excited electronic state. After absorption, the molecule may undergo rapid vibrational relaxation before fluorescence emission." },
      { type: "bullet-list", items: [
        "Ground electronic state (S0)",
        "Absorption of radiation (S0 → S1 or S2)",
        "Excited electronic state (S1, S2, etc.)",
        "Vibrational relaxation (rapid loss of vibrational energy)",
        "Internal conversion (non-radiative transition between states of same spin)",
        "Fluorescence emission (S1 → S0, radiative)",
        "Intersystem crossing (transition to triplet state)",
        "Phosphorescence (T1 → S0, a related but different, longer-lifetime process)"
      ]},
      { type: "diagram", id: "jablonski-diagram" }
    ]
  },
  "stokes-shift": {
    id: "stokes-shift",
    title: "Stokes Shift",
    blocks: [
      { type: "paragraph", content: "Absorption/excitation generally occurs at a shorter wavelength than fluorescence emission. Therefore:" },
      { type: "formula", latex: "\\lambda_{emission} > \\lambda_{excitation}", description: "Stokes shift principle" },
      { type: "formula", latex: "E_{emission} < E_{absorbed}", description: "Energy relationship (since E = hc/λ)" },
      { type: "paragraph", content: "This shift occurs because of vibrational relaxation, solvent relaxation, and other non-radiative processes that dissipate some of the absorbed energy before emission." },
      { type: "diagram", id: "stokes-shift-diagram" }
    ]
  },
  "quantum-yield": {
    id: "quantum-yield",
    title: "Fluorescence Quantum Yield",
    blocks: [
      { type: "paragraph", content: "Fluorescence quantum yield (ΦF) represents the efficiency of the fluorescence process." },
      { type: "formula", latex: "\\Phi_F = \\frac{\\text{photons emitted}}{\\text{photons absorbed}}", description: "Quantum Yield Definition" },
      { type: "paragraph", content: "Higher quantum yield generally means more efficient fluorescence. It depends on the competition between radiative and non-radiative pathways." },
      { type: "formula", latex: "\\Phi_F = \\frac{k_r}{k_r + k_{nr}}", description: "kr = radiative rate constant, knr = non-radiative rate constant. This is a simplified relationship for understanding efficiency." },
      { type: "subheading", content: "Fluorescence Intensity and Concentration" },
      { type: "paragraph", content: "For dilute solutions, fluorescence intensity can be approximately proportional to concentration under suitable conditions." },
      { type: "formula", latex: "F \\propto C", description: "F = fluorescence intensity, C = concentration" },
      { type: "paragraph", content: "This proportionality can deviate at higher concentrations due to inner filter effects, self-quenching, or reabsorption." }
    ]
  },
  "factors": {
    id: "factors",
    title: "Factors Affecting Fluorescence",
    blocks: [
      { type: "subheading", content: "A. Molecular Structure" },
      { type: "paragraph", content: "Rigid, planar, and conjugated aromatic structures often favor fluorescence because they reduce some non-radiative pathways (like excessive vibration). Substituents (electron-donating or withdrawing groups) strongly influence fluorescence." },
      { type: "subheading", content: "B. Temperature" },
      { type: "paragraph", content: "Increasing temperature increases molecular collisions and non-radiative relaxation, often decreasing fluorescence intensity." },
      { type: "subheading", content: "C. Solvent" },
      { type: "paragraph", content: "Solvent polarity, hydrogen bonding, and viscosity can alter excitation/emission characteristics and intensity." },
      { type: "subheading", content: "D. pH" },
      { type: "paragraph", content: "Changes in pH cause ionization or protonation/deprotonation, heavily altering molecular electronic structure and fluorescence behavior." },
      { type: "subheading", content: "E. Concentration" },
      { type: "paragraph", content: "Linear at low concentrations. At high concentrations, linearity fails due to self-quenching, inner filter effect, and aggregation." },
      { type: "subheading", content: "F. Dissolved Oxygen & Heavy Atoms" },
      { type: "paragraph", content: "Molecular oxygen acts as a strong quencher. Heavy atoms (internal or external) enhance spin-orbit coupling, promoting intersystem crossing and reducing fluorescence." },
      { type: "data-table", headers: ["Factor", "Typical Effect", "Reason"], rows: [
        ["Rigid Molecular structure", "Increases fluorescence", "Reduces non-radiative relaxation pathways"],
        ["Increased Temperature", "Decreases fluorescence", "More collisions and non-radiative decay"],
        ["Heavy Atoms", "Decreases fluorescence", "Promotes intersystem crossing (spin-orbit coupling)"],
        ["Dissolved Oxygen", "Decreases fluorescence", "Acts as an effective dynamic quencher"]
      ]}
    ]
  },
  "spectra": {
    id: "spectra",
    title: "Excitation and Emission Spectra",
    blocks: [
      { type: "data-table", headers: ["Parameter", "Excitation Spectrum", "Emission Spectrum"], rows: [
        ["Variable wavelength", "Excitation wavelength is scanned", "Emission wavelength is scanned"],
        ["Fixed wavelength", "Emission wavelength is fixed", "Excitation wavelength is fixed"],
        ["What it represents", "Similar to absorption spectrum", "Fluorescence emission profile"],
        ["Typical use", "Finding optimal excitation (λex)", "Finding optimal emission (λem)"]
      ]},
      { type: "diagram", id: "spectra-process" },
      { type: "paragraph", content: "Wavelength maxima can be influenced by molecular structure, solvent polarity, pH, and concentration. Excitation and emission spectra are critical for method development." }
    ]
  },
  "drugs": {
    id: "drugs",
    title: "Drugs Analysed by Fluorimetry",
    blocks: [
      { type: "paragraph", content: "Pharmaceutical compounds may be analyzed by native fluorescence, derivatization, complex formation, or quenching." },
      { type: "data-table", headers: ["Drug", "Fluorescence Approach", "Analytical Principle", "Example Use"], rows: [
        ["Riboflavin", "Native fluorescence", "Direct fluorescence", "Pharmaceutical assay"],
        ["Quinine", "Native fluorescence", "Direct fluorescence", "Quantitative analysis"],
        ["Tetracycline", "Complexation method", "Fluorescent complex (e.g. Calcium)", "Bioanalytical analysis"],
        ["Thiamine", "Synchronous fluorescence", "Selective measurement", "Pharmaceutical analysis"],
        ["Pyridoxine", "Synchronous fluorescence", "Selective measurement", "Pharmaceutical analysis"]
      ]},
      { type: "paragraph", content: "Note: Excitation and emission wavelengths depend on the analytical method, solvent, pH, instrument, and measurement conditions." }
    ]
  },
  "derivatization": {
    id: "derivatization",
    title: "Fluorescence Derivatization",
    blocks: [
      { type: "paragraph", content: "Many drugs have weak or no useful native fluorescence. They can be chemically converted into fluorescent derivatives." },
      { type: "process-flow", id: "derivatization-flow" },
      { type: "paragraph", content: "Common reagents include fluorescamine, dansyl chloride, and o-phthalaldehyde (OPA), often used for compounds containing primary amines or reactive functional groups." }
    ]
  },
  "quenchers": {
    id: "quenchers",
    title: "Quenchers and Fluorescence Quenching",
    blocks: [
      { type: "definition", term: "Quencher", definition: "A species or process that decreases the observed fluorescence intensity of a fluorophore." },
      { type: "subheading", content: "A. Dynamic / Collisional Quenching" },
      { type: "paragraph", content: "Occurs when an excited fluorophore collides with a quencher, leading to non-radiative deactivation." },
      { type: "formula", latex: "\\frac{F_0}{F} = 1 + K_{SV}[Q]", description: "Stern-Volmer relationship. F0 = intensity without quencher, F = intensity with quencher, K_SV = Stern-Volmer constant, [Q] = quencher concentration." },
      { type: "formula", latex: "K_{SV} = k_q \\tau_0", description: "kq = bimolecular quenching constant, τ0 = lifetime without quencher." },
      { type: "subheading", content: "B. Static Quenching" },
      { type: "paragraph", content: "Fluorophore and quencher form a non-fluorescent ground-state complex. Dynamic and static quenching produce different effects (e.g., lifetimes change in dynamic, but often remain unchanged in static)." },
      { type: "diagram", id: "stern-volmer-plot" },
      { type: "data-table", headers: ["Quencher", "General effect", "Important note"], rows: [
        ["Molecular oxygen", "Dynamic quenching", "Highly effective for many fluorophores"],
        ["Heavy-atom species", "Intersystem crossing", "Promotes triplet state formation"],
        ["Halide ions (e.g., I⁻)", "Dynamic/Heavy-atom", "Commonly used in quenching studies"]
      ]}
    ]
  },
  "instrumentation": {
    id: "instrumentation",
    title: "Instrumentation of Spectrofluorimeter",
    blocks: [
      { type: "diagram", id: "spectrofluorimeter" },
      { type: "bullet-list", items: [
        "Radiation Source: Xenon arc lamp (broad spectrum) or Mercury lamp (strong spectral lines).",
        "Excitation Monochromator: Selects desired excitation wavelength and controls bandwidth.",
        "Sample Compartment: Quartz cuvettes used for UV excitation. Conventional geometry measures fluorescence at 90° to the excitation beam to minimize transmitted light reaching the detector.",
        "Emission Monochromator: Separates emitted radiation to select the wavelength for the detector.",
        "Detector: Photomultiplier tube (PMT) is common due to high sensitivity and rapid response."
      ]},
      { type: "paragraph", content: "Instrument parameters (slit widths, PMT voltage, integration time) strongly influence signal quality." }
    ]
  },
  "inner-filter": {
    id: "inner-filter",
    title: "Inner Filter Effect",
    blocks: [
      { type: "paragraph", content: "The inner filter effect occurs when the sample absorbs a significant amount of excitation and/or emitted light. It has two consequences:" },
      { type: "numbered-list", items: [
        "Excitation radiation is attenuated before reaching all fluorophores.",
        "Emitted fluorescence can be reabsorbed before reaching the detector."
      ]},
      { type: "diagram", id: "inner-filter-diagram" },
      { type: "paragraph", content: "This causes an apparent reduction in fluorescence, non-linearity, and distorted analytical response. This is why dilute samples are often preferred." }
    ]
  },
  "applications": {
    id: "applications",
    title: "Applications of Spectrofluorimetry",
    blocks: [
      { type: "bullet-list", items: [
        "Pharmaceutical Analysis: Assay of fluorescent drugs, dosage forms, and trace impurities.",
        "Bioanalysis: Drug concentration in biological fluids and protein interactions.",
        "Stability Studies: Monitoring fluorescent degradation products.",
        "HPLC Detection: Highly sensitive fluorescence detectors for chromatography.",
        "Biological Applications: Fluorescent probes for nucleic acids and biomolecular interactions."
      ]}
    ]
  },
  "synchronous": {
    id: "synchronous",
    title: "Synchronous Fluorescence",
    blocks: [
      { type: "paragraph", content: "An advanced technique where excitation and emission wavelengths are scanned simultaneously while maintaining a constant wavelength difference:" },
      { type: "formula", latex: "\\Delta\\lambda = \\lambda_{em} - \\lambda_{ex}", description: "Synchronous wavelength difference" },
      { type: "paragraph", content: "It can simplify overlapping spectra, improve selectivity, and narrow spectral bands. Pharmaceutical applications include determination of thiamine, riboflavin, and pyridoxine." }
    ]
  },
  "advantages-limitations": {
    id: "advantages-limitations",
    title: "Advantages and Limitations",
    blocks: [
      { type: "subheading", content: "Advantages" },
      { type: "paragraph", content: "Can provide very high sensitivity under suitable conditions. Good selectivity, low detection limits, rapid analysis, small sample quantities, and compatibility with chromatographic detection." },
      { type: "subheading", content: "Limitations" },
      { type: "paragraph", content: "Only fluorescent compounds can be measured directly (others require derivatization). Susceptible to quenching, photobleaching, solvent/pH effects, matrix effects, inner filter effects, and non-linearity at higher concentrations." },
      { type: "subheading", content: "UV-Visible vs Fluorescence" },
      { type: "data-table", headers: ["Parameter", "UV-Visible Absorption", "Fluorescence"], rows: [
        ["Measured signal", "Decrease in transmitted light", "Emitted light from excited molecules"],
        ["Sensitivity", "Moderate", "High to Very High"],
        ["Selectivity", "Lower (many compounds absorb)", "Higher (fewer compounds fluoresce)"],
        ["Typical geometry", "Straight-line (180°)", "Right-angle (90°)"]
      ]}
    ]
  },
  "terms": {
    id: "terms",
    title: "Important Terminology",
    blocks: [
      { type: "definition", term: "Fluorophore", definition: "A fluorescent chemical compound that can re-emit light upon light excitation." },
      { type: "definition", term: "Stokes Shift", definition: "The difference between positions of the band maxima of the absorption and emission spectra." },
      { type: "definition", term: "Photobleaching", definition: "The photochemical alteration of a dye or fluorophore molecule such that it permanently is unable to fluoresce." }
    ]
  },
  "workflow": {
    id: "workflow",
    title: "Practical Analytical Workflow",
    blocks: [
      { type: "process-flow", id: "analytical-workflow" },
      { type: "paragraph", content: "Method development also requires evaluation of specificity, linearity, accuracy, precision, range, LOD, LOQ, robustness, and stability." }
    ]
  },
  "errors": {
    id: "errors",
    title: "Common Errors Students Should Avoid",
    blocks: [
      { type: "bullet-list", items: [
        "Assuming every compound fluoresces.",
        "Treating fluorescence intensity as linear at every concentration.",
        "Ignoring quenching and the inner filter effect.",
        "Confusing excitation and emission wavelengths, or assuming they are equal.",
        "Ignoring pH and solvent effects.",
        "Using inappropriate cuvettes (e.g., glass for UV excitation).",
        "Confusing fluorescence with phosphorescence.",
        "Treating static and dynamic quenching as identical mechanisms."
      ]}
    ]
  },
  "exam-summary": {
    id: "exam-summary",
    title: "Exam-Oriented High-Yield Points",
    blocks: [
      { type: "bullet-list", items: [
        "Fluorescence emits light from an excited singlet state to the ground state.",
        "Stokes shift explains why emission wavelength is longer than excitation wavelength.",
        "Jablonski diagram illustrates absorption, vibrational relaxation, fluorescence, intersystem crossing, and phosphorescence.",
        "Quantum yield (ΦF) defines the efficiency of the fluorescence process.",
        "Fluorescence intensity is measured at 90° to avoid excitation light interference.",
        "Dynamic quenching involves collisions (Stern-Volmer); Static quenching forms a ground-state complex.",
        "Inner filter effect causes signal attenuation due to high sample absorbance."
      ]}
    ]
  },
  "questions": {
    id: "questions",
    title: "Important Questions & MCQs",
    blocks: [
      { type: "subheading", content: "Long-Answer Questions" },
      { type: "numbered-list", items: [
        "Explain the theory of fluorescence with a Jablonski diagram.",
        "Explain the principle and instrumentation of spectrofluorimetry.",
        "Discuss factors affecting fluorescence.",
        "Explain fluorescence quenching and the Stern–Volmer equation.",
        "Explain inner filter effect and its consequences.",
        "Explain synchronous fluorescence spectroscopy."
      ]},
      { type: "subheading", content: "Short-Answer Questions" },
      { type: "numbered-list", items: [
        "What is Stokes shift?",
        "Define fluorescence quantum yield.",
        "What is the role of a photomultiplier tube?",
        "Why is fluorescence commonly measured at 90°?",
        "What is photobleaching?"
      ]},
      { type: "subheading", content: "MCQs" },
      { type: "mcq", question: "Which of the following explains why fluorescence emission generally occurs at longer wavelengths than absorption?", options: ["Inner filter effect", "Stokes shift", "Photobleaching", "Self-quenching"], answer: "Stokes shift", explanation: "Stokes shift is the shift to longer wavelengths due to vibrational relaxation and solvent effects dissipating some absorbed energy before emission." },
      { type: "mcq", question: "In a conventional spectrofluorimeter, the detector is typically positioned at what angle to the incident excitation beam?", options: ["0 degrees", "45 degrees", "90 degrees", "180 degrees"], answer: "90 degrees", explanation: "90-degree geometry minimizes the amount of transmitted excitation light that reaches the detector, improving the signal-to-noise ratio." },
      { type: "mcq", question: "Which equation relates fluorescence quenching to quencher concentration for dynamic quenching?", options: ["Beer-Lambert law", "Stern-Volmer equation", "Van Deemter equation", "Henderson-Hasselbalch equation"], answer: "Stern-Volmer equation", explanation: "The Stern-Volmer equation (F0/F = 1 + Ksv[Q]) models the efficiency of dynamic (collisional) quenching." }
    ]
  },
  "references": {
    id: "references",
    title: "References",
    blocks: [
      { type: "numbered-list", items: [
        "NIST — Recommendations and Guidelines for Standardization of Fluorescence Spectroscopy.",
        "NIST — Standard Guide to Fluorescence: Instrument Calibration and Validation.",
        "NIST — Spectral Fluorescence Measurements.",
        "Peer-reviewed literature for specific drug examples (Riboflavin, Quinine, Tetracycline)."
      ]}
    ]
  }
};

Object.entries(sectionsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(sectionsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

const diagramsData = {
  "jablonski-diagram": {
    id: "jablonski-diagram",
    type: "hierarchy",
    title: "Jablonski Diagram — Fluorescence and Related Processes",
    nodes: [
      {
        id: "s2-state", label: "Excited Singlet State (S2)",
        children: [
          { id: "s1-state", label: "Vibrational Relaxation → S1", children: [
            { id: "fluorescence", label: "Fluorescence → S0" },
            { id: "isc", label: "Intersystem Crossing → T1", children: [
              { id: "phosphorescence", label: "Phosphorescence → S0" }
            ]}
          ]}
        ]
      }
    ]
  },
  "stokes-shift-diagram": {
    id: "stokes-shift-diagram",
    type: "process-flow",
    nodes: ["Excitation (Shorter λ, Higher E)", "Excited State", "Vibrational Relaxation", "Fluorescence Emission (Longer λ, Lower E)"]
  },
  "spectra-process": {
    id: "spectra-process",
    type: "process-flow",
    nodes: ["Excitation Spectrum", "Select fixed excitation wavelength", "Sample absorbs", "Scan Emission Spectrum", "Detector measures fluorescence"]
  },
  "derivatization-flow": {
    id: "derivatization-flow",
    type: "process-flow",
    nodes: ["Non-fluorescent analyte", "Reaction with fluorescent reagent", "Fluorescent derivative", "Excitation", "Emission", "Quantification"]
  },
  "stern-volmer-plot": {
    id: "stern-volmer-plot",
    type: "process-flow",
    nodes: ["F0/F Plot vs [Q]", "Intercept ≈ 1", "Slope = Ksv (Stern-Volmer Constant)", "Linear relationship for simple dynamic quenching"]
  },
  "spectrofluorimeter": {
    id: "spectrofluorimeter",
    type: "process-flow",
    nodes: ["Light Source", "Excitation Monochromator", "Sample (90° geometry)", "Emission Monochromator", "Detector (e.g., PMT)", "Amplifier/Processor", "Display"]
  },
  "inner-filter-diagram": {
    id: "inner-filter-diagram",
    type: "process-flow",
    nodes: ["Incident Excitation", "Sample absorbs heavily", "Reduced excitation reaching deeper regions", "Some emission generated", "Emission reabsorbed by sample", "Reduced detector signal"]
  },
  "analytical-workflow": {
    id: "analytical-workflow",
    type: "process-flow",
    nodes: ["Check native fluorescence", "Optimize pH/Solvent", "Select excitation λ", "Select emission λ", "Prepare standards", "Construct calibration curve", "Measure sample", "Calculate concentration"]
  }
};

Object.entries(diagramsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(diagramsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

console.log("✅ Successfully injected structured Spectrofluorimetry data into data/mph101t/units/unit-1/topics/spectrofluorimetry");
