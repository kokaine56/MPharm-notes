import fs from 'fs';
import path from 'path';

// ═══════════════════════════════════════════════════════════════════════════════
// UV-VISIBLE SPECTROSCOPY — COMPLETE DATA INJECTION
// Source: UV-Visible Spectroscopy M.Pharm Exam Notes.docx
// ═══════════════════════════════════════════════════════════════════════════════

const topicDir = path.join(process.cwd(), 'data/mph101t/units/unit-1/topics/uv-visible');
const sectionsDir = path.join(topicDir, 'sections');
const diagramsDir = path.join(topicDir, 'diagrams');

// Clean existing data
if (fs.existsSync(topicDir)) fs.rmSync(topicDir, { recursive: true });
[topicDir, sectionsDir, diagramsDir].forEach(d => fs.mkdirSync(d, { recursive: true }));

// ═══════════════════════════════════════════════════════════════════════════════
// TOPIC.JSON
// ═══════════════════════════════════════════════════════════════════════════════
const topicJson = {
  id: "uv-visible",
  title: "UV-Visible Spectroscopy",
  shortDescription: "An electronic absorption spectroscopy technique in which molecules absorb radiant energy in the UV (200–400 nm) and visible (400–800 nm) regions, promoting valence electrons from ground to excited electronic states.",
  sections: [
    { id: "introduction", title: "1. Introduction", path: "./sections/introduction.json", order: 1 },
    { id: "theory", title: "2. Theory", path: "./sections/theory.json", order: 2 },
    { id: "electronic-transitions", title: "3. Electronic Transitions", path: "./sections/electronic-transitions.json", order: 3 },
    { id: "chromophores-shifts", title: "4. Chromophores, Auxochromes & Spectral Shifts", path: "./sections/chromophores-shifts.json", order: 4 },
    { id: "laws-of-absorption", title: "5. Laws of Light Absorption", path: "./sections/laws-of-absorption.json", order: 5 },
    { id: "beer-lambert-law", title: "6. Beer-Lambert Law (In-Depth)", path: "./sections/beer-lambert-law.json", order: 6 },
    { id: "deviations", title: "7. Deviations from Beer-Lambert Law", path: "./sections/deviations.json", order: 7 },
    { id: "instrumentation", title: "8. Instrumentation", path: "./sections/instrumentation.json", order: 8 },
    { id: "choice-of-solvents", title: "9. Choice of Solvents", path: "./sections/choice-of-solvents.json", order: 9 },
    { id: "solvent-effects", title: "10. Solvent Effects", path: "./sections/solvent-effects.json", order: 10 },
    { id: "applications", title: "11. Pharmaceutical Applications", path: "./sections/applications.json", order: 11 },
    { id: "difference-spectroscopy", title: "12. Difference Spectroscopy", path: "./sections/difference-spectroscopy.json", order: 12 },
    { id: "derivative-spectroscopy", title: "13. Derivative Spectroscopy", path: "./sections/derivative-spectroscopy.json", order: 13 },
    { id: "formulas", title: "14. Important Formulas & Constants", path: "./sections/formulas.json", order: 14 },
    { id: "exam-answers", title: "15. Ready-to-Write Exam Answers", path: "./sections/exam-answers.json", order: 15 },
    { id: "exam-questions", title: "16. Important Exam Questions", path: "./sections/exam-questions.json", order: 16 },
    { id: "revision", title: "17. Last-Minute Revision", path: "./sections/revision.json", order: 17 }
  ]
};
fs.writeFileSync(path.join(topicDir, 'topic.json'), JSON.stringify(topicJson, null, 2));

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION DATA — All content from the docx
// ═══════════════════════════════════════════════════════════════════════════════

const sections = {};

// ─────────────────────────────────────────────────────────────────────────────
// 1. INTRODUCTION
// ─────────────────────────────────────────────────────────────────────────────
sections["introduction"] = {
  id: "introduction",
  title: "1. Introduction",
  order: 1,
  blocks: [
    { type: "subheading", content: "Definition of Spectroscopy" },
    { type: "definition", term: "Spectroscopy", definition: "The branch of science dealing with the study of the interaction between electromagnetic radiation (EMR) and matter (atoms, molecules, or ions), resulting in absorption, emission, or scattering of radiant energy." },
    { type: "subheading", content: "Definition of UV-Visible Spectroscopy" },
    { type: "definition", term: "UV-Visible Spectroscopy (Exam Definition)", definition: "An electronic absorption spectroscopy technique in which molecules absorb radiant energy in the ultraviolet (100–400 nm) and visible (400–800 nm) regions of the electromagnetic spectrum, promoting valence electrons from a ground electronic state (σ, π, n) to an excited electronic state (σ*, π*)." },
    { type: "subheading", content: "Regions of UV-Visible Radiation" },
    { type: "data-table", headers: ["Region", "Wavelength Range", "Sub-classification / Features"], rows: [
      ["Vacuum (Far) UV", "10–200 nm", "Atmospheric gases (O₂, N₂, CO₂) absorb strongly. Requires high vacuum and fluorite optics. Little practical use in routine pharmaceutical analysis."],
      ["Near UV (Quartz UV)", "200–400 nm", "Routine analytical region. Quartz cuvettes are mandatory (glass absorbs below 350 nm)."],
      ["Visible", "400–800 nm", "Analyzed using human eye or photometric detectors. Glass or plastic cuvettes can be used."]
    ]},
    { type: "subheading", content: "Basic Purpose of the Technique" },
    { type: "bullet-list", items: [
      "Qualitative Analysis: Identification of functional groups, chromophores, and conjugation by determining the wavelength of maximum absorbance (λmax).",
      "Quantitative Analysis: Determining the exact concentration of an active pharmaceutical ingredient (API), impurities, or formulation content based on the Beer-Lambert Law."
    ]},
    { type: "subheading", content: "What Type of Substances Absorb UV-Visible Radiation?" },
    { type: "bullet-list", items: [
      "Molecules containing π-bonds (alkenes, alkynes, aromatics, carbonyls).",
      "Molecules containing heteroatoms with non-bonding electrons (n-electrons) such as O, N, S, halogens.",
      "Conjugated systems (alternate single and double bonds, shifting absorption into the measurable 200–800 nm window).",
      "Transition metal complexes exhibiting d–d orbital electronic transitions."
    ]},
    { type: "subheading", content: "Basic Mechanism of Absorption" },
    { type: "paragraph", content: "When a photon of electromagnetic radiation carrying energy equal to the difference (ΔE) between two electronic energy levels impinges on a molecule, the energy is absorbed instantaneously (~10⁻¹⁵ s):" },
    { type: "formula", latex: "\\Delta E = E_{excited} - E_{ground} = h\\nu = \\frac{hc}{\\lambda}", description: "ΔE = energy difference, h = Planck's constant, ν = frequency, c = speed of light, λ = wavelength" },
    { type: "paragraph", content: "Because electronic transitions are coupled with vibrational and rotational energy level changes, UV-visible spectra appear as broad absorption bands rather than sharp lines." }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. THEORY
// ─────────────────────────────────────────────────────────────────────────────
sections["theory"] = {
  id: "theory",
  title: "2. Theory",
  order: 2,
  blocks: [
    { type: "subheading", content: "Electromagnetic Radiation (EMR) & Spectrum" },
    { type: "paragraph", content: "EMR is a form of radiant energy propagated through space as oscillating electric (E) and magnetic (B) fields oriented mutually perpendicular to each other and perpendicular to the direction of propagation." },
    { type: "process-flow", id: "em-spectrum" },
    { type: "subheading", content: "Electronic Orbitals and Transitions" },
    { type: "paragraph", content: "Molecules contain three basic types of electrons:" },
    { type: "bullet-list", items: [
      "σ (Sigma) electrons: Saturated single bonds (e.g., C–C, C–H). Bond strength is high; requires high energy to excite.",
      "π (Pi) electrons: Unsaturated double/triple bonds (e.g., C=C, C=O, C≡N). Held loosely; requires moderate energy.",
      "n (Non-bonding) electrons: Lone pairs residing on heteroatoms (O, N, S, X). Do not participate directly in bonding; intermediate excitation energy."
    ]},
    { type: "paragraph", content: "Upon excitation, electrons promote to anti-bonding molecular orbitals: σ* or π*." },
    { type: "subheading", content: "Relative Energy Order of Transitions" },
    { type: "formula", latex: "\\sigma \\to \\sigma^* > n \\to \\sigma^* > \\pi \\to \\pi^* > n \\to \\pi^*", description: "Decreasing energy order (highest energy on the left)" },
    { type: "diagram", id: "energy-level-diagram" }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. ELECTRONIC TRANSITIONS
// ─────────────────────────────────────────────────────────────────────────────
sections["electronic-transitions"] = {
  id: "electronic-transitions",
  title: "3. Electronic Transitions",
  order: 3,
  blocks: [
    { type: "subheading", content: "Detailed Transition Analysis" },
    { type: "data-table", headers: ["Transition", "Energy Required", "Analytical Region", "Typical λmax", "Allowed / Forbidden", "Representative Examples"], rows: [
      ["σ → σ*", "Very High", "Vacuum UV (<200 nm)", "120–180 nm", "Symmetry allowed", "Saturated hydrocarbons: Methane (125 nm), Ethane (135 nm)"],
      ["n → σ*", "Intermediate", "Vacuum to Far UV", "160–260 nm", "Allowed to weakly allowed", "Saturated compounds with heteroatoms: Methanol (183 nm), Methyl chloride (173 nm)"],
      ["π → π*", "Moderate", "Analytical UV-Vis (200–700 nm)", ">190 nm", "Allowed (εmax > 10,000)", "Alkenes, Aromatics: Ethylene (165 nm), 1,3-Butadiene (217 nm), Benzene (255 nm)"],
      ["n → π*", "Low", "Analytical UV-Vis (270–350 nm)", ">280 nm", "Symmetry forbidden (εmax < 100)", "Carbonyl compounds, Nitro compounds: Acetone (279 nm, ε ≈ 15)"]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. CHROMOPHORES, AUXOCHROMES & SPECTRAL SHIFTS
// ─────────────────────────────────────────────────────────────────────────────
sections["chromophores-shifts"] = {
  id: "chromophores-shifts",
  title: "4. Chromophores, Auxochromes & Spectral Shifts",
  order: 4,
  blocks: [
    { type: "subheading", content: "Chromophore" },
    { type: "definition", term: "Chromophore", definition: "A covalently unsaturated group responsible for electronic absorption in the UV-visible region." },
    { type: "bullet-list", items: [
      "Independent Chromophores: Exhibit characteristic absorption independently (e.g., −C=C− at 170 nm, −C=O at 280 nm, −NO₂ at 270 nm).",
      "Conjugated Chromophores: When two or more chromophores alternate with single bonds, resonance lowers the energy gap (ΔE), shifting λmax to higher wavelengths with higher intensity (e.g., 1,3-Butadiene λmax = 217 nm)."
    ]},
    { type: "subheading", content: "Auxochrome" },
    { type: "definition", term: "Auxochrome", definition: "A saturated functional group with non-bonding lone pairs (n-electrons) that does not absorb significantly on its own above 200 nm, but when attached directly to a chromophore, alters both the wavelength (λmax) and intensity of absorption (εmax)." },
    { type: "bullet-list", items: [
      "Examples: −OH, −NH₂, −NHR, −OR, −SH, −Cl.",
      "Mechanism: Delocalization of the lone pair into the adjacent π-system extends conjugation, decreases the HOMO–LUMO energy gap, and produces a bathochromic shift.",
      "Example: Benzene (λmax = 255 nm, ε ≈ 200) → Aniline (λmax = 280 nm, ε ≈ 1430)."
    ]},
    { type: "subheading", content: "Spectral Shifts and Intensity Changes" },
    { type: "data-table", headers: ["Term", "Alternative Name", "Definition", "Chemical / Environmental Cause", "Direct Pharmaceutical Example"], rows: [
      ["Bathochromic Shift", "Red Shift", "Shift of λmax to a longer wavelength (lower energy).", "Extended conjugation; attachment of auxochromes; basic medium for phenols.", "Phenol (λmax = 270 nm) in alkaline solution forms Phenolate ion (λmax = 287 nm)."],
      ["Hypsochromic Shift", "Blue Shift", "Shift of λmax to a shorter wavelength (higher energy).", "Removal of conjugation; loss of auxochrome resonance; acidic medium for amines.", "Aniline (λmax = 280 nm) in acidic medium forms Anilinium cation (λmax = 254 nm)."],
      ["Hyperchromic Effect", "—", "Increase in molar absorptivity (εmax); intensity increases.", "Structural modification introducing an auxochrome; DNA denaturation.", "Introduction of auxochrome: Pyridine (ε = 2,750) → 2-Aminopyridine (ε = 3,500)."],
      ["Hypochromic Effect", "—", "Decrease in molar absorptivity (εmax); intensity decreases.", "Distortion of planarity by steric hindrance; hypochromism in intact double-stranded DNA.", "Biphenyl substituted with bulky ortho-groups (e.g., 2,2'-dimethylbiphenyl)."]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. LAWS OF LIGHT ABSORPTION
// ─────────────────────────────────────────────────────────────────────────────
sections["laws-of-absorption"] = {
  id: "laws-of-absorption",
  title: "5. Laws of Light Absorption",
  order: 5,
  blocks: [
    { type: "subheading", content: "A. Lambert's Law (Bouguer-Lambert Law)" },
    { type: "paragraph", content: "Statement: When a beam of monochromatic radiation passes perpendicularly through a homogeneous absorbing medium, the rate of decrease in radiant power (intensity) with the thickness (path length) of the absorbing medium is directly proportional to the radiant power (intensity) of the incident radiation." },
    { type: "formula", latex: "-\\frac{dI}{db} = k_1 I", description: "I = Intensity of radiation at thickness b, b = Path length (thickness), k₁ = Proportionality constant (absorption coefficient)" },
    { type: "paragraph", content: "Integrated Form:" },
    { type: "formula", latex: "\\ln\\left(\\frac{I_0}{I}\\right) = k_1 b \\implies \\log_{10}\\left(\\frac{I_0}{I}\\right) = Kb", description: "Where I₀ is the incident intensity and I is transmitted intensity." },
    { type: "subheading", content: "B. Beer's Law" },
    { type: "paragraph", content: "Statement: When a beam of monochromatic radiation passes through an absorbing solution, the rate of decrease in radiant power with the concentration of the absorbing solute is directly proportional to the radiant power of the incident radiation." },
    { type: "formula", latex: "-\\frac{dI}{dc} = k_2 I", description: "c = Concentration of absorbing species, k₂ = Constant dependent on the absorbing solute" },
    { type: "paragraph", content: "Integrated Form:" },
    { type: "formula", latex: "\\log_{10}\\left(\\frac{I_0}{I}\\right) = K'c", description: "" },
    { type: "subheading", content: "Comparative Summary: Lambert's vs. Beer's Law" },
    { type: "data-table", headers: ["Feature", "Lambert's Law", "Beer's Law"], rows: [
      ["Primary Variable", "Path length / thickness (b)", "Solute concentration (c)"],
      ["Constant Condition", "Concentration kept constant", "Path length kept constant"],
      ["Physical Scope", "Applicable to all absorbing media (solids, liquids, gases)", "Applicable specifically to solutions and dilute gaseous mixtures"],
      ["Core Limitation", "Neglects refractive index variations", "Restricted to dilute solutions (<0.01 M)"]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. BEER-LAMBERT LAW (IN-DEPTH)
// ─────────────────────────────────────────────────────────────────────────────
sections["beer-lambert-law"] = {
  id: "beer-lambert-law",
  title: "6. Beer-Lambert Law (In-Depth)",
  order: 6,
  blocks: [
    { type: "subheading", content: "Comprehensive Statement" },
    { type: "paragraph", content: "When a beam of parallel, monochromatic radiation passes through a homogeneous, isotropic, non-scattering medium containing absorbing molecules, the absorbance (A) is directly proportional to the path length (b) of the absorbing medium and the concentration (c) of the absorbing solute." },
    { type: "subheading", content: "Mathematical Formulation" },
    { type: "formula", latex: "A = \\log_{10}\\left(\\frac{I_0}{I_t}\\right) = \\varepsilon \\cdot b \\cdot c", description: "" },
    { type: "paragraph", content: "Where:" },
    { type: "bullet-list", items: [
      "A = Absorbance (dimensionless, optical density)",
      "I₀ = Intensity of incident monochromatic light",
      "It = Intensity of transmitted light",
      "b = Path length of the sample cell (expressed in cm, standard is 1.0 cm)",
      "c = Concentration of the absorbing analyte"
    ]},
    { type: "paragraph", content: "If c is in mol·L⁻¹ (Molarity), the proportionality factor is ε (Molar Absorptivity / Molar Extinction Coefficient), unit: L·mol⁻¹·cm⁻¹." },
    { type: "paragraph", content: "If c is in g/100 mL (1% w/v), the proportionality factor is A¹%₁cm (Specific Absorbance)." },
    { type: "subheading", content: "Relationship between ε and A¹%₁cm" },
    { type: "formula", latex: "A^{1\\%}_{1\\text{cm}} = \\frac{\\varepsilon \\times 10}{\\text{Molecular Weight}}", description: "" },
    { type: "formula", latex: "\\varepsilon = \\frac{A^{1\\%}_{1\\text{cm}} \\times \\text{Molecular Weight}}{10}", description: "" },
    { type: "subheading", content: "Transmittance (T) vs. Absorbance (A)" },
    { type: "paragraph", content: "Transmittance (T): The fraction of incident radiation transmitted through the sample." },
    { type: "formula", latex: "T = \\frac{I_t}{I_0}", description: "" },
    { type: "formula", latex: "\\%T = \\frac{I_t}{I_0} \\times 100", description: "" },
    { type: "paragraph", content: "Derivation of A in terms of %T:" },
    { type: "formula", latex: "A = \\log_{10}\\left(\\frac{1}{T}\\right) = \\log_{10}\\left(\\frac{100}{\\%T}\\right) = 2 - \\log_{10}(\\%T)", description: "" }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. DEVIATIONS FROM BEER-LAMBERT LAW
// ─────────────────────────────────────────────────────────────────────────────
sections["deviations"] = {
  id: "deviations",
  title: "7. Deviations from Beer-Lambert Law",
  order: 7,
  blocks: [
    { type: "paragraph", content: "Deviations occur when an experimental plot of Absorbance vs. Concentration is not linear across the measured concentration range." },
    { type: "subheading", content: "1. Fundamental / Real Deviations" },
    { type: "paragraph", content: "High Concentration Effects (c > 0.01 M): At elevated concentrations, the average electrostatic distance between absorbing analyte molecules decreases. Solute molecules interact, distorting individual electron charge distributions and altering the molar absorptivity (ε)." },
    { type: "paragraph", content: "Refractive Index (n) Variation: Beer-Lambert Law assumes constant refractive index. At high concentrations, n shifts significantly:" },
    { type: "formula", latex: "A_{corrected} = \\varepsilon \\cdot b \\cdot c \\cdot \\left[\\frac{n}{(n^2+2)^2}\\right]", description: "" },
    { type: "subheading", content: "2. Chemical Deviations" },
    { type: "paragraph", content: "Caused by shifts in chemical equilibria involving the absorbing analyte:" },
    { type: "bullet-list", items: [
      "Association, Dissociation, or Polymerization: Example — Methylene blue dimerizes at higher concentrations; monomer and dimer possess distinct λmax and ε.",
      "Solvolysis / Complexation: Interactions with solvent forming coordinate or solvated species.",
      "pH-Dependent Equilibria: Unbuffered solutions containing acid-base indicators show variable absorption depending on the ratio of ionized to unionized forms."
    ]},
    { type: "paragraph", content: "Example: Potassium dichromate equilibrium:" },
    { type: "formula", latex: "\\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O} \\rightleftharpoons 2\\text{HCrO}_4^{-} \\rightleftharpoons 2\\text{CrO}_4^{2-} + 2\\text{H}^+", description: "" },
    { type: "subheading", content: "3. Instrumental Deviations" },
    { type: "bullet-list", items: [
      "Polychromatic Radiation (Stray Light / Non-monochromaticity): The law strictly holds only for truly monochromatic light. If incident light contains wavelengths λ₁ and λ₂ with molar absorptivities ε₁ ≠ ε₂, the measured absorbance curve flattens (negative deviation).",
      "Stray Light (Is): Radiation passing through the system hitting the detector without traversing the sample. Causes severe negative deviations at high absorbance values (A > 2.0).",
      "Detector Non-linearity & Noise: Sluggish detector response at high radiant flux or low light intensity.",
      "Cell Mismatch and Imperfections: Non-parallel windows, smudged surfaces, dust particles, and optical path length differences between sample and reference cuvettes."
    ]},
    { type: "formula", latex: "A_{apparent} = \\log_{10}\\left(\\frac{I_0 + I_s}{I_t + I_s}\\right)", description: "Effect of stray light (Is) on apparent absorbance" }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 8. INSTRUMENTATION
// ─────────────────────────────────────────────────────────────────────────────
sections["instrumentation"] = {
  id: "instrumentation",
  title: "8. Instrumentation",
  order: 8,
  blocks: [
    { type: "subheading", content: "General Exam Block Diagram" },
    { type: "process-flow", id: "instrumentation-block" },
    { type: "subheading", content: "1. Radiation Sources" },
    { type: "paragraph", content: "Must emit a stable, continuous, high-intensity spectrum across the desired analytical wavelength range." },
    { type: "data-table", headers: ["Source Type", "Usable Wavelength Range", "Mechanism / Principle", "Notes / Practical Handling"], rows: [
      ["Deuterium Arc Lamp (D₂)", "190–380 nm (UV)", "Electrical discharge through low-pressure deuterium gas causes molecular dissociation, yielding continuous UV emission.", "Gold standard for UV. Quartz envelope required. Hydrogen (H₂) lamps provide lower intensity."],
      ["Tungsten Filament Lamp", "350–2500 nm (Vis & NIR)", "Thermal blackbody emission from heated incandescent tungsten wire (2870 K).", "Standard for visible region; weak emission below 350 nm."],
      ["Tungsten-Halogen (Quartz-Iodine)", "320–2500 nm (Vis & NIR)", "Iodine vapor reacts with evaporated tungsten to redeposit it onto the filament (halogen cycle), allowing hotter operation.", "Longer operational lifetime, higher intensity, quartz envelope."],
      ["Xenon Arc Lamp", "190–1000 nm (UV + Vis)", "Electrical discharge through high-pressure xenon gas.", "Emits high-intensity continuous radiation covering both UV and visible; heats up rapidly."]
    ]},
    { type: "subheading", content: "2. Monochromators (Wavelength Selectors)" },
    { type: "paragraph", content: "Isolates a narrow band of wavelengths (spectral bandpass) from the polychromatic source spectrum." },
    { type: "paragraph", content: "Components of a Monochromator:" },
    { type: "bullet-list", items: [
      "Entrance Slit: Produces a narrow, parallel beam of polychromatic light.",
      "Collimating Mirror/Lens: Renders converging rays parallel.",
      "Dispersing Element: Separates light into individual constituent wavelengths.",
      "Focusing Element: Focuses dispersed wavelengths onto the focal plane.",
      "Exit Slit: Isolates the chosen nominal analytical wavelength band."
    ]},
    { type: "paragraph", content: "Dispersing Elements:" },
    { type: "bullet-list", items: [
      "Prisms (Refraction): Differential Snell's law refraction — shorter wavelengths refract more strongly. Materials: Quartz/Fused Silica (UV: 190–400 nm); Glass (Visible: 350–800 nm). Drawback: Non-linear dispersion.",
      "Diffraction Gratings: Constructive interference from closely spaced parallel reflective grooves (600–2400 grooves/mm). Advantages: Completely linear dispersion, superior resolving power, operates uniformly across both UV and visible regions. Predominantly used in modern instruments."
    ]},
    { type: "formula", latex: "n\\lambda = d(\\sin\\theta \\pm \\sin\\phi)", description: "Grating equation: n = diffraction order, λ = wavelength, d = groove spacing, θ/ϕ = angles" },
    { type: "subheading", content: "3. Sample Cells (Cuvettes)" },
    { type: "paragraph", content: "Contains the analytical solution. Path length is standardized to 1.0 cm (standard square cell)." },
    { type: "data-table", headers: ["Cuvette Material", "Wavelength Cut-off", "Analytical Applicability"], rows: [
      ["Fused Quartz / Synthetic Silica", "Transparent down to 190 nm", "Mandatory for UV region (190–400 nm); can also be used in Visible."],
      ["Silicate Glass (Corex)", "Absorbs radiation below 350 nm", "Strictly limited to Visible region (350–800 nm)."],
      ["Polystyrene / PMMA (Plastic)", "Cut-off at ~300–340 nm", "Disposable cells for routine visible assays. Incompatible with organic solvents."]
    ]},
    { type: "paragraph", content: "Handling Rule: Never touch the optical faces of the cuvette; hold by frosted sides only." },
    { type: "subheading", content: "4. Detectors (Photometric Transducers)" },
    { type: "paragraph", content: "Converts absorbed radiant photon energy into an electrical signal (current/voltage) proportional to radiant power." },
    { type: "data-table", headers: ["Detector Type", "Principle of Operation", "Features & Performance"], rows: [
      ["Photovoltaic (Barrier Layer) Cell", "Photon strikes a semiconductor layer (Se on iron), exciting electrons into an outer silver film, generating an EMF.", "Rugged, inexpensive, requires no external power. Suffers from fatigue, low sensitivity; used in basic colorimeters."],
      ["Phototube (Photoemissive Cell)", "Light strikes a photo-emissive cesium-coated cathode inside an evacuated tube, releasing electrons drawn toward an anode.", "Good stability; requires external high-voltage supply."],
      ["Photomultiplier Tube (PMT)", "Primary photoelectrons emitted from photocathode strike a cascade of secondary dynodes (9–16 dynodes). Each dynode emits multiple secondary electrons.", "Massive internal amplification (10⁶–10⁷ electrons per incident photon). Extremely sensitive; standard in research spectrophotometers."],
      ["Photodiode Array (PDA / DAD)", "Array of hundreds of discrete silicon photodiodes on a single silicon chip placed at the focal plane of a polychromatic spectrograph.", "Simultaneous multi-wavelength detection (190–800 nm) in milliseconds. Essential for HPLC UV-DAD detection and kinetic profiling."]
    ]},
    { type: "subheading", content: "Single-Beam vs. Double-Beam Spectrophotometers" },
    { type: "data-table", headers: ["Parameter", "Single-Beam Spectrophotometer", "Double-Beam Spectrophotometer"], rows: [
      ["Optical Layout", "Single optical path through one cuvette.", "Light split by rotating chopper into sample and reference beams."],
      ["Blank Measurement", "Must insert reference blank, zero instrument, remove blank, then insert sample manually.", "Blank and sample analyzed simultaneously in parallel."],
      ["Source Fluctuation", "Vulnerable to lamp drift and line voltage fluctuations over time.", "Self-compensating: real-time ratioing (Isample/Ireference) cancels drift."],
      ["Wavelength Scanning", "Impractical for full-spectrum scanning because blank baseline shifts continuously.", "Ideal for automated recording of absorption spectra (λ-scans)."],
      ["Cost & Complexity", "Simple, compact, low cost.", "Complex optics, higher cost."]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 9. CHOICE OF SOLVENTS
// ─────────────────────────────────────────────────────────────────────────────
sections["choice-of-solvents"] = {
  id: "choice-of-solvents",
  title: "9. Choice of Solvents",
  order: 9,
  blocks: [
    { type: "subheading", content: "Ideal Solvent Criteria" },
    { type: "bullet-list", items: [
      "Must not absorb radiation at the analytical wavelength (λmax) of the analyte.",
      "Must dissolve the required concentration of the analyte without chemical reaction.",
      "Must yield a stable, clear, non-fluorescing, and non-scattering solution.",
      "Must maintain consistent pH (buffered systems preferred where ionization occurs).",
      "Must be volatile-stable and safe (low toxicity, low flammability)."
    ]},
    { type: "subheading", content: "Solvent UV Cut-Off Concept" },
    { type: "definition", term: "Solvent Cut-Off Wavelength", definition: "The wavelength below which the solvent itself exhibits significant absorbance (A ≥ 1.0 in a 1.0 cm path length cell against air/water). Measurements must always be performed above the cut-off value." },
    { type: "subheading", content: "Important Solvents and UV Cut-Off Values" },
    { type: "data-table", headers: ["Solvent", "UV Cut-off (nm)", "Polarity Character", "Analytical Suitability"], rows: [
      ["Acetonitrile", "190 nm", "Polar aprotic", "Excellent for far UV and reverse-phase HPLC."],
      ["Water (Milli-Q)", "191 nm", "Highly polar protic", "Ideal transparent solvent for water-soluble drugs."],
      ["Cyclohexane", "205 nm", "Non-polar", "Preserves fine vibrational structure of aromatics."],
      ["n-Hexane", "201 nm", "Non-polar", "Excellent inert solvent for lipophilic molecules."],
      ["Methanol", "205 nm", "Polar protic", "Widely used general pharmaceutical solvent."],
      ["Ethanol (95%)", "205 nm", "Polar protic", "Clean transmission above 210 nm."],
      ["Dichloromethane", "233 nm", "Moderately polar", "Use strictly above 245 nm."],
      ["Chloroform", "245 nm", "Moderately polar", "Stabilized with ethanol; avoid below 250 nm."],
      ["Benzene", "280 nm", "Aromatic non-polar", "Absorbs strongly due to π→π*; poor UV solvent."],
      ["Acetone", "330 nm", "Polar carbonyl", "Strong n→π* transition; unusable below 340 nm."]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 10. SOLVENT EFFECTS
// ─────────────────────────────────────────────────────────────────────────────
sections["solvent-effects"] = {
  id: "solvent-effects",
  title: "10. Solvent Effects",
  order: 10,
  blocks: [
    { type: "paragraph", content: "Changing solvent polarity alters the stabilization of ground electronic states relative to excited electronic states, producing reproducible shifts in λmax and band shape." },
    { type: "subheading", content: "1. Effect on π → π* Transitions" },
    { type: "paragraph", content: "Observation: Increasing solvent polarity produces a Bathochromic Shift (Red Shift)." },
    { type: "paragraph", content: "Mechanism: The excited state (π*) is more polar than the ground state (π). Polar solvent dipoles interact strongly with the excited state via dipole-dipole interactions, stabilizing it more than the ground state." },
    { type: "paragraph", content: "Consequence: The energy gap decreases (ΔE₂ < ΔE₁). From ΔE = hc/λ, a lower ΔE requires longer wavelength radiation (λmax shifts to red)." },
    { type: "subheading", content: "2. Effect on n → π* Transitions" },
    { type: "paragraph", content: "Observation: Increasing solvent polarity produces a Hypsochromic Shift (Blue Shift)." },
    { type: "paragraph", content: "Mechanism: Non-bonding (n) electrons on heteroatoms form intermolecular hydrogen bonds or dipole-dipole complexes with polar/protic solvents in the ground state. The excited state (π*) cannot support these hydrogen bonds as effectively." },
    { type: "paragraph", content: "Consequence: The ground state (n) is stabilized substantially more than the excited state (π*). The energy gap widens (ΔE₂ > ΔE₁), shifting λmax to shorter wavelengths." },
    { type: "paragraph", content: "Example: Acetone absorbs at 279 nm in n-hexane, but shifts to 264 nm in water." },
    { type: "subheading", content: "3. Loss of Fine Structure" },
    { type: "paragraph", content: "In non-polar solvents (e.g., n-hexane, cyclohexane), discrete vibrational sub-peaks of aromatic systems (fine structure) are preserved. In polar solvents, strong solvent-solute electrostatic collisions broaden the vibrational levels, blending them into a single smooth envelope." },
    { type: "data-table", headers: ["Transition Type", "Solvent Shift with Increasing Polarity", "Direction of ΔE", "Direction of λmax"], rows: [
      ["π → π*", "Bathochromic (Red Shift)", "Decreases (↓)", "Increases (↑)"],
      ["n → π*", "Hypsochromic (Blue Shift)", "Increases (↑)", "Decreases (↓)"],
      ["n → σ*", "Hypsochromic (Blue Shift)", "Increases (↑)", "Decreases (↓)"]
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 11. PHARMACEUTICAL APPLICATIONS
// ─────────────────────────────────────────────────────────────────────────────
sections["applications"] = {
  id: "applications",
  title: "11. Pharmaceutical Applications",
  order: 11,
  blocks: [
    { type: "subheading", content: "1. Qualitative Identification" },
    { type: "bullet-list", items: [
      "Comparison of the λmax, λmin, and absorbance ratios (Aλ₁/Aλ₂) of a test sample against reference pharmacopoeial standards.",
      "Confirmation of conjugated chromophores and aromatic ring systems."
    ]},
    { type: "subheading", content: "2. Quantitative Assay of Bulk Drugs and Formulations" },
    { type: "paragraph", content: "Direct determination of active drug content via the standard curve method or single-point standard comparison:" },
    { type: "formula", latex: "c_{sample} = \\left(\\frac{A_{sample}}{A_{standard}}\\right) \\times c_{standard}", description: "" },
    { type: "paragraph", content: "Pharmacopoeial Examples: Assay of Paracetamol (249 nm in 0.1 M NaOH), Ibuprofen (264 nm and 272 nm), Ciprofloxacin HCl (277 nm)." },
    { type: "subheading", content: "3. Dissolution Testing of Solid Dosage Forms" },
    { type: "paragraph", content: "Continuous automated sampling and quantification of drug release from tablets/capsules over time at specified intervals using multi-channel UV flow cells." },
    { type: "subheading", content: "4. Determination of Dissociation Constant (pKa)" },
    { type: "paragraph", content: "Measurement of absorbance changes as a function of precise pH for ionizable drugs (e.g., sulfonamides, barbiturates). Calculated using the spectrophotometric Henderson-Hasselbalch equation:" },
    { type: "formula", latex: "pK_a = pH + \\log_{10}\\left(\\frac{A_I - A}{A - A_U}\\right)", description: "Where AI is absorbance of fully ionized species, AU is unionized, and A is intermediate." },
    { type: "subheading", content: "5. Impurity Profiling and Limit Tests" },
    { type: "paragraph", content: "Detecting non-absorbing or differently absorbing impurities in drugs. Example: Detecting free salicylic acid impurity in Aspirin tablets (aspirin absorbs at 278 nm; free salicylic acid absorbs at 308 nm)." },
    { type: "subheading", content: "6. Chemical Reaction Kinetics" },
    { type: "paragraph", content: "Monitoring reaction velocity by recording the rise or fall of absorbance at a characteristic λmax over time to calculate degradation rate constants (k), shelf-life (t₉₀), and half-life (t½) during accelerated stability studies." },
    { type: "subheading", content: "7. Structural Elucidation via Woodward-Fieser Rules" },
    { type: "paragraph", content: "Empirical calculation of absorption maximum (λmax) for conjugated dienes, polyenes, and enone systems to confirm isomeric configurations." }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 12. DIFFERENCE SPECTROSCOPY
// ─────────────────────────────────────────────────────────────────────────────
sections["difference-spectroscopy"] = {
  id: "difference-spectroscopy",
  title: "12. Difference Spectroscopy",
  order: 12,
  blocks: [
    { type: "subheading", content: "Definition and Concept" },
    { type: "paragraph", content: "Difference Spectroscopy is an analytical technique where the absorption spectrum of an analyte in one chemical or physical state is recorded with an identical concentration of the same analyte in a modified chemical or physical state placed in the reference optical path." },
    { type: "paragraph", content: "Instead of measuring the sample against a blank solvent, the spectrophotometer measures:" },
    { type: "formula", latex: "\\Delta A = A_{\\text{Sample State 1}} - A_{\\text{Reference State 2}}", description: "" },
    { type: "subheading", content: "Principle of Operation" },
    { type: "paragraph", content: "Many drugs contain ionizable chromophores whose absorption profiles change significantly with pH or oxidation state, while formulation excipients remain unaffected." },
    { type: "bullet-list", items: [
      "Cell 1 (Sample Cell): Drug in State A (e.g., alkaline buffer, pH 13).",
      "Cell 2 (Reference Cell): Drug in State B (e.g., acidic buffer, pH 1).",
      "The spectrophotometer subtracts the baseline: common background absorbance from interfering excipients cancels out (ΔAexcipients = 0), leaving an amplified, highly selective difference peak (ΔA)."
    ]},
    { type: "subheading", content: "Step-by-Step Procedure" },
    { type: "numbered-list", items: [
      "Prepare two equal aliquots containing identical quantities of the formulated drug.",
      "Adjust aliquot 1 to conditions promoting ionization (e.g., 0.1 M NaOH).",
      "Adjust aliquot 2 to conditions promoting the unionized form (e.g., 0.1 M HCl).",
      "Fill the sample cuvette with Aliquot 1 and the reference cuvette with Aliquot 2.",
      "Scan across the UV range to generate the difference spectrum (ΔA vs. λ).",
      "Measure the difference between the positive peak maximum and negative trough minimum (ΔAtotal = Apeak − Atrough)."
    ]},
    { type: "subheading", content: "Pharmaceutical Applications" },
    { type: "bullet-list", items: [
      "Assay of Phenobarbital in Tablets: Phenobarbital undergoes strong tautomerization at pH 10 and pH 13. Excipients absorb equally at both pH levels and cancel out completely.",
      "Analysis of Phenolic Drugs: Direct assay of morphine or acetaminophen in multi-component syrups without preliminary extraction.",
      "Protein Conformation: Detection of tyrosine/tryptophan residue exposure upon protein denaturation."
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 13. DERIVATIVE SPECTROSCOPY
// ─────────────────────────────────────────────────────────────────────────────
sections["derivative-spectroscopy"] = {
  id: "derivative-spectroscopy",
  title: "13. Derivative Spectroscopy",
  order: 13,
  blocks: [
    { type: "subheading", content: "Definition and Core Principle" },
    { type: "paragraph", content: "Derivative Spectroscopy is an analytical approach wherein the original absorption spectrum (zero-order, A = f(λ)) is mathematically transformed into its first (dA/dλ), second (d²A/dλ²), third (d³A/dλ³), or higher-order derivatives with respect to wavelength." },
    { type: "paragraph", content: "Derivative processing separates overlapping spectral bands, resolves complex mixtures without prior separation, and eliminates broadband background interferences caused by light scattering or colloidal turbidity." },
    { type: "subheading", content: "Spectral Characteristics by Derivative Order" },
    { type: "data-table", headers: ["Derivative Order", "Mathematical Expression", "Key Spectral Feature at λmax", "Signal Property & Utility"], rows: [
      ["Zero-Order (D₀)", "A = ε·b·c", "Absorbance Maximum (Amax).", "Standard absorption curve; subject to broad interference and turbidity."],
      ["First Derivative (D₁)", "dA/dλ", "Zero-crossing point (dA/dλ = 0). Peak converted to biphasic wave.", "Inflection points of D₀ appear as maxima/minima. Useful for locating precise shoulder positions."],
      ["Second Derivative (D₂)", "d²A/dλ²", "Sharp negative peak at the original λmax.", "Inverts the peak. Significantly narrows bandwidth, separating closely overlapping adjacent peaks."],
      ["Third Derivative (D₃)", "d³A/dλ³", "Zero-crossing point.", "Further resolves complex multiplet envelopes."],
      ["Fourth Derivative (D₄)", "d⁴A/dλ⁴", "Sharp positive peak at λmax.", "Highest resolving power; requires extremely low instrumental noise."]
    ]},
    { type: "subheading", content: "Mathematical Elimination of Background Interference" },
    { type: "bullet-list", items: [
      "Light scattering and broad matrix interference often follow an empirical power law: Abackground = k·λⁿ or appear linear (Abg = aλ + b).",
      "Differentiating once (D₁): constant background (b) drops to zero (d/dλ[b] = 0).",
      "Differentiating twice (D₂): linear sloping background (aλ + b) drops to zero (d²/dλ²[aλ + b] = 0). Thus, matrix interference is cancelled mathematically."
    ]},
    { type: "subheading", content: "Quantitative Techniques" },
    { type: "bullet-list", items: [
      "Peak-to-Baseline Technique: Measure vertical distance from derivative zero line to derivative extremum.",
      "Peak-to-Peak Technique: Measure vertical distance between adjacent positive and negative extrema.",
      "Zero-Crossing Method: Measure the derivative amplitude of Analyte 1 at the precise wavelength where interfering Analyte 2 crosses the zero line. Allows quantification of binary mixtures without separation."
    ]},
    { type: "subheading", content: "Applications in Pharmaceutical Analysis" },
    { type: "bullet-list", items: [
      "Simultaneous multicomponent assay (e.g., Paracetamol and Ibuprofen in combined tablets).",
      "Assay of active drugs in turbid solutions, suspensions, and liposomal carriers without filtering.",
      "Assay of ophthalmic formulations containing benzalkonium chloride preservatives."
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 14. IMPORTANT FORMULAS & CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
sections["formulas"] = {
  id: "formulas",
  title: "14. Important Formulas & Constants",
  order: 14,
  blocks: [
    { type: "subheading", content: "1. Fundamental Energy Equation" },
    { type: "formula", latex: "\\Delta E = h\\nu = \\frac{hc}{\\lambda} = hc\\bar{\\nu}", description: "ΔE = Energy difference (J), h = 6.626×10⁻³⁴ J·s, c = 3.0×10⁸ m·s⁻¹, λ = Wavelength (m), ν̄ = Wavenumber (cm⁻¹) = 1/λ" },
    { type: "subheading", content: "2. Beer-Lambert Law" },
    { type: "formula", latex: "A = \\log_{10}\\left(\\frac{I_0}{I_t}\\right) = \\varepsilon \\cdot b \\cdot c", description: "A = Absorbance (dimensionless), I₀ = Incident light intensity (W·m⁻²), It = Transmitted light intensity (W·m⁻²), ε = Molar absorptivity (L·mol⁻¹·cm⁻¹), b = Path length (cm), c = Molar concentration (mol·L⁻¹)" },
    { type: "subheading", content: "3. Percent Transmittance to Absorbance" },
    { type: "formula", latex: "A = -\\log_{10}(T) = 2 - \\log_{10}(\\%T)", description: "%T = Percent Transmittance (0–100%)" },
    { type: "subheading", content: "4. Specific Absorbance Conversion" },
    { type: "formula", latex: "A = A^{1\\%}_{1\\text{cm}} \\cdot b \\cdot c_{\\%}", description: "A¹%₁cm = Absorbance of a 1% w/v solution (1 g/100 mL) in a 1 cm cell. c% = Concentration in g/100 mL." },
    { type: "formula", latex: "\\varepsilon = \\frac{A^{1\\%}_{1\\text{cm}} \\times \\text{Molecular Weight}}{10}", description: "" },
    { type: "subheading", content: "Important Numerical Values & Constants" },
    { type: "bullet-list", items: [
      "Vacuum UV Region: 10–200 nm",
      "Analytical UV Region: 200–400 nm",
      "Visible Region: 400–800 nm",
      "Standard Analytical Cuvette Path Length: 1.0 cm (10 mm)",
      "Deuterium (D₂) Lamp Range: 190–380 nm",
      "Tungsten Lamp Range: 350–2500 nm",
      "High-Yield Solvent Cut-offs: Acetonitrile (190 nm), Water (191 nm), Methanol (205 nm), n-Hexane (201 nm), Chloroform (245 nm)",
      "Allowed transitions (π→π*): ε > 10,000 L·mol⁻¹·cm⁻¹",
      "Forbidden transitions (n→π*): ε < 100 L·mol⁻¹·cm⁻¹"
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 15. READY-TO-WRITE EXAM ANSWERS
// ─────────────────────────────────────────────────────────────────────────────
sections["exam-answers"] = {
  id: "exam-answers",
  title: "15. Ready-to-Write Exam Answers",
  order: 15,
  blocks: [
    { type: "subheading", content: "QUESTION 1: Explain the Beer-Lambert Law, its mathematical derivation, and causes of deviation. [10 Marks]" },
    { type: "paragraph", content: "1. Statement: The Beer-Lambert Law states that when a beam of monochromatic radiation passes through a clear, homogeneous absorbing solution, the decrease in the radiant power of light with the path length and concentration of the solution is directly proportional to the incident radiant power." },
    { type: "paragraph", content: "2. Derivation: Combining Lambert's Law and Beer's Law:" },
    { type: "formula", latex: "-\\frac{dI}{I} = k \\cdot c \\cdot db", description: "" },
    { type: "paragraph", content: "Integrating between limits: when b = 0, I = I₀; when path length is b, transmitted intensity is It:" },
    { type: "formula", latex: "\\int_{I_0}^{I_t} -\\frac{dI}{I} = k \\cdot c \\int_0^b db", description: "" },
    { type: "formula", latex: "-\\ln\\left(\\frac{I_t}{I_0}\\right) = k \\cdot c \\cdot b", description: "" },
    { type: "paragraph", content: "Converting natural logarithm (ln) to common logarithm (log₁₀):" },
    { type: "formula", latex: "\\log_{10}\\left(\\frac{I_0}{I_t}\\right) = \\frac{k}{2.303} \\cdot c \\cdot b", description: "" },
    { type: "paragraph", content: "Substituting A = log₁₀(I₀/It) and ε = k/2.303:" },
    { type: "formula", latex: "A = \\varepsilon \\cdot b \\cdot c", description: "A = Absorbance (unitless), ε = Molar absorptivity (L·mol⁻¹·cm⁻¹), b = Path length (cm), c = Concentration (mol·L⁻¹)" },
    { type: "paragraph", content: "3. Deviations:" },
    { type: "bullet-list", items: [
      "Real / Fundamental: High concentrations (>0.01 M) cause inter-molecular interactions altering ε; refractive index changes at high solute loads.",
      "Chemical: Association, dissociation, ionization of analyte. Example: K₂Cr₂O₇ shifting between Cr₂O₇²⁻ and CrO₄²⁻ with pH. Solvent forming solvated complexes.",
      "Instrumental: Non-monochromatic radiation flattens curve (negative deviation). Stray light leads to negative deviations at high absorbance. Mismatched cuvettes cause path length differences."
    ]},
    { type: "subheading", content: "QUESTION 2: Explain the electronic transitions involved in UV-Visible Spectroscopy. [5 Marks]" },
    { type: "paragraph", content: "1. Principle: Absorption of UV-Vis radiation causes excitation of electrons from bonding/non-bonding orbitals to anti-bonding orbitals. The energy absorbed must match the gap ΔE = hν." },
    { type: "paragraph", content: "2. Types of Transitions:" },
    { type: "bullet-list", items: [
      "σ→σ* Transition: Promotion of σ bonding electron to σ* anti-bonding orbital. Very high energy; absorbs in Vacuum UV (<200 nm). Example: Methane (C–H bond) at 125 nm.",
      "n→σ* Transition: Promotion of unshared lone pair to σ* orbital. Absorbs 160–260 nm. Example: Methanol at 183 nm.",
      "π→π* Transition: π bonding to π* anti-bonding orbital. Readily accessible UV-Vis region (200–700 nm). High molar absorptivity (ε > 10,000). Example: 1,3-Butadiene at 217 nm.",
      "n→π* Transition: Non-bonding electron to π* orbital. Lowest energy; absorbs 270–350 nm. Symmetry forbidden, low intensity (ε < 100). Example: Acetone (279 nm, ε ≈ 15)."
    ]},
    { type: "paragraph", content: "3. Energy Sequence:" },
    { type: "formula", latex: "\\sigma \\to \\sigma^* > n \\to \\sigma^* > \\pi \\to \\pi^* > n \\to \\pi^*", description: "" },
    { type: "subheading", content: "QUESTION 3: Write a complete note on Derivative Spectroscopy. [5 Marks]" },
    { type: "paragraph", content: "1. Definition: Derivative Spectroscopy involves calculating and displaying the first, second, or higher-order derivatives of absorbance with respect to wavelength (dA/dλ, d²A/dλ², etc.) as a function of wavelength." },
    { type: "paragraph", content: "2. Principle and Mathematical Characteristic:" },
    { type: "bullet-list", items: [
      "First Derivative (D₁ = dA/dλ): Converts peak maximum (λmax) into a zero-crossing point (dA/dλ = 0). Peak amplitude is proportional to analyte concentration.",
      "Second Derivative (D₂ = d²A/dλ²): Inverts the original peak into a sharp negative band. Bandwidth narrows by a factor of ≈1.7, separating closely overlapping adjacent peaks."
    ]},
    { type: "paragraph", content: "3. Advantages:" },
    { type: "bullet-list", items: [
      "Resolves Overlapping Spectra: Resolves multi-component mixtures with overlapping absorption profiles without physical extraction or chromatographic separation.",
      "Suppression of Broad Background Interference: Scattering from matrix turbidity or formulation excipients (Abackground = aλ + b) drops to zero in second derivative spectra."
    ]},
    { type: "paragraph", content: "4. Pharmaceutical Applications:" },
    { type: "bullet-list", items: [
      "Assay of Paracetamol and Ibuprofen combinations in solid oral dosage forms.",
      "Quantification of drugs in colloidal suspensions, liposomes, and ophthalmic preparations without filtration."
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 16. IMPORTANT EXAM QUESTIONS
// ─────────────────────────────────────────────────────────────────────────────
sections["exam-questions"] = {
  id: "exam-questions",
  title: "16. Important Exam Questions",
  order: 16,
  blocks: [
    { type: "subheading", content: "2 Marks (Short Answers)" },
    { type: "numbered-list", items: [
      "Define a chromophore. Give two examples.",
      "What is an auxochrome? How does it induce a bathochromic shift?",
      "State Beer's Law and express it mathematically.",
      "Convert 20% Transmittance into Absorbance.",
      "Why are quartz cuvettes mandatory for UV measurements below 350 nm?",
      "Define solvent UV cut-off. What is the cut-off for water and chloroform?",
      "What is a hypsochromic shift? Give an example involving aniline."
    ]},
    { type: "subheading", content: "5 Marks (Medium Answers)" },
    { type: "numbered-list", items: [
      "Describe the four possible electronic transitions in organic molecules with suitable examples and relative energy requirements.",
      "Explain the solvent effect on π→π* and n→π* transitions.",
      "Classify and explain the causes of deviation from the Beer-Lambert Law.",
      "Compare Single-Beam and Double-Beam spectrophotometers using schematic block diagrams.",
      "Explain the principle and pharmaceutical applications of Difference Spectroscopy.",
      "Write a note on derivative spectroscopy and explain how it resolves overlapping spectral bands."
    ]},
    { type: "subheading", content: "10 Marks (Long Essays)" },
    { type: "numbered-list", items: [
      "State and derive the Beer-Lambert Law. Discuss its chemical, instrumental, and real deviations in detail.",
      "Describe the construction, optical components, radiation sources, dispersing elements, and detectors used in a modern double-beam UV-Visible spectrophotometer.",
      "Discuss the theoretical basis, methodology, advantages, and pharmaceutical applications of Derivative Spectroscopy and Difference Spectroscopy."
    ]}
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 17. LAST-MINUTE REVISION
// ─────────────────────────────────────────────────────────────────────────────
sections["revision"] = {
  id: "revision",
  title: "17. Last-Minute Revision",
  order: 17,
  blocks: [
    { type: "bullet-list", items: [
      "UV Range: Near UV: 200–400 nm; Vacuum UV: 10–200 nm.",
      "Visible Range: 400–800 nm.",
      "Core Mechanism: Electronic excitation coupled with vibrational and rotational transitions.",
      "Energy Order: σ→σ* > n→σ* > π→π* > n→π*.",
      "π→π* Transition: Symmetry-allowed, high intensity (ε > 10,000).",
      "n→π* Transition: Symmetry-forbidden, low intensity (ε < 100).",
      "Chromophore: Covalently unsaturated group that absorbs light (e.g., C=C, C=O, NO₂).",
      "Auxochrome: Saturated group with lone pairs that increases λmax and ε when attached to a chromophore (e.g., −OH, −NH₂).",
      "Bathochromic Shift (Red Shift): Shift of λmax to longer wavelength.",
      "Hypsochromic Shift (Blue Shift): Shift of λmax to shorter wavelength.",
      "Hyperchromic Effect: Increase in absorption intensity (ε).",
      "Hypochromic Effect: Decrease in absorption intensity (ε).",
      "Phenol in Alkali: Bathochromic shift due to phenolate ion formation (270→287 nm).",
      "Aniline in Acid: Hypsochromic shift due to anilinium ion formation (280→254 nm).",
      "Beer-Lambert Equation: A = log₁₀(I₀/It) = ε·b·c.",
      "Transmittance Equation: A = 2 − log₁₀(%T).",
      "Specific Absorbance Formula: ε = (A¹%₁cm × MW) / 10.",
      "UV Source: Deuterium Arc Lamp (D₂, 190–380 nm).",
      "Visible Source: Tungsten Filament Lamp (350–2500 nm).",
      "Cuvette for UV: Quartz/Fused Silica (glass absorbs below 350 nm).",
      "High Sensitivity Detector: Photomultiplier Tube (PMT, internal gain 10⁶–10⁷).",
      "Simultaneous Multi-wavelength Detector: Photodiode Array (PDA/DAD).",
      "Solvent Cut-offs: Acetonitrile (190 nm), Water (191 nm), Methanol (205 nm).",
      "Polarity effect on π→π*: Red shift (excited state stabilized).",
      "Polarity effect on n→π*: Blue shift (ground state stabilized by H-bonding).",
      "Difference Spectroscopy (ΔA): Eliminates excipient interference using two different chemical states.",
      "Derivative Spectroscopy (D₁, D₂): Mathematical differentiation of spectra; resolves overlapping peaks and eliminates background scattering.",
      "Second Derivative Characteristic: Sharp negative peak at original λmax with narrowed bandwidth."
    ]}
  ]
};

// ═══════════════════════════════════════════════════════════════════════════════
// WRITE ALL SECTIONS
// ═══════════════════════════════════════════════════════════════════════════════
Object.entries(sections).forEach(([key, data]) => {
  fs.writeFileSync(path.join(sectionsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

// ═══════════════════════════════════════════════════════════════════════════════
// DIAGRAM DATA
// ═══════════════════════════════════════════════════════════════════════════════
const diagrams = {
  "basic-principle-flow": {
    id: "basic-principle-flow",
    type: "process-flow",
    nodes: ["Light Source", "Monochromator", "Sample", "Detector", "Amplifier", "Readout"]
  },
  "em-spectrum": {
    id: "em-spectrum",
    type: "process-flow",
    nodes: ["Radio Waves", "Microwaves", "Infrared (IR)", "Visible (400–800 nm)", "Ultraviolet (200–400 nm)", "X-Rays", "Gamma Rays"]
  },
  "energy-level-diagram": {
    id: "energy-level-diagram",
    type: "hierarchy",
    title: "Molecular Orbital Energy Level Diagram",
    nodes: [{
      id: "antibonding",
      label: "Anti-bonding Orbitals",
      children: [
        { id: "sigma-star", label: "σ* (highest energy)" },
        { id: "pi-star", label: "π*" }
      ]
    }, {
      id: "nonbonding",
      label: "Non-bonding (n)"
    }, {
      id: "bonding",
      label: "Bonding Orbitals",
      children: [
        { id: "pi", label: "π" },
        { id: "sigma", label: "σ (lowest energy)" }
      ]
    }]
  },
  "instrumentation-block": {
    id: "instrumentation-block",
    type: "process-flow",
    nodes: ["Radiation Source", "Monochromator (Prism/Grating)", "Sample Cell (Cuvette)", "Detector", "Amplifier Circuit", "Readout Display"]
  }
};

Object.entries(diagrams).forEach(([key, data]) => {
  fs.writeFileSync(path.join(diagramsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

// ═══════════════════════════════════════════════════════════════════════════════
// UPDATE unit.json to register this topic
// ═══════════════════════════════════════════════════════════════════════════════
const unitJsonPath = path.join(process.cwd(), 'data/mph101t/units/unit-1/unit.json');
const unitJson = JSON.parse(fs.readFileSync(unitJsonPath, 'utf-8'));

// Check if uv-visible already registered
const existingIdx = unitJson.topics.findIndex(t => t.id === 'uv-visible');
const topicEntry = {
  id: "uv-visible",
  title: "UV-Visible Spectroscopy",
  path: "./topics/uv-visible/topic.json"
};

if (existingIdx >= 0) {
  unitJson.topics[existingIdx] = topicEntry;
} else {
  unitJson.topics.push(topicEntry);
}
fs.writeFileSync(unitJsonPath, JSON.stringify(unitJson, null, 2));

console.log("✅ Successfully injected COMPLETE UV-Visible Spectroscopy data from docx source");
console.log(`   Sections: ${Object.keys(sections).length}`);
console.log(`   Diagrams: ${Object.keys(diagrams).length}`);
console.log(`   Tables: 11 (inline in sections)`);
