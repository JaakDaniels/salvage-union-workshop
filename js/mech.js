// =========================================================================
// PAGE 3: MECH WORKSHOP (BUILDER & CHASSIS COMPENDIUM)
// =========================================================================

const T1_CHASSIS = MECH_CHASSIS.filter(c => c.tech === 1);
const T1_SYSTEMS = MECH_SYSTEMS.filter(s => s.tech === 1);
const T1_MODULES = MECH_MODULES.filter(m => m.tech === 1);

const mechBuild = {
  chassisIndex: 0,
  systems: [],
  modules: []
};

const chassisSelect = document.getElementById('mb-chassis-select');
chassisSelect.innerHTML = T1_CHASSIS.map((c, i) => `<option value="${i}">${c.name} (SV: ${c.sv} Scrap | ${c.sys} Sys | ${c.mod} Mod)</option>`).join('');
chassisSelect.addEventListener('change', e => {
  mechBuild.chassisIndex = parseInt(e.target.value);
  renderMechBuilder();
});

document.getElementById('btn-rand-pattern').addEventListener('click', () => {
  document.getElementById('mb-pattern').value = rand(MECH_PATTERNS);
});
document.getElementById('btn-rand-quirk').addEventListener('click', () => {
  document.getElementById('mb-quirk').value = rand(MECH_QUIRKS);
});
document.getElementById('btn-reset-mech').addEventListener('click', () => {
  mechBuild.systems = [];
  mechBuild.modules = [];
  renderMechBuilder();
});

window.addT1System = function(idx) {
  mechBuild.systems.push(T1_SYSTEMS[idx]);
  renderMechBuilder();
};
window.removeT1System = function(idx) {
  mechBuild.systems.splice(idx, 1);
  renderMechBuilder();
};
window.addT1Module = function(idx) {
  mechBuild.modules.push(T1_MODULES[idx]);
  renderMechBuilder();
};
window.removeT1Module = function(idx) {
  mechBuild.modules.splice(idx, 1);
  renderMechBuilder();
};

function renderMechBuilder() {
  const ch = T1_CHASSIS[mechBuild.chassisIndex];
  const sysScrap = mechBuild.systems.reduce((a, s) => a + s.sv, 0);
  const modScrap = mechBuild.modules.reduce((a, m) => a + m.sv, 0);
  const totalScrap = ch.sv + sysScrap + modScrap;
  const sysSlots = mechBuild.systems.reduce((a, s) => a + s.slots, 0);
  const modSlots = mechBuild.modules.reduce((a, m) => a + m.slots, 0);
  const extraCargo = mechBuild.systems.reduce((a, s) => a + (s.cargoBonus || 0), 0);
  const totalCargo = ch.cargo + extraCargo;

  const scrapEl = document.getElementById('mb-scrap');
  scrapEl.textContent = `${totalScrap} / 20`;
  scrapEl.className = `font-display font-extrabold text-2xl ${totalScrap > 20 ? 'text-red-500' : 'text-su-orange'}`;

  const sysEl = document.getElementById('mb-sys-slots');
  sysEl.textContent = `${sysSlots} / ${ch.sys}`;
  sysEl.className = `font-display font-extrabold text-2xl ${sysSlots > ch.sys ? 'text-red-500' : 'text-white'}`;

  const modEl = document.getElementById('mb-mod-slots');
  modEl.textContent = `${modSlots} / ${ch.mod}`;
  modEl.className = `font-display font-extrabold text-2xl ${modSlots > ch.mod ? 'text-red-500' : 'text-white'}`;

  document.getElementById('mb-sp').textContent = ch.sp;
  document.getElementById('mb-ep').textContent = ch.ep;
  document.getElementById('mb-heat').textContent = ch.heat;
  document.getElementById('mb-cargo').textContent = totalCargo;

  // Warnings
  const warnings = [];
  if (totalScrap > 20) warnings.push("⚠ Over 20 Tech 1 Scrap starting budget!");
  if (sysSlots > ch.sys) warnings.push(`⚠ System Slots exceeded (${sysSlots}/${ch.sys})!`);
  if (modSlots > ch.mod) warnings.push(`⚠ Module Slots exceeded (${modSlots}/${ch.mod})!`);
  const hasLoco = ch.name === "Mazona" || mechBuild.systems.some(s => s.name === "Locomotion System");
  if (!hasLoco) warnings.push("⚠ No Locomotion System mounted — this Mech is Immobile!");
  const hasComms = mechBuild.modules.some(m => m.name === "Comms Module");
  if (!hasComms) warnings.push("ℹ Recommended: Install a Comms Module (1 SV) to talk to allies from your Mech.");

  document.getElementById('mb-warnings').innerHTML = warnings.map(w => `
    <div class="text-xs font-mono px-3 py-1.5 rounded ${w.startsWith('⚠') ? 'bg-red-950/70 border border-red-600 text-red-200' : 'bg-amber-950/60 border border-amber-600 text-amber-200'}">${w}</div>
  `).join('');

  document.getElementById('mb-chassis-info').innerHTML = `<strong>${ch.name}</strong> (SV ${ch.sv}) — ${ch.ability}`;

  // Installed Lists
  document.getElementById('mb-installed-sys').innerHTML = mechBuild.systems.length
    ? mechBuild.systems.map((s, i) => `
        <div class="flex items-center justify-between bg-stone-800 px-2.5 py-1.5 rounded">
          <span>${s.name} <span class="text-stone-400 font-mono">(${s.slots}S / ${s.sv}SV)</span></span>
          <button onclick="removeT1System(${i})" class="text-red-400 hover:text-red-300 font-mono font-bold px-1">&times;</button>
        </div>`).join('')
    : `<div class="text-stone-500 italic">No Systems mounted.</div>`;

  document.getElementById('mb-installed-mod').innerHTML = mechBuild.modules.length
    ? mechBuild.modules.map((m, i) => `
        <div class="flex items-center justify-between bg-stone-800 px-2.5 py-1.5 rounded">
          <span>${m.name} <span class="text-stone-400 font-mono">(${m.slots}M / ${m.sv}SV)</span></span>
          <button onclick="removeT1Module(${i})" class="text-red-400 hover:text-red-300 font-mono font-bold px-1">&times;</button>
        </div>`).join('')
    : `<div class="text-stone-500 italic">No Modules installed.</div>`;

  // Pickers
  document.getElementById('mb-picker-sys').innerHTML = T1_SYSTEMS.map((s, i) => `
    <div class="flex items-center justify-between bg-stone-800/80 hover:bg-stone-800 px-2.5 py-1.5 rounded text-xs gap-2">
      <div class="min-w-0">
        <div class="font-semibold text-white truncate">${s.name}</div>
        <div class="font-mono text-[10px] text-stone-400">${s.slots} Slots | ${s.sv} Scrap ${s.dmg !== '—' ? '| ' + s.dmg : ''}</div>
      </div>
      <button onclick="addT1System(${i})" class="shrink-0 px-2.5 py-1 rounded bg-su-orange hover:bg-su-orangeDark text-su-charcoal font-mono font-bold">+ Add</button>
    </div>
  `).join('');

  document.getElementById('mb-picker-mod').innerHTML = T1_MODULES.map((m, i) => `
    <div class="flex items-center justify-between bg-stone-800/80 hover:bg-stone-800 px-2.5 py-1.5 rounded text-xs gap-2">
      <div class="min-w-0">
        <div class="font-semibold text-white truncate">${m.name}</div>
        <div class="font-mono text-[10px] text-stone-400">${m.slots} Slot | ${m.sv} Scrap</div>
      </div>
      <button onclick="addT1Module(${i})" class="shrink-0 px-2.5 py-1 rounded bg-su-orange hover:bg-su-orangeDark text-su-charcoal font-mono font-bold">+ Add</button>
    </div>
  `).join('');
}

document.getElementById('btn-copy-mech').addEventListener('click', () => {
  const ch = T1_CHASSIS[mechBuild.chassisIndex];
  const pattern = document.getElementById('mb-pattern').value.trim() || 'Custom Pattern';
  const quirk = document.getElementById('mb-quirk').value.trim() || 'None';
  const sysScrap = mechBuild.systems.reduce((a, s) => a + s.sv, 0);
  const modScrap = mechBuild.modules.reduce((a, m) => a + m.sv, 0);
  const extraCargo = mechBuild.systems.reduce((a, s) => a + (s.cargoBonus || 0), 0);
  const txt = [
    `=== ${pattern.toUpperCase()} ${ch.name.toUpperCase()} (TECH 1) ===`,
    `SP: ${ch.sp} | EP: ${ch.ep} | Heat Cap: ${ch.heat} | Cargo: ${ch.cargo + extraCargo}`,
    `Scrap Spent: ${ch.sv + sysScrap + modScrap} / 20`,
    `Chassis Ability: ${ch.ability}`,
    `Quirk: ${quirk}`,
    `Systems: ${mechBuild.systems.map(s => s.name).join(', ') || 'None'}`,
    `Modules: ${mechBuild.modules.map(m => m.name).join(', ') || 'None'}`
  ].join('\n');
  copyText(txt, 'Mech build summary copied!');
});
renderMechBuilder();

// Chassis Compendium
let chassisTechFilter = 0;
function renderChassisCompendium() {
  buildTechChips('chassis-tech-filters', chassisTechFilter, t => { chassisTechFilter = t; renderChassisCompendium(); });
  const q = document.getElementById('chassis-search').value.toLowerCase();
  const filtered = MECH_CHASSIS.filter(c =>
    (chassisTechFilter === 0 || c.tech === chassisTechFilter) &&
    (c.name.toLowerCase().includes(q) || c.ability.toLowerCase().includes(q) || c.lore.toLowerCase().includes(q))
  );
  document.getElementById('chassis-grid').innerHTML = filtered.map(c => `
    <div class="bg-stone-50 dark:bg-stone-900/80 border border-su-border dark:border-stone-700 rounded-lg p-4 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 border-b border-su-border dark:border-stone-700 pb-2 mb-2.5">
          <h3 class="font-display font-extrabold text-xl uppercase tracking-wide">${c.name}</h3>
          <div class="flex gap-1.5 font-mono text-xs">
            <span class="px-2 py-0.5 rounded bg-su-charcoal text-su-orange font-bold">T${c.tech}</span>
            <span class="px-2 py-0.5 rounded bg-stone-200 dark:bg-stone-800 font-bold">SV ${c.sv}</span>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px] mb-3">
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">SP</span> <strong>${c.sp}</strong></div>
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">EP</span> <strong>${c.ep}</strong></div>
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">HEAT</span> <strong>${c.heat}</strong></div>
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">SYS</span> <strong>${c.sys}</strong></div>
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">MOD</span> <strong>${c.mod}</strong></div>
          <div class="bg-stone-200/70 dark:bg-stone-800 rounded py-1"><span class="text-stone-500">CRG</span> <strong>${c.cargo}</strong></div>
        </div>
        <p class="text-xs font-semibold text-su-rust dark:text-amber-400 mb-1.5">${c.ability}</p>
        <p class="text-xs text-stone-600 dark:text-stone-400">${c.lore}</p>
      </div>
    </div>
  `).join('') || `<p class="text-sm text-stone-500 col-span-full">No chassis matches your filter.</p>`;
}
document.getElementById('chassis-search').addEventListener('input', renderChassisCompendium);
renderChassisCompendium();
