/** Format a date as e.g. "July 24, 2026", pinned to UTC so it matches the
 * frontmatter date regardless of the build machine's timezone. */
export const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
