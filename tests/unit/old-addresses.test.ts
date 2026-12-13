import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { OLD_EVENT_PAGES, oldEventRedirects } from '../../src/lib/old-addresses';

// Old event addresses must keep leading somewhere real, and never hide a page that exists.

const eventsDir = 'src/content/events';

describe('old event addresses', () => {
  it('do not belong to an event that is still published', () => {
    for (const slug of Object.keys(OLD_EVENT_PAGES)) {
      expect(existsSync(join(eventsDir, slug, 'index.json')), slug).toBe(false);
    }
  });

  it('lead to events that are still published', () => {
    for (const { to } of Object.values(OLD_EVENT_PAGES)) {
      if (to.kind === 'event') expect(existsSync(join(eventsDir, to.slug, 'index.json')), to.slug).toBe(true);
    }
  });

  it('are redirected in every language to the page in that language', () => {
    const redirects = oldEventRedirects();
    expect(Object.keys(redirects)).toHaveLength(Object.keys(OLD_EVENT_PAGES).length * 3);
    expect(redirects['/events/exhibition-40/']).toBe('/events/exhibition-39/');
    expect(redirects['/en/events/wedding-61/']).toBe('/en/occasions/wedding/');
    expect(redirects['/uz/events/other-35/']).toBe('/uz/events/');
  });
});
