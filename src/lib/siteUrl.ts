// src/lib/siteUrl.ts
// One place that builds public links for emails, so they always point at the live site.

const DEFAULT_SITE_URL = 'https://drcodezenna.com';

/** Public site origin, e.g. https://drcodezenna.com (no trailing slash). */
export const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

// next.config.js sets trailingSlash: true, so link straight to the slash form to skip a redirect.
export const blogPostUrl = (id: string) => `${SITE_URL}/blog/${encodeURIComponent(id)}/`;
export const teachingPostUrl = (id: string) => `${SITE_URL}/teaching/${encodeURIComponent(id)}/`;

export const unsubscribeUrl = (opts: { token?: string | null; email?: string } = {}) => {
  if (opts.token) return `${SITE_URL}/unsubscribe/?t=${encodeURIComponent(opts.token)}`;
  if (opts.email) return `${SITE_URL}/unsubscribe/?email=${encodeURIComponent(opts.email)}`;
  return `${SITE_URL}/unsubscribe/`;
};

export const logoUrl = () => `${SITE_URL}/assets/drcode-logo.png`;
