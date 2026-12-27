/**
 * Interactive Engineering Skills Explorer
 * Progressively enhances existing .skill-badge elements in #skills.
 */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.SKILLS_EXPLORER_DATA || {};
  const skillsSection = document.getElementById('skills');
  const modal = document.getElementById('skillExplorerModal');
  const modalBody = document.getElementById('skillExplorerBody');
  const closeBtn = document.getElementById('skillExplorerClose');

  if (!skillsSection || !modal || !modalBody) return;

  const badges = Array.from(skillsSection.querySelectorAll('.skill-badge'));
  const skillKeys = badges.map((b) => b.textContent.trim()).filter((k) => Object.prototype.hasOwnProperty.call(data, k));

  let activeIndex = -1;
  let lastTriggerEl = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Add subtle helper note below .skills-lead
  const skillsLead = skillsSection.querySelector('.skills-lead');
  if (skillsLead && !skillsSection.querySelector('.skills-explorer-hint')) {
    const hint = document.createElement('p');
    hint.className = 'skills-explorer-hint';
    hint.textContent = 'Select any skill below to explore core concepts, practical applications, and communication flows.';
    skillsLead.insertAdjacentElement('afterend', hint);
  }

  // Make every existing .skill-badge interactive without renaming or removing it
  badges.forEach((badge) => {
    const name = badge.textContent.trim();
    if (!data[name]) return;

    badge.classList.add('skill-badge--interactive');
    badge.setAttribute('role', 'button');
    badge.setAttribute('tabindex', '0');
    badge.setAttribute('aria-label', `Explore ${name} details`);
    badge.dataset.skillKey = name;

    const openHandler = () => {
      lastTriggerEl = badge;
      openSkill(name);
    };

    badge.addEventListener('click', openHandler);
    badge.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });
  });

  function renderModalContent(skillName) {
    const entry = data[skillName];
    if (!entry) return;

    const idx = skillKeys.indexOf(skillName);
    activeIndex = idx;

    const flowHtml =
      Array.isArray(entry.flow) && entry.flow.length > 0
        ? `
          <div class="se-flow-section">
            <h4 class="se-subheading">Signal / Architecture Flow</h4>
            <div class="se-flow-track" role="list">
              ${entry.flow
                .map(
                  (step, i) => `
                  <span class="se-flow-node" role="listitem">${escapeHtml(step)}</span>
                  ${i < entry.flow.length - 1 ? '<span class="se-flow-arrow" aria-hidden="true">&rarr;</span>' : ''}
                `
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const learnedHtml = (entry.learned || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const appsHtml = (entry.applications || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const relatedHtml = (entry.related || [])
      .map((rel) => {
        const exists = Boolean(data[rel]);
        return exists
          ? `<button type="button" class="se-related-chip" data-jump-skill="${escapeHtml(rel)}">${escapeHtml(rel)}</button>`
          : `<span class="se-related-chip is-static">${escapeHtml(rel)}</span>`;
      })
      .join('');

    const total = skillKeys.length;
    const positionLabel = idx >= 0 ? `${idx + 1} / ${total}` : '';

    modalBody.innerHTML = `
      <div class="se-header">
        <div class="se-meta-row">
          <span class="se-category-pill">${escapeHtml(entry.category)}</span>
          <span class="se-tag-pill">${escapeHtml(entry.tag)}</span>
        </div>
        <h3 class="se-title" id="skillExplorerTitle">${escapeHtml(skillName)}</h3>
        <p class="se-overview">${escapeHtml(entry.overview)}</p>
      </div>

      ${flowHtml}

      <div class="se-columns">
        <div class="se-panel">
          <h4 class="se-subheading">Core Concepts Learned</h4>
          <ul class="se-list">${learnedHtml}</ul>
        </div>
        <div class="se-panel">
          <h4 class="se-subheading">Practical Applications</h4>
          <ul class="se-list">${appsHtml}</ul>
        </div>
      </div>

      ${
        relatedHtml
          ? `
        <div class="se-related-section">
          <h4 class="se-subheading">Related Technologies</h4>
          <div class="se-related-list">${relatedHtml}</div>
        </div>
      `
          : ''
      }

      <div class="se-nav-bar">
        <button type="button" class="se-nav-btn" data-nav="prev" aria-label="Previous skill">&larr; Previous</button>
        <span class="se-position">${positionLabel}</span>
        <button type="button" class="se-nav-btn" data-nav="next" aria-label="Next skill">Next &rarr;</button>
      </div>
    `;

    // Bind related chip jumps & prev/next controls
    modalBody.querySelectorAll('[data-jump-skill]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = chip.getAttribute('data-jump-skill');
        if (target && data[target]) {
          renderModalContent(target);
          modal.querySelector('.skill-explorer-dialog')?.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    modalBody.querySelector('[data-nav="prev"]')?.addEventListener('click', stepPrev);
    modalBody.querySelector('[data-nav="next"]')?.addEventListener('click', stepNext);
  }

  function stepPrev() {
    if (skillKeys.length === 0) return;
    const nextIdx = (activeIndex - 1 + skillKeys.length) % skillKeys.length;
    renderModalContent(skillKeys[nextIdx]);
    modal.querySelector('.skill-explorer-dialog')?.scrollTo({ top: 0 });
  }

  function stepNext() {
    if (skillKeys.length === 0) return;
    const nextIdx = (activeIndex + 1) % skillKeys.length;
    renderModalContent(skillKeys[nextIdx]);
    modal.querySelector('.skill-explorer-dialog')?.scrollTo({ top: 0 });
  }

  function openSkill(skillName) {
    renderModalContent(skillName);
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.skill-explorer-dialog')?.scrollTo({ top: 0 });
    closeBtn?.focus({ preventScroll: true });
  }

  function closeSkill() {
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  closeBtn?.addEventListener('click', closeSkill);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeSkill();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('active')) return;
    if (event.key === 'Escape') {
      closeSkill();
    } else if (event.key === 'ArrowLeft') {
      stepPrev();
    } else if (event.key === 'ArrowRight') {
      stepNext();
    }
  });
});
