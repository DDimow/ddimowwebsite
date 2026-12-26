const header = document.querySelector('header');
const menu = header.querySelector('.mobile');
const sections = [...document.querySelectorAll('article, footer')];
const links = header.querySelectorAll('nav a[href^="#"]');

document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

// Keep the active chapter when switching languages, even after manual scrolling.
function updateHeader() {
  header.classList.toggle('pinned', window.scrollY > 24);
  const marker = window.innerHeight * 0.4;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? sections.at(-1) : sections.filter(section =>
    section.getBoundingClientRect().top <= marker).at(-1);
  const chapter = active ? '#' + active.id : '';
  if (header.dataset.chapter === chapter) return;
  header.dataset.chapter = chapter;
  for (const link of links) {
    if (link.hash === chapter) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
window.addEventListener('load', updateHeader);
updateHeader();
