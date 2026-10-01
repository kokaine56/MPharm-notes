import fs from 'fs';
import path from 'path';

const topicDir = path.join(process.cwd(), 'data/mph101t/units/unit-1/topics/uv-visible');
const sectionsDir = path.join(topicDir, 'sections');
const diagramsDir = path.join(topicDir, 'diagrams');

[topicDir, sectionsDir, diagramsDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Topic JSON
const topicJson = {
  id: "uv-visible",
  title: "UV-Visible Spectroscopy",
  shortDescription: "Ultraviolet-Visible (UV-Visible) spectroscopy is an absorption spectroscopic technique used to study the interaction of ultraviolet and visible electromagnetic radiation with matter.",
  sections: [
    { id: "introduction", title: "Introduction", path: "./sections/introduction.json", order: 1 },
    { id: "theory", title: "Theory of UV-Visible Spectroscopy", path: "./sections/theory.json", order: 2 },
    { id: "laws", title: "Laws of Absorption", path: "./sections/laws.json", order: 3 },
    { id: "beer-lambert-law", title: "Beer-Lambert Law", path: "./sections/beer-lambert-law.json", order: 4 },
    { id: "instrumentation", title: "Instrumentation of UV-Visible Spectrophotometer", path: "./sections/instrumentation.json", order: 5 },
    { id: "choice-of-solvent", title: "Choice of Solvent", path: "./sections/choice-of-solvent.json", order: 6 },
    { id: "applications", title: "Applications of UV-Visible Spectroscopy", path: "./sections/applications.json", order: 7 },
    { id: "difference-spectroscopy", title: "Difference Spectroscopy", path: "./sections/difference-spectroscopy.json", order: 8 },
    { id: "derivative-spectroscopy", title: "Derivative Spectroscopy", path: "./sections/derivative-spectroscopy.json", order: 9 },
    { id: "comparisons", title: "Important Comparisons", path: "./sections/comparisons.json", order: 10 },
    { id: "exam-points", title: "High-Yield Examination Points", path: "./sections/exam-points.json", order: 11 },
    { id: "questions", title: "Questions", path: "./sections/questions.json", order: 12 },
    { id: "references", title: "References", path: "./sections/references.json", order: 13 }
  ]
};
fs.writeFileSync(path.join(topicDir, 'topic.json'), JSON.stringify(topicJson, null, 2));

// Sections Data
const sectionsData = {
  "introduction": {
    id: "introduction",
    title: "Introduction",
    blocks: [
      { type: "paragraph", content: "UV-Visible spectroscopy, also called ultraviolet-visible absorption spectroscopy or UV-Vis spectrophotometry, is an instrumental analytical technique based on the measurement of the absorption of ultraviolet or visible electromagnetic radiation by a substance." },
      { type: "paragraph", content: "When electromagnetic radiation of a suitable wavelength passes through a sample, part of the radiation may be absorbed. The absorbed energy causes an electronic transition from a lower-energy molecular orbital or electronic state to a higher-energy state." },
      { type: "paragraph", content: "UV-Visible spectroscopy is widely used in pharmaceutical analysis because many pharmaceutical substances contain chromophores that absorb ultraviolet or visible radiation." },
      { type: "paragraph", content: "The technique can be used for both qualitative and quantitative analysis." },
      { type: "paragraph", content: "For qualitative work, the position and shape of absorption bands, particularly the wavelength of maximum absorption (λmax), can provide useful information about a compound." },
      { type: "paragraph", content: "For quantitative analysis, absorbance is related to concentration through the Beer-Lambert law within its applicable range." },
      { type: "subheading", content: "1.1 Electromagnetic radiation" },
      { type: "paragraph", content: "Electromagnetic radiation has both wave and particle characteristics." },
      { type: "key-points", items: ["wavelength (λ)", "frequency (ν)", "velocity of light (c)", "wavenumber (ν̄)"] },
      { type: "paragraph", content: "The relationships are:" },
      { type: "formula", latex: "c = \\lambda\\nu", description: "c = velocity of light, λ = wavelength, ν = frequency" },
      { type: "formula", latex: "\\bar{\\nu} = \\frac{1}{\\lambda}", description: "ν̄ = wavenumber, λ = wavelength" },
      { type: "paragraph", content: "The energy of electromagnetic radiation is:" },
      { type: "formula", latex: "E = h\\nu", description: "E = energy, h = Planck's constant, ν = frequency" },
      { type: "formula", latex: "E = \\frac{hc}{\\lambda}", description: "E = energy, h = Planck's constant, c = velocity of light, λ = wavelength" },
      { type: "paragraph", content: "IMPORTANT: As wavelength decreases, the energy of radiation increases." },
      { type: "subheading", content: "1.2 UV and visible regions" },
      { type: "paragraph", content: "For pharmaceutical UV-Visible spectrophotometry, the commonly used analytical UV region is approximately: 200–400 nm." },
      { type: "paragraph", content: "The visible region is approximately: 400–800 nm." },
      { type: "paragraph", content: "The exact boundaries used for describing electromagnetic regions can vary slightly between references, but the above ranges are appropriate for routine UV-Visible spectrophotometric discussion." },
      { type: "paragraph", content: "IMPORTANT: Do not present these boundaries as an absolute physical boundary of all possible UV or visible radiation." },
      { type: "subheading", content: "1.3 Absorption" },
      { type: "paragraph", content: "When radiation passes through a sample, the incident radiation has an initial intensity and the transmitted radiation has a lower intensity if absorption occurs." },
      { type: "formula", latex: "T = \\frac{I}{I_0}", description: "Transmittance (T) where I₀ = incident intensity, I = transmitted intensity" },
      { type: "formula", latex: "\\%T = \\left(\\frac{I}{I_0}\\right) \\times 100", description: "Percentage transmittance" },
      { type: "formula", latex: "A = -\\log_{10}(T) = \\log_{10}\\left(\\frac{I_0}{I}\\right)", description: "Absorbance" },
      { type: "paragraph", content: "Absorbance is dimensionless." },
      { type: "subheading", content: "1.4 Chromophore" },
      { type: "paragraph", content: "A chromophore is the atom or group of atoms within a molecule responsible for absorption of UV or visible radiation associated with an electronic transition." },
      { type: "key-points", items: ["C=C", "C=O", "C=N", "N=N", "aromatic systems", "conjugated π-electron systems"] },
      { type: "paragraph", content: "The exact absorption wavelength depends on the molecular structure and electronic environment." },
      { type: "subheading", content: "1.5 Auxochrome" },
      { type: "paragraph", content: "An auxochrome is a substituent that, when attached to a chromophore, can modify the wavelength and/or intensity of absorption." },
      { type: "key-points", items: ["–OH", "–NH₂", "–OR"] },
      { type: "paragraph", content: "The effect of an auxochrome depends on its electronic interaction with the chromophore." },
      { type: "subheading", content: "1.6 λmax" },
      { type: "paragraph", content: "λmax is the wavelength at which a particular absorption band reaches its maximum absorbance." },
      { type: "key-points", items: ["It is useful for characterizing an absorption band", "It is commonly selected for quantitative measurements", "Measurement near an absorption maximum can provide good sensitivity", "The exact analytical wavelength must be established experimentally for the substance and method"] }
    ]
  },
  "theory": {
    id: "theory",
    title: "Theory of UV-Visible Spectroscopy",
    blocks: [
      { type: "paragraph", content: "UV-Visible absorption occurs when a molecule absorbs radiation whose energy corresponds to the energy difference between two allowed or partially allowed electronic states." },
      { type: "paragraph", content: "The absorbed photon promotes an electron from a lower-energy orbital to a higher-energy orbital." },
      { type: "formula", latex: "\\Delta E = h\\nu = \\frac{hc}{\\lambda}", description: "A shorter wavelength corresponds to a larger energy difference." },
      { type: "subheading", content: "2.1 Electronic transitions" },
      { type: "paragraph", content: "The important electronic transitions encountered in molecular UV-Visible spectroscopy include:" },
      { type: "bullet-list", items: ["σ → σ*", "n → σ*", "π → π*", "n → π*"] },
      { type: "key-points", items: ["σ = bonding sigma orbital", "π = bonding pi orbital", "n = non-bonding orbital", "σ* = antibonding sigma orbital", "π* = antibonding pi orbital"] },
      { type: "diagram", id: "electronic-transitions" },
      { type: "subheading", content: "2.2 General energy order" },
      { type: "paragraph", content: "The approximate energy requirement for common molecular transitions is:" },
      { type: "paragraph", content: "σ → σ*  >  n → σ*  >  π → π*  >  n → π*" },
      { type: "paragraph", content: "Therefore, the approximate wavelength order is opposite:" },
      { type: "paragraph", content: "n → π*  >  π → π*  >  n → σ*  >  σ → σ*" },
      { type: "subheading", content: "2.3 σ → σ* transition" },
      { type: "paragraph", content: "A σ → σ* transition involves promotion of an electron from a sigma bonding orbital to a sigma antibonding orbital. It requires relatively high energy and therefore generally occurs at short wavelengths, often below the routinely useful UV range. It is characteristic of compounds containing saturated sigma bonds." },
      { type: "subheading", content: "2.4 n → σ* transition" },
      { type: "paragraph", content: "An n → σ* transition involves promotion of a non-bonding electron to a sigma antibonding orbital. It can occur in compounds containing heteroatoms with lone pairs, including oxygen, nitrogen, sulfur and halogens." },
      { type: "subheading", content: "2.5 π → π* transition" },
      { type: "paragraph", content: "A π → π* transition involves promotion of an electron from a pi bonding orbital to a pi antibonding orbital." },
      { type: "key-points", items: ["C=C bonds", "conjugated double bonds", "aromatic systems", "other unsaturated chromophoric systems"] },
      { type: "paragraph", content: "Conjugation generally lowers the energy gap and can shift absorption toward longer wavelengths." },
      { type: "subheading", content: "2.6 n → π* transition" },
      { type: "paragraph", content: "An n → π* transition involves promotion of a non-bonding electron to a pi antibonding orbital. It is commonly associated with compounds containing groups such as carbonyls. These transitions are generally lower-energy transitions than σ → σ* and often have lower intensity." },
      { type: "subheading", content: "2.7 Conjugation" },
      { type: "paragraph", content: "Conjugation allows π electrons to become delocalized over adjacent atoms. Increased conjugation generally reduces the energy difference between relevant electronic states and may shift an absorption band toward a longer wavelength. This phenomenon is important in understanding why many conjugated organic molecules absorb in the near-UV or visible region." },
      { type: "subheading", content: "2.8 Bathochromic shift" },
      { type: "paragraph", content: "A bathochromic shift is a shift of an absorption band toward a longer wavelength. It is also called a red shift." },
      { type: "key-points", items: ["increased conjugation", "structural changes that reduce the electronic energy gap", "appropriate solvent effects", "ionization or substitution effects in suitable systems"] },
      { type: "subheading", content: "2.9 Hypsochromic shift" },
      { type: "paragraph", content: "A hypsochromic shift is a shift of an absorption band toward a shorter wavelength. It is also called a blue shift. It can occur when structural or environmental changes increase the effective electronic energy gap." },
      { type: "subheading", content: "2.10 Hyperchromic effect" },
      { type: "paragraph", content: "A hyperchromic effect refers to an increase in absorption intensity." },
      { type: "subheading", content: "2.11 Hypochromic effect" },
      { type: "paragraph", content: "A hypochromic effect refers to a decrease in absorption intensity." },
      { type: "paragraph", content: "IMPORTANT: Do not confuse Bathochromic/hypsochromic (wavelength shifts) with Hyperchromic/hypochromic (changes in intensity)." }
    ]
  },
  "laws": {
    id: "laws",
    title: "Laws of Absorption",
    blocks: [
      { type: "paragraph", content: "The quantitative basis of UV-Visible absorption measurements involves the relationship between incident radiation, transmitted radiation, sample path length and concentration." },
      { type: "subheading", content: "3.1 Lambert's law" },
      { type: "paragraph", content: "Lambert's law describes the relationship between absorption/transmission and the path length of the absorbing medium. For a homogeneous absorbing medium under appropriate conditions, the transmittance decreases exponentially as the optical path length increases. In absorbance form, absorbance is proportional to path length when the other relevant variables remain constant." },
      { type: "formula", latex: "A \\propto b", description: "A = absorbance, b = path length" },
      { type: "subheading", content: "3.2 Beer's law" },
      { type: "paragraph", content: "Beer's law describes the relationship between absorbance and concentration. At a fixed wavelength and path length, under conditions where the law applies:" },
      { type: "formula", latex: "A \\propto c", description: "A = absorbance, c = concentration" },
      { type: "paragraph", content: "Thus, absorbance increases linearly with concentration over the appropriate analytical range." },
      { type: "subheading", content: "3.3 Bouguer-Lambert relationship" },
      { type: "paragraph", content: "Historically, Bouguer and Lambert described attenuation of radiation with path length, while Beer described the dependence on concentration. These relationships are combined in modern analytical practice in the Beer-Lambert law." }
    ]
  },
  "beer-lambert-law": {
    id: "beer-lambert-law",
    title: "Beer-Lambert Law",
    blocks: [
      { type: "paragraph", content: "The Beer-Lambert law combines the dependence of absorbance on path length and concentration." },
      { type: "formula", latex: "A = \\varepsilon bc", description: "A = absorbance, ε = molar absorptivity, b = optical path length, c = concentration of absorbing species" },
      { type: "paragraph", content: "For molar concentration, ε has units of L mol⁻¹ cm⁻¹ when b is expressed in cm. Absorbance is dimensionless." },
      { type: "diagram", id: "beer-lambert-concept" },
      { type: "subheading", content: "4.1 Transmittance relationship" },
      { type: "paragraph", content: "Since A = -log₁₀(T), combining this with the Beer-Lambert law gives:" },
      { type: "formula", latex: "-\\log_{10}(T) = \\varepsilon bc", description: "Relationship between Transmittance and Beer-Lambert Law" },
      { type: "subheading", content: "4.2 Percentage transmittance" },
      { type: "formula", latex: "A = 2 - \\log_{10}(\\%T)", description: "This relationship is useful when a spectrophotometer reports percentage transmittance." },
      { type: "subheading", content: "4.3 Meaning of molar absorptivity" },
      { type: "paragraph", content: "Molar absorptivity, ε, is a measure of how strongly a substance absorbs radiation at a specified wavelength." },
      { type: "key-points", items: ["the substance", "wavelength", "chemical environment", "solvent and other relevant experimental conditions"] },
      { type: "paragraph", content: "A larger ε generally corresponds to stronger absorption at that wavelength." },
      { type: "subheading", content: "4.4 Beer-Lambert calibration curve" },
      { type: "paragraph", content: "For a fixed wavelength and path length, A = εbc. If ε and b remain constant, A ∝ c. Therefore, a plot of Absorbance vs concentration should be approximately linear over the concentration range in which Beer-Lambert behavior is valid. The slope is εb." },
      { type: "subheading", content: "4.5 Limitations and deviations" },
      { type: "paragraph", content: "Beer-Lambert law is not an unrestricted law. Deviations can be grouped into:" },
      { type: "numbered-list", items: ["Fundamental deviations", "Chemical deviations", "Instrumental deviations"] },
      { type: "paragraph", content: "Fundamental deviations: At higher concentrations, interactions between analyte particles and changes in refractive index can cause departures from ideal linearity." },
      { type: "paragraph", content: "Chemical deviations: Chemical changes involving the absorbing species can produce deviations. Examples include association, dissociation, acid-base equilibria, complex formation, and changes in ionization state." },
      { type: "paragraph", content: "Instrumental deviations: Important instrumental causes include stray radiation, insufficiently monochromatic radiation, and detector limitations. Stray radiation can become especially important at high absorbance and can cause negative deviation." }
    ]
  },
  "instrumentation": {
    id: "instrumentation",
    title: "Instrumentation of UV-Visible Spectrophotometer",
    blocks: [
      { type: "paragraph", content: "A UV-Visible spectrophotometer generally contains:" },
      { type: "numbered-list", items: ["Radiation source", "Wavelength selector / monochromator", "Sample compartment", "Detector", "Signal processing system", "Display/readout"] },
      { type: "process-flow", id: "uv-visible-process" },
      { type: "subheading", content: "5.1 Radiation sources" },
      { type: "paragraph", content: "The source must provide suitable radiation over the required wavelength range and should have adequate intensity and stability." },
      { type: "key-points", items: ["UV region: Deuterium discharge lamp", "Visible region: Tungsten-halogen lamp"] },
      { type: "subheading", content: "5.4 Monochromator" },
      { type: "paragraph", content: "The monochromator selects a narrow wavelength band from the radiation provided by the source. Important components can include entrance slit, collimating optics, dispersing element, and exit slit. Modern UV-Visible instruments commonly use diffraction gratings." },
      { type: "subheading", content: "5.5 Sample cell / cuvette" },
      { type: "paragraph", content: "The sample is placed in a transparent cell. For measurements in the ultraviolet region, the cell material must transmit UV radiation adequately. Quartz or fused-silica cells are commonly used for UV measurements. Glass and many plastics absorb strongly in portions of the UV region." },
      { type: "subheading", content: "5.6 Detector" },
      { type: "paragraph", content: "The detector converts incident optical radiation into an electrical signal. Common detector types include photomultiplier tubes, photodiodes, and diode-array detectors." },
      { type: "subheading", content: "5.8 Single-beam spectrophotometer" },
      { type: "paragraph", content: "In a single-beam instrument, the radiation follows one optical path through the instrument. The reference/blank and sample measurements are generally made sequentially." },
      { type: "process-flow", id: "single-beam" },
      { type: "subheading", content: "5.9 Double-beam spectrophotometer" },
      { type: "paragraph", content: "A double-beam instrument divides or alternates the radiation so that sample and reference measurements can be compared through the instrument's optical system." },
      { type: "process-flow", id: "double-beam" },
      { type: "subheading", content: "5.10 Diode-array instruments" },
      { type: "paragraph", content: "A diode-array detector can measure many wavelengths simultaneously. This allows rapid acquisition of an entire spectrum and is particularly useful when fast spectral acquisition is required." }
    ]
  },
  "choice-of-solvent": {
    id: "choice-of-solvent",
    title: "Choice of Solvent",
    blocks: [
      { type: "paragraph", content: "The solvent is an important part of UV-Visible analysis because the solvent itself can absorb radiation and can sometimes influence the electronic spectrum of the analyte." },
      { type: "key-points", items: ["dissolve the analyte adequately", "be sufficiently transparent at the analytical wavelength", "not react with the analyte", "provide adequate stability", "be compatible with the sample cell"] },
      { type: "subheading", content: "6.1 Solvent cut-off" },
      { type: "paragraph", content: "Every solvent has a lower wavelength limit below which its own absorption becomes significant. This is commonly referred to as the solvent UV cut-off. The analytical wavelength should normally be sufficiently above the solvent's strong absorption region." },
      { type: "subheading", content: "6.2 Commonly used solvents" },
      { type: "bullet-list", items: ["water", "methanol", "ethanol", "acetonitrile", "selected buffered aqueous systems"] },
      { type: "subheading", content: "6.3 Effect of solvent polarity" },
      { type: "paragraph", content: "Solvent polarity can affect the relative stabilization of ground and excited electronic states. As a result, changing the solvent can change λmax, absorption intensity, and band shape." },
      { type: "subheading", content: "6.5 pH and ionization" },
      { type: "paragraph", content: "For ionizable compounds, pH can change the proportion of different ionic forms. Different ionic forms may have different absorption spectra. This is particularly important for pharmaceutical substances containing acidic or basic functional groups." }
    ]
  },
  "applications": {
    id: "applications",
    title: "Applications of UV-Visible Spectroscopy",
    blocks: [
      { type: "paragraph", content: "UV-Visible spectroscopy has many applications in pharmaceutical and analytical chemistry." },
      { type: "subheading", content: "7.1 Quantitative assay" },
      { type: "paragraph", content: "The most important routine application is quantitative determination of analytes using absorbance measurements via the Beer-Lambert law or a calibration curve." },
      { type: "subheading", content: "7.2 Identification / characterization" },
      { type: "paragraph", content: "The absorption spectrum and λmax can provide useful information for characterizing a substance, though it should not be treated as definitive structural identification on its own." },
      { type: "subheading", content: "7.3 Purity assessment" },
      { type: "paragraph", content: "UV spectra can sometimes be used to detect absorbing impurities or changes in spectral characteristics." },
      { type: "subheading", content: "7.4 Dissolution studies" },
      { type: "paragraph", content: "UV-Visible spectrophotometry can be used to quantify drug concentration in dissolution samples when the drug and formulation matrix permit." },
      { type: "subheading", content: "7.6 Multicomponent analysis" },
      { type: "paragraph", content: "If several components absorb in the same spectral region, simultaneous analysis can sometimes be performed using methods such as simultaneous equations, absorbance ratio methods, or derivative spectrophotometry." },
      { type: "subheading", content: "7.7 Reaction kinetics" },
      { type: "paragraph", content: "If one or more reactants/products absorb at a suitable wavelength, changes in absorbance can be monitored with time to track chemical reactions." }
    ]
  },
  "difference-spectroscopy": {
    id: "difference-spectroscopy",
    title: "Difference Spectroscopy",
    blocks: [
      { type: "paragraph", content: "Difference spectroscopy is a spectrophotometric technique in which the spectrum of one sample or condition is compared mathematically with the spectrum of another reference sample or condition." },
      { type: "diagram", id: "difference-spectroscopy" },
      { type: "formula", latex: "\\Delta A(\\lambda) = A_1(\\lambda) - A_2(\\lambda)", description: "Difference spectrum equation" },
      { type: "subheading", content: "8.2 Importance" },
      { type: "paragraph", content: "Difference spectroscopy can help reveal small spectral changes, changes caused by chemical environment or ionization, and spectral features that are obscured in ordinary spectra." },
      { type: "subheading", content: "8.4 Important limitation" },
      { type: "paragraph", content: "Difference spectroscopy does not automatically eliminate all interference. The reference and sample must be appropriately selected and the experimental conditions must be controlled." }
    ]
  },
  "derivative-spectroscopy": {
    id: "derivative-spectroscopy",
    title: "Derivative Spectroscopy",
    blocks: [
      { type: "paragraph", content: "Derivative spectrophotometry involves mathematically transforming an ordinary absorption spectrum by calculating the derivative of absorbance with respect to wavelength." },
      { type: "diagram", id: "derivative-spectroscopy" },
      { type: "formula", latex: "\\frac{dA}{d\\lambda}", description: "First derivative" },
      { type: "formula", latex: "\\frac{d^2A}{d\\lambda^2}", description: "Second derivative" },
      { type: "subheading", content: "9.3 Zero-crossing method" },
      { type: "paragraph", content: "The zero-crossing method is widely used in derivative spectrophotometry. At a selected wavelength, the derivative signal of one component can pass through zero while another component produces a measurable derivative signal, allowing selective measurement." },
      { type: "subheading", content: "9.4 Advantages" },
      { type: "key-points", items: ["improved resolution of overlapping bands", "better discrimination between closely absorbing components", "useful selectivity in multicomponent analysis", "reduced influence of broad background signals"] },
      { type: "subheading", content: "9.5 Limitations" },
      { type: "key-points", items: ["increased noise", "dependence on wavelength interval/data processing parameters", "sensitivity to spectral quality", "need for appropriate smoothing"] },
      { type: "paragraph", content: "Higher-order derivatives generally require greater care because noise can become increasingly significant." }
    ]
  },
  "comparisons": {
    id: "comparisons",
    title: "Important Comparisons",
    blocks: [
      { type: "subheading", content: "Absorbance vs Transmittance" },
      { type: "data-table", headers: ["Absorbance (A)", "Transmittance (T)"], rows: [
        ["A = -log₁₀(T)", "T = I/I₀"],
        ["Higher absorbance means lower transmitted radiation.", "Higher transmittance means more radiation passes through the sample."]
      ]},
      { type: "subheading", content: "Bathochromic vs Hypsochromic" },
      { type: "data-table", headers: ["Bathochromic", "Hypsochromic"], rows: [
        ["shift toward longer wavelength", "shift toward shorter wavelength"]
      ]},
      { type: "subheading", content: "Hyperchromic vs Hypochromic" },
      { type: "data-table", headers: ["Hyperchromic", "Hypochromic"], rows: [
        ["increase in absorption intensity", "decrease in absorption intensity"]
      ]},
      { type: "subheading", content: "Single beam vs Double beam" },
      { type: "data-table", headers: ["Single beam", "Double beam"], rows: [
        ["Sample/reference measurements are made sequentially through one optical path.", "Sample and reference measurements are compared through the instrument's optical arrangement."]
      ]}
    ]
  },
  "exam-points": {
    id: "exam-points",
    title: "High-Yield Examination Points",
    blocks: [
      { type: "paragraph", content: "EXAM POINT: UV-Visible spectroscopy measures absorption of ultraviolet and visible radiation, causing electronic transitions (σ → σ*, n → σ*, π → π*, n → π*)." },
      { type: "paragraph", content: "EXAM POINT: The Beer-Lambert law is A = εbc. Absorbance is related to transmittance by A = -log₁₀T." },
      { type: "paragraph", content: "EXAM POINT: UV measurements commonly use quartz/fused-silica cells. Deuterium lamps are used for UV radiation, and tungsten-halogen lamps for visible radiation." },
      { type: "paragraph", content: "EXAM POINT: Bathochromic shift = longer wavelength, Hypsochromic shift = shorter wavelength." },
      { type: "paragraph", content: "EXAM POINT: Hyperchromic effect = increased intensity, Hypochromic effect = decreased intensity." },
      { type: "paragraph", content: "EXAM POINT: Derivative spectroscopy (first-derivative and zero-crossing) is commonly used for resolving overlapping spectra." }
    ]
  },
  "questions": {
    id: "questions",
    title: "Important Questions",
    blocks: [
      { type: "subheading", content: "Long-Answer Questions" },
      { type: "numbered-list", items: [
        "Explain the theory and principle of UV-Visible spectroscopy.",
        "Discuss the different electronic transitions involved in UV-Visible spectroscopy.",
        "Explain Lambert's law, Beer's law and the Beer-Lambert law.",
        "Derive/explain the Beer-Lambert relationship and discuss its limitations and deviations.",
        "Describe the instrumentation of a UV-Visible spectrophotometer.",
        "Discuss the choice of solvents in UV-Visible spectroscopy.",
        "Explain derivative spectroscopy, including first- and second-derivative methods and the zero-crossing technique."
      ]},
      { type: "subheading", content: "Short-Answer Questions" },
      { type: "numbered-list", items: [
        "Define chromophore and auxochrome.",
        "What is λmax?",
        "Define absorbance and transmittance.",
        "What is molar absorptivity?",
        "What is a bathochromic shift?",
        "What is the hyperchromic effect?",
        "Why is quartz used for UV measurements?",
        "What is zero-crossing measurement?"
      ]}
    ]
  },
  "references": {
    id: "references",
    title: "References",
    blocks: [
      { type: "numbered-list", items: [
        "Pharmacy Council of India, M.Pharm syllabus (Official syllabus source).",
        "David Harvey / Chemistry LibreTexts, Instrumental Analysis — Introduction to Ultraviolet/Visible Absorption Spectrometry.",
        "Chemistry LibreTexts, Beer-Lambert Law / Beer's Law.",
        "Chemistry LibreTexts, UV-Visible Spectrometer.",
        "Peer-reviewed pharmaceutical analytical literature for derivative spectrophotometry examples."
      ]}
    ]
  }
};

Object.entries(sectionsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(sectionsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

// Diagrams Data
const diagramsData = {
  "electronic-transitions": {
    id: "electronic-transitions",
    type: "hierarchy",
    title: "Electronic Transitions Energy Levels",
    nodes: [
      {
        id: "energy-levels",
        label: "Molecular Orbitals (Energy)",
        children: [
          { id: "sigma-star", label: "σ* (Antibonding)" },
          { id: "pi-star", label: "π* (Antibonding)" },
          { id: "n", label: "n (Non-bonding)" },
          { id: "pi", label: "π (Bonding)" },
          { id: "sigma", label: "σ (Bonding)" }
        ]
      }
    ]
  },
  "beer-lambert-concept": {
    id: "beer-lambert-concept",
    type: "process-flow",
    nodes: ["Incident radiation I₀", "Sample (concentration c, path length b)", "Transmitted radiation I"]
  },
  "uv-visible-process": {
    id: "uv-visible-process",
    type: "process-flow",
    nodes: ["Source", "Wavelength Selector", "Sample", "Detector", "Signal Processing", "Display"]
  },
  "single-beam": {
    id: "single-beam",
    type: "process-flow",
    nodes: ["Radiation Source", "Monochromator", "Sample Cell", "Detector", "Amplifier / Signal Processor", "Display"]
  },
  "double-beam": {
    id: "double-beam",
    type: "hierarchy",
    title: "Double-Beam Instrument Layout",
    nodes: [
      {
        id: "source-path", label: "Source → Monochromator → Beam Splitter",
        children: [
          { id: "ref-path", label: "Reference Cell → Detector/Comparison" },
          { id: "sample-path", label: "Sample Cell → Detector/Comparison" }
        ]
      }
    ]
  },
  "difference-spectroscopy": {
    id: "difference-spectroscopy",
    type: "process-flow",
    nodes: ["Spectrum A", "Subtract Spectrum B", "Difference Spectrum"]
  },
  "derivative-spectroscopy": {
    id: "derivative-spectroscopy",
    type: "process-flow",
    nodes: ["Normal spectrum", "Mathematical differentiation", "First derivative", "Second derivative"]
  }
};

Object.entries(diagramsData).forEach(([key, data]) => {
  fs.writeFileSync(path.join(diagramsDir, `${key}.json`), JSON.stringify(data, null, 2));
});

console.log("✅ Successfully injected structured UV-Visible Spectroscopy data into data/mph101t/units/unit-1/topics/uv-visible");
