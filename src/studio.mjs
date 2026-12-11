import { arrow, bookingLink, escape, image, safeExternal } from './markup.mjs';

const check = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m2.5 8.5 3.7 3.5 7.3-7.5" stroke="currentColor" stroke-width="1.1" fill="none"/></svg>';
const wordmark = () => image('cousin-logo.png', 'Cousin', 'studio-logo');
const ink = text => text.split(' ').map(word => `<span class="kf-ink">${escape(word)}</span>`).join(' ');

function letters(text) {
  let index = 0;
  return text.split(' ').map(word => `<span class="kf-word">${Array.from(word, c =>
    `<span class="kf-ch" style="--i:${index++}">${escape(c)}</span>`).join('')}</span>`).join(' ');
}

export function studioHeader(page, routes) {
  const destinations = page === 'home' ? [
    {href:'#services',label:'Services'}, {href:'#werkwijze',label:'Werkwijze'},
    {href:'#education',label:'Education'}, {href:'#in-beeld',label:'In beeld'},
    {href:'/contact/',label:'Contact'}
  ] : routes.slice(1);
  const nav = destinations.map(({ id, href, label }) => {
    const current = page === id ? ' aria-current="page"' : '';
    return `<a class="kf-link" href="${href}"${current}>${escape(label)}</a>`;
  }).join('');
  return `<a href="#main" class="skip-link">Naar de inhoud</a>
    <header class="kf-navbar${page === 'home' ? '' : ' kf-light'}">
      <div class="kf-wrap kf-nav"><a class="kf-brand" href="/" aria-label="Cousin, naar home">${wordmark()}</a>
      <nav class="kf-links" aria-label="Hoofdnavigatie">${nav}</nav></div>
    </header>
    <button type="button" class="kf-menu" aria-label="Menu openen" aria-controls="mobile-nav" aria-expanded="false">
      <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
    </button>
    <nav class="kf-mobile-nav" aria-label="Mobiele navigatie" id="mobile-nav" inert>
      <div class="kf-mobile-nav-links">${nav}</div>
    </nav>
    <aside class="cookie-notice" aria-labelledby="cookie-title" hidden>
      <div><h2 id="cookie-title">Cookies</h2>
        <p>Met één cookie onthouden we dat je deze melding hebt gesloten.</p></div>
      <button type="button" aria-label="Oké, cookiemelding sluiten">Oké</button>
    </aside>`;
}

function pill(data) {
  const label = 'Maak een afspraak';
  const circle = side => `<span class="kf-pill-dot kf-${side}" aria-hidden="true">${arrow}</span>`;
  return bookingLink(data, label, 'kf-pill', `${circle('b')}<span class="kf-pill-label">${label}</span>${circle('a')}`);
}

export function studioCta(data) {
  return `<section class="kf-cta" aria-label="Afspraak maken">
    ${image('shoot-finishing.webp', '')}
    <div class="kf-cta-in"><h2 class="kf-rv">${escape(data.home.ctaTitle.join(' '))}</h2>
      <p class="kf-rv">${escape(data.home.ctaText)}</p><div class="kf-rv">${pill(data)}</div>
    </div></section>`;
}

export function studioFooter(data, routes) {
  const {brand} = data;
  const instagram = safeExternal(brand.instagramUrl);
  return `<footer class="kf-foot"><div class="kf-wrap">
    <div class="kf-ftop"><div><a class="kf-fbrand" href="/" aria-label="Cousin, naar home">${wordmark()}</a>
      <p class="kf-ftag">Good hair. Better mood.<br>Kapsalon in ${escape(brand.location)}.</p></div>
      <div><p class="kf-fh">Ontdek Cousin</p><nav class="kf-fcols" aria-label="Footernavigatie">${routes.slice(1).map(r => `<a class="kf-flink" href="${r.href}">${escape(r.label)}</a>`).join('')}</nav></div>
      <div><p class="kf-fh">Contact</p><div class="kf-fcol">${bookingLink(data, 'Maak een afspraak', 'kf-flink', 'Maak een afspraak')}<a class="kf-flink" href="mailto:${escape(brand.email)}">${escape(brand.email)}</a><a class="kf-flink" href="tel:${escape(brand.phoneHref)}">${escape(brand.phone)}</a>${instagram ? `<a class="kf-flink" href="${escape(instagram)}">Instagram</a>` : ''}</div></div>
    </div>
    <div class="kf-fbot"><div><h2>Cousin Education</h2><p>Kies je traject en start je aanmelding voor de lessen in Aalter.</p></div>
      <form class="kf-form" action="/education/#aanmelden" method="get">
        <label for="footer-track">Welk traject interesseert je?</label>
        <select id="footer-track" name="traject" required><option value="">Kies je traject</option>${data.education.tracks.map(t => `<option value="${escape(t.id)}">${escape(t.label)}</option>`).join('')}</select>
        <button type="submit" class="kf-ready">Verder naar de intake</button>
      </form></div>
    <div class="studio-colophon"><span>© ${new Date().getFullYear()} Cousin</span><button type="button" data-preview>${escape(data.preview.label)}</button><span>Website door Office6</span></div>
  </div></footer>`;
}

function serviceRows(services) {
  return services.map((s, i) => {
    const shot = `<div class="kf-shot kf-tile" style="--o:${i * 2}">${image(s.image, s.imageAlt, '', false, '(max-width:900px) 100vw, 50vw')}</div>`;
    const list = s.items.map(item => `<li class="kf-${i % 2 === 0 ? 'row' : 'check'} kf-rv">${i % 2 ? check : ''}<span>${escape(item)}</span></li>`).join('');
    const card = `<article class="kf-card" style="--o:${i * 2 + 1}"><div>
      <h3 class="kf-h3 kf-rv"><a href="/services/#${s.id}">${escape(s.name)}</a></h3><ul class="kf-rows">${list}</ul></div>
      <div class="kf-cardfoot kf-rv"><p>${escape(s.description)}</p><a class="studio-inline" href="/services/#${s.id}">Meer over ${escape(s.label.toLowerCase())} ${arrow}</a></div></article>`;
    return i % 2 ? card + shot : shot + card;
  }).join('');
}

function shootCarousel(photos) {
  const slides = [
    { photo: photos.get('shoot-profile.webp'), note:'Van heel kort rond het oor naar losse lengte bovenop. In profiel zie je hoe de twee in elkaar overlopen.' },
    { photo: photos.get('shoot-waves.webp'), note:'De golven vallen naar voren. Aan de zijkant blijft de natuurlijke krul net boven het oor zichtbaar.' },
    { photo: photos.get('shoot-styling.webp'), note:'De laatste aanpassing gebeurt met de vingers. Een paar lokken krijgen richting, de rest mag los vallen.' }
  ];
  return `<section class="kf-quotes" aria-label="De eerste shoot van Cousin" aria-roledescription="carrousel">
    <div class="kf-track">${slides.map(({photo,note}, i) => `<figure class="kf-slide${i ? '' : ' kf-on'}" aria-hidden="${i !== 0}">
      ${image(photo.src, photo.alt)}<div class="kf-slide-in"><div class="kf-wrap"><div class="kf-qpad">
      <p class="kf-qlabel kf-q"><i aria-hidden="true"></i> First shoot</p><p class="kf-quote kf-q">${escape(note)}</p>
      <figcaption class="kf-who"><span class="kf-name kf-q">${escape(photo.caption)}</span><span class="kf-q">Fotografie @yentel_d.h · Edit @thibaultdebaene</span></figcaption>
      </div></div></div></figure>`).join('')}</div>
    <div class="kf-arrows" hidden><button type="button" class="kf-arrow" data-slide-pause aria-label="Diavoorstelling pauzeren">Ⅱ</button>
    <button type="button" class="kf-arrow" data-slide="-1" aria-label="Vorige foto">‹</button><button type="button" class="kf-arrow" data-slide="1" aria-label="Volgende foto">›</button></div>
  </section>`;
}

export function studioHome(data) {
  const {home, gallery, education} = data;
  const photos = new Map(gallery.images.map(photo => [photo.src, photo]));
  const headline = home.headline.join(' ');
  const steps = [
    ['Vertel wat je wil', 'Breng gerust een foto van je favoriete coupe mee.', '/cousin/', 'shoot-profile.webp'],
    ['Kies je behandeling', 'Bekijk de opties voor knippen, kleuren en stylen.', '/services/', 'shoot-finishing.webp'],
    ['Neem de look mee', 'Bekijk de coupes uit onze eerste shoot.', '/gallery/', 'shoot-waves.webp']
  ];
  const work = [
    {src:'shoot-styling.webp', alt:photos.get('shoot-styling.webp').alt, title:'Achter de schermen van onze eerste shoot', meta:'Fotografie', href:'/gallery/'},
    {src:home.press.image, alt:home.press.imageAlt, title:'Cousin meets business in Aalter', meta:'In de pers · HLN · © Viktor Vervaeke', href:'/cousin/#press-title'},
    {src:'bjarne.webp', alt:'Portret van Bjarne', title:'Bjarne achter de stoel', meta:'Team', href:'/team/'}
  ];
  return `<section class="kf-hero" aria-labelledby="hero-title"><div class="kf-hero-media">${image('shoot-crew.webp', photos.get('shoot-crew.webp').alt, '', true)}</div>
    <div class="kf-hero-copy"><div class="kf-wrap"><h1 id="hero-title" class="kf-h1" aria-label="${escape(headline)}"><span aria-hidden="true">${home.headline.map(letters).join('<br>')}</span></h1>
    <p class="kf-sub">${home.intro.split(' ').map((word,i) => `<span class="kf-word" style="--i:${i}">${escape(word)}</span>`).join(' ')}</p>${pill(data)}</div></div></section>
    <section class="kf-intro" id="services"><div class="kf-wrap"><h2 class="kf-h2 kf-rv" data-ink>${ink(home.storyTitle.join(' '))}</h2>
    <div class="kf-rule"></div><div class="kf-cols"><p class="kf-mono kf-rv">Bjarne &amp; Gilles</p>
    <div><p class="kf-para kf-rv" data-ink>${ink(home.storyText)}</p><p class="kf-para kf-rv"><a class="studio-inline" href="/cousin/">Over Cousin ${arrow}</a></p></div></div>
    <div class="kf-grid">${serviceRows(data.services)}</div></div></section>
    ${shootCarousel(photos)}
    <section class="kf-process" id="werkwijze"><div class="kf-wrap"><h2 class="kf-h2 kf-rv" data-ink>${ink('Je afspraak bij Cousin.')}</h2>
    <div class="kf-prow"><p class="kf-para kf-rv">Een nieuwe coupe begint met een gesprek. Vertel hoe je je haar draagt, laat zien wat je mooi vindt en we bekijken samen wat bij je past.</p>${bookingLink(data,'Maak een afspraak','kf-btn','Maak een afspraak')}</div>
    <div class="kf-steps">${steps.map(([title,desc,href,src]) => `<a class="kf-step" href="${href}"><div class="kf-stepcard">${image(src,'','',false,'(max-width:900px) 100vw, 33vw')}<div class="kf-steptext"><h3>${escape(title)}</h3><p>${escape(desc)}</p></div><div class="kf-stepfoot"><span class="kf-stepgo">${arrow}</span></div></div></a>`).join('')}</div>
    </div></section>
    <section class="kf-price" id="education"><div class="kf-wrap"><p class="kf-kicker kf-rv">Kapperslessen in Aalter</p><h2 class="kf-big kf-rv"><b>Cousin</b> Education</h2>
    <p class="kf-ideal kf-rv">${escape(education.homeText)}</p><p class="kf-incl kf-rv">Welke les past bij jou?</p><ul class="kf-list">${education.tracks.map(t => `<li class="kf-li kf-rv">${check}<span><strong>${escape(t.label)}</strong> — ${escape(t.text)}</span></li>`).join('')}</ul>
    <div class="kf-pfoot"><p><a class="studio-inline" href="/education/">Ontdek de kapperslessen ${arrow}</a></p><a class="kf-btn" href="/education/#aanmelden">Naar het intakeformulier</a></div></div></section>
    <section class="kf-work" id="in-beeld"><div class="kf-wrap"><h2 class="kf-h2 kf-rv" data-ink>${ink('Cousin in beeld.')}</h2>
    <p class="kf-lede kf-rv">De eerste shoot, de mensen achter Cousin en een avond met ondernemers uit Aalter.</p>
    <div class="kf-cards">${work.map(w => `<a class="kf-wcard" href="${w.href}"><div class="kf-wimg kf-rv">${image(w.src,w.alt,'',false,'(max-width:900px) 100vw, 33vw')}</div><h3>${escape(w.title)}</h3><p>${escape(w.meta)}</p></a>`).join('')}</div></div></section>
    ${studioCta(data)}`;
}
