/**
 * Instala o Pixel UTMify e o back-redirect.
 * Configurações vêm de src/config.ts — edite lá.
 */
import { config } from './config';

declare global {
  interface Window {
    pixelId?: string;
  }
}

const BACK_REDIRECT = 'https://app.twinflameoficial.online/bckrdrt';

export function installTracking() {
  if (typeof window === 'undefined') return;
  installUtmifyPixel();
  installBackRedirect(BACK_REDIRECT);
}

function installUtmifyPixel() {
  if (document.querySelector('script[data-utmify-pixel]')) return;
  window.pixelId = config.utmifyPixelId;
  const s = document.createElement('script');
  s.src = 'https://cdn.utmify.com.br/scripts/pixel/pixel.js';
  s.async = true;
  s.defer = true;
  s.dataset.utmifyPixel = '1';
  document.head.appendChild(s);
}

function installBackRedirect(url: string) {
  let target = url.trim();
  const search = window.location.search.replace(/^\?/, '');
  if (search) target += (target.indexOf('?') > 0 ? '&' : '?') + search;

  history.pushState({}, '', location.href);
  history.pushState({}, '', location.href);
  history.pushState({}, '', location.href);

  window.addEventListener('popstate', () => {
    setTimeout(() => { location.href = target; }, 1);
  });
}
