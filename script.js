let currentFilter = 'all';
let searchQuery = '';
let searchDebounceTimer = null;

function showToast(message, isError = false) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const borderClass = isError ? 'border-rose-400/50 text-rose-200' : 'border-sky-400/40 text-sky-200';
  const icon = isError
    ? '<span class="text-rose-400 font-bold">!</span>'
    : '<span class="text-emerald-400 font-bold">✓</span>';

  toast.className = `toast-enter flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/95 border ${borderClass} text-xs font-medium shadow-xl backdrop-blur-md`;
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

function copySha(sha, btn) {
  const onSuccess = () => {
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Copied';
    btn.classList.add('border-emerald-500/50', 'text-emerald-300', 'bg-emerald-500/10');
    showToast('SHA256 checksum copied to clipboard');

    setTimeout(() => {
      btn.innerHTML = original;
      btn.classList.remove('border-emerald-500/50', 'text-emerald-300', 'bg-emerald-500/10');
    }, 1600);
  };

  const onFail = () => {
    showToast('Failed to copy SHA256. Copy manually from the box.', true);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(sha).then(onSuccess).catch(() => {
      if (fallbackCopyText(sha)) onSuccess();
      else onFail();
    });
  } else if (fallbackCopyText(sha)) {
    onSuccess();
  } else {
    onFail();
  }
}

function updateTabIndicator(activeBtn) {
  const indicator = document.getElementById('tab-indicator');
  if (!activeBtn || !indicator) return;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function attachSpotlight() {
  document.querySelectorAll('.release-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}

function getSortedReleases() {
  return [...(typeof RELEASES !== 'undefined' ? RELEASES : [])].sort((a, b) => {
    const dateDiff = new Date(b.date) - new Date(a.date);
    if (dateDiff !== 0) return dateDiff;
    return String(a.id).localeCompare(String(b.id));
  });
}

function renderReleases({ animate = true } = {}) {
  const container = document.getElementById('releases-container');
  const q = searchQuery.trim().toLowerCase();
  const sorted = getSortedReleases();
  const latestId = sorted[0]?.id;

  const filtered = sorted.filter(item => {
    const matchesCat = currentFilter === 'all' || item.category === currentFilter;
    if (!matchesCat) return false;
    if (!q) return true;

    const haystack = [
      item.id,
      item.title,
      item.version,
      item.author,
      item.badge,
      item.device,
      item.androidSupport,
      item.notes,
      ...(item.keywords || []),
      ...(item.highlights || [])
    ].join(' ').toLowerCase();

    return haystack.includes(q);
  });

  if (!filtered.length) {
    container.innerHTML = `
      <div class="rounded-2xl border border-border bg-surface backdrop-blur-md p-10 text-center space-y-2">
        <div class="text-slate-300 font-semibold text-sm">No matching releases found</div>
        <p class="text-xs text-slate-400">Try keywords like <code class="text-sky-400">2.20 GHz</code>, <code class="text-sky-400">OFox</code>, <code class="text-sky-400">PBRP</code>, or <code class="text-sky-400">LTO</code>.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map((item, idx) => {
    const isKernel = item.category === 'kernel';
    const catBadgeClass = isKernel
      ? 'bg-blue-500/15 text-sky-300 border-blue-400/30'
      : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';

    const hasUrl = Boolean(item.downloadUrl && item.downloadUrl.trim());
    const lowerUrl = (item.downloadUrl || '').toLowerCase();
    const isImg = lowerUrl.endsWith('.img');
    const isZip = lowerUrl.endsWith('.zip');
    const dlLabel = isImg ? 'Download IMG' : (isZip ? 'Download ZIP' : 'Open Release');

    const mirrorBtn = item.mirrorUrl && item.mirrorUrl.trim()
      ? `<a href="${item.mirrorUrl}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-900/90 hover:bg-slate-800 border border-border text-slate-300 transition shrink-0">
           Release Tag
         </a>`
      : '';

    const actionBtn = hasUrl
      ? `<a href="${item.downloadUrl}" target="_blank" rel="noopener noreferrer"
            class="btn-primary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-blue-600/25 shrink-0">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"/></svg>
           ${dlLabel}
         </a>`
      : `<span class="px-4 py-2 rounded-xl text-xs font-medium bg-slate-900 border border-border text-slate-400 cursor-not-allowed">
           Link Pending
         </span>`;

    const latestBadge = item.id === latestId
      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
           LATEST
         </span>`
      : '';

    const authorHtml = item.author && item.author.trim()
      ? `<span class="mx-1.5 text-slate-600">•</span>Author: <span class="text-sky-300 font-medium">${item.author}</span>`
      : '';

    const highlightsHtml = (item.highlights || []).map(h =>
      `<li class="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
         <span class="mt-1.5 h-1.5 w-1.5 rounded-full ${isKernel ? 'bg-sky-400' : 'bg-emerald-400'} shrink-0"></span>
         <span>${h}</span>
       </li>`
    ).join('');

    const animClass = animate ? '' : 'no-anim';
    const animStyle = animate ? `style="animation-delay: ${Math.min(idx * 45, 300)}ms"` : '';

    return `
      <article ${animStyle}
               class="release-card ${animClass} rounded-2xl border border-border bg-surface backdrop-blur-md p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border ${catBadgeClass}">
                ${item.category}
              </span>
              ${latestBadge}
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide bg-slate-800/90 text-slate-300 border border-border">
                ${item.badge}
              </span>
              <span class="text-xs font-mono text-slate-400">${item.date} • ${item.size}</span>
            </div>
            <h2 class="text-base sm:text-lg font-bold text-white tracking-tight">${item.title}</h2>
            <p class="text-xs text-slate-400">
              Version: <code class="font-mono text-slate-200">${item.version}</code>
              ${authorHtml}
              <span class="mx-1.5 text-slate-600">•</span>
              Target: <span class="text-slate-300">${item.androidSupport}</span>
            </p>
          </div>
          <div class="flex items-center gap-2 self-start">
            ${mirrorBtn}
            ${actionBtn}
          </div>
        </div>

        <ul class="space-y-1.5 pl-0.5">
          ${highlightsHtml}
        </ul>

        <div class="pt-3 border-t border-border flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[11px] font-mono uppercase text-slate-400 shrink-0">SHA256:</span>
            <code class="font-mono text-xs text-slate-300 bg-slate-950/80 border border-border px-2.5 py-1 rounded-lg truncate max-w-[210px] sm:max-w-md">
              ${item.sha256}
            </code>
            <button type="button" onclick="copySha('${item.sha256}', this)"
                    class="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 border border-border text-slate-200 transition shrink-0">
              Copy
            </button>
          </div>
          <p class="text-xs italic text-slate-400">${item.notes || ''}</p>
        </div>
      </article>`;
  }).join('');

  attachSpotlight();
}

function applyFilter(filter, { updateHash = true } = {}) {
  const valid = ['all', 'kernel', 'recovery'];
  currentFilter = valid.includes(filter) ? filter : 'all';

  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(b => {
    const isActive = b.dataset.filter === currentFilter;
    b.setAttribute('aria-pressed', String(isActive));
    b.classList.toggle('text-white', isActive);
    b.classList.toggle('text-slate-400', !isActive);
  });

  const activeBtn = document.querySelector(`.filter-btn[data-filter="${currentFilter}"]`);
  updateTabIndicator(activeBtn);
  renderReleases({ animate: true });

  if (updateHash) {
    history.replaceState(null, '', currentFilter === 'all' ? '#all' : `#${currentFilter}`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof SITE_CONFIG !== 'undefined') {
    document.getElementById('brand-name').textContent = SITE_CONFIG.brandName;
    document.getElementById('brand-tagline').textContent = SITE_CONFIG.tagline;
    document.getElementById('github-link').href = SITE_CONFIG.githubUrl;
    document.getElementById('telegram-link').href = SITE_CONFIG.telegramUrl;
    document.getElementById('warning-banner-text').textContent = SITE_CONFIG.warningBanner;
    document.getElementById('footer-maintainer').textContent = SITE_CONFIG.maintainer;
  }

  if (typeof RELEASES !== 'undefined') {
    document.getElementById('count-all').textContent = RELEASES.length;
    document.getElementById('count-kernel').textContent = RELEASES.filter(r => r.category === 'kernel').length;
    document.getElementById('count-recovery').textContent = RELEASES.filter(r => r.category === 'recovery').length;
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');

  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    clearBtn.classList.toggle('hidden', !searchQuery);
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      renderReleases({ animate: false });
    }, 175);
  });

  clearBtn.addEventListener('click', () => {
    clearTimeout(searchDebounceTimer);
    searchInput.value = '';
    searchQuery = '';
    clearBtn.classList.add('hidden');
    renderReleases({ animate: false });
    searchInput.focus();
  });

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  applyFilter(initialHash || 'all', { updateHash: false });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '').toLowerCase();
    applyFilter(h || 'all', { updateHash: false });
  });

  window.addEventListener('resize', () => {
    updateTabIndicator(document.querySelector(`.filter-btn[data-filter="${currentFilter}"]`));
  });
});