const header = document.querySelector('.kf-navbar');
const menuButton = document.querySelector('.kf-menu');
const mobileNav = document.querySelector('#mobile-nav');
const desktopNav = window.matchMedia('(min-width: 1024px)');
const mobileLinks = [...mobileNav.querySelectorAll('a')];
const menuBackground = document.querySelectorAll('.skip-link, .kf-navbar, main, footer');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.16, 1, .3, 1)';
let menuOpen = false;
let menuFocusTimer;

const cookieNotice = document.querySelector('.cookie-notice');
if (cookieNotice) {
  const noticeCookie = 'cousin_cookie_notice=seen';
  function showNoticeIfNeeded() {
    try {
      cookieNotice.hidden = document.cookie.split(';').some(entry => entry.trim() === noticeCookie);
    } catch {
      cookieNotice.hidden = false;
    }
  }
  showNoticeIfNeeded();
  window.addEventListener('pageshow', event => {
    if (event.persisted) showNoticeIfNeeded();
  });
  cookieNotice.querySelector('button').addEventListener('click', () => {
    cookieNotice.hidden = true;
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${noticeCookie}; Path=/; Max-Age=15552000; SameSite=Lax${secure}`;
    } catch {
      // The notice can still be closed when the browser blocks storage.
    }
  });
}

function animate(element, keyframes, options = {}) {
  if (reduceMotion.matches || !element.animate) return null;
  return element.animate(keyframes, { duration: 280, easing: ease, ...options });
}

function setMenuOpen(open) {
  menuOpen = open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  document.body.classList.toggle('menu-open', open);
  menuBackground.forEach(element => { element.inert = open; });
}

function closeMenu(restoreFocus = false) {
  clearTimeout(menuFocusTimer);
  const focusWasInMenu = mobileNav.contains(document.activeElement);
  setMenuOpen(false);
  if (desktopNav.matches && (focusWasInMenu || document.activeElement === menuButton)) {
    header.querySelector('.kf-brand').focus({ preventScroll: true });
  } else if (restoreFocus) {
    menuButton.focus({ preventScroll: true });
  }
  mobileNav.inert = true;
}

menuButton.addEventListener('click', () => {
  if (menuOpen) { closeMenu(true); return; }
  mobileNav.inert = false;
  setMenuOpen(true);
  menuFocusTimer = setTimeout(() => {
    if (document.activeElement === menuButton || document.activeElement === document.body) {
      mobileLinks[0].focus({ preventScroll: true });
    }
  }, 100);
});

desktopNav.addEventListener('change', event => {
  if (event.matches && menuOpen) closeMenu();
});

mobileLinks.forEach(link => link.addEventListener('click', () => closeMenu()));

document.addEventListener('keydown', event => {
  if (!menuOpen) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu(true);
  }
  if (event.key !== 'Tab') return;
  clearTimeout(menuFocusTimer);
  const targets = [menuButton, ...mobileLinks];
  const index = targets.indexOf(document.activeElement);
  const next = index === -1
    ? (event.shiftKey ? targets.at(-1) : mobileLinks[0])
    : targets[(index + (event.shiftKey ? -1 : 1) + targets.length) % targets.length];
  event.preventDefault();
  next.focus({ preventScroll: true });
});

const closingDialogs = new WeakMap();

function closeDialog(dialog) {
  if (closingDialogs.has(dialog)) return;
  const animation = animate(dialog,
    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(8px)' }],
    { duration: 150, easing: 'ease-out' });
  if (!animation) { dialog.close(); return; }
  closingDialogs.set(dialog, animation);
  const finish = () => {
    if (closingDialogs.get(dialog) !== animation) return;
    closingDialogs.delete(dialog);
    dialog.close();
  };
  animation.finished.then(finish, finish);
}

function openDialog(dialog) {
  if (menuOpen) closeMenu();
  const previous = closingDialogs.get(dialog);
  closingDialogs.delete(dialog);
  previous?.cancel();
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
}

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog(dialog)));
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(dialog); });
  dialog.addEventListener('close', () => {
    closingDialogs.delete(dialog);
    document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]')));
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeDialog(dialog);
  });
});

document.querySelectorAll('[data-booking]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  openDialog(document.querySelector('#booking-dialog'));
}));
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => openDialog(document.querySelector('#preview-dialog'))));

const lightbox = document.querySelector('#lightbox');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  let image = lightbox.querySelector('img');
  if (!image) {
    image = new Image();
    lightbox.insertBefore(image, lightbox.querySelector('p'));
  }
  const thumbnail = button.querySelector('img');
  image.src = button.dataset.image;
  image.alt = button.dataset.alt;
  if (thumbnail.naturalWidth) {
    image.width = thumbnail.naturalWidth;
    image.height = thumbnail.naturalHeight;
  }
  lightbox.querySelector('p').textContent = button.dataset.caption;
  openDialog(lightbox);
}));

const galleryItems = [...document.querySelectorAll('[data-category]')];
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  galleryItems.forEach(item => item.getAnimations().forEach(animation => animation.cancel()));
  const previous = new Map();
  if (!reduceMotion.matches) galleryItems.forEach(item => {
    if (!item.hidden) previous.set(item, item.getBoundingClientRect());
  });
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(option => {
    const selected = option === button;
    option.setAttribute('aria-pressed', String(selected));
    option.classList.toggle('active', selected);
  });
  let count = 0;
  galleryItems.forEach(item => {
    item.hidden = filter !== 'all' && item.dataset.category !== filter;
    if (!item.hidden) count++;
  });
  if (!reduceMotion.matches) {
    // Read the final layout as one batch before starting any animations.
    const positions = galleryItems.filter(item => !item.hidden).map(item => [item, item.getBoundingClientRect()]);
    positions.forEach(([item, current]) => {
      const old = previous.get(item);
      animate(item, old
        ? [{ transform: `translate(${old.left - current.left}px, ${old.top - current.top}px)` }, { transform: 'translate(0, 0)' }]
        : [{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
    });
  }
  document.querySelector('.gallery-count').textContent = `${count} ${count === 1 ? 'foto' : 'foto’s'}`;
}));

// Content is visible by default, including when JavaScript or motion is unavailable.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animate(entry.target, [{ opacity: 0.45 }, { opacity: 1 }], { duration: 480 });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

document.querySelectorAll('.faq details').forEach(details => details.addEventListener('toggle', () => {
  if (details.open) animate(details.querySelector('p'), [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
}));

const intakeForm = document.querySelector('.intake-form');
if (intakeForm) {
  const tracks = intakeForm.elements.namedItem('traject');
  const requestedTrack = new URLSearchParams(location.search).get('traject');
  if (requestedTrack && [...tracks].some(input => input.value === requestedTrack)) {
    tracks.value = requestedTrack;
  }
  document.querySelectorAll('[data-education-track]').forEach(link => {
    link.addEventListener('click', () => {
      tracks.value = link.dataset.educationTrack;
    });
  });

  const submit = intakeForm.querySelector('button[type="submit"]');
  const submitLabel = submit.querySelector('[data-intake-submit-label]');
  const error = intakeForm.querySelector('[data-intake-error]');
  const success = document.querySelector('[data-intake-success]');

  intakeForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;

    const body = new URLSearchParams(new FormData(intakeForm));
    body.set('form-name', intakeForm.name);
    error.hidden = true;
    submit.disabled = true;
    submitLabel.textContent = 'Bezig met versturen…';

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error('Education intake was not accepted');

      intakeForm.reset();
      intakeForm.hidden = true;
      success.hidden = false;
      success.querySelector('h3').focus();
    } catch {
      error.hidden = false;
      error.focus();
    } finally {
      submit.disabled = false;
      submitLabel.textContent = 'Verstuur mijn aanmelding';
    }
  });
}

const hero = document.querySelector('.kf-hero');
const heroMedia = hero?.querySelector('.kf-hero-media');
const inkBlocks = Array.from(document.querySelectorAll('[data-ink]'), block => ({
  block, words: [...block.querySelectorAll('.kf-ink')]
}));
let scheduled = false;
function updateStudioScroll() {
  scheduled = false;
  if (!hero) return;
  const scroll = window.scrollY;
  header.classList.toggle('kf-light', scroll > 0);
  menuButton.classList.toggle('kf-menu-over-hero', hero.getBoundingClientRect().bottom > 120);
  if (!reduceMotion.matches && scroll <= hero.offsetHeight) {
    const shift = Math.min(270, Math.max(0, (scroll - 77) * .27));
    heroMedia.style.transform = `translateY(${shift}px) scale(1.05)`;
  }
  for (const {block, words} of inkBlocks) {
    const progress = (innerHeight * .733 - block.getBoundingClientRect().top) / (innerHeight * .4);
    words.forEach((word, i) => word.classList.toggle('kf-lit', i < Math.ceil(progress * words.length)));
  }
}
function scheduleStudioScroll() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateStudioScroll);
  }
}
if (hero) {
  window.addEventListener('scroll', scheduleStudioScroll, {passive:true});
  window.addEventListener('resize', scheduleStudioScroll);
  updateStudioScroll();
}

if ('IntersectionObserver' in window) {
  const reveals = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('kf-in');
      reveals.unobserve(target);
    });
  });
  document.querySelectorAll('.kf-rv,.kf-stepcard,.kf-tile').forEach(el => reveals.observe(el));
  document.documentElement.classList.add('studio-motion');
}

const carousel = document.querySelector('.kf-quotes');
if (carousel) {
  const track = carousel.querySelector('.kf-track');
  const slides = [...track.children];
  const pause = carousel.querySelector('[data-slide-pause]');
  carousel.querySelector('.kf-arrows').hidden = false;
  // Adjacent copies keep both wraparound transitions one slide wide.
  track.prepend(slides.at(-1).cloneNode(true));
  track.append(slides[0].cloneNode(true));
  const frames = [...track.children];
  let position = 1;
  let moving = false;
  let visible = false;
  let paused = false;
  let timer;
  function paint(instant = false) {
    track.style.transition = instant ? 'none' : '';
    track.style.transform = `translateX(-${position * 100}%)`;
    frames.forEach((frame, i) => {
      frame.classList.toggle('kf-on', i === position);
      frame.setAttribute('aria-hidden', String(i !== position));
    });
  }
  function settle() {
    moving = false;
    if (position === 0 || position === frames.length - 1) {
      position = position === 0 ? slides.length : 1;
      paint(true);
    }
  }
  function advance(direction) {
    if (moving) return;
    position += direction;
    moving = !reduceMotion.matches;
    paint(!moving);
    if (!moving) settle();
  }
  paint(true);
  track.addEventListener('transitionend', event => {
    if (event.target === track && event.propertyName === 'transform') settle();
  });
  reduceMotion.addEventListener('change', settle);
  function playback() {
    clearInterval(timer);
    pause.hidden = reduceMotion.matches;
    if (paused || reduceMotion.matches || document.hidden || !visible || carousel.matches(':hover,:focus-within')) return;
    timer = setInterval(() => advance(1), 6000);
  }
  carousel.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => advance(Number(button.dataset.slide))));
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = paused ? '▷' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Diavoorstelling afspelen' : 'Diavoorstelling pauzeren');
    playback();
  });
  for (const type of ['mouseenter','mouseleave','focusin','focusout']) carousel.addEventListener(type, () => requestAnimationFrame(playback));
  document.addEventListener('visibilitychange', playback);
  reduceMotion.addEventListener('change', playback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }).observe(carousel);
  }
  playback();
}
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) document.getAnimations().forEach(animation => animation.cancel());
  scheduleStudioScroll();
});
