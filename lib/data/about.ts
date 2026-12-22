// The /about screen: why this portfolio exists, who the operator is, and what
// the site itself is built from. Copy lives here (hard rule), never inline in
// components.

type ProseRun = { readonly text: string } | { readonly em: string };

export const whyIntel: readonly (readonly ProseRun[])[] = [
  [
    { text: 'I grew up on ' },
    { em: 'Black Ops 2' },
    {
      text: ", and I still think its menus are some of the best ever put in a game. They're fast, and it's impossible to get lost in them.",
    },
  ],
  [
    {
      text: "So when it was time to redo my portfolio, I rebuilt those menus instead of making another page you scroll. Nothing in here is taken from the game. ",
    },
    { em: 'Everything is drawn from scratch' },
    { text: '. If it hits you with nostalgia, it worked.' },
  ],
];

export const operatorBio: readonly (readonly ProseRun[])[] = [
  [
    {
      text: "I'm in the last year of an honours computer science degree at the University of Calgary, and I'm ",
    },
    { em: 'looking for a new grad software role' },
    {
      text: ". I enjoy developer tools, systems and infrastructure the most, but I'm happy anywhere people depend on what I build.",
    },
  ],
  [
    {
      text: "When I'm not at a keyboard I'm playing football, bouldering, lifting, or lost in a reels spiral I will not defend.",
    },
  ],
];

/** Capability → proof, rendered as the FIELD QUALIFICATIONS table. */
export const qualifications = [
  { capability: 'ARMv8 assembly', proof: 'AEOS · Qala backend · CPSC 355' },
  { capability: 'Compilers', proof: 'Qala, from lexer to VM to ARM64' },
  { capability: 'Concurrency', proof: 'Rust HTTP Server · AEOS scheduler' },
  { capability: 'SIMD and GPU compute', proof: 'Peregrine' },
  { capability: 'Web', proof: 'AArch64 Playground · Regex FSM · this site' },
  { capability: 'Teaching', proof: 'CPSC 355 · AArch64 Playground' },
] as const;

/** How the machine is built: the site's own spec sheet. */
export const siteSpec = [
  'Next.js App Router · React · Tailwind CSS, every screen statically rendered',
  'All art original SVG: scene layers, rank emblems, map previews, the portrait',
  'Fonts self-hosted (OFL) · no trackers · no analytics',
  'Keyboard-first: every hint in the bottom bar is a real handler',
] as const;
