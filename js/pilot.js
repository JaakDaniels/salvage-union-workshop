// =========================================================================
// PAGE 2: PILOT BAY (GENERATOR, BUILDER, CLASSES EXPLORER, EQUIPMENT CATALOG)
// =========================================================================

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// -------------------------------------------------------------------------
// 1. RANDOM PILOT GENERATOR (p. 88–91)
// -------------------------------------------------------------------------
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
        <div class="text-sm font-semibold text-white mt-0.5 break-words">${escapeHtml(currentPilot[f.key])}</div>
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

// -------------------------------------------------------------------------
// 2. PILOT BUILDER & SHEET (Core Rules p. 18–25)
// -------------------------------------------------------------------------
const T1_EQUIPMENT = PILOT_EQUIPMENT.filter(e => e.tech === 1);

const builderState = {
  callsign: "",
  pronouns: "",
  pilotClass: PILOT_CLASSES.core[0].name,
  startingAbilityId: "",
  equipment: ["", ""], // 2 starting Tech 1 Pilot Equipment slots
  background: "",
  keepsake: "",
  motto: "",
  appearance: "",
  notes: ""
};

function getStartingAbilitiesForClass(className) {
  const results = [];
  const sourceClasses = className === 'Salvager'
    ? PILOT_CLASSES.core.filter(c => c.name !== 'Salvager')
    : PILOT_CLASSES.core.filter(c => c.name === className);

  sourceClasses.forEach(cls => {
    cls.trees
      .filter(t => t.title.includes('(Core)'))
      .forEach(tree => {
        if (tree.abilities && tree.abilities.length > 0) {
          const raw = tree.abilities[0];
          const cleaned = raw.replace(/^1\.\s*/, '');
          const colonIdx = cleaned.indexOf(':');
          const header = colonIdx > -1 ? cleaned.slice(0, colonIdx).trim() : cleaned;
          const desc = colonIdx > -1 ? cleaned.slice(colonIdx + 1).trim() : '';
          const treeName = tree.title.replace(/\s*\(Core\)/, '');
          results.push({
            id: `${cls.name}::${treeName}::${header}`,
            className: cls.name,
            tree: treeName,
            name: header,
            desc
          });
        }
      });
  });
  return results;
}

function populateBuilderDropdowns() {
  // Core Classes
  const classSel = document.getElementById('pb-class');
  classSel.innerHTML = PILOT_CLASSES.core.map(c =>
    `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`
  ).join('');
  classSel.value = builderState.pilotClass;

  // Tech 1 Equipment Slots
  const eqOptions = `<option value="">-- Select Tech 1 Equipment --</option>` +
    T1_EQUIPMENT.map(e => `<option value="${escapeHtml(e.name)}">${escapeHtml(e.name)}</option>`).join('');
  document.getElementById('pb-equip-1').innerHTML = eqOptions;
  document.getElementById('pb-equip-2').innerHTML = eqOptions;

  updateAbilityDropdown();
  syncBuilderInputs();
}

function updateAbilityDropdown(preferredId) {
  const abilities = getStartingAbilitiesForClass(builderState.pilotClass);
  const abSel = document.getElementById('pb-ability');
  const isSalvager = builderState.pilotClass === 'Salvager';

  abSel.innerHTML = abilities.map(a => {
    const prefix = isSalvager ? `[${a.className} / ${a.tree}] ` : `[${a.tree}] `;
    return `<option value="${escapeHtml(a.id)}">${escapeHtml(prefix + a.name)}</option>`;
  }).join('');

  if (preferredId && abilities.some(a => a.id === preferredId)) {
    builderState.startingAbilityId = preferredId;
  } else if (!abilities.some(a => a.id === builderState.startingAbilityId)) {
    builderState.startingAbilityId = abilities[0] ? abilities[0].id : '';
  }

  abSel.value = builderState.startingAbilityId;
  renderAbilityPreview();
}

function renderAbilityPreview() {
  const abilities = getStartingAbilitiesForClass(builderState.pilotClass);
  const selected = abilities.find(a => a.id === builderState.startingAbilityId);
  const badge = document.getElementById('pb-ability-tree-badge');
  const descEl = document.getElementById('pb-ability-desc');

  if (selected) {
    badge.textContent = `${selected.className} // ${selected.tree}`;
    descEl.innerHTML = `<strong class="text-su-charcoal dark:text-white">${escapeHtml(selected.name)}:</strong> ${escapeHtml(selected.desc)}`;
  } else {
    badge.textContent = 'Level 1 Core';
    descEl.textContent = 'Select a starting Core Ability.';
  }
}

function renderBuilderEquipmentPreview() {
  const chosen = builderState.equipment.filter(Boolean);
  document.getElementById('pb-equip-count').textContent = `${chosen.length} / 2 Selected`;
  document.getElementById('builder-inv-used').textContent = chosen.length;

  const preview = document.getElementById('pb-equip-preview');
  preview.innerHTML = builderState.equipment.map((name, idx) => {
    if (!name) {
      return `<div class="border border-dashed border-su-border dark:border-stone-700 rounded p-2 text-stone-400 font-mono text-[11px]">Slot ${idx + 1}: Empty</div>`;
    }
    const item = T1_EQUIPMENT.find(e => e.name === name);
    if (!item) return '';
    return `
      <div class="bg-su-card dark:bg-su-charcoal border border-su-border dark:border-stone-700 rounded p-2">
        <div class="flex items-center justify-between gap-1">
          <strong class="text-su-charcoal dark:text-white">${escapeHtml(item.name)}</strong>
          <button type="button" onclick="clearBuilderEquipmentSlot(${idx})" class="text-stone-400 hover:text-su-orange font-mono text-xs px-1" title="Remove">×</button>
        </div>
        <div class="font-mono text-[10px] text-su-rust dark:text-amber-400">${escapeHtml(item.traits)}</div>
        <div class="text-[11px] text-stone-600 dark:text-stone-300 mt-0.5">${escapeHtml(item.desc)}</div>
      </div>
    `;
  }).join('');

  renderEquipment();
}

window.clearBuilderEquipmentSlot = function(slotIdx) {
  builderState.equipment[slotIdx] = "";
  document.getElementById(`pb-equip-${slotIdx + 1}`).value = "";
  renderBuilderEquipmentPreview();
};

window.toggleCatalogT1Equipment = function(itemName) {
  const existingIdx = builderState.equipment.indexOf(itemName);
  if (existingIdx !== -1) {
    builderState.equipment[existingIdx] = "";
    document.getElementById(`pb-equip-${existingIdx + 1}`).value = "";
    renderBuilderEquipmentPreview();
    showToast(`Removed ${itemName} from Pilot.`);
    return;
  }

  const emptyIdx = builderState.equipment.indexOf("");
  if (emptyIdx === -1) {
    showToast('Starting Pilots get 2 Tech 1 items. Remove one first.');
    return;
  }

  builderState.equipment[emptyIdx] = itemName;
  document.getElementById(`pb-equip-${emptyIdx + 1}`).value = itemName;
  renderBuilderEquipmentPreview();
  showToast(`Equipped ${itemName} (Slot ${emptyIdx + 1}).`);
};

function syncBuilderInputs() {
  document.getElementById('pb-callsign').value = builderState.callsign;
  document.getElementById('pb-pronouns').value = builderState.pronouns;
  document.getElementById('pb-class').value = builderState.pilotClass;
  document.getElementById('pb-ability').value = builderState.startingAbilityId;
  document.getElementById('pb-equip-1').value = builderState.equipment[0];
  document.getElementById('pb-equip-2').value = builderState.equipment[1];
  document.getElementById('pb-background').value = builderState.background;
  document.getElementById('pb-keepsake').value = builderState.keepsake;
  document.getElementById('pb-motto').value = builderState.motto;
  document.getElementById('pb-appearance').value = builderState.appearance;
  document.getElementById('pb-notes').value = builderState.notes;
  renderAbilityPreview();
  renderBuilderEquipmentPreview();
}

window.rollBuilderField = function(fieldKey, tableKey) {
  builderState[fieldKey] = rand(PILOT_TABLES[tableKey]);
  document.getElementById(`pb-${fieldKey}`).value = builderState[fieldKey];
};

// Bind builder inputs
['callsign', 'pronouns', 'background', 'keepsake', 'motto', 'appearance', 'notes'].forEach(key => {
  document.getElementById(`pb-${key}`).addEventListener('input', e => {
    builderState[key] = e.target.value;
  });
});

document.getElementById('pb-class').addEventListener('change', e => {
  builderState.pilotClass = e.target.value;
  updateAbilityDropdown();
});

document.getElementById('pb-ability').addEventListener('change', e => {
  builderState.startingAbilityId = e.target.value;
  renderAbilityPreview();
});

document.getElementById('pb-equip-1').addEventListener('change', e => {
  builderState.equipment[0] = e.target.value;
  renderBuilderEquipmentPreview();
});

document.getElementById('pb-equip-2').addEventListener('change', e => {
  builderState.equipment[1] = e.target.value;
  renderBuilderEquipmentPreview();
});

// Send rolled pilot from Random Generator into Builder
document.getElementById('btn-send-to-builder').addEventListener('click', () => {
  builderState.callsign = currentPilot.callsign;
  builderState.background = currentPilot.background;
  builderState.keepsake = currentPilot.keepsake;
  builderState.motto = currentPilot.motto;
  builderState.appearance = currentPilot.appearance;
  syncBuilderInputs();
  document.getElementById('pilot-builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast('Rolled Pilot sent to Builder!');
});

// Reset Builder
document.getElementById('btn-builder-reset').addEventListener('click', () => {
  builderState.callsign = "";
  builderState.pronouns = "";
  builderState.pilotClass = PILOT_CLASSES.core[0].name;
  builderState.startingAbilityId = "";
  builderState.equipment = ["", ""];
  builderState.background = "";
  builderState.keepsake = "";
  builderState.motto = "";
  builderState.appearance = "";
  builderState.notes = "";
  updateAbilityDropdown();
  syncBuilderInputs();
  showToast('Pilot Builder cleared.');
});

// Build exportable Pilot JSON object
function buildPilotExportObject() {
  const abilities = getStartingAbilitiesForClass(builderState.pilotClass);
  const ability = abilities.find(a => a.id === builderState.startingAbilityId) || null;
  const equipmentObjects = builderState.equipment
    .filter(Boolean)
    .map(name => {
      const item = T1_EQUIPMENT.find(e => e.name === name);
      return item
        ? { name: item.name, tech: item.tech, slots: 1, traits: item.traits, desc: item.desc }
        : { name, tech: 1, slots: 1, traits: "", desc: "" };
    });

  return {
    schema: "salvage-union-pilot-v1",
    exportedAt: new Date().toISOString(),
    callsign: builderState.callsign.trim() || "Unnamed Pilot",
    pronouns: builderState.pronouns.trim(),
    pilotClass: builderState.pilotClass,
    stats: {
      hp: { current: 10, max: 10 },
      ap: { current: 5, max: 5 },
      tp: 0,
      inventorySlots: 6
    },
    startingAbility: ability ? {
      id: ability.id,
      name: ability.name,
      tree: ability.tree,
      sourceClass: ability.className,
      description: ability.desc
    } : null,
    equipment: equipmentObjects,
    background: { value: builderState.background.trim(), used: false },
    keepsake: { value: builderState.keepsake.trim(), used: false },
    motto: { value: builderState.motto.trim(), used: false },
    appearance: builderState.appearance.trim(),
    notes: builderState.notes.trim()
  };
}

// Save to JSON
document.getElementById('btn-save-pilot-json').addEventListener('click', () => {
  const data = buildPilotExportObject();
  const safeName = (data.callsign || 'pilot').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pilot';
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `salvageunion-pilot-${safeName}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`Saved salvageunion-pilot-${safeName}.json`);
});

// Load from JSON
document.getElementById('input-load-pilot-json').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      builderState.callsign = data.callsign || "";
      builderState.pronouns = data.pronouns || "";
      if (data.pilotClass && PILOT_CLASSES.core.some(c => c.name === data.pilotClass)) {
        builderState.pilotClass = data.pilotClass;
      }
      const preferredAbilityId = data.startingAbility && data.startingAbility.id ? data.startingAbility.id : "";
      updateAbilityDropdown(preferredAbilityId);

      const loadedEq = Array.isArray(data.equipment) ? data.equipment.map(item => typeof item === 'string' ? item : item.name) : [];
      builderState.equipment = [loadedEq[0] || "", loadedEq[1] || ""];
      builderState.background = typeof data.background === 'object' && data.background ? (data.background.value || "") : (data.background || "");
      builderState.keepsake = typeof data.keepsake === 'object' && data.keepsake ? (data.keepsake.value || "") : (data.keepsake || "");
      builderState.motto = typeof data.motto === 'object' && data.motto ? (data.motto.value || "") : (data.motto || "");
      builderState.appearance = data.appearance || "";
      builderState.notes = data.notes || "";

      syncBuilderInputs();
      showToast(`Loaded Pilot: ${builderState.callsign || file.name}`);
    } catch (err) {
      showToast('Invalid Pilot JSON file.');
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

// Print to PDF
function renderPrintSheet() {
  const p = buildPilotExportObject();
  const invRows = [];
  for (let i = 0; i < 6; i++) {
    const eq = p.equipment[i];
    invRows.push(eq
      ? `<div class="border border-stone-400 rounded p-2">
           <div class="flex justify-between font-bold text-xs"><span>${i + 1}. ${escapeHtml(eq.name)}</span><span class="font-mono">T${eq.tech}</span></div>
           <div class="font-mono text-[10px] text-stone-600">${escapeHtml(eq.traits)}</div>
           <div class="text-[11px] text-stone-800">${escapeHtml(eq.desc)}</div>
         </div>`
      : `<div class="border border-dashed border-stone-400 rounded p-2 text-xs text-stone-400 font-mono">${i + 1}. ____________________________</div>`
    );
  }

  document.getElementById('print-pilot-sheet').innerHTML = `
    <div class="border-2 border-black rounded p-5 space-y-4">
      <div class="flex items-end justify-between border-b-4 border-[#E8652B] pb-2">
        <div>
          <div class="font-mono text-[10px] uppercase tracking-widest text-[#E8652B] font-bold">Salvage Union // Core Rules Pilot Sheet</div>
          <h1 class="font-display font-extrabold text-4xl uppercase leading-none mt-1">${escapeHtml(p.callsign)}</h1>
        </div>
        <div class="text-right">
          <div class="font-mono text-xs uppercase text-stone-600">Core Class</div>
          <div class="font-display font-bold text-2xl uppercase">${escapeHtml(p.pilotClass)}</div>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-3 text-center">
        <div class="border-2 border-black rounded p-2">
          <div class="font-mono text-[10px] uppercase font-bold">Hit Points</div>
          <div class="font-display font-extrabold text-2xl">10 / 10</div>
        </div>
        <div class="border-2 border-black rounded p-2">
          <div class="font-mono text-[10px] uppercase font-bold">Ability Points</div>
          <div class="font-display font-extrabold text-2xl">5 / 5</div>
        </div>
        <div class="border-2 border-black rounded p-2">
          <div class="font-mono text-[10px] uppercase font-bold">Inventory</div>
          <div class="font-display font-extrabold text-2xl">${p.equipment.length} / 6</div>
        </div>
        <div class="border-2 border-black rounded p-2">
          <div class="font-mono text-[10px] uppercase font-bold">Training Pts</div>
          <div class="font-display font-extrabold text-2xl">0</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 text-xs">
        <div class="border border-stone-400 rounded p-2.5">
          <div class="flex justify-between font-mono text-[10px] uppercase font-bold text-[#9A3B1B]">
            <span>Background (1/DT Re-roll)</span><span>[ ] Used</span>
          </div>
          <div class="mt-1 font-semibold text-sm">${escapeHtml(p.background || '—')}</div>
        </div>
        <div class="border border-stone-400 rounded p-2.5">
          <div class="flex justify-between font-mono text-[10px] uppercase font-bold text-[#9A3B1B]">
            <span>Keepsake (1/DT Re-roll)</span><span>[ ] Used</span>
          </div>
          <div class="mt-1 font-semibold text-sm">${escapeHtml(p.keepsake || '—')}</div>
        </div>
        <div class="border border-stone-400 rounded p-2.5">
          <div class="flex justify-between font-mono text-[10px] uppercase font-bold text-[#9A3B1B]">
            <span>Motto (1/DT Ally Re-roll)</span><span>[ ] Used</span>
          </div>
          <div class="mt-1 italic text-sm">${p.motto ? '&ldquo;' + escapeHtml(p.motto) + '&rdquo;' : '—'}</div>
        </div>
        <div class="border border-stone-400 rounded p-2.5">
          <div class="font-mono text-[10px] uppercase font-bold text-[#9A3B1B]">Appearance &amp; Pronouns</div>
          <div class="mt-1 text-sm">${escapeHtml(p.appearance || '—')}${p.pronouns ? ' (' + escapeHtml(p.pronouns) + ')' : ''}</div>
        </div>
      </div>

      <div class="border-2 border-black rounded p-3">
        <div class="flex justify-between items-center border-b border-stone-300 pb-1 mb-2">
          <h2 class="font-display font-bold text-lg uppercase">Starting Core Ability</h2>
          <span class="font-mono text-[10px] uppercase">${p.startingAbility ? escapeHtml(p.startingAbility.sourceClass + ' // ' + p.startingAbility.tree) : ''}</span>
        </div>
        ${p.startingAbility
          ? `<div class="text-sm font-bold">${escapeHtml(p.startingAbility.name)}</div>
             <p class="text-xs text-stone-800 mt-1">${escapeHtml(p.startingAbility.description)}</p>`
          : `<p class="text-xs text-stone-500">None selected</p>`}
      </div>

      <div>
        <h2 class="font-display font-bold text-lg uppercase border-b border-black pb-1 mb-2">Inventory (6 Slots // 1 Scrap = 3 Slots)</h2>
        <div class="grid grid-cols-2 gap-2">${invRows.join('')}</div>
      </div>

      ${p.notes ? `
        <div class="border border-stone-400 rounded p-2.5">
          <div class="font-mono text-[10px] uppercase font-bold text-[#9A3B1B]">Notes</div>
          <p class="text-xs mt-1 whitespace-pre-wrap">${escapeHtml(p.notes)}</p>
        </div>
      ` : ''}
    </div>
  `;
}

document.getElementById('btn-print-pilot-pdf').addEventListener('click', () => {
  renderPrintSheet();
  window.print();
});

// -------------------------------------------------------------------------
// 3. PILOT CLASSES EXPLORER
// -------------------------------------------------------------------------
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

// -------------------------------------------------------------------------
// 4. PILOT EQUIPMENT CATALOG (Defaulted to Tech 1)
// -------------------------------------------------------------------------
let equipTechFilter = 1;

function renderEquipment() {
  buildTechChips('equip-tech-filters', equipTechFilter, t => { equipTechFilter = t; renderEquipment(); });
  const q = document.getElementById('equip-search').value.toLowerCase();
  const filtered = PILOT_EQUIPMENT.filter(e =>
    (equipTechFilter === 0 || e.tech === equipTechFilter) &&
    (e.name.toLowerCase().includes(q) || e.traits.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q))
  );

  document.getElementById('equip-grid').innerHTML = filtered.map(e => {
    const isEquipped = builderState.equipment.includes(e.name);
    const t1ActionBtn = e.tech === 1
      ? `<button type="button" onclick="toggleCatalogT1Equipment('${e.name.replace(/'/g, "\\'")}')" class="mt-2.5 w-full py-1.5 rounded font-mono text-xs font-bold uppercase transition ${
          isEquipped
            ? 'bg-su-orange text-su-charcoal'
            : 'bg-su-charcoal text-stone-200 hover:bg-su-orange hover:text-su-charcoal border border-stone-700'
        }">${isEquipped ? '✓ Equipped on Pilot' : '+ Add to Pilot'}</button>`
      : '';

    return `
      <div class="bg-stone-50 dark:bg-stone-900/70 border ${isEquipped ? 'border-su-orange ring-1 ring-su-orange' : 'border-su-border dark:border-stone-700'} rounded p-3 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1">
            <h4 class="font-display font-bold uppercase text-base">${escapeHtml(e.name)}</h4>
            <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-su-charcoal text-su-orange">T${e.tech}</span>
          </div>
          <div class="font-mono text-[11px] text-su-rust dark:text-amber-400 mb-1.5">${escapeHtml(e.traits)}</div>
          <p class="text-xs text-stone-600 dark:text-stone-300">${escapeHtml(e.desc)}</p>
        </div>
        ${t1ActionBtn}
      </div>
    `;
  }).join('') || `<p class="text-sm text-stone-500 col-span-full">No equipment matches your filter.</p>`;
}

document.getElementById('equip-search').addEventListener('input', renderEquipment);

// Initialize Builder + Catalog
populateBuilderDropdowns();