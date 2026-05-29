const particleStyles = {
  p: { label: "p", name: "proton", color: "#ff6b5a", glow: "rgba(255, 107, 90, 0.35)" },
  n: { label: "n", name: "neutron", color: "#59c7d7", glow: "rgba(89, 199, 215, 0.35)" },
  e: { label: "e-", name: "electron", color: "#ffd260", glow: "rgba(255, 210, 96, 0.35)" },
  "e-": { label: "e-", name: "electron", color: "#ffd260", glow: "rgba(255, 210, 96, 0.35)" },
  "e+": { label: "e+", name: "positron", color: "#ff9bd2", glow: "rgba(255, 155, 210, 0.35)" },
  gamma: { label: "gamma", name: "photon", color: "#a7e36f", glow: "rgba(167, 227, 111, 0.35)" },
  nu: { label: "nu", name: "neutrino", color: "#d2c3ff", glow: "rgba(210, 195, 255, 0.3)" }
};

const stageTemperatureThresholds = {
  bigbang: 52,
  mainsequence: 48,
  redgiant: 66,
  massivestar: 80,
  explosive: 88
};

const nuclei = {
  H1: { label: "H-1", symbol: "H", protons: 1, neutrons: 0, electrons: 1, color: "#ff6b5a" },
  D2: { label: "D", symbol: "D", protons: 1, neutrons: 1, electrons: 1, color: "#59c7d7" },
  H3: { label: "H-3", symbol: "T", protons: 1, neutrons: 2, electrons: 1, color: "#78dcc3" },
  He3: { label: "He-3", symbol: "He", protons: 2, neutrons: 1, electrons: 2, color: "#ffd260" },
  He4: { label: "He-4", symbol: "He", protons: 2, neutrons: 2, electrons: 2, color: "#ffd260" },
  Li7: { label: "Li-7", symbol: "Li", protons: 3, neutrons: 4, electrons: 3, color: "#a7e36f" },
  Be7: { label: "Be-7", symbol: "Be", protons: 4, neutrons: 3, electrons: 4, color: "#7de0ff" },
  Be8: { label: "Be-8", symbol: "Be", protons: 4, neutrons: 4, electrons: 4, color: "#86d7ff" },
  C12: { label: "C-12", symbol: "C", protons: 6, neutrons: 6, electrons: 6, color: "#72dd93" },
  O16: { label: "O-16", symbol: "O", protons: 8, neutrons: 8, electrons: 8, color: "#79d3ff" },
  Ne20: { label: "Ne-20", symbol: "Ne", protons: 10, neutrons: 10, electrons: 10, color: "#ff9b73" },
  Mg24: { label: "Mg-24", symbol: "Mg", protons: 12, neutrons: 12, electrons: 12, color: "#d4de6a" },
  Si28: { label: "Si-28", symbol: "Si", protons: 14, neutrons: 14, electrons: 14, color: "#b89cff" },
  S32: { label: "S-32", symbol: "S", protons: 16, neutrons: 16, electrons: 16, color: "#f1d05c" },
  Ni56: { label: "Ni-56", symbol: "Ni", protons: 28, neutrons: 28, electrons: 28, color: "#c6cbd3" },
  Fe56: { label: "Fe-56", symbol: "Fe", protons: 26, neutrons: 30, electrons: 26, color: "#d39a70" },
  Sr88: { label: "Sr-88", symbol: "Sr", protons: 38, neutrons: 50, electrons: 38, color: "#93dfba" },
  Ba138: { label: "Ba-138", symbol: "Ba", protons: 56, neutrons: 82, electrons: 56, color: "#b7d66a" },
  Au197: { label: "Au-197", symbol: "Au", protons: 79, neutrons: 118, electrons: 79, color: "#ffd260" },
  U238: { label: "U-238", symbol: "U", protons: 92, neutrons: 146, electrons: 92, color: "#a7e36f" }
};

const stageData = {
  bigbang: {
    title: "Big Bang Nucleosynthesis",
    era: "3-20 minutes",
    summary:
      "The early universe cools enough for protons and neutrons to stick. Most matter remains hydrogen, some becomes helium, and tiny traces become lithium.",
    temperature: 74,
    abundanceTitle: "Big Bang relic mix",
    productFocus: "D, He-3, He-4, Li-7",
    conserved: "charge + nucleons",
    background: ["p", "n", "e", "gamma", "nu", "D2", "He4"],
    abundance: [
      ["H-1", 74, "#ff6b5a"],
      ["He-4", 24, "#ffd260"],
      ["D + He-3", 1.4, "#59c7d7"],
      ["Li-7 trace", 0.2, "#a7e36f"]
    ],
    reactions: [
      {
        name: "Deuterium bottleneck breaks",
        equation: ["p", "n", "->", "D2", "gamma"],
        inputs: ["p", "n"],
        outputs: ["D2", "gamma"],
        note: "A proton and neutron bind into deuterium once the universe is cool enough for photons to stop blasting it apart."
      },
      {
        name: "Helium-3 grows",
        equation: ["D2", "p", "->", "He3", "gamma"],
        inputs: ["D2", "p"],
        outputs: ["He3", "gamma"],
        note: "Deuterium captures a proton, making helium-3 and releasing a photon."
      },
      {
        name: "Helium-4 locks in",
        equation: ["D2", "D2", "->", "He4", "gamma"],
        inputs: ["D2", "D2"],
        outputs: ["He4", "gamma"],
        note: "Helium-4 is especially tightly bound, so early-universe fusion piles many neutrons into it."
      },
      {
        name: "Lithium trace channel",
        threshold: 66,
        equation: ["He4", "H3", "->", "Li7", "gamma"],
        inputs: ["He4", "H3"],
        outputs: ["Li7", "gamma"],
        note: "A tiny branch makes lithium-7. It is rare compared with hydrogen and helium."
      },
      {
        name: "Beryllium path to lithium",
        threshold: 68,
        equation: ["He4", "He3", "->", "Be7", "gamma"],
        inputs: ["He4", "He3"],
        outputs: ["Be7", "gamma"],
        note: "Some beryllium-7 later becomes lithium-7 through electron capture."
      }
    ]
  },
  mainsequence: {
    title: "Main Sequence Star Core",
    era: "millions-billions yr",
    summary:
      "Hydrogen fusion powers ordinary stars. The proton-proton chain turns four protons into helium-4, releasing photons, positrons, and neutrinos.",
    temperature: 58,
    abundanceTitle: "Hydrogen-burning products",
    productFocus: "He-4 + energy",
    conserved: "charge + energy",
    background: ["p", "p", "e", "gamma", "nu", "D2", "He3", "He4"],
    abundance: [
      ["H fuel", 68, "#ff6b5a"],
      ["He ash", 28, "#ffd260"],
      ["CNO catalysts", 3, "#72dd93"],
      ["Neutrino energy", 1, "#d2c3ff"]
    ],
    reactions: [
      {
        name: "Proton-proton ignition",
        equation: ["p", "p", "->", "D2", "e+", "nu"],
        inputs: ["p", "p"],
        outputs: ["D2", "e+", "nu"],
        note: "One proton changes into a neutron through the weak force, forming deuterium."
      },
      {
        name: "Deuterium captures proton",
        equation: ["D2", "p", "->", "He3", "gamma"],
        inputs: ["D2", "p"],
        outputs: ["He3", "gamma"],
        note: "Deuterium quickly fuses with another proton to make helium-3."
      },
      {
        name: "Helium-3 completes helium-4",
        equation: ["He3", "He3", "->", "He4", "p", "p"],
        inputs: ["He3", "He3"],
        outputs: ["He4", "p", "p"],
        note: "Two helium-3 nuclei merge; helium-4 remains and two protons return to the plasma."
      },
      {
        name: "CNO cycle shortcut",
        threshold: 70,
        equation: ["C12", "p", "->", "N/O chain", "He4"],
        inputs: ["C12", "p"],
        outputs: ["C12", "He4", "gamma"],
        note: "Hotter stars use carbon, nitrogen, and oxygen as catalysts that help convert hydrogen into helium."
      }
    ]
  },
  redgiant: {
    title: "Red Giant Helium Burning",
    era: "late stellar life",
    summary:
      "After hydrogen fuel runs low, helium nuclei become the main fuel. The triple-alpha process builds carbon, then oxygen.",
    temperature: 72,
    abundanceTitle: "Helium-burning ash",
    productFocus: "C-12 + O-16",
    conserved: "nucleons rearranged",
    background: ["He4", "He4", "He4", "gamma", "C12", "O16"],
    abundance: [
      ["He fuel", 48, "#ffd260"],
      ["C-12", 30, "#72dd93"],
      ["O-16", 18, "#79d3ff"],
      ["Ne/Mg traces", 4, "#ff9b73"]
    ],
    reactions: [
      {
        name: "Two helium nuclei make Be-8",
        equation: ["He4", "He4", "->", "Be8"],
        inputs: ["He4", "He4"],
        outputs: ["Be8"],
        note: "Beryllium-8 is unstable, but in a dense stellar core it can exist just long enough for the next hit."
      },
      {
        name: "Triple-alpha carbon",
        threshold: 70,
        equation: ["Be8", "He4", "->", "C12", "gamma"],
        inputs: ["Be8", "He4"],
        outputs: ["C12", "gamma"],
        note: "A third helium nucleus fuses with beryllium-8 to create carbon-12."
      },
      {
        name: "Oxygen grows from carbon",
        threshold: 74,
        equation: ["C12", "He4", "->", "O16", "gamma"],
        inputs: ["C12", "He4"],
        outputs: ["O16", "gamma"],
        note: "Carbon captures helium to make oxygen-16, one of the most common nuclei in the universe."
      }
    ]
  },
  massivestar: {
    title: "Massive Star Shell Burning",
    era: "days-millennia",
    summary:
      "Very massive stars burn heavier fuel in onion-like shells. Fusion builds elements up toward iron, where normal fusion stops paying energy.",
    temperature: 88,
    abundanceTitle: "Advanced burning products",
    productFocus: "Ne, Mg, Si, S, Fe",
    conserved: "binding energy shifts",
    background: ["C12", "O16", "Ne20", "Mg24", "Si28", "S32", "Fe56", "gamma"],
    abundance: [
      ["C/O fuel", 30, "#72dd93"],
      ["Ne/Mg", 18, "#ff9b73"],
      ["Si/S", 24, "#b89cff"],
      ["Fe-group core", 28, "#d39a70"]
    ],
    reactions: [
      {
        name: "Carbon burning",
        equation: ["C12", "C12", "->", "Ne20", "He4"],
        inputs: ["C12", "C12"],
        outputs: ["Ne20", "He4"],
        note: "Carbon fusion opens only in very hot massive stars, producing neon, sodium, magnesium, and helium branches."
      },
      {
        name: "Oxygen burning",
        threshold: 84,
        equation: ["O16", "O16", "->", "Si28", "He4"],
        inputs: ["O16", "O16"],
        outputs: ["Si28", "He4"],
        note: "Oxygen fusion builds silicon, sulfur, and nearby elements."
      },
      {
        name: "Silicon burning toward iron",
        threshold: 88,
        equation: ["Si28", "Si28", "->", "Ni56", "gamma"],
        inputs: ["Si28", "Si28"],
        outputs: ["Ni56", "gamma"],
        note: "Silicon burning creates nickel-56 and iron-group nuclei. Nickel-56 later decays toward iron-56."
      },
      {
        name: "Iron end point",
        equation: ["Ni56", "->", "Fe56", "e+", "nu"],
        inputs: ["Ni56"],
        outputs: ["Fe56", "e+", "nu"],
        note: "Iron-group nuclei are tightly bound; fusing beyond them usually costs energy instead of releasing it."
      }
    ]
  },
  explosive: {
    title: "Explosive Nucleosynthesis",
    era: "seconds",
    summary:
      "Supernovae and neutron-star mergers flood nuclei with neutrons. Rapid captures and beta decays build many elements heavier than iron.",
    temperature: 96,
    abundanceTitle: "Heavy-element forge",
    productFocus: "Sr, Ba, Au, U",
    conserved: "neutron capture + beta decay",
    background: ["n", "n", "n", "Fe56", "Sr88", "Ba138", "Au197", "U238", "gamma", "nu"],
    abundance: [
      ["Fe seeds", 20, "#d39a70"],
      ["Light r-process", 24, "#93dfba"],
      ["Ba/lanthanides", 25, "#b7d66a"],
      ["Gold/uranium", 31, "#ffd260"]
    ],
    reactions: [
      {
        name: "Neutron flood begins",
        equation: ["Fe56", "n", "n", "->", "neutron-rich seed"],
        inputs: ["Fe56", "n", "n"],
        outputs: ["Sr88", "gamma"],
        note: "Heavy nuclei capture neutrons faster than they can decay, stepping outward to heavier isotopes."
      },
      {
        name: "Beta decay raises proton count",
        equation: ["neutron-rich nucleus", "->", "new element", "e-", "nu"],
        inputs: ["Sr88"],
        outputs: ["Ba138", "e", "nu"],
        note: "A neutron can turn into a proton, moving the nucleus to a new element on the periodic table."
      },
      {
        name: "Gold path",
        equation: ["Ba seed", "many n", "->", "Au197"],
        inputs: ["Ba138", "n", "n"],
        outputs: ["Au197", "gamma"],
        note: "Repeated neutron captures and decays can produce precious-metal nuclei such as gold."
      },
      {
        name: "Actinide tail",
        threshold: 94,
        equation: ["heavy seed", "many n", "->", "U238"],
        inputs: ["Au197", "n", "n"],
        outputs: ["U238", "gamma"],
        note: "The heaviest natural elements require extreme neutron-rich environments."
      }
    ]
  }
};

const elementNotes = {
  H1: "Hydrogen-1 is the simplest neutral atom: one proton in the nucleus and one electron outside. It is the main raw fuel for stars.",
  D2: "Deuterium is heavy hydrogen. Adding one neutron makes the nucleus much easier to use as a fusion stepping stone.",
  He4: "Helium-4 has two protons and two neutrons. Losing electrons only makes ionized helium, not hydrogen. To become hydrogen, the nucleus would have to be broken apart; stars usually run the opposite route, fusing hydrogen into helium.",
  Li7: "Lithium-7 has three protons and four neutrons. The Big Bang made only traces, and stars can both make and destroy lithium.",
  C12: "Carbon-12 forms when three helium-4 nuclei effectively combine in red giant cores. That triple-alpha route is central to chemistry and life.",
  O16: "Oxygen-16 forms when carbon captures helium. Massive stars and red giants make huge amounts of oxygen.",
  Fe56: "Iron-56 sits near the peak of nuclear binding. Stars build up toward iron, but ordinary fusion beyond it no longer releases useful energy.",
  Au197: "Gold-197 needs neutron-rich explosive environments. Repeated neutron captures and beta decays can climb far beyond iron."
};

const elements = {
  stageTitle: document.querySelector("#stage-title"),
  stageEra: document.querySelector("#stage-era"),
  stageSummary: document.querySelector("#stage-summary"),
  reactionList: document.querySelector("#reaction-list"),
  reactionName: document.querySelector("#reaction-name"),
  reactionKind: document.querySelector("#reaction-kind"),
  reactionEquation: document.querySelector("#reaction-equation"),
  reactionNote: document.querySelector("#reaction-note"),
  processState: document.querySelector("#process-state"),
  processFlow: document.querySelector("#process-flow"),
  processSteps: document.querySelector("#process-steps"),
  productFocus: document.querySelector("#product-focus"),
  conservedFocus: document.querySelector("#conserved-focus"),
  abundanceTitle: document.querySelector("#abundance-title"),
  abundanceBars: document.querySelector("#abundance-bars"),
  temperatureRange: document.querySelector("#temperature-range"),
  temperatureValue: document.querySelector("#temperature-value"),
  temperatureCaption: document.querySelector("#temperature-caption"),
  paceRange: document.querySelector("#pace-range"),
  paceValue: document.querySelector("#pace-value"),
  playButton: document.querySelector("#play-button"),
  stepButton: document.querySelector("#step-button"),
  resetButton: document.querySelector("#reset-button"),
  synthesisCanvas: document.querySelector("#synthesis-canvas"),
  atomCanvas: document.querySelector("#atom-canvas"),
  elementTitle: document.querySelector("#element-title"),
  elementSymbol: document.querySelector("#element-symbol"),
  atomCounts: document.querySelector("#atom-counts"),
  elementExplanation: document.querySelector("#element-explanation"),
  eventLog: document.querySelector("#event-log-list"),
  clearLog: document.querySelector("#clear-log-button")
};

const state = {
  activeStage: "bigbang",
  selectedElement: "He4",
  reactionIndex: 0,
  playing: true,
  temperature: 74,
  pace: 1,
  simTime: 0,
  lastFrame: performance.now(),
  lastAdvance: 0,
  lastAutoWall: performance.now(),
  eventStartedAt: 0,
  backgroundParticles: []
};

window.forgeState = state;

let chamberContext = null;
let atomContext = null;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function easeOut(value) {
  return 1 - Math.pow(1 - clamp(value, 0, 1), 3);
}

function getStage() {
  return stageData[state.activeStage];
}

function getReaction() {
  return getStage().reactions[state.reactionIndex];
}

function setStage(stageId) {
  if (!stageData[stageId]) return;
  state.activeStage = stageId;
  state.reactionIndex = 0;
  state.temperature = stageData[stageId].temperature;
  state.eventStartedAt = state.simTime;
  state.lastAdvance = state.simTime;
  state.lastAutoWall = performance.now();
  elements.temperatureRange.value = `${state.temperature}`;
  document.querySelectorAll(".stage-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.stage === stageId);
  });
  seedBackgroundParticles();
  renderStage();
  addLog("Stage", stageData[stageId].title);
}

function renderStage() {
  const stage = getStage();
  const reaction = getReaction();
  elements.stageTitle.textContent = stage.title;
  elements.stageEra.textContent = stage.era;
  elements.stageSummary.textContent = stage.summary;
  elements.reactionName.textContent = reaction.name;
  elements.reactionNote.textContent = reaction.note;
  elements.reactionKind.textContent = isReactionOpen(reaction) ? stage.title.replace(" Nucleosynthesis", "") : "Below threshold";
  elements.productFocus.textContent = stage.productFocus;
  elements.conservedFocus.textContent = stage.conserved;
  elements.abundanceTitle.textContent = stage.abundanceTitle;
  updateTemperatureReadout();
  renderEquation(reaction.equation);
  renderProcessMicroscope(reaction);
  renderReactionList();
  renderAbundances();
}

function renderEquation(items) {
  elements.reactionEquation.innerHTML = items
    .map((item, index) => {
      if (item === "->") return `<span class="equation-arrow">-></span>`;
      const plus = index > 0 && items[index - 1] !== "->" && item !== "->" ? `<span class="equation-plus">+</span>` : "";
      return `${plus}<span class="equation-chip">${entityLabel(item)}</span>`;
    })
    .join("");
}

function renderReactionList() {
  const stage = getStage();
  elements.reactionList.innerHTML = stage.reactions
    .map(
      (reaction, index) => `
        <button class="reaction-item ${index === state.reactionIndex ? "active" : ""}" type="button" data-reaction="${index}">
          <strong>${reaction.name}</strong>
          <span>${reaction.equation.map(entityLabel).join(" ")}</span>
        </button>
      `
    )
    .join("");

  elements.reactionList.querySelectorAll(".reaction-item").forEach((button) => {
    button.addEventListener("click", () => setReaction(Number.parseInt(button.dataset.reaction, 10), true));
  });
}

function renderAbundances() {
  elements.abundanceBars.innerHTML = getStage().abundance
    .map(
      ([label, value, color]) => `
        <div class="abundance-row">
          <div class="abundance-topline">
            <span>${label}</span>
            <span>${value}%</span>
          </div>
          <div class="bar-track">
            <span class="bar-fill" style="width: ${Math.max(2, value)}%; background: linear-gradient(90deg, ${color}, #ffd260);"></span>
          </div>
        </div>
      `
    )
    .join("");
}

function renderProcessMicroscope(reaction) {
  const inputTally = tallyEntities(reaction.inputs);
  const outputTally = tallyEntities(reaction.outputs);
  const open = isReactionOpen(reaction);
  const threshold = getReactionThreshold(reaction);
  elements.processState.textContent = open ? "Channel open" : "Below threshold";
  elements.processFlow.innerHTML = `
    ${renderProcessCard("Before", reaction.inputs, inputTally)}
    <div class="process-flow-arrow">-></div>
    ${renderProcessCard(open ? "After" : "Blocked", open ? reaction.outputs : reaction.inputs, open ? outputTally : inputTally)}
  `;
  elements.processSteps.innerHTML = buildProcessSteps(reaction, inputTally, outputTally, open, threshold)
    .map(
      (step, index) => `
        <div class="process-step">
          <span>${index + 1}</span>
          <div>${step}</div>
        </div>
      `
    )
    .join("");
}

function renderProcessCard(title, ids, tally) {
  return `
    <article class="process-mini-card">
      <h4>${title}</h4>
      <div class="process-chip-row">
        ${ids.map((id) => `<span class="process-chip">${entityLabel(id)}</span>`).join("")}
      </div>
      <div class="process-counts">
        <span>Nuclear pieces: ${formatNuclearCount(tally)}</span>
        <span>Neutral atom electrons later: ${tally.neutralElectrons}</span>
        <span>Free leptons/radiation: ${formatFreeParticles(tally)}</span>
      </div>
    </article>
  `;
}

function tallyEntities(ids) {
  return ids.reduce(
    (tally, id) => {
      const nucleus = nuclei[id];
      if (nucleus) {
        tally.protons += nucleus.protons;
        tally.neutrons += nucleus.neutrons;
        tally.neutralElectrons += nucleus.electrons;
        tally.nuclei.push(nucleus);
        return tally;
      }

      if (id === "p") {
        tally.protons += 1;
        tally.neutralElectrons += 1;
      }
      if (id === "n") tally.neutrons += 1;
      if (id === "e" || id === "e-") tally.electrons += 1;
      if (id === "e+") tally.positrons += 1;
      if (id === "gamma") tally.photons += 1;
      if (id === "nu") tally.neutrinos += 1;
      if (!particleStyles[id] && !nucleus) tally.unknown += 1;
      return tally;
    },
    {
      protons: 0,
      neutrons: 0,
      neutralElectrons: 0,
      electrons: 0,
      positrons: 0,
      neutrinos: 0,
      photons: 0,
      unknown: 0,
      nuclei: []
    }
  );
}

function formatNuclearCount(tally) {
  if (tally.unknown && !tally.protons && !tally.neutrons) return "varies by branch";
  return `${tally.protons} p, ${tally.neutrons} n`;
}

function formatFreeParticles(tally) {
  const parts = [];
  if (tally.electrons) parts.push(`${tally.electrons} e-`);
  if (tally.positrons) parts.push(`${tally.positrons} e+`);
  if (tally.neutrinos) parts.push(`${tally.neutrinos} neutrino`);
  if (tally.photons) parts.push(`${tally.photons} photon`);
  if (tally.unknown) parts.push("branch products");
  return parts.length ? parts.join(", ") : "none shown";
}

function buildProcessSteps(reaction, inputTally, outputTally, open, threshold) {
  if (!open) {
    return [
      `<strong>Temperature is too low.</strong> This channel needs ${threshold} on the app's energy scale, so the particles do not get close enough to bind.`,
      `<strong>No new element forms.</strong> The canvas shows a failed approach instead of product particles flying outward.`,
      `<strong>Try raising temperature.</strong> Once the threshold is crossed, the products and emitted particles appear.`
    ];
  }

  const inputPrimary = getPrimaryNucleus(reaction.inputs);
  const outputPrimary = getPrimaryNucleus(reaction.outputs);
  const steps = [];

  if (inputPrimary && outputPrimary) {
    steps.push(
      `<strong>Nucleus:</strong> ${inputPrimary.label} (${inputPrimary.protons}p/${inputPrimary.neutrons}n) becomes ${outputPrimary.label} (${outputPrimary.protons}p/${outputPrimary.neutrons}n). Element identity follows proton count.`
    );
  } else {
    steps.push(
      `<strong>Nucleus:</strong> nuclear pieces rearrange from ${formatNuclearCount(inputTally)} to ${formatNuclearCount(outputTally)}.`
    );
  }

  if (reaction.outputs.includes("e+")) {
    steps.push(
      "<strong>Electron family:</strong> a positron appears, which means a proton changed into a neutron through the weak force. The positron can later annihilate with an electron into photons."
    );
  } else if (reaction.outputs.includes("e") || reaction.outputs.includes("e-")) {
    steps.push(
      "<strong>Electron family:</strong> an electron is emitted in beta-minus decay. Inside the nucleus, a neutron changed into a proton, which can create a new element."
    );
  } else {
    steps.push(
      "<strong>Electrons:</strong> in hot plasma, atoms are mostly ionized. Electrons are spectators during fusion and later reattach to make neutral atoms."
    );
  }

  if (reaction.outputs.includes("gamma")) {
    steps.push("<strong>Energy:</strong> photons carry away excess energy so the new nucleus can settle into a bound state.");
  }

  if (reaction.outputs.includes("nu")) {
    steps.push("<strong>Neutrinos:</strong> neutrinos escape with energy and lepton bookkeeping from weak-force transformations.");
  }

  if (reaction.name.includes("Helium") || reaction.inputs.includes("He4")) {
    steps.push(
      "<strong>Helium note:</strong> removing helium's electrons only makes ionized helium. To make hydrogen, the helium nucleus itself must split; normal stellar synthesis mostly fuses hydrogen into helium instead."
    );
  }

  return steps;
}

function getPrimaryNucleus(ids) {
  return ids
    .map((id) => nuclei[id])
    .filter(Boolean)
    .sort((a, b) => b.protons + b.neutrons - (a.protons + a.neutrons))[0];
}

function setReaction(index, manual = false) {
  const reactions = getStage().reactions;
  state.reactionIndex = ((index % reactions.length) + reactions.length) % reactions.length;
  state.eventStartedAt = state.simTime;
  state.lastAdvance = state.simTime;
  state.lastAutoWall = performance.now();
  renderStage();
  if (manual) addLog("Reaction", getReaction().name);
}

function stepReaction() {
  setReaction(state.reactionIndex + 1, true);
}

function updateTemperatureReadout() {
  const value = state.temperature;
  const label = value > 88 ? "Extreme" : value > 70 ? "Very hot" : value > 54 ? "Hot" : "Warm core";
  const threshold = getReactionThreshold();
  const open = isReactionOpen();
  elements.temperatureValue.textContent = label;
  elements.temperatureCaption.textContent =
    open
      ? `Reaction channel is open. Higher temperature makes particles move faster and shortens the reaction cycle. Threshold: ${threshold}.`
      : `Below this reaction's threshold (${threshold}). Particles will approach and bounce instead of fusing.`;
}

function getReactionThreshold(reaction = getReaction()) {
  return reaction.threshold ?? stageTemperatureThresholds[state.activeStage] ?? 50;
}

function isReactionOpen(reaction = getReaction()) {
  return state.temperature >= getReactionThreshold(reaction);
}

function getMotionScale() {
  return state.pace * (0.35 + state.temperature / 85);
}

function getCycleDuration() {
  const heatFactor = 0.45 + state.temperature / 100;
  return 5400 / Math.max(0.35, heatFactor * state.pace);
}

function getAutoAdvanceDelay() {
  return getCycleDuration() / Math.max(0.35, getMotionScale());
}

function entityLabel(id) {
  if (id === "->") return "->";
  if (particleStyles[id]) return particleStyles[id].label;
  if (nuclei[id]) return nuclei[id].label;
  return id;
}

function entityColor(id) {
  if (particleStyles[id]) return particleStyles[id].color;
  if (nuclei[id]) return nuclei[id].color;
  return "#f6f1e6";
}

function seedBackgroundParticles() {
  const stage = getStage();
  state.backgroundParticles = Array.from({ length: 54 }, (_, index) => {
    const id = stage.background[index % stage.background.length];
    return {
      id,
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.07,
      vy: (Math.random() - 0.5) * 0.07,
      spin: Math.random() * Math.PI * 2,
      scale: 0.72 + Math.random() * 0.7
    };
  });
}

function setupCanvas(canvas, assign) {
  const ctx = canvas.getContext("2d");
  assign(ctx);
  resizeCanvas(canvas, ctx);
}

function resizeCanvas(canvas, ctx) {
  const rect = canvas.getBoundingClientRect();
  const parentRect = canvas.parentElement.getBoundingClientRect();
  const width = Math.max(320, rect.width || parentRect.width || 640);
  const height = Math.max(220, rect.height || parentRect.height || 420);
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawChamber(now, dt) {
  if (!chamberContext) return;
  const canvas = elements.synthesisCanvas;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, rect.width);
  const h = Math.max(320, rect.height);
  const tempBoost = 0.45 + state.temperature / 100;

  chamberContext.clearRect(0, 0, w, h);
  drawCoreGradient(chamberContext, w, h, now);
  updateBackgroundParticles(dt, tempBoost);
  state.backgroundParticles.forEach((particle) => drawFloatingEntity(chamberContext, particle, w, h, now));
  drawReactionEvent(chamberContext, w, h, now);
}

function drawCoreGradient(ctx, w, h, now) {
  const pulse = 0.5 + Math.sin(now / 520) * 0.5;
  const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.min(w, h) * 0.55);
  gradient.addColorStop(0, `rgba(255, 210, 96, ${0.18 + pulse * 0.08})`);
  gradient.addColorStop(0.34, "rgba(89, 199, 215, 0.08)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.strokeStyle = "rgba(246, 241, 230, 0.07)";
  ctx.lineWidth = 2;
  for (let radius = 76; radius < Math.min(w, h) * 0.62; radius += 78) {
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, radius + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function updateBackgroundParticles(dt, tempBoost) {
  state.backgroundParticles.forEach((particle) => {
    particle.x += particle.vx * dt * tempBoost;
    particle.y += particle.vy * dt * tempBoost;
    particle.spin += dt * (0.8 + tempBoost);
    if (particle.x < -0.08) particle.x = 1.08;
    if (particle.x > 1.08) particle.x = -0.08;
    if (particle.y < -0.08) particle.y = 1.08;
    if (particle.y > 1.08) particle.y = -0.08;
  });
}

function drawFloatingEntity(ctx, particle, w, h, now) {
  const x = particle.x * w;
  const y = particle.y * h;
  ctx.save();
  ctx.globalAlpha = 0.44;
  drawEntity(ctx, particle.id, x, y, 13 * particle.scale, particle.spin + now / 1400, false);
  ctx.restore();
}

function drawReactionEvent(ctx, w, h, now) {
  const reaction = getReaction();
  const open = isReactionOpen(reaction);
  const cycle = getCycleDuration();
  const progress = ((now - state.eventStartedAt) % cycle) / cycle;
  const centerX = w / 2;
  const centerY = h / 2;
  const inputs = reaction.inputs;
  const outputs = reaction.outputs;

  if (!open) {
    drawBlockedReaction(ctx, w, h, now, progress, inputs);
    return;
  }

  if (progress < 0.54) {
    const inProgress = easeOut(progress / 0.54);
    inputs.forEach((id, index) => {
      const angle = (-Math.PI * 0.9) + (Math.PI * 1.8 * (index + 1)) / (inputs.length + 1);
      const startRadius = Math.min(w, h) * 0.42;
      const sx = centerX + Math.cos(angle) * startRadius;
      const sy = centerY + Math.sin(angle) * startRadius;
      const x = lerp(sx, centerX, inProgress);
      const y = lerp(sy, centerY, inProgress);
      drawBeamLine(ctx, sx, sy, x, y, entityColor(id), 0.35 + inProgress * 0.35);
      drawEntity(ctx, id, x, y, 25, now / 900 + index, true);
    });
  } else {
    const outProgress = easeOut((progress - 0.54) / 0.46);
    outputs.forEach((id, index) => {
      const angle = (-Math.PI * 0.82) + (Math.PI * 1.64 * (index + 1)) / (outputs.length + 1);
      const endRadius = Math.min(w, h) * 0.4;
      const ex = centerX + Math.cos(angle) * endRadius;
      const ey = centerY + Math.sin(angle) * endRadius;
      const x = lerp(centerX, ex, outProgress);
      const y = lerp(centerY, ey, outProgress);
      drawBeamLine(ctx, centerX, centerY, x, y, entityColor(id), 0.55 - outProgress * 0.22);
      drawEntity(ctx, id, x, y, 26, now / 900 + index, true);
    });
  }

  const flashProgress = 1 - Math.abs(progress - 0.54) / 0.16;
  if (flashProgress > 0) {
    drawFlash(ctx, centerX, centerY, Math.max(0.12, flashProgress) * 120, flashProgress);
  }
}

function drawBlockedReaction(ctx, w, h, now, progress, inputs) {
  const centerX = w / 2;
  const centerY = h / 2;
  const approach = progress < 0.5 ? easeOut(progress / 0.5) : easeOut((1 - progress) / 0.5);
  const stopRadius = Math.min(w, h) * 0.18;

  ctx.save();
  ctx.strokeStyle = "rgba(255, 210, 96, 0.32)";
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.arc(centerX, centerY, stopRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  inputs.forEach((id, index) => {
    const angle = (-Math.PI * 0.9) + (Math.PI * 1.8 * (index + 1)) / (inputs.length + 1);
    const startRadius = Math.min(w, h) * 0.42;
    const sx = centerX + Math.cos(angle) * startRadius;
    const sy = centerY + Math.sin(angle) * startRadius;
    const barrierX = centerX + Math.cos(angle) * stopRadius;
    const barrierY = centerY + Math.sin(angle) * stopRadius;
    const x = lerp(sx, barrierX, approach);
    const y = lerp(sy, barrierY, approach);
    drawBeamLine(ctx, sx, sy, x, y, entityColor(id), 0.26 + approach * 0.25);
    drawEntity(ctx, id, x, y, 24, now / 900 + index, true);
  });

  ctx.save();
  ctx.fillStyle = "rgba(246, 241, 230, 0.82)";
  ctx.font = "900 13px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("below fusion threshold", centerX, centerY + stopRadius + 26);
  ctx.restore();
}

function drawBeamLine(ctx, x1, y1, x2, y2, color, alpha) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawFlash(ctx, x, y, radius, alpha) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, `rgba(255, 230, 140, ${0.6 * alpha})`);
  gradient.addColorStop(0.35, `rgba(255, 107, 90, ${0.25 * alpha})`);
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawEntity(ctx, id, x, y, radius, spin = 0, label = true) {
  if (particleStyles[id]) {
    drawSimpleParticle(ctx, particleStyles[id], x, y, radius, label);
    return;
  }

  if (id === "N/O chain" || id === "new element" || id === "many n" || id === "neutron-rich seed" || id === "neutron-rich nucleus" || id === "Ba seed" || id === "heavy seed") {
    drawGenericCloud(ctx, id, x, y, radius, spin);
    return;
  }

  const nucleus = nuclei[id];
  if (nucleus) {
    drawNucleus(ctx, nucleus, x, y, radius * 1.35, spin, label);
    return;
  }

  drawGenericCloud(ctx, id, x, y, radius, spin);
}

function drawSimpleParticle(ctx, style, x, y, radius, label) {
  ctx.save();
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.2);
  gradient.addColorStop(0, style.color);
  gradient.addColorStop(0.62, style.glow);
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = style.color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.stroke();
  if (label) drawCenteredLabel(ctx, style.label, x, y, Math.max(10, radius * 0.72));
  ctx.restore();
}

function drawNucleus(ctx, nucleus, x, y, radius, spin, label) {
  ctx.save();
  const total = nucleus.protons + nucleus.neutrons;
  const sample = label ? Math.min(total, 34) : Math.min(total, 14);
  const gradient = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius * 2.15);
  gradient.addColorStop(0, `${nucleus.color}cc`);
  gradient.addColorStop(0.45, "rgba(255, 255, 255, 0.07)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.15, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < sample; i += 1) {
    const turn = i * 2.399 + spin;
    const ring = Math.sqrt((i + 0.7) / sample) * radius * 0.82;
    const px = x + Math.cos(turn) * ring;
    const py = y + Math.sin(turn) * ring;
    const isProton = i % 2 === 0;
    ctx.fillStyle = isProton ? particleStyles.p.color : particleStyles.n.color;
    ctx.beginPath();
    ctx.arc(px, py, Math.max(4, radius * 0.15), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(246, 241, 230, 0.38)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();

  if (label) {
    drawCenteredLabel(ctx, nucleus.label, x, y + radius + 14, 12);
  }
  ctx.restore();
}

function drawGenericCloud(ctx, label, x, y, radius, spin) {
  ctx.save();
  ctx.fillStyle = "rgba(184, 156, 255, 0.16)";
  ctx.strokeStyle = "rgba(184, 156, 255, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, radius * 1.55, radius, spin, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  drawCenteredLabel(ctx, label, x, y, 11);
  ctx.restore();
}

function drawCenteredLabel(ctx, text, x, y, size) {
  ctx.save();
  ctx.fillStyle = "#f6f1e6";
  ctx.font = `900 ${size}px Inter, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
  ctx.restore();
}

function renderAtom() {
  const atom = nuclei[state.selectedElement];
  elements.elementTitle.textContent = atom.label;
  elements.elementSymbol.textContent = atom.symbol;
  elements.elementExplanation.textContent = elementNotes[state.selectedElement];
  elements.atomCounts.innerHTML = `
    <div class="count-card"><span>Protons</span><strong>${atom.protons}</strong></div>
    <div class="count-card"><span>Neutrons</span><strong>${atom.neutrons}</strong></div>
    <div class="count-card"><span>Electrons</span><strong>${atom.electrons}</strong></div>
  `;
}

function drawAtom(now) {
  if (!atomContext) return;
  const canvas = elements.atomCanvas;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(220, rect.width);
  const h = Math.max(220, rect.height);
  const atom = nuclei[state.selectedElement];
  atomContext.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const orbitCount = Math.min(4, Math.max(1, Math.ceil(atom.electrons / 2)));

  atomContext.save();
  for (let i = 0; i < orbitCount; i += 1) {
    const rx = 48 + i * 22;
    const ry = rx * (0.56 + (i % 2) * 0.12);
    atomContext.strokeStyle = "rgba(246, 241, 230, 0.12)";
    atomContext.beginPath();
    atomContext.ellipse(cx, cy, rx, ry, (i * Math.PI) / 5, 0, Math.PI * 2);
    atomContext.stroke();
  }
  atomContext.restore();

  const electronSamples = Math.min(atom.electrons, 18);
  for (let i = 0; i < electronSamples; i += 1) {
    const shell = i % orbitCount;
    const rx = 48 + shell * 22;
    const ry = rx * (0.56 + (shell % 2) * 0.12);
    const angle = now / (950 + shell * 240) + (i / electronSamples) * Math.PI * 2;
    const tilt = (shell * Math.PI) / 5;
    const rawX = Math.cos(angle) * rx;
    const rawY = Math.sin(angle) * ry;
    const ex = cx + Math.cos(tilt) * rawX - Math.sin(tilt) * rawY;
    const ey = cy + Math.sin(tilt) * rawX + Math.cos(tilt) * rawY;
    drawSimpleParticle(atomContext, particleStyles.e, ex, ey, 6, false);
  }

  drawNucleus(atomContext, atom, cx, cy, 36, now / 1300, false);
  drawCenteredLabel(atomContext, atom.label, cx, cy + 62, 13);

  if (atom.protons + atom.neutrons > 40) {
    atomContext.save();
    atomContext.fillStyle = "rgba(246, 241, 230, 0.74)";
    atomContext.font = "800 11px Inter, system-ui, sans-serif";
    atomContext.textAlign = "center";
    atomContext.fillText("nucleus drawn as a sampled cluster", cx, h - 16);
    atomContext.restore();
  }
}

function addLog(title, message) {
  const item = document.createElement("li");
  item.innerHTML = `<strong>${title}:</strong> ${message}`;
  elements.eventLog.prepend(item);
  while (elements.eventLog.children.length > 12) {
    elements.eventLog.removeChild(elements.eventLog.lastChild);
  }
}

function animationLoop(now) {
  const realDelta = Math.min(50, Math.max(0, now - state.lastFrame));
  const scaledDelta = state.playing ? realDelta * getMotionScale() : 0;
  state.simTime += scaledDelta;

  drawChamber(state.simTime, scaledDelta / 1000);
  drawAtom(state.simTime);
  state.lastFrame = now;
  window.requestAnimationFrame(animationLoop);
}

function maybeAutoAdvance() {
  if (!state.playing || !isReactionOpen()) return;
  if (performance.now() - state.lastAutoWall < getAutoAdvanceDelay()) return;
  setReaction(state.reactionIndex + 1);
  addLog("Auto", getReaction().name);
}

document.querySelectorAll(".stage-button").forEach((button) => {
  button.addEventListener("click", () => setStage(button.dataset.stage));
});

document.querySelectorAll(".element-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedElement = button.dataset.element;
    document.querySelectorAll(".element-button").forEach((otherButton) => {
      otherButton.classList.toggle("active", otherButton === button);
    });
    renderAtom();
    addLog("Element", `${nuclei[state.selectedElement].label} selected.`);
  });
});

elements.playButton.addEventListener("click", () => {
  state.playing = !state.playing;
  elements.playButton.textContent = state.playing ? "Pause" : "Play";
  state.lastFrame = performance.now();
  state.lastAdvance = state.simTime;
  state.lastAutoWall = performance.now();
  addLog("Playback", state.playing ? "Simulation resumed." : "Simulation paused.");
});

elements.stepButton.addEventListener("click", stepReaction);

elements.resetButton.addEventListener("click", () => {
  state.reactionIndex = 0;
  state.eventStartedAt = state.simTime;
  state.lastAdvance = state.simTime;
  state.lastAutoWall = performance.now();
  seedBackgroundParticles();
  renderStage();
  addLog("Reset", getStage().title);
});

elements.temperatureRange.addEventListener("input", () => {
  state.temperature = Number.parseInt(elements.temperatureRange.value, 10);
  state.lastAutoWall = performance.now();
  renderStage();
});

elements.paceRange.addEventListener("input", () => {
  state.pace = Number.parseFloat(elements.paceRange.value);
  elements.paceValue.textContent = `${state.pace.toFixed(1)}x`;
  state.lastAutoWall = performance.now();
});

elements.clearLog.addEventListener("click", () => {
  elements.eventLog.innerHTML = "";
  addLog("Log", "Fresh reaction log started.");
});

window.addEventListener("resize", () => {
  if (chamberContext) resizeCanvas(elements.synthesisCanvas, chamberContext);
  if (atomContext) resizeCanvas(elements.atomCanvas, atomContext);
});

setupCanvas(elements.synthesisCanvas, (ctx) => {
  chamberContext = ctx;
});
setupCanvas(elements.atomCanvas, (ctx) => {
  atomContext = ctx;
});
elements.paceValue.textContent = `${state.pace.toFixed(1)}x`;
seedBackgroundParticles();
renderStage();
renderAtom();
addLog("Ready", "Choose a stage, then watch nuclei assemble and transform.");
window.setInterval(maybeAutoAdvance, 250);
window.requestAnimationFrame(animationLoop);
