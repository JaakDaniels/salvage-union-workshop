// =========================================================================
// SHARED UTILITIES, THEME TOGGLE & FILTER CHIPS
// =========================================================================

const rand = arr => arr[Math.floor(Math.random() * arr.length)];
const d20 = () => Math.floor(Math.random() * 20) + 1;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label || 'Copied to clipboard!');
    }).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(label || 'Copied to clipboard!');
  } catch (e) {
    showToast('Unable to copy automatically.');
  }
  document.body.removeChild(ta);
}

function buildTechChips(containerId, currentVal, onSelect) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const chips = [0, 1, 2, 3, 4, 5, 6];
  el.innerHTML = chips.map(t => `
    <button data-t="${t}" class="px-2.5 py-1 rounded font-mono text-xs font-bold transition ${currentVal === t ? 'bg-su-orange text-su-charcoal' : 'bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'}">
      ${t === 0 ? 'ALL' : 'T' + t}
    </button>
  `).join('');
  el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => onSelect(parseInt(b.dataset.t))));
}

// Persistent Light / Dark Mode across pages
(function initTheme() {
  const savedTheme = localStorage.getItem('su_theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    function syncThemeButton() {
      const isDark = document.documentElement.classList.contains('dark');
      const icon = document.getElementById('theme-icon');
      const label = document.getElementById('theme-label');
      if (icon) icon.textContent = isDark ? '☾' : '☀';
      if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }

    syncThemeButton();

    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('su_theme', isDark ? 'dark' : 'light');
      syncThemeButton();
    });
  });
})();
