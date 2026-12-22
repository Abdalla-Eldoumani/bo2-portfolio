import type { Bio } from '@/lib/types/bio';

/**
 * Single source for the service-record dossier's framing fields and bio prose.
 * Only the classified-file framing labels are theme copy.
 *
 * This module owns ONLY what has no home elsewhere: station, origin, status,
 * a decorative file reference, the clearance tag, and the two prose paragraphs.
 * Identity (name, role, callsign handle) stays in lib/site-config.ts and
 * education/honors stay in lib/data/experience.ts `education` — the wave-2
 * dossier reads those from their existing modules; never re-hardcode them here.
 *
 * Prose is split into emphasis runs: an `{ em }` run lifts to --color-ink at
 * render, a `{ text }` run stays --color-ink-secondary. Splitting adds no facts.
 */
export const bio = {
  station: 'Calgary, Alberta',
  origin: 'Riyadh, Saudi Arabia',
  status: 'Active Duty',
  fileRef: 'FILE No. SR-0427 // REC 2022–2027',
  clearanceTag: 'CLEARANCE: GRANTED',
  prose: [
    [
      { text: "I'm " },
      { em: 'Abdalla Eldoumani' },
      {
        text: ". I grew up in Riyadh and moved to Calgary to study computer science, and I'm in the last year of an honours degree at the University of Calgary now.",
      },
    ],
    [
      {
        text: "In April 2026, when I should've been studying for finals, I started writing an ARM emulator. By the fall, CPSC 355, our assembly course, was using it, and I was the Head TA. Most of what I build is in ",
      },
      { em: 'Rust' },
      { text: ', C, ' },
      { em: 'C++' },
      { text: ' and ' },
      { em: 'TypeScript' },
      { text: ', with ' },
      { em: 'React' },
      { text: ' when it needs a front end.' },
    ],
  ],
} satisfies Bio;
