/**
 * Project screenshots live in src/assets/projects/<slug>.(webp|png|jpg).
 * Resolving them by slug means adding a screenshot never requires touching code,
 * and a missing file falls back to a placeholder instead of breaking the build.
 */
const files = import.meta.glob<string>('../assets/projects/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

const bySlug = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const slug = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  // Prefer webp when several formats exist for the same slug.
  if (!bySlug.has(slug) || path.endsWith('.webp')) bySlug.set(slug, url);
}

export const projectImage = (slug: string): string | undefined => bySlug.get(slug);
