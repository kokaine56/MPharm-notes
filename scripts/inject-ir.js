import fs from 'fs';
import path from 'path';

const topicDir = path.join(process.cwd(), 'data/mph101t/units/unit-1/topics/ir');
const sectionsDir = path.join(topicDir, 'sections');
const diagramsDir = path.join(topicDir, 'diagrams');

[topicDir, sectionsDir, diagramsDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const topicJson = {
  id: "ir",
  title: "IR Spectroscopy",
  shortDescription: "IR spectroscopy is an absorption spectroscopic technique that measures the interaction of infrared radiation with molecular vibrations.",
  sections: [
    { id: "theory", title: "Theory of IR Spectroscopy", path: "./sections/theory.json", order: 1 },
    { id: "molecular-vibrations", title: "Molecular Vibrations", path: "./sections/molecular-vibrations.json", order: 2 },
    { id: "infrared-regions", title: "Infrared Regions", path: "./sections/infrared-regions.json", order: 3 },
    { id: "sample-handling", title: "Sample Handling", path: "./sections/sample-handling.json", order: 4 },
    { id: "dispersive-ir-instrumentation", title: "Dispersive IR Spectrometer Instrumentation", path: "./sections/dispersive-ir-instrumentation.json", order: 5 },
    { id: "ft-ir-instrumentation", title: "Fourier-Transform Infrared (FT-IR) Instrumentation", path: "./sections/ft-ir-instrumentation.json", order: 6 },
    { id: "ftir-advantages", title: "Advantages of FT-IR", path: "./sections/ftir-advantages.json", order: 7 },
    { id: "dispersive-vs-ftir", title: "Dispersive IR vs FTIR", path: "./sections/dispersive-vs-ftir.json", order: 8 },
    { id: "factors-vibrational-frequencies", title: "Factors Affecting Vibrational Frequencies", path: "./sections/factors-vibrational-frequencies.json", order: 9 },
    { id: "applications", title: "Applications of IR Spectroscopy", path: "./sections/applications.json", order: 10 },
    { id: "data-interpretation", title: "Data Interpretation of IR Spectra", path: "./sections/data-interpretation.json", order: 11 },
    { id: "functional-group-guide", title: "Representative IR Absorption Regions", path: "./sections/functional-group-guide.json", order: 12 },
    { id: "interpretation-workflow", title: "Step-by-Step IR Spectrum Interpretation", path: "./sections/interpretation-workflow.json", order: 13 },
    { id: "exam-points", title: "High-Yield Examination Points", path: "./sections/exam-points.json", order: 14 },
    { id: "questions", title: "Questions", path: "./sections/questions.json", order: 15 },
    { id: "references", title: "References", path: "./sections/references.json", order: 16 }
  ]
};
fs.writeFileSync(path.join(topicDir, 'topic.json'), JSON.stringify(topicJson, null, 2));

const sectionsData = {
  "theory": {
    id: "theory",
    title: "Theory of IR Spectroscopy",
    blocks: [
      { type: "subheading", content: "1.1 Basic principle" },
      { type: "paragraph", content: "Infrared spectroscopy is based on the absorption of infrared radiation by molecules. When a molecule absorbs infrared radiation of an appropriate frequency, the absorbed energy can produce a transition between quantized vibrational energy levels." },
      { type: "paragraph", content: "The absorbed radiation must correspond to a vibrational mode that is infrared active. For a normal vibrational mode to be IR active, the vibration must produce a change in the molecular dipole moment." },
      { type: "process-flow", id: "ir-active-principle" },
      { type: "paragraph", content: "A vibration that does not produce a change in dipole moment is not IR-active." },
      { type: "subheading", content: "1.2 Molecular vibrations" },
      { type: "paragraph", content: "Atoms in a molecule are not stationary. The bonds between atoms undergo characteristic vibrational motions. The major categories required for this course are:" },
      { type: "bullet-list", items: ["Stretching", "Bending"] },
      { type: "paragraph", content: "Stretching involves a change in bond length. Bending involves a change in bond angle." },
      { type: "subheading", content: "1.3 Stretching vibrations" },
      { type: "paragraph", content: "In stretching vibrations, the bond length changes while the bond angle is approximately maintained. Two important types are symmetric stretching and asymmetric stretching." },
      { type: "definition", term: "Symmetric stretching", definition: "Bonds of the same type increase or decrease in length in phase with one another." },
      { type: "definition", term: "Asymmetric stretching", definition: "Different bonds change length in a non-synchronous manner." },
      { type: "subheading", content: "1.6 Bending vibrations" },
      { type: "paragraph", content: "Bending vibrations involve changes in bond angles. The important bending modes for this course are Scissoring, Rocking, Wagging, and Twisting." },
      { type: "diagram", id: "molecular-vibrations" },
      { type: "subheading", content: "1.8 Vibrational frequency" },
      { type: "paragraph", content: "A simplified harmonic-oscillator model relates the vibrational frequency to the bond force constant and reduced mass. For a diatomic approximation:" },
      { type: "formula", latex: "\\nu = \\frac{1}{2\\pi} \\sqrt{\\frac{k}{\\mu}}", description: "ν = vibrational frequency, k = force constant of the bond, μ = reduced mass" },
      { type: "formula", latex: "\\mu = \\frac{m_1 m_2}{m_1 + m_2}", description: "μ = reduced mass, m₁ and m₂ are the masses of the two atoms" },
      { type: "formula", latex: "\\bar{\\nu} = \\frac{1}{2\\pi c} \\sqrt{\\frac{k}{\\mu}}", description: "ν̄ = wavenumber, c = speed of light" },
      { type: "paragraph", content: "IMPORTANT: This is a simplified model. Do not imply that real polyatomic molecular vibrations are perfectly described by an isolated classical spring." }
    ]
  },
  "molecular-vibrations": {
    id: "molecular-vibrations",
    title: "Molecular Vibrations",
    blocks: [
      { type: "subheading", content: "2.1 Stretching" },
      { type: "paragraph", content: "Stretching changes the bond length. Include symmetric stretching and asymmetric stretching." },
      { type: "subheading", content: "2.2 Bending" },
      { type: "paragraph", content: "Bending changes the bond angle. Include scissoring, rocking, wagging, and twisting." },
      { type: "subheading", content: "2.3 Scissoring" },
      { type: "paragraph", content: "Scissoring is a bending vibration in which two atoms/groups move toward and away from each other in a manner analogous to the opening and closing of scissors." },
      { type: "subheading", content: "2.4 Rocking" },
      { type: "paragraph", content: "Rocking is a bending vibration in which a group of atoms moves in the same general direction within the molecular plane." },
      { type: "subheading", content: "2.5 Wagging" },
      { type: "paragraph", content: "Wagging is an out-of-plane bending motion in which atoms/groups move together in the same direction relative to the molecular plane." },
      { type: "subheading", content: "2.6 Twisting" },
      { type: "paragraph", content: "Twisting is an out-of-plane bending motion in which the relevant atoms move in opposite directions relative to the molecular plane." },
      { type: "paragraph", content: "IMPORTANT: Do not confuse rocking with wagging. Do not confuse wagging with twisting." }
    ]
  },
  "infrared-regions": {
    id: "infrared-regions",
    title: "Infrared Regions",
    blocks: [
      { type: "paragraph", content: "Infrared radiation is conventionally divided into regions such as Near infrared, Mid infrared, and Far infrared. For routine pharmaceutical IR spectroscopy, the mid-infrared region is particularly important." },
      { type: "paragraph", content: "For routine mid-IR analytical interpretation, the commonly encountered spectral range is approximately 4000–400 cm⁻¹. This should be presented as a commonly used analytical range, not an absolute boundary." },
      { type: "subheading", content: "3.1 Functional-group region" },
      { type: "paragraph", content: "The functional-group region is commonly treated as approximately 4000–1500 cm⁻¹. It contains many characteristic stretching and other absorption bands that can help identify functional groups." },
      { type: "subheading", content: "3.2 Fingerprint region" },
      { type: "paragraph", content: "The fingerprint region is commonly treated as approximately 1500–400 cm⁻¹. The exact boundary convention can vary slightly among references. It contains closely spaced bands arising from complex molecular vibrations. The overall pattern can be highly characteristic of a compound, useful for comparison with authentic spectra." }
    ]
  },
  "sample-handling": {
    id: "sample-handling",
    title: "Sample Handling",
    blocks: [
      { type: "paragraph", content: "IR spectra can be obtained from solids, liquids, and gases." },
      { type: "diagram", id: "sample-handling" },
      { type: "subheading", content: "4.1 KBr pellet method" },
      { type: "paragraph", content: "A common transmission method for solid samples is the KBr pellet. The sample is powdered, mixed with dry, IR-transparent KBr, and compressed under high pressure." },
      { type: "key-points", items: ["Advantages: suitable for many solids, no solvent absorption, useful for transmission.", "Limitations: KBr is hygroscopic. Moisture can introduce unwanted absorption."] },
      { type: "subheading", content: "4.2 Nujol mull method" },
      { type: "paragraph", content: "A finely powdered solid sample is dispersed in mineral oil (Nujol) to form a mull, placed between salt plates." },
      { type: "key-points", items: ["Advantages: simple, useful for solids difficult to pellet.", "Limitations: Nujol itself has strong hydrocarbon absorptions."] },
      { type: "subheading", content: "4.3 NaCl plates" },
      { type: "paragraph", content: "Sodium chloride plates are commonly used for suitable liquid samples. A thin film of liquid is placed between two polished salt plates." },
      { type: "key-points", items: ["Limitations: NaCl is water soluble. Aqueous samples are not suitable for ordinary NaCl transmission windows."] },
      { type: "subheading", content: "4.4 Gas cells" },
      { type: "paragraph", content: "Gas samples can be analyzed using gas cells equipped with suitable IR-transparent windows. Long optical paths are used due to low concentrations." },
      { type: "subheading", content: "4.5 ATR" },
      { type: "paragraph", content: "Modern FTIR instruments frequently use attenuated total reflectance (ATR). The sample contacts an IR-transparent high-refractive-index crystal (diamond, ZnSe). It measures radiation associated with an evanescent field." },
      { type: "key-points", items: ["minimal sample preparation", "useful for solids, liquids", "rapid analysis", "convenient for routine pharmaceutical analysis"] },
      { type: "subheading", content: "Method Comparison" },
      { type: "data-table", headers: ["Method", "Sample type", "Principle", "Advantages", "Limitations"], rows: [
        ["KBr pellet", "Solid", "Transmission through a compressed alkali-halide disc.", "Excellent transmission, minimal matrix peaks.", "KBr is hygroscopic; pressure may alter polymorphs."],
        ["Nujol mull", "Solid", "Transmission through a suspension in mineral oil.", "Simple preparation, protects air-sensitive samples.", "Strong hydrocarbon peaks obscure some regions."],
        ["ATR", "Solid, Liquid", "Attenuated total reflectance via an evanescent wave.", "Fast, minimal preparation, highly versatile.", "Different relative peak intensities vs transmission."]
      ]}
    ]
  },
  "dispersive-ir-instrumentation": {
    id: "dispersive-ir-instrumentation",
    title: "Dispersive IR Spectrometer Instrumentation",
    blocks: [
      { type: "paragraph", content: "A conventional dispersive IR spectrometer separates infrared radiation into individual wavelength/wavenumber regions before detection." },
      { type: "diagram", id: "dispersive-ir" },
      { type: "subheading", content: "5.1 IR source" },
      { type: "paragraph", content: "The source provides broadband infrared radiation. Common historical/conventional IR sources include thermal emitters such as Globar source or Nernst glower." },
      { type: "subheading", content: "5.2 Monochromator" },
      { type: "paragraph", content: "A dispersive instrument uses a wavelength/wavenumber selector to separate radiation. A diffraction grating or prism can serve as the dispersing element." },
      { type: "subheading", content: "5.4 Detector" },
      { type: "paragraph", content: "The detector converts IR radiation into an electrical signal. Detector choice depends on spectral range, sensitivity, and response time." }
    ]
  },
  "ft-ir-instrumentation": {
    id: "ft-ir-instrumentation",
    title: "Fourier-Transform Infrared (FT-IR) Instrumentation",
    blocks: [
      { type: "paragraph", content: "FTIR instruments use an interferometer rather than scanning individual wavenumbers with a conventional monochromator. The central optical component is commonly a Michelson interferometer." },
      { type: "diagram", id: "ftir-process" },
      { type: "subheading", content: "6.1 Michelson interferometer" },
      { type: "paragraph", content: "A Michelson interferometer contains a beam splitter, fixed/stationary mirror, and moving mirror. The incoming radiation reaches the beam splitter. The beam splitter divides the radiation into two optical paths. Because the optical path difference changes as the moving mirror moves, the recombined radiation produces an interference signal." },
      { type: "diagram", id: "michelson-interferometer" },
      { type: "subheading", content: "6.5 Interferogram" },
      { type: "paragraph", content: "The detector initially records an intensity signal as a function of optical path difference. This signal is called an interferogram." },
      { type: "subheading", content: "6.6 Fourier transformation" },
      { type: "paragraph", content: "A mathematical Fourier transform converts the interferogram from the optical-path-difference domain into a spectrum represented as intensity, transmittance or absorbance versus wavenumber." },
      { type: "subheading", content: "6.7 Background spectrum" },
      { type: "paragraph", content: "Before measuring a sample, an FTIR instrument commonly records a background spectrum. The sample spectrum can then be compared with the background to correct for atmospheric gases like water vapor and CO₂." }
    ]
  },
  "ftir-advantages": {
    id: "ftir-advantages",
    title: "Advantages of FT-IR",
    blocks: [
      { type: "numbered-list", items: [
        "Rapid acquisition (entire spectral region acquired simultaneously)",
        "Good wavenumber accuracy (internal reference systems)",
        "High throughput (efficient use of available radiation)",
        "Good sensitivity",
        "Computerized data processing",
        "Spectral library searching",
        "Flexible sampling (transmission, ATR, diffuse reflectance)"
      ]}
    ]
  },
  "dispersive-vs-ftir": {
    id: "dispersive-vs-ftir",
    title: "Dispersive IR vs FTIR",
    blocks: [
      { type: "data-table", headers: ["Feature", "Dispersive IR", "FTIR"], rows: [
        ["Wavelength selection", "Monochromator (slits and gratings)", "Michelson Interferometer"],
        ["Measurement process", "Sequential scanning of wavenumbers", "Simultaneous measurement via interferogram"],
        ["Data acquisition", "Slow", "Very fast (seconds)"],
        ["Wavenumber accuracy", "Moderate", "Very high (internal laser calibration)"],
        ["Sensitivity/throughput", "Lower (slits restrict radiation)", "Higher (Jacquinot advantage)"],
        ["Data processing", "Often analog or basic digital", "Advanced computer Fourier transform"]
      ]}
    ]
  },
  "factors-vibrational-frequencies": {
    id: "factors-vibrational-frequencies",
    title: "Factors Affecting Vibrational Frequencies",
    blocks: [
      { type: "paragraph", content: "The position of an IR absorption band depends on molecular structure and the vibrational mode." },
      { type: "subheading", content: "9.1 Force constant" },
      { type: "paragraph", content: "The force constant represents the stiffness of a chemical bond. A stronger/stiffer bond generally has a larger force constant. Increasing the force constant generally increases the vibrational wavenumber." },
      { type: "subheading", content: "9.2 Reduced mass" },
      { type: "paragraph", content: "An increase in reduced mass generally lowers the vibrational wavenumber when the force constant is approximately unchanged. Isotopic substitution can therefore shift vibrational frequencies." },
      { type: "subheading", content: "9.3 Bond order" },
      { type: "paragraph", content: "Higher bond order is generally associated with greater bond strength and a larger force constant. Comparable multiple bonds often absorb at higher wavenumbers than corresponding single bonds." },
      { type: "subheading", content: "9.4 Hydrogen bonding" },
      { type: "paragraph", content: "Hydrogen bonding can alter bond strength and electron distribution. It commonly affects the position and shape of bands involving groups such as O–H and N–H, often broadening and shifting them." },
      { type: "subheading", content: "9.5 Conjugation & 9.6 Ring Strain" },
      { type: "paragraph", content: "Conjugation can alter electron distribution and bond force constants, shifting stretching frequencies. Ring strain can modify bond angles and force constants." }
    ]
  },
  "applications": {
    id: "applications",
    title: "Applications of IR Spectroscopy",
    blocks: [
      { type: "subheading", content: "10.1 Identification of compounds" },
      { type: "paragraph", content: "IR spectra provide characteristic absorption patterns associated with molecular vibrations. The fingerprint region is especially useful for comparison with an authentic/reference spectrum." },
      { type: "subheading", content: "10.2 Functional group identification" },
      { type: "paragraph", content: "Characteristic absorption regions can provide information about functional groups (e.g., O–H, N–H, C–H, C=O, C=C). Do not identify a functional group from one peak alone without considering the rest of the spectrum." },
      { type: "subheading", content: "10.4 Purity testing" },
      { type: "paragraph", content: "Additional or unexpected bands can sometimes indicate impurities, contamination or degradation products." },
      { type: "subheading", content: "10.5 Polymorphism and solid-state analysis" },
      { type: "paragraph", content: "Changes in molecular environment and crystal form can alter vibrational bands. IR spectroscopy can therefore contribute to the study of polymorphism and solid-state changes." }
    ]
  },
  "data-interpretation": {
    id: "data-interpretation",
    title: "Data Interpretation of IR Spectra",
    blocks: [
      { type: "paragraph", content: "IR spectra are commonly plotted as:" },
      { type: "key-points", items: ["Y-axis: % Transmittance or absorbance", "X-axis: Wavenumber, cm⁻¹ (commonly displayed decreasing from left to right)"] },
      { type: "subheading", content: "11.1 Wavenumber" },
      { type: "formula", latex: "\\bar{\\nu} = \\frac{1}{\\lambda}", description: "Wavenumber is the reciprocal of wavelength. Commonly expressed in cm⁻¹." },
      { type: "subheading", content: "11.3 Functional-group analysis" },
      { type: "paragraph", content: "Start interpretation by identifying strong characteristic functional group bands (O-H, C=O, C≡N, etc.)." },
      { type: "subheading", content: "11.4 Fingerprint comparison" },
      { type: "paragraph", content: "After functional-group analysis, examine the fingerprint region. A close match with an authentic reference spectrum provides strong evidence of identity." }
    ]
  },
  "functional-group-guide": {
    id: "functional-group-guide",
    title: "Representative IR Absorption Regions",
    blocks: [
      { type: "paragraph", content: "IMPORTANT: These are approximate interpretation guides, NOT universal exact values." },
      { type: "data-table", headers: ["Functional group", "Typical vibration", "Approximate region (cm⁻¹)", "Interpretive note"], rows: [
        ["Alcohols / Phenols", "O–H stretching", "~ 3200–3600", "Broadened and shifted by hydrogen bonding."],
        ["Amines / Amides", "N–H stretching", "~ 3300–3500", "Depends on chemical environment."],
        ["Alkanes / Aromatics", "C–H stretching", "~ 2850–3100", "Depends on hybridization and structure."],
        ["Carbonyls", "C=O stretching", "~ 1650–1750", "Exact position depends strongly on functional group and environment."],
        ["Alkenes / Aromatics", "C=C stretching", "~ 1600–1680", "Varies according to structure and conjugation."],
        ["Nitriles", "C≡N stretching", "~ 2200–2260", "Sharp and distinct peak."],
        ["Ethers / Esters", "C–O stretching", "~ 1000–1300", "Depends on the specific functional group context."]
      ]}
    ]
  },
  "interpretation-workflow": {
    id: "interpretation-workflow",
    title: "Step-by-Step IR Spectrum Interpretation",
    blocks: [
      { type: "diagram", id: "interpretation-workflow" },
      { type: "numbered-list", items: [
        "Check the overall spectrum quality and baseline.",
        "Identify strong diagnostic bands in the functional-group region.",
        "Determine likely functional groups.",
        "Consider band shape and intensity.",
        "Examine the fingerprint region.",
        "Compare with an authentic/reference spectrum.",
        "Consider sample preparation contributions (water, CO₂, solvent, Nujol, window material).",
        "Use complementary analytical techniques if IR evidence alone is insufficient."
      ]}
    ]
  },
  "exam-points": {
    id: "exam-points",
    title: "High-Yield Examination Points",
    blocks: [
      { type: "bullet-list", items: [
        "IR spectroscopy measures absorption associated with molecular vibrations.",
        "A vibration is IR active when it produces a change in dipole moment.",
        "Major categories: stretching (symmetric/asymmetric) and bending (scissoring, rocking, wagging, twisting).",
        "Stronger bonds generally have larger force constants and tend to vibrate at higher wavenumbers.",
        "Increased reduced mass generally lowers vibrational frequency.",
        "KBr pellets (solid transmission), Nujol mull (solid suspension), NaCl plates (liquids, but water-soluble).",
        "FTIR uses a Michelson interferometer (beam splitter, fixed mirror, moving mirror).",
        "Functional-group region: ~4000–1500 cm⁻¹. Fingerprint region: ~1500–400 cm⁻¹.",
        "ATR provides convenient minimal-preparation sampling."
      ]}
    ]
  },
  "questions": {
    id: "questions",
    title: "Important Questions",
    blocks: [
      { type: "subheading", content: "Long-Answer Questions" },
      { type: "numbered-list", items: [
        "Explain the theory and principle of IR spectroscopy.",
        "Explain molecular vibrations and classify stretching and bending vibrations.",
        "Explain the factors affecting vibrational frequencies.",
        "Explain FTIR instrumentation with special reference to the Michelson interferometer.",
        "Compare dispersive IR and FTIR spectroscopy.",
        "Discuss the applications of IR spectroscopy in pharmaceutical analysis."
      ]},
      { type: "subheading", content: "Short-Answer Questions" },
      { type: "numbered-list", items: [
        "What makes a molecular vibration IR active?",
        "What is symmetric and asymmetric stretching?",
        "Define force constant and reduced mass.",
        "What is the fingerprint region?",
        "What is a KBr pellet?",
        "What is an interferogram?",
        "What is ATR?"
      ]}
    ]
  },
  "references": {
    id: "references",
    title: "References",
    blocks: [
      { type: "numbered-list", items: [
        "Pharmacy Council of India, M.Pharm syllabus. (Official MPH101T syllabus structure).",
        "Chemistry LibreTexts, Theory of Infrared Absorption Spectrometry. (Vibrational theory, harmonic oscillator, force constant and reduced mass).",
        "Chemistry LibreTexts, How an FTIR Spectrometer Operates. (Michelson interferometer, interferogram).",
        "Chemistry LibreTexts, Mid-Infrared Absorption Spectrometry. (Sample handling, KBr pellets, Nujol mulls).",
        "NIST, Molecular Spectroscopic Data. (IR calibration data).",
        "NIST Chemistry WebBook. (Reference vibrational spectra)."
      ]}
    ]
  }
};

Object.entries(sectionsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(sectionsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

const diagramsData = {
  "ir-active-principle": {
    id: "ir-active-principle",
    type: "process-flow",
    nodes: ["Change in dipole moment during vibration", "IR-active vibration", "Absorption of IR radiation"]
  },
  "molecular-vibrations": {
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
            children: [
              { id: "symmetric-stretching", label: "Symmetric stretching" },
              { id: "asymmetric-stretching", label: "Asymmetric stretching" }
            ]
          },
          {
            id: "bending", label: "Bending",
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
  },
  "sample-handling": {
    id: "sample-handling",
    type: "hierarchy",
    title: "Sample Handling Techniques",
    nodes: [
      {
        id: "sample-states", label: "Sample State",
        children: [
          { id: "solid", label: "Solid", children: [{ id: "kbr", label: "KBr pellet" }, { id: "nujol", label: "Nujol mull" }] },
          { id: "liquid", label: "Liquid", children: [{ id: "nacl", label: "NaCl plate" }, { id: "atr-liq", label: "ATR (where appropriate)" }] },
          { id: "gas", label: "Gas", children: [{ id: "gas-cell", label: "Gas cell" }] }
        ]
      }
    ]
  },
  "dispersive-ir": {
    id: "dispersive-ir",
    type: "process-flow",
    nodes: ["IR Source", "Monochromator", "Sample", "Detector", "Signal Processing", "Display"]
  },
  "michelson-interferometer": {
    id: "michelson-interferometer",
    type: "process-flow",
    nodes: ["IR Source", "Beam Splitter", "Moving Mirror / Fixed Mirror", "Recombination at Beam Splitter", "Detector"]
  },
  "ftir-process": {
    id: "ftir-process",
    type: "process-flow",
    nodes: ["IR Source", "Michelson Interferometer", "Interferogram", "Sample / Detection pathway", "Computer", "Fourier Transform", "IR Spectrum"]
  },
  "interpretation-workflow": {
    id: "interpretation-workflow",
    type: "process-flow",
    nodes: ["IR Spectrum", "Check spectrum quality", "Functional-group region", "Identify characteristic bands", "Fingerprint region", "Reference spectrum comparison", "Identity / structural assessment"]
  }
};

Object.entries(diagramsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(diagramsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

console.log("✅ Successfully injected structured IR Spectroscopy data into data/mph101t/units/unit-1/topics/ir");
