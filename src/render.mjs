import { escape, arrow, image, safeExternal, bookingLink } from './markup.mjs';
import { studioHeader, studioFooter, studioHome, studioCta } from './studio.mjs';

const northeast = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>';
const star = '<svg class="asterisk" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0v100M0 50h100M15 15l70 70M15 85l70-70" stroke="currentColor" stroke-width="11"/></svg>';
const lines = (parts) => parts.map(escape).join('<br>');
const link = (href, label, extra = '') => `<a class="text-link ${extra}" href="${escape(href)}">${escape(label)}${arrow}</a>`;

const routes = [
  { id: 'home', href: '/', label: 'Home' },
  { id: 'cousin', href: '/cousin/', label: 'Cousin' },
  { id: 'services', href: '/services/', label: 'Services' },
  { id: 'education', href: '/education/', label: 'Education' },
  { id: 'team', href: '/team/', label: 'Team' },
  { id: 'gallery', href: '/gallery/', label: 'Galerij' },
  { id: 'contact', href: '/contact/', label: 'Contact' }
];
const mainNav = ['services', 'team', 'gallery', 'contact', 'education']
  .map(id => routes.find(route => route.id === id));
export { routes };

function booking(data, label = 'Maak een afspraak', className = 'button') {
  return bookingLink(data, label, className, `${escape(label)}${northeast}`);
}

function dialogs(data) {
  const bookingFallback = safeExternal(data.brand.bookingUrl) ? '' : `<dialog class="dialog booking-dialog" id="booking-dialog" aria-labelledby="booking-title"><button class="dialog-close" aria-label="Sluiten" data-close>×</button><span class="eyebrow">COUSIN · AALTER</span><h2 id="booking-title">Een afspraak<br>maken?</h2><p>Bel of mail ons om een moment af te spreken.</p><a class="button button-dark" href="tel:${escape(data.brand.phoneHref)}">Bel ${escape(data.brand.phone)}${arrow}</a><a class="text-link" href="mailto:${escape(data.brand.email)}?subject=Afspraak%20bij%20Cousin">Mail ons${arrow}</a></dialog>`;
  return `${bookingFallback}<dialog class="dialog preview-dialog" id="preview-dialog" aria-labelledby="preview-title"><button class="dialog-close" aria-label="Sluiten" data-close>×</button><span class="eyebrow">COUSIN × OFFICE6</span><h2 id="preview-title">Ontwerp van de website.</h2><p>${escape(data.preview.text)}</p><button class="button button-dark" data-close>Terug naar de website${arrow}</button></dialog><dialog class="lightbox" id="lightbox" aria-label="Foto vergroot"><button class="dialog-close" aria-label="Foto sluiten" data-close>×</button><p></p></dialog>`;
}

function pageHeading(content, extra = '') {
  return `<section class="page-heading ${extra}"><div class="page-heading-top"><span class="eyebrow">${escape(content.eyebrow)}</span></div><h1>${lines(content.title)}</h1><p>${escape(content.intro)}</p>${star}</section>`;
}

function galleryItem(item, extra = '') {
  return `<figure class="gallery-item reveal ${extra}" data-category="${escape(item.category)}"><button class="gallery-open" data-image="/images/${escape(item.src)}" data-alt="${escape(item.alt)}" data-caption="${escape(item.caption)}" aria-label="Bekijk ${escape(item.caption)} vergroot">${image(item.src, item.alt)}<span class="gallery-expand">${northeast}</span></button><figcaption><span>${escape(item.caption)}</span></figcaption></figure>`;
}

function pressFeature(press) {
  const url = safeExternal(press.url);
  return `<section class="press-feature" aria-labelledby="press-title">
    <div class="press-copy">
      <div class="press-source"><img class="press-publication" src="/images/${escape(press.logo)}" alt="${escape(press.publication)}" width="146" height="146" loading="lazy" decoding="async"><span>Cousin in de pers<time datetime="${escape(press.dateTime)}">${escape(press.date)}</time></span></div>
      <h2 id="press-title">${lines(press.title)}</h2>
      <blockquote>“${escape(press.quote)}”</blockquote>
      <p>${escape(press.text)}</p>
      <a class="text-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">Lees het artikel in HLN<span class="sr-only"> (opent in een nieuw tabblad)</span>${northeast}</a>
    </div>
    <figure class="press-image"><img src="/images/${escape(press.image)}" srcset="/images/${escape(press.imageSmall)} 900w, /images/${escape(press.image)} 1800w" sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 900px) 91vw, 50vw" width="1800" height="1112" alt="${escape(press.imageAlt)}" loading="lazy" decoding="async"><figcaption>Fotografie © ${escape(press.credit)}</figcaption></figure>
  </section>`;
}

function about(data) {
  const a = data.about;
  return `${pageHeading(a)}<section class="about-feature section-pad"><figure class="feature-image reveal">${image('shoot-crew.webp', 'Drie modellen bij een auto tijdens de eerste shoot van Cousin.')}</figure><div class="feature-copy reveal"><span class="eyebrow">IN HET SALON</span><h2>${lines(a.heading)}</h2>${a.paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}${link('/team/', 'Meer over Bjarne')}</div></section><section class="values-section section-pad">${a.values.map(v => `<div class="value reveal"><h2>${escape(v.title)}</h2><p>${escape(v.text)}</p></div>`).join('')}</section>${pressFeature(data.home.press)}${studioCta(data)}`;
}

function services(data) {
  return `${pageHeading(data.servicesPage)}<div class="services-intro section-pad"><p class="content-note">${escape(data.servicesPage.priceNote)}</p><nav class="service-jump" aria-label="Ga naar behandeling">${data.services.map(s => `<a href="#${s.id}">${escape(s.name)} ↓</a>`).join('')}</nav></div><div class="services-details">${data.services.map(s => `<section class="service-detail section-pad" id="${s.id}"><div class="service-detail-copy reveal"><span class="eyebrow">${escape(s.label)}</span><h2>${escape(s.name)}</h2><p>${escape(s.description)}</p><ul>${s.items.map(item => `<li>${escape(item)}${arrow}</li>`).join('')}</ul><div class="service-price">${s.priceFrom === null ? 'Bekijk de prijs bij het boeken.' : `Vanaf € ${Number(s.priceFrom).toFixed(2).replace('.', ',')}`}</div>${booking(data, 'Maak een afspraak', 'button button-dark')}</div><figure class="service-detail-image reveal">${image(s.image, s.imageAlt)}</figure></section>`).join('')}</div><section class="faq section-pad"><span class="eyebrow">HANDIG OM TE WETEN</span><h2>Even praktisch.</h2>${data.servicesPage.faq.map(item => `<details><summary>${escape(item.question)}<span aria-hidden="true">+</span></summary><p>${escape(item.answer)}</p></details>`).join('')}</section>${studioCta(data)}`;
}

function education(data) {
  const page = data.education;
  const email = escape(data.brand.email);
  return `<section class="education-hero" aria-labelledby="education-title">
    <div class="education-hero-copy">
      <span class="eyebrow">COUSIN EDUCATION · AALTER</span>
      <h1 id="education-title">${lines(page.title)}</h1>
      <p>${escape(page.intro)}</p>
      <a class="button button-cream" href="#aanmelden">Naar het intakeformulier${arrow}</a>
    </div>
    <figure class="education-hero-image">${image(page.image, page.imageAlt, '', true)}</figure>
  </section>
  <section class="education-program section-pad" aria-labelledby="program-title">
    <h2 id="program-title" class="reveal">Welke lessen passen bij jou?</h2>
    <div class="education-tracks">
      ${page.tracks.map(track => `<article class="education-track reveal">
        <h3>${escape(track.title)}</h3>
        <p>${escape(track.text)}</p>
        <a class="text-link" href="#aanmelden" data-education-track="${escape(track.id)}">${escape(track.cta)}${arrow}</a>
      </article>`).join('')}
    </div>
  </section>
  <section class="education-intake section-pad" id="aanmelden" aria-labelledby="intake-title" tabindex="-1">
    <div class="education-intake-copy reveal">
      <span class="eyebrow">INTAKE</span>
      <h2 id="intake-title">Meld je aan.</h2>
      <p>Vertel ons wat je wil leren. We nemen contact met je op om te bespreken welke lessen bij je passen.</p>
    </div>
    <div class="education-intake-panel">
      <form class="intake-form" name="education-intake" method="POST" action="/education/bedankt/" data-netlify="true" netlify-honeypot="bot-field">
        <div hidden><label>Laat dit veld leeg <input name="bot-field"></label></div>
        <fieldset class="intake-track">
          <legend>Welke lessen zoek je?</legend>
          <div class="intake-choices">
            ${page.tracks.map(track => `<label class="intake-choice"><input type="radio" name="traject" value="${escape(track.id)}" required><span>${escape(track.label)}</span></label>`).join('')}
          </div>
        </fieldset>
        <div class="intake-contact">
          <label for="intake-name">Voor- en achternaam</label>
          <input id="intake-name" name="naam" autocomplete="name" maxlength="150" required>
          <div class="intake-contact-pair">
            <div>
              <label for="intake-email">E-mailadres</label>
              <input id="intake-email" name="email" type="email" autocomplete="email" maxlength="254" required>
            </div>
            <div>
              <label for="intake-phone">Telefoonnummer <span>(optioneel)</span></label>
              <input id="intake-phone" name="telefoon" type="tel" autocomplete="tel" maxlength="40">
            </div>
          </div>
        </div>
        <div class="intake-goal">
          <label for="intake-goal">Wat wil je leren? <span>(optioneel)</span></label>
          <p id="intake-goal-help">Vertel gerust kort over je ervaring en welke technieken je wil oefenen.</p>
          <textarea id="intake-goal" name="leerdoel" rows="4" maxlength="1500" aria-describedby="intake-goal-help"></textarea>
        </div>
        <div class="intake-send">
          <button type="submit" class="button button-dark"><span data-intake-submit-label>Verstuur mijn aanmelding</span>${arrow}</button>
          <p>We gebruiken je gegevens om je aanmelding op te volgen.</p>
        </div>
        <p class="intake-error" data-intake-error tabindex="-1" hidden>Versturen is niet gelukt. Probeer het opnieuw of <a href="mailto:${email}?subject=Cousin%20Education">mail ons</a>.</p>
      </form>
      <div class="intake-success" data-intake-success hidden>
        <h3 tabindex="-1">${escape(page.confirmationTitle)}</h3>
        <p>${escape(page.confirmationText)}</p>
      </div>
    </div>
  </section>`;
}

export function renderEducationThanks(data) {
  return renderPage('educationThanks', data, 'education');
}

function educationThanks(data) {
  return `<section class="education-thanks section-pad">
    <span class="eyebrow">COUSIN EDUCATION</span>
    <h1>${escape(data.education.confirmationTitle)}</h1>
    <p>${escape(data.education.confirmationText)}</p>
    ${link('/education/', 'Terug naar Education')}
  </section>`;
}

function team(data) {
  return `${pageHeading(data.team)}<section class="team-page section-pad">${data.team.members.map(member => {
    const instagramUrl = safeExternal(member.instagramUrl);
    return `<article class="team-member"><div class="team-portrait reveal" ${member.portrait ? '' : `aria-label="Portret van ${escape(member.name)} volgt"`}>${member.portrait ? image(member.portrait, `Portret van ${member.name}`) : `<span class="portrait-letter">${escape(member.name[0]).toLowerCase()}.</span><span class="eyebrow">PORTRET VOLGT</span>`}</div><div class="team-bio reveal"><span class="eyebrow">${escape(member.name).toUpperCase()} VAN COUSIN</span><h2>${escape(member.displayName ?? member.name)}<span class="sage-dot">.</span></h2><h3>${escape(member.role)}</h3><p>${escape(member.bio)}${instagramUrl ? `<br><a class="text-link" href="${escape(instagramUrl)}" aria-label="${escape(member.name)} op Instagram">Instagram${northeast}</a>` : ''}</p>${booking(data, 'Maak een afspraak', 'button button-dark')}</div></article>`;
  }).join('')}</section><section class="team-quote section-pad"><span class="eyebrow">COUSIN · AALTER</span><p>Tot binnenkort<br>in het salon.</p>${star}</section>${studioCta(data)}`;
}

function gallery(data) {
  return `${pageHeading(data.gallery)}<section class="gallery-section section-pad"><div class="gallery-toolbar"><div class="gallery-filters" aria-label="Filter foto’s">${data.gallery.filters.map((f, i) => `<button type="button" data-filter="${f.id}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${escape(f.label)}</button>`).join('')}</div><span class="gallery-count" aria-live="polite">${data.gallery.images.length} foto’s</span></div><div class="gallery-grid">${data.gallery.images.map(item => galleryItem(item)).join('')}</div></section>${studioCta(data)}`;
}

function contact(data) {
  const b = data.brand;
  return `${pageHeading(data.contact)}<section class="contact-section section-pad"><div class="contact-main reveal"><span class="eyebrow">TELEFOON & E-MAIL</span><a class="contact-email" href="mailto:${escape(b.email)}">${escape(b.email)}${northeast}</a><a class="contact-phone" href="tel:${escape(b.phoneHref)}">${escape(b.phone)}${northeast}</a><div class="contact-booking"><h2>Een afspraak maken?</h2><p>${escape(data.home.ctaText)}</p>${booking(data, 'Maak een afspraak', 'button button-dark')}</div></div><div class="contact-practical reveal"><div><span class="eyebrow">HET SALON</span><h2>${escape(b.location)}<span class="sage-dot">.</span></h2><p>${escape(b.publicAddress || data.contact.locationNote)}</p>${b.publicAddress ? link(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.publicAddress)}`, 'Bekijk de route') : ''}</div><div><span class="eyebrow">OPENINGSUREN</span>${Array.isArray(b.openingHours) ? `<dl>${b.openingHours.map(h => `<div><dt>${escape(h.day)}</dt><dd>${escape(h.hours)}</dd></div>`).join('')}</dl>` : `<p>${escape(data.contact.hoursNote)}</p>`}</div></div></section><section class="contact-signoff"><span>TOT SNEL</span>${star}<span>BIJ COUSIN.</span></section>`;
}

const renderers = { home: studioHome, cousin: about, services, education, educationThanks, team, gallery, contact };
export function renderPage(page, data, activePage = page) {
  const titles = { home: 'Cousin — Good hair. Better mood. | Kapsalon Aalter', cousin: 'Het verhaal van Cousin | Kapsalon Aalter', services: 'Services & prijzen | Cousin Aalter', education: 'Kapperslessen in Aalter | Cousin Education', educationThanks: 'Bedankt voor je aanmelding | Cousin Education', team: 'Bjarne & Gilles van Cousin | Kapsalon Aalter', gallery: 'Foto’s en inspiratie | Cousin Aalter', contact: 'Contact en afspraken | Cousin Aalter' };
  const descriptions = { home: 'Knippen, kleuren en stylen bij Bjarne en Gilles in Aalter. Maak een afspraak bij Cousin of bekijk de behandelingen.', cousin: data.about.intro, services: data.servicesPage.intro, education: data.education.intro, educationThanks: 'Bedankt voor je aanmelding bij Cousin Education.', team: data.team.intro, gallery: data.gallery.intro, contact: data.contact.intro };
  return `<!doctype html><html lang="nl-BE"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#1f504d"><title>${escape(titles[page])}</title><meta name="description" content="${escape(descriptions[page])}"><meta property="og:title" content="${escape(titles[page])}"><meta property="og:description" content="${escape(descriptions[page])}"><meta property="og:type" content="website"><meta property="og:locale" content="nl_BE"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/keel.css"><link rel="stylesheet" href="/studio.css"><script src="/main.js" defer></script></head><body class="page-${page}">${studioHeader(activePage, mainNav)}<main id="main" tabindex="-1"${page === 'home' ? ' class="kf-root"' : ''}>${renderers[page](data)}</main>${studioFooter(data, routes)}${dialogs(data)}</body></html>`;
}
