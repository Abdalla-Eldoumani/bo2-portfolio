import type { Loadout } from '@/lib/types/skills';

/**
 * The create-a-class loadout: the single skills source the loadout and resume
 * pages render. The 37
 * technical skill names (content unchanged) split across primary/secondary/perks;
 * wildcards carry the non-technical differentiators and are NOT counted among the
 * 37. Names only — no icon-library import, no per-skill proficiency.
 */
export const loadout = {
  // Primary weapon: systems and low-level.
  primary: ['C/C++', 'Rust', 'ARMv8 Assembly', 'Bash', 'Linux', 'QEMU'],
  // Secondary: web, data stores and what they ship with.
  secondary: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Tailwind CSS',
    'WebAssembly',
    'Flask',
    'Django',
    'FastAPI',
    'PostgreSQL',
    'MySQL',
    'SQLite',
    'Convex',
    'Prisma',
    'Docker',
    'GitHub Actions',
    'Playwright',
    'Vercel',
  ],
  // Perks: data/AI plus tools and the other languages.
  perks: [
    'Python',
    'ChromaDB',
    'LangChain',
    'MCP',
    'Gurobi',
    'CUDA',
    'AVX2',
    'Git',
    'pytest',
    'JUnit',
    'LaTeX',
    'Java',
    'SQL',
  ],
  // Wildcards: non-technical differentiators, factual, off the count of 37.
  wildcards: [
    {
      name: 'Teaching',
      note: 'Head TA for our assembly course for two terms, and a Python mentor in high school before that.',
    },
    {
      name: 'Open Source',
      note: 'A one-line fix in the Linux kernel, two small pull requests in Warp, and most of what is on Mission Select.',
    },
  ],
} satisfies Loadout;
