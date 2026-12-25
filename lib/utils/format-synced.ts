/**
 * When the GitHub numbers were last read, in Calgary's time like the clocks on
 * the site. The server's own time zone is UTC, and nothing on the page says so.
 */
export function formatSynced(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Edmonton',
  }).format(date);
}
