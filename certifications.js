/**
 * Certifications & Credentials Interactive Renderer
 * Reads from window.CERTIFICATIONS_DATA (certifications-data.js).
 */
document.addEventListener('DOMContentLoaded', () => {
  const data = Array.isArray(window.CERTIFICATIONS_DATA) ? window.CERTIFICATIONS_DATA : [];
  const grid = document.getElementById('certificationsGrid');
  const filtersContainer = document.getElementById('certFilters');
  const countDisplay = document.getElementById('certCountDisplay');
  const toastEl = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');

  if (!grid || !filtersContainer) return;

  const FILTER_CATEGORIES = [
    'All',
    'Artificial Intelligence',
    'Cloud Computing',
    'Embedded Systems & VLSI',
    'Networking',
    'Professional Development'
  ];

  let activeCategory = 'All';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showCertToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastEl._certTimer);
    toastEl._certTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2600);
  }

  function copyToClipboard(text, btn) {
    const finish = () => {
      if (btn) {
        btn.classList.add('copied');
        const label = btn.querySelector('.cert-copy-label');
        if (label) label.textContent = 'Copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          if (label) label.textContent = 'Copy';
        }, 1800);
      }
      showCertToast(`Credential ID copied: ${text}`);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(finish).catch(() => fallbackCopy(text, finish));
    } else {
      fallbackCopy(text, finish);
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      onSuccess();
    } catch {
      showCertToast(`Credential ID: ${text}`);
    }
  }

  function getFiltered(category) {
    if (category === 'All') return data;
    return data.filter((item) => Array.isArray(item.categories) && item.categories.includes(category));
  }

  function renderFilters() {
    filtersContainer.innerHTML = FILTER_CATEGORIES.map((category) => {
      const count = getFiltered(category).length;
      const isActive = category === activeCategory;
      return `
        <button
          type="button"
          class="cert-filter-btn${isActive ? ' active' : ''}"
          data-category="${escapeHtml(category)}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span>${escapeHtml(category)}</span>
          <span class="cert-filter-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function renderCards() {
    const items = getFiltered(activeCategory);

    if (countDisplay) {
      const total = data.length;
      countDisplay.textContent =
        activeCategory === 'All'
          ? `Showing all ${total} credentials`
          : `Showing ${items.length} of ${total} credentials`;
    }

    if (items.length === 0) {
      grid.innerHTML = `<p class="cert-empty">No credentials found in this category yet.</p>`;
      return;
    }

    grid.innerHTML = items
      .map((cert) => {
        const metaParts = [];
        if (cert.issued) metaParts.push(`<span><strong>Issued:</strong> ${escapeHtml(cert.issued)}</span>`);
        if (cert.expires) metaParts.push(`<span><strong>Expires:</strong> ${escapeHtml(cert.expires)}</span>`);

        const categoriesHtml = (cert.categories || [])
          .map((cat) => `<span class="cert-category-pill">${escapeHtml(cat)}</span>`)
          .join('');

        const credentialRowHtml = cert.credentialId
          ? `
            <div class="cert-id-row">
              <div class="cert-id-info">
                <span class="cert-id-label">Credential ID</span>
                <code class="cert-id-value" title="${escapeHtml(cert.credentialId)}">${escapeHtml(cert.credentialId)}</code>
              </div>
              <button
                type="button"
                class="cert-copy-btn"
                data-copy-id="${escapeHtml(cert.credentialId)}"
                aria-label="Copy credential ID for ${escapeHtml(cert.title)}"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span class="cert-copy-label">Copy</span>
              </button>
            </div>
          `
          : '';

        const actions = [];
        if (cert.verificationUrl) {
          actions.push(`
            <a
              href="${escapeHtml(cert.verificationUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="cert-action-btn cert-verify-btn"
              aria-label="View credential for ${escapeHtml(cert.title)} (opens in new tab)"
            >
              <span>View Credential</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          `);
        }
        if (cert.certificateUrl) {
          actions.push(`
            <a
              href="${escapeHtml(cert.certificateUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="cert-action-btn cert-view-btn"
            >
              <span>View Certificate</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </a>
          `);
        }

        const actionsHtml = actions.length > 0 ? `<div class="cert-card-actions">${actions.join('')}</div>` : '';

        const cardUrl = cert.verificationUrl || cert.certificateUrl || '';
        const clickableAttr = cardUrl ? ` data-credential-url="${escapeHtml(cardUrl)}"` : '';

        const logoHtml = cert.logoUrl
          ? `<img
                src="${escapeHtml(cert.logoUrl)}"
                alt="${escapeHtml(cert.logoAlt || cert.issuer + ' logo')}"
                class="cert-issuer-logo"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
              >
              <span class="cert-issuer-fallback" aria-hidden="true">${escapeHtml(cert.issuerCode || 'CR')}</span>`
          : `<span class="cert-issuer-fallback is-visible" aria-hidden="true">${escapeHtml(cert.issuerCode || 'CR')}</span>`;

        return `
          <article class="cert-card${cardUrl ? ' cert-card--clickable' : ''}" data-cert-id="${escapeHtml(cert.id)}"${clickableAttr}>
            <div class="cert-card-top">
              <div class="cert-issuer-badge" style="--issuer-accent: ${escapeHtml(cert.issuerAccent || '#67E8F9')}">
                ${logoHtml}
              </div>
              <div class="cert-issuer-meta">
                <span class="cert-issuer-name">${escapeHtml(cert.issuer)}</span>
                <div class="cert-category-list">${categoriesHtml}</div>
              </div>
            </div>

            <h3 class="cert-card-title">${escapeHtml(cert.title)}</h3>

            ${metaParts.length > 0 ? `<div class="cert-dates">${metaParts.join('')}</div>` : ''}

            <div class="cert-card-footer">
              ${credentialRowHtml}
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  filtersContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.cert-filter-btn');
    if (!btn) return;
    const nextCategory = btn.getAttribute('data-category');
    if (!nextCategory || nextCategory === activeCategory) return;
    activeCategory = nextCategory;
    renderFilters();
    renderCards();
  });

  grid.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('.cert-copy-btn');
    if (copyBtn) {
      const id = copyBtn.getAttribute('data-copy-id');
      if (id) copyToClipboard(id, copyBtn);
      return;
    }

    if (event.target.closest('a, button')) return;

    const card = event.target.closest('.cert-card--clickable');
    const url = card?.getAttribute('data-credential-url');
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  });

  // Graceful fallback if any remote organization logo fails to load
  grid.addEventListener(
    'error',
    (event) => {
      const img = event.target;
      if (img && img.tagName === 'IMG' && img.classList.contains('cert-issuer-logo')) {
        img.classList.add('is-broken');
        const fallback = img.parentElement?.querySelector('.cert-issuer-fallback');
        if (fallback) fallback.classList.add('is-visible');
      }
    },
    true
  );

  renderFilters();
  renderCards();
});
