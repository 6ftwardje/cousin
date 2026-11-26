COUSIN — EERSTE WEBSITEBASIS
9 oktober 2026 · Office6

STARTEN
Vanuit deze map: npm run dev
Preview: http://localhost:4173
Productiebestanden bouwen: npm run build
Structuur, links, assets en Education-intake controleren: npm run check
Node.js 22 of nieuwer. Geen npm-installatie of externe runtime-dependencies nodig.

WAT ER STAAT
De zes HTML-pagina's uit het websitevoorstel van 28 augustus 2026:
Home (/), Cousin (/cousin/), Services & prijzen (/services/), Team (/team/),
Gallery (/gallery/), Contact (/contact/).
Education (/education/) bevat de intake voor praktijklessen in het salon.

De home is de eerste uitgewerkte visuele richting. De vijf vervolgpagina's
hebben een samenhangende basis. De gallery heeft filters en een vergroting.
Services heeft ankerlinks en FAQ-accordions. Het mobiele menu werkt met
toetsenbordbediening en Escape. Dialogen hebben native focusbeheer.
Scroll- en binnenkomstanimaties respecteren prefers-reduced-motion.

CMS-KEUZE BLIJFT OPEN
De huidige site genereert statische HTML uit content/site.json.
Pagina-inhoud, services, teamleden, beelden en praktische gegevens staan daar.
src/render.mjs bevat de pagina-templates; src/styles.css de vormgeving;
src/main.js de browserinteracties. scripts/build.mjs bevat loadContent():
de grens waar later een CMS-adapter dezelfde gegevensstructuur kan leveren.
Een CMS is niet gekozen, geïnstalleerd of vereist. Hosting loopt via Netlify.
Een CMS-koppeling vereist later nog implementatie; deze structuur bereidt ze voor.

ONTWERPRICHTING
Visuele these: warm en editorial, met het saliegroen van het Cousin-logo,
gebroken wit, donkere fotografie en grote rustige typografie.
Inhoud: openingsbeeld / merk -> verhaal -> salon -> services ->
HLN-artikel -> gallery -> afspraak.
Interactie: gelaagde hero-binnenkomst, subtiele beeldbeweging bij scrollen,
beeldvergroting en hover-reacties. Geen carrousel of automatische video.
Manrope wordt lokaal geladen. Het aangeleverde logo staat in public/images/cousin-logo.png.

BRONNEN EN ONDERZOEK
Oorspronkelijke offerte (bewaard in het aparte klantdossier):
Cousin × Office6 _ Websitevoorstel 2026.pdf
Gebruikte onderdelen: pagina's 2–5 (Look / Feel / Book, doelen, zes kernpagina's,
Salonkee-flow, responsive design, beheerbare content en lokale SEO).
De gebruikersinstructie om de CMS-keuze uit te stellen gaat voor op het voorstel.

SALT — https://www.saltsalonlondon.com/
Bekeken op 9 oktober 2026, inclusief browserweergave.
Observatie: vrijwel beeldvullende fotografie/video onder een compacte navigatie.
Vertaling naar Cousin: één groot openingsbeeld, prominent merk, weinig ruis.

RE:CREATE — https://www.recreatehair.com/
Bekeken op 9 oktober 2026, inclusief browserweergave.
Observatie: groot salonbeeld, organische merkpresentatie, ontspannen persoonlijke
positionering en een direct vindbare boekingslink.
Vertaling: warm groen, ruimte in de compositie, korte menselijke teksten.

Butchers — https://www.butcherssalon.com/
Bekeken op 9 oktober 2026, inclusief browserweergave.
Observatie: services en prijzen zijn aparte routes, met boeking in de navigatie
en herhaalde CTA's. Hun duurzaamheids- en productclaims zijn eigen aan die zaak.
Vertaling: duidelijke services, één consistente afspraakactie, mensen achter het merk.

Designpatronen zijn voor Cousin opnieuw uitgewerkt. Er is geen broncode,
fotografie, logo of tekst van deze salons overgenomen. Onderzoeksscreenshots
staan in het aparte klantdossier en zijn niet opgenomen in deze repository.

BEELDEN EN TYPOGRAFIE
Fotografie: tijdelijke Unsplash-sfeerbeelden, aangevuld met de aangeleverde
persfoto van Bjarne en Gilles bij Cousin meets business (© Viktor Vervaeke).
De home bevat een redactionele sectie met een kort citaat en een link naar het
HLN-artikel van 5 oktober 2026.
Herkomst: ASSETS.txt. Vervang ze vóór definitieve oplevering door aangeleverde
salon-, team- en werkfotografie. WebP-versies zijn lokaal geoptimaliseerd.
Typografie: Manrope (Google Fonts), SIL Open Font License, zie public/fonts/OFL.txt.

NOG TE BEVESTIGEN
- Definitieve teksten, behandelingen en tarieven: huidige inhoud is een voorstel.
- Bjarne: definitieve bio bevestigen; eigen portret is aangeleverd en toegevoegd.
- Salonkee-boekingslink: brand.bookingUrl staat op null. CTA's openen daarom
  een contactvenster, zonder een boeking of beschikbaarheid te simuleren.
  Zet bookingUrl op de bevestigde HTTPS-link en bouw opnieuw: alle CTA's linken
  dan rechtstreeks naar die boekingsomgeving.
- Instagram: brand.instagramUrl is null; er wordt geen social profiel verzonnen.
- Publiek salonadres: brand.publicAddress is null. Het bekende factuuradres
  wordt niet als salonadres gepubliceerd. Maps-route verschijnt na invulling.
- Openingsuren: brand.openingHours is null. Later [{"day":"...","hours":"..."}].
- Eigen fotografie, juridische teksten, analytics/consent en launchconfiguratie.

HOSTING EN ONTWERPPREVIEW
Netlify: https://bycousin.netlify.app
Repository: https://github.com/6ftwardje/cousin
Pushes naar main starten automatisch een nieuwe build en publicatie.
netlify.toml stelt Node.js 22, npm run build en de publicatiemap dist in.
Alleen de bestanden in dist worden gepubliceerd.

Dit blijft een ontwerppreview: de HTML, robots.txt en X-Robots-Tag-header staan
bewust op noindex / Disallow. Er is geen tracking of CMS.
SEO-titels, descriptions en OG-basismetadata zijn aanwezig. Canonical, sitemap,
OG-image en volledige HairSalon structured data volgen met het definitieve
domein en bevestigde publieke gegevens. Contact verloopt via tel: en mailto:.

EDUCATION-INTAKE
Netlify Forms verwerkt het statische formulier education-intake. Controleer vóór
publicatie in Netlify onder Forms of formulierdetectie aanstaat en schakel die
zo nodig in. Deploy daarna de site zodat Netlify het formulier vindt.
Aanmeldingen staan in Netlify onder Forms > education-intake. Stel desgewenst
een e-mailmelding in via Forms > Submission notifications.
Na verzending verschijnt een bevestiging op de pagina. Zonder JavaScript
opent de Nederlandstalige bevestigingspagina op /education/bedankt/.
De lokale preview toont het formulier. Verzending werkt op Netlify zodra het
formulier daar is gedetecteerd.
