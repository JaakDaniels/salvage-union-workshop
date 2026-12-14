// =========================================================================
// PAGE 1: INTERACTIVE d20 & REACTOR PUSH SIMULATOR
// =========================================================================

let hasRolled = false;
let hasPushedThisRoll = false;

const inputHeat = document.getElementById('input-heat');
const inputHeatCap = document.getElementById('input-heat-cap');
const heatBar = document.getElementById('heat-bar');
const btnPush = document.getElementById('btn-push');
const heatOut = document.getElementById('heat-check-output');

function updateHeatUI() {
  const heat = Math.max(0, parseInt(inputHeat.value) || 0);
  const cap = Math.max(1, parseInt(inputHeatCap.value) || 8);
  const pct = Math.min(100, Math.round((heat / cap) * 100));
  heatBar.style.width = pct + '%';
  btnPush.disabled = !hasRolled || hasPushedThisRoll || (heat + 2 > cap);
}

function evaluateCoreRoll(val) {
  if (val === 20) return { label: "20 — NAILED IT! (OUTSTANDING SUCCESS)", cls: "bg-emerald-600 text-white border-emerald-400", desc: "You overcome the odds! Gain an additional bonus of your choice. If attacking, gain a bonus or deal 2× DMG." };
  if (val >= 11) return { label: "11–19 — SUCCESS", cls: "bg-sky-600 text-white border-sky-400", desc: "You achieve your goal without compromise. Attacks hit and deal normal DMG." };
  if (val >= 6) return { label: "6–10 — TOUGH CHOICE", cls: "bg-amber-500 text-su-charcoal border-amber-300", desc: "Choose between Success with consequences (e.g. ½ DMG or take 2 SP/HP) OR Failure without extra consequences." };
  if (val >= 2) return { label: "2–5 — FAILURE", cls: "bg-orange-600 text-white border-orange-400", desc: "You fail and face a setback of the Mediator's choice. Attacks miss the target." };
  return { label: "1 — CASCADE FAILURE", cls: "bg-red-700 text-white border-red-400", desc: "Something goes terribly wrong! Suffer a severe setback. Attacks miss and suffer a setback." };
}

function performRoll(isPush = false) {
  const val = d20();
  const dieBox = document.getElementById('die-box');
  dieBox.classList.remove('die-pop');
  void dieBox.offsetWidth;
  dieBox.classList.add('die-pop');

  document.getElementById('die-value').textContent = val;
  const res = evaluateCoreRoll(val);
  const badge = document.getElementById('roll-badge');
  badge.className = "inline-block px-3 py-1 rounded font-display font-bold uppercase tracking-wider text-sm border " + res.cls;
  badge.textContent = (isPush ? "[PUSHED] " : "") + res.label;
  document.getElementById('roll-desc').textContent = res.desc;

  hasRolled = true;
  if (isPush) {
    hasPushedThisRoll = true;
    const newHeat = (parseInt(inputHeat.value) || 0) + 2;
    inputHeat.value = newHeat;
    runHeatCheck();
  } else {
    hasPushedThisRoll = false;
    heatOut.classList.add('hidden');
  }
  updateHeatUI();
}

function runHeatCheck() {
  const heat = parseInt(inputHeat.value) || 0;
  const roll = d20();
  heatOut.classList.remove('hidden');
  if (roll === 20 || roll > heat) {
    heatOut.className = "rounded p-3 text-xs font-mono border bg-emerald-950/60 border-emerald-600 text-emerald-200";
    heatOut.innerHTML = `<strong>HEAT CHECK PASSED:</strong> Rolled <strong>${roll}</strong> vs Heat ${heat}. Reactor holds steady.`;
  } else {
    const ov = d20();
    let ovText = "";
    if (ov === 20) ovText = "20 — Reactor Overdrive: Extra action this turn or free Push within 10 min!";
    else if (ov >= 11) ovText = `11–19 — Reactor Overheat: Shutdown (Vulnerable) until end of next turn & take ${heat} SP DMG.`;
    else if (ov >= 6) ovText = "6–10 — Module Overload: A random Module on your Mech is DESTROYED.";
    else if (ov >= 2) ovText = "2–5 — System Overload: A random System on your Mech is DESTROYED.";
    else ovText = "1 — REACTOR MELTDOWN: Mech, parts & cargo DESTROYED! Close Range takes Max Heat Cap SP DMG & area Irradiated!";
    heatOut.className = "rounded p-3 text-xs font-mono border bg-red-950/70 border-red-500 text-red-200";
    heatOut.innerHTML = `<strong>HEAT CHECK FAILED!</strong> Rolled <strong>${roll}</strong> (&le; Heat ${heat}).<br><span class="text-amber-300">Reactor Overload Roll (${ov}):</span> ${ovText}`;
  }
}

document.getElementById('btn-roll').addEventListener('click', () => performRoll(false));
btnPush.addEventListener('click', () => performRoll(true));
document.getElementById('btn-heat-check').addEventListener('click', runHeatCheck);
document.getElementById('btn-vent-heat').addEventListener('click', () => {
  inputHeat.value = 0;
  heatOut.classList.add('hidden');
  updateHeatUI();
});
inputHeat.addEventListener('input', updateHeatUI);
inputHeatCap.addEventListener('input', updateHeatUI);
