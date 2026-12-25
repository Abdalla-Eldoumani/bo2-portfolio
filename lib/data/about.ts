// The About screen. Text lives here so the components only lay it out.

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
      text: "So I rebuilt those menus in the browser and put my projects in them. Nothing in here is taken from the game. ",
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

export const qualifications = [
  { capability: 'ARMv8 assembly', proof: 'AEOS, Qala, CPSC 355' },
  { capability: 'Compilers', proof: 'Qala, from lexer to VM to ARM64' },
  { capability: 'Concurrency', proof: 'Rust HTTP Server, AEOS' },
  { capability: 'SIMD and GPU compute', proof: 'Peregrine' },
  { capability: 'Web', proof: 'AArch64 Playground, Regex FSM, this site' },
  { capability: 'Teaching', proof: 'CPSC 355, AArch64 Playground' },
] as const;

export const siteSpec = [
  'Next.js, React and Tailwind CSS, with every screen rendered ahead of time',
  'All the art is original SVG, from the backdrop to the rank emblems',
  'The fonts are served from here, and there are no trackers or analytics',
  'Every key shown in the bottom bar works',
] as const;
