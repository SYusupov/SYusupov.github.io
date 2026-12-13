/**
 * Addresses of event pages that the site no longer has, and where each now leads.
 *
 * These pages were published on 21 Nov 2026 and listed in the sitemap, so Google keeps asking for
 * them and reports «Not found (404)» in Search Console. GitHub Pages cannot answer with a server
 * redirect, so the build writes a small page at each old address that sends the visitor (and Google)
 * on at once: <meta http-equiv="refresh" content="0">, noindex, and a canonical link to the new page.
 *
 * Never reuse one of these names for a new event: the redirect would hide its page.
 */
import { LOCALES } from './domain';
import { pathFor, type Page } from './routes';

export const OLD_EVENT_PAGES: Record<string, { to: Page; why: string }> = {
  // 28 Nov 2026, «Pages that showed one event become one page».
  'exhibition-40': { to: { kind: 'event', slug: 'exhibition-39' }, why: 'the same exhibition as 39; merged into it' },
  'exhibition-43': { to: { kind: 'event', slug: 'exhibition-58' }, why: 'the same Agio stand as 58; merged into it' },
  'exhibition-57': { to: { kind: 'event', slug: 'exhibition-58' }, why: 'the same Agio stand as 58; merged into it' },
  'other-16': { to: { kind: 'event', slug: 'exhibition-58' }, why: 'a copy of a frame from 58' },
  // 28 Nov 2026, «Every event keeps only the selected photos and clips».
  'other-18': { to: { kind: 'event', slug: 'other-49' }, why: 'the same event as 49; merged into it' },
  'other-25': { to: { kind: 'events' }, why: 'removed at the owner’s word' },
  'other-35': { to: { kind: 'events' }, why: 'removed at the owner’s word' },
  'other-46': { to: { kind: 'events' }, why: 'removed at the owner’s word' },
  'other-56': { to: { kind: 'events' }, why: 'removed at the owner’s word' },
  'other-60': { to: { kind: 'events' }, why: 'removed at the owner’s word' },
  'wedding-61': { to: { kind: 'occasion', type: 'wedding' }, why: 'removed at the owner’s word; the wedding page stays' },
};

/** Astro `redirects`: every old event address, in every language, to its new page in that language. */
export function oldEventRedirects(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(OLD_EVENT_PAGES).flatMap(([slug, { to }]) =>
      LOCALES.map((locale) => [pathFor(locale, { kind: 'event', slug }), pathFor(locale, to)]),
    ),
  );
}
