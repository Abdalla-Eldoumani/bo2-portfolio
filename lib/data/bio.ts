import type { Bio } from '@/lib/types/bio';

/** The Service Record. Degree and honours are in experience.ts. */
export const bio = {
  station: 'Calgary, Alberta',
  origin: 'Riyadh, Saudi Arabia',
  status: 'Final year',
  fileRef: 'FILE No. SR-0427',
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
