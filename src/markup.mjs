export const escape = (value = '') => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>';

export function image(src, alt, className = '', eager = false, sizes = '100vw') {
  const shot = src.startsWith('shoot-');
  const width = src === 'shoot-crew.webp' ? 1920 : 1560;
  const responsive = shot ? ` srcset="/images/${escape(src.replace('.webp','-720.webp'))} 720w, /images/${escape(src)} ${width}w" sizes="${escape(sizes)}"` : '';
  return `<img src="/images/${escape(src)}"${responsive} alt="${escape(alt)}" class="${className}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function safeExternal(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch { return null; }
}

export function bookingLink(data, label, className, content) {
  const url = safeExternal(data.brand.bookingUrl);
  return url
    ? `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label)}">${content}</a>`
    : `<a class="${className}" href="/contact/" data-booking aria-label="${escape(label)}">${content}</a>`;
}
