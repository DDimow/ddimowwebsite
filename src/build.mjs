import {writeFileSync, mkdirSync, cpSync} from 'node:fs';
import {content} from './content.mjs';

const pages = {de:'index.html', bg:'bg.html', en:'en.html'};
const ids = ['about','politics','donau','career'];
const arrow = (direction='') => `<svg class="arrow ${direction}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>`;
const linkedIn = 'https://www.linkedin.com/in/daniel-dimov';
for (const [lang, c] of Object.entries(content)) {
  const bg = lang === 'bg';
  const association = bg ? 'Дунав NRW' : 'Donau NRW';
  const donau = 'https://www.donau-nrw.de/' + (bg ? '' : 'de/home-bg/');
  const external = (name, url) => `<a class="out" href="${url}" rel="noreferrer">${name} ${arrow('external')}</a>`;
  const logo = `<a href="#top" class="brand" aria-label="${c.name}"><img src="assets/mark.svg" width="70" height="49" alt=""></a>`;
  const nav = c.nav.map((name,i)=>`<a href="#${ids[i]}">${name}</a>`).join('') + `<a href="#contact">${c.contact}</a>`;
  const art = i => `<span aria-hidden="true" class="art a${i}"></span>`;
  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${c.name} — ${c.stories[0][1]}</title>
  <meta name="description" content="${c.intro}">
  <meta name="theme-color" content="#fff4dd">
  <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
  ${Object.entries(pages).map(([id,path])=>`<link rel="alternate" hreflang="${id}" href="${path}">`).join('\n  ')}
  <link rel="preload" href="fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/river.webp" as="image">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="language.css">
  <script defer src="language.js"></script>
  <script defer src="site.js"></script>
</head>
<body id="top">
  <a class="skip" href="#main">${({de:"Zum Inhalt",bg:"Към съдържанието",en:"Skip to content"})[lang]}</a>
  <header><div class="wrap bar">
    ${logo}
    <nav class="wide" aria-label="${c.menu}">${nav}</nav>
    <div id="language"><a lang="de" href="index.html">DE</a> · <a lang="bg" href="bg.html">BG</a> · <a lang="en" href="en.html">EN</a></div>
    <details class="mobile">
      <summary aria-label="${c.menu}"><span></span><span></span></summary>
      <nav aria-label="${c.menu}">${nav}</nav>
    </details>
  </div></header>
  <main id="main">
    <section class="hero">
      <div class="wrap">
        <p class="label">${c.hello}</p>
        <h1>${c.name}<span>.</span></h1>
        <p class="intro">${c.intro}</p>
        <a href="#about" class="primary">${c.more} ${arrow('down')}</a>
      </div>
    </section>
    <nav class="wrap chapters" aria-label="${c.chapters}">
      ${c.stories.map(([title],i)=>`<a href="#${ids[i]}">${art(i)}<span>${title}</span>${arrow('external')}</a>`).join('\n      ')}
    </nav>
    <section class="reading">
    ${c.stories.map(([title,tag,heading,p,q],i)=>`
      <article id="${ids[i]}" class="wrap" tabindex="-1">
        <img class="illustration" loading="lazy" src="assets/${ids[i]}.webp" width="1080" height="810" alt="">
        <div class="copy">
          <p class="label">${tag}</p>
          <h2>${heading}</h2>
          <p>${p}</p>
          <p>${q}</p>
          ${i===2?external(association,donau):i===3?external('LinkedIn',linkedIn):''}
        </div>
      </article>`).join('')}
    </section>
  </main>
  <footer id="contact" tabindex="-1">
    <div class="wrap">
      <p class="label">${c.contact}</p>
      <h2>${c.invitation}</h2>
      <p>${c.note}</p>
      <div class="links">${external('LinkedIn',linkedIn)} ${external(association,donau)}</div>
      <div class="bottom"><span>© ${c.name}</span><a href="#top">${c.back} ${arrow('up')}</a></div>
    </div>
  </footer>
</body>
</html>
`;
  writeFileSync(pages[lang], html.replace(/ +$/gm, ""));
}

if (process.argv.includes('--dist')) {
  mkdirSync('dist', {recursive:true});
  for (const path of [...Object.values(pages), 'style.css', 'language.css',
    'language.js', 'site.js', 'assets', 'fonts']) {
    cpSync(path, 'dist/' + path, {recursive:true});
  }
}
