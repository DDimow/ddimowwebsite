(() => {
  const languages = {
    de: { name: 'Deutsch', page: 'index.html', label: 'Sprache wählen' },
    bg: { name: 'Български', page: 'bg.html', label: 'Избор на език' },
    en: { name: 'English', page: 'en.html', label: 'Choose language' }
  };

  function init() {
    const host = document.getElementById('language');
    if (!host) return;
    const code = document.documentElement.lang.split('-')[0];
    const current = languages[code] || languages.de;
    host.innerHTML = `
      <button type="button" aria-controls="language-links" aria-expanded="false"
              title="${current.label}">
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <ellipse cx="12" cy="12" rx="4.3" ry="10"/>
          <path d="M2 12h20"/>
        </svg>
        <span class="lang-full">${current.name}</span>
        <span class="lang-short">${code.toUpperCase()}</span>
        <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5"/>
        </svg>
      </button>
      <nav id="language-links" aria-label="${current.label}" hidden>
        ${Object.entries(languages).map(([id, language]) => `
          <a lang="${id}" hreflang="${id}" href="${language.page}"
             ${language === current ? 'aria-current="page"' : ''}>
            ${language.name}
            ${language === current ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m2 8 4 4 8-8"/>
            </svg>` : ''}
          </a>`).join('')}
      </nav>`;

    const button = host.querySelector('button');
    const panel = host.querySelector('nav');
    const links = Array.from(panel.querySelectorAll('a'));
    function syncLinks() {
      for (const link of links) link.hash = host.closest("header")?.dataset.chapter ?? location.hash;
    }
    function show(open) {
      if (open) syncLinks();
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    }
    button.addEventListener('click', () => show(panel.hidden));
    host.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        show(false);
        button.focus();
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const down = event.key === 'ArrowDown';
        const index = links.indexOf(event.target);
        show(true);
        const next = index < 0 ? (down ? 0 : links.length - 1)
          : (index + (down ? 1 : -1) + links.length) % links.length;
        links[next].focus();
      }
    });
    document.addEventListener('click', event => {
      if (!host.contains(event.target)) show(false);
    });
    host.addEventListener('focusout', event => {
      if (!host.contains(event.relatedTarget)) show(false);
    });
    panel.addEventListener('click', event => {
      if (event.target.closest('[aria-current]')) {
        event.preventDefault();
        show(false);
        button.focus();
      }
    });
    window.addEventListener('hashchange', syncLinks);
    syncLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else init();
})();
