// =========================================================================
// PAGE 2: PILOT BAY (GENERATOR, CLASSES EXPLORER, EQUIPMENT CATALOG)
// =========================================================================

const currentPilot = {
  callsign: "", background: "", keepsake: "", motto: "", appearance: "", ai: ""
};

const PILOT_FIELDS = [
  { key: "callsign", label: "Callsign", table: "callsigns" },
  { key: "background", label: "Background (1/DT Re-roll)", table: "backgrounds" },
  { key: "keepsake", label: "Keepsake (1/DT Re-roll)", table: "keepsakes" },
  { key: "motto", label: "Motto (1/DT Ally Re-roll)", table: "mottos" },
  { key: "appearance", label: "Appearance", table: "appearances" },
  { key: "ai", label: "A.I. Personality", table: "aiPersonalities" }
];

function renderPilotGen() {
  const grid = document.getElementById('pilot-gen-grid');
  grid.innerHTML = PILOT_FIELDS.map(f => `
    <div class="bg-stone-900/90 border border-stone-700 rounded p-3 flex items-start justify-between gap-2">
      <div class="min-w-0">
        <div class="font-mono text-[10px] uppercase text-su-orange">${f.label}</div>
        <div class="text-sm font-semibold text-white mt-0.5 break-words">${currentPilot[f.key]}</div>
      </div>
      <button onclick="rerollPilotField('${f.key}', '${f.table}')" class="shrink-0 px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-xs font-mono text-stone-300" title="Re-roll ${f.label}">🎲</button>
    </div>
  `).join('');
}

window.rerollPilotField = function(key, table) {
  currentPilot[key] = rand(PILOT_TABLES[table]);
  renderPilotGen();
};

function generateAllPilot() {
  PILOT_FIELDS.forEach(f => currentPilot[f.key] = rand(PILOT_TABLES[f.table]));
  renderPilotGen();
}

document.getElementById('btn-gen-pilot').addEventListener('click', generateAllPilot);
document.getElementById('btn-copy-pilot').addEventListener('click', () => {
  const txt = `SALVAGE UNION PILOT\nCallsign: ${currentPilot.callsign}\nBackground: ${currentPilot.background}\nKeepsake: ${currentPilot.keepsake}\nMotto: "${currentPilot.motto}"\nAppearance: ${currentPilot.appearance}\nA.I. Personality: ${currentPilot.ai}`;
  copyText(txt, 'Pilot profile copied!');
});
generateAllPilot();

// Classes Explorer
let activeClassGroup = 'core';
let activeClassIdx = 0;

function renderClasses() {
  const list = PILOT_CLASSES[activeClassGroup];
  const pills = document.getElementById('class-pills');
  pills.innerHTML = list.map((c, i) => `
    <button onclick="selectClass(${i})" class="px-3.5 py-1.5 rounded font-display font-bold uppercase tracking-wider text-sm transition ${i === activeClassIdx ? 'bg-su-charcoal text-su-orange border-2 border-su-orange' : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-transparent hover:border-su-orange'}">
      ${c.name}
    </button>
  `).join('');

  const c = list[activeClassIdx];
  document.getElementById('class-detail').innerHTML = `
    <div class="bg-stone-100 dark:bg-stone-900/80 border border-su-border dark:border-stone-700 rounded-lg p-4">
      <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <h3 class="font-display font-extrabold text-2xl uppercase text-su-orange">${c.name}</h3>
        <span class="font-mono text-xs px-2 py-0.5 rounded bg-su-charcoal text-stone-200">${activeClassGroup === 'core' ? 'Hybrids: ' : ''}${c.hybrids}</span>
      </div>
      <p class="text-sm text-stone-700 dark:text-stone-300 mb-4">${c.lore}</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${c.trees.map(t => `
          <div class="bg-su-card dark:bg-su-charcoal border border-su-border dark:border-stone-700 rounded p-3">
            <h4 class="font-display font-bold uppercase text-sm text-su-orange border-b border-su-border dark:border-stone-700 pb-1 mb-2">${t.title}</h4>
            <ul class="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
              ${t.abilities.map(a => `<li>• ${a}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

window.selectClass = function(idx) {
  activeClassIdx = idx;
  renderClasses();
};

document.getElementById('class-tab-core').addEventListener('click', () => {
  activeClassGroup = 'core'; activeClassIdx = 0;
  document.getElementById('class-tab-core').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm bg-su-orange text-su-charcoal";
  document.getElementById('class-tab-hybrid').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm text-stone-600 dark:text-stone-300";
  renderClasses();
});
document.getElementById('class-tab-hybrid').addEventListener('click', () => {
  activeClassGroup = 'hybrid'; activeClassIdx = 0;
  document.getElementById('class-tab-hybrid').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm bg-su-orange text-su-charcoal";
  document.getElementById('class-tab-core').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm text-stone-600 dark:text-stone-300";
  renderClasses();
});
renderClasses();

// Pilot Equipment Catalog
let equipTechFilter = 0;
function renderEquipment() {
  buildTechChips('equip-tech-filters', equipTechFilter, t => { equipTechFilter = t; renderEquipment(); });
  const q = document.getElementById('equip-search').value.toLowerCase();
  const filtered = PILOT_EQUIPMENT.filter(e =>
    (equipTechFilter === 0 || e.tech === equipTechFilter) &&
    (e.name.toLowerCase().includes(q) || e.traits.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q))
  );
  document.getElementById('equip-grid').innerHTML = filtered.map(e => `
    <div class="bg-stone-50 dark:bg-stone-900/70 border border-su-border dark:border-stone-700 rounded p-3 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-1">
          <h4 class="font-display font-bold uppercase text-base">${e.name}</h4>
          <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-su-charcoal text-su-orange">T${e.tech}</span>
        </div>
        <div class="font-mono text-[11px] text-su-rust dark:text-amber-400 mb-1.5">${e.traits}</div>
        <p class="text-xs text-stone-600 dark:text-stone-300">${e.desc}</p>
      </div>
    </div>
  `).join('') || `<p class="text-sm text-stone-500 col-span-full">No equipment matches your filter.</p>`;
}
document.getElementById('equip-search').addEventListener('input', renderEquipment);
renderEquipment();
