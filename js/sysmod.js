// =========================================================================
// PAGE 4: SYSTEMS & MODULES COMPENDIUM
// =========================================================================

let smMode = 'systems';
let smTechFilter = 0;

function renderSysMod() {
  buildTechChips('sm-tech-filters', smTechFilter, t => { smTechFilter = t; renderSysMod(); });
  const q = document.getElementById('sm-search').value.toLowerCase();
  const source = smMode === 'systems' ? MECH_SYSTEMS : MECH_MODULES;
  const filtered = source.filter(item =>
    (smTechFilter === 0 || item.tech === smTechFilter) &&
    (item.name.toLowerCase().includes(q) || item.traits.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q))
  );

  document.getElementById('sm-count').textContent = `Showing ${filtered.length} ${smMode === 'systems' ? 'Mech Systems' : 'Mech Modules'}`;
  document.getElementById('sm-grid').innerHTML = filtered.map(item => `
    <div class="bg-stone-50 dark:bg-stone-900/70 border border-su-border dark:border-stone-700 rounded-lg p-3.5 flex flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <h4 class="font-display font-bold uppercase text-lg leading-tight">${item.name}</h4>
          <div class="flex gap-1 font-mono text-[10px] shrink-0">
            <span class="px-1.5 py-0.5 rounded bg-su-charcoal text-su-orange font-bold">T${item.tech}</span>
            <span class="px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 font-bold">${item.slots}${smMode === 'systems' ? 'S' : 'M'}</span>
            <span class="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 font-bold">SV ${item.sv}</span>
          </div>
        </div>
        ${smMode === 'systems' && (item.range !== '—' || item.dmg !== '—') ? `
          <div class="flex gap-2 font-mono text-[11px] mb-1.5">
            ${item.range !== '—' ? `<span class="text-sky-700 dark:text-sky-400 font-semibold">Range: ${item.range}</span>` : ''}
            ${item.dmg !== '—' ? `<span class="text-red-700 dark:text-red-400 font-semibold">DMG: ${item.dmg}</span>` : ''}
          </div>
        ` : ''}
        <div class="font-mono text-[11px] text-su-rust dark:text-amber-400 mb-1.5">${item.traits}${item.page ? ' // ' + item.page : ''}</div>
        <p class="text-xs text-stone-600 dark:text-stone-300">${item.desc}</p>
      </div>
    </div>
  `).join('') || `<p class="text-sm text-stone-500 col-span-full">No items match your search.</p>`;
}

document.getElementById('sm-toggle-sys').addEventListener('click', () => {
  smMode = 'systems';
  document.getElementById('sm-toggle-sys').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm bg-su-orange text-su-charcoal";
  document.getElementById('sm-toggle-mod').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm text-stone-600 dark:text-stone-300";
  renderSysMod();
});
document.getElementById('sm-toggle-mod').addEventListener('click', () => {
  smMode = 'modules';
  document.getElementById('sm-toggle-mod').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm bg-su-orange text-su-charcoal";
  document.getElementById('sm-toggle-sys').className = "px-3 py-1 rounded font-display font-bold uppercase text-sm text-stone-600 dark:text-stone-300";
  renderSysMod();
});
document.getElementById('sm-search').addEventListener('input', renderSysMod);
renderSysMod();
