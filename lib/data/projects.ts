import type { Project } from '@/lib/types/project';

// Map-preview art: original in-house SVG scenes (public/art/maps), imported
// statically so a missing file fails `next build` instead of 404-ing.
import peregrineArt from '@/public/art/maps/peregrine.svg';
import aeosArt from '@/public/art/maps/aeos.svg';
import latticeArt from '@/public/art/maps/lattice.svg';
import playgroundArt from '@/public/art/maps/aarch64-playground.svg';
import qalaArt from '@/public/art/maps/qala.svg';
import regexFsmArt from '@/public/art/maps/regex-fsm.svg';
import whittleArt from '@/public/art/maps/whittle.svg';
import rustServerArt from '@/public/art/maps/rust-http-server.svg';
import credenceArt from '@/public/art/maps/credence.svg';
import dossierArt from '@/public/art/maps/dossier.svg';
import qalamArt from '@/public/art/maps/qalam.svg';
import dustArt from '@/public/art/maps/dust.svg';
import budgetBuddyArt from '@/public/art/maps/budget-buddy.svg';
import cloudPrepArt from '@/public/art/maps/cloud-practitioner-prep.svg';
import deadzoneArt from '@/public/art/maps/deadzone.svg';
import qemuMcpArt from '@/public/art/maps/qemu-mcp-server.svg';
import bindiffArt from '@/public/art/maps/bindiff-mcp.svg';
import dsavArt from '@/public/art/maps/dsav.svg';
import termpilotArt from '@/public/art/maps/termpilot.svg';
import armStringOpsArt from '@/public/art/maps/arm-string-ops.svg';

/**
 * The twenty projects on Mission Select, in display order. Every claim comes
 * from the project's own README, read in December 2026; change one here when
 * the README changes. The mission card splits `metrics` on the dots, shows up
 * to three, and sets the first word of each large.
 */
export const projects = [
  {
    name: 'Peregrine',
    slug: 'peregrine',
    description:
      "A linear algebra library for Python. It reads NumPy arrays in place and gives you NumPy arrays back, with its own AVX2 code on the CPU and cuBLAS on the GPU.",
    image: peregrineArt,
    github: 'https://github.com/Abdalla-Eldoumani/peregrine',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'peregrine' },
    tech: ['C++', 'AVX2', 'CUDA', 'cuBLAS', 'Python', 'NumPy API'],
    featured: true,
    insigniaId: 'silicon',
    category: 'performance',
    metrics: '1.57x NumPy on float32 at 512 · 1.13x NumPy on float64 at 2048 · 6 threads each on my laptop',
  },
  {
    name: 'AEOS',
    slug: 'aeos',
    description:
      'An ARM64 operating system kernel I built from scratch in C and assembly to learn how one works. It boots on QEMU, runs programs in user mode, answers a ping, and draws a desktop with windows.',
    image: aeosArt,
    github: 'https://github.com/Abdalla-Eldoumani/aeos',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'aeos' },
    tech: ['C', 'ARMv8 Assembly', 'QEMU', 'VirtIO', 'PSCI'],
    featured: true,
    insigniaId: 'kernel',
    category: 'systems',
    metrics: '4 cores online · 100 Hz scheduler · 30 FPS desktop',
  },
  {
    name: 'Lattice',
    slug: 'lattice',
    description:
      'Two puzzle solvers written in Haskell, with a page that shows every step of the search. Give one a hard Sudoku and watch it try things, get stuck, and back up.',
    image: latticeArt,
    github: 'https://github.com/Abdalla-Eldoumani/lattice',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'lattice' },
    live: 'https://abdalla-eldoumani.github.io/lattice/',
    tech: ['Haskell', 'Scotty', 'WebSockets', 'Next.js', 'QuickCheck'],
    featured: true,
    insigniaId: 'lattice',
    category: 'systems',
    metrics: '1,000 formulas checked against CaDiCaL · 4 kinds of puzzle',
  },
  {
    name: 'AArch64 Playground',
    slug: 'aarch64-playground',
    description:
      'An ARM64 emulator and debugger in the browser. You write assembly, step through it forwards and backwards, and see which line broke and why. The assembly course at the University of Calgary uses it.',
    image: playgroundArt,
    github: 'https://github.com/Abdalla-Eldoumani/aarch64-playground',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'aarch64-playground' },
    live: 'https://aarch64-playground.com',
    tech: ['Rust', 'WebAssembly', 'Next.js', 'ARMv8'],
    featured: true,
    insigniaId: 'scope',
    category: 'education',
    metrics: "1,700 visitors a month · 616 of the site's 621 programs match the course server",
  },
  {
    name: 'DSAV',
    slug: 'dsav',
    description:
      'A data structures and algorithms visualizer, built three times: in ARM64 assembly for the terminal, in C++ with OpenGL, and in Rust with egui.',
    image: dsavArt,
    github: 'https://github.com/Abdalla-Eldoumani/dsav',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'dsav' },
    tech: ['AArch64 Assembly', 'C++17', 'OpenGL', 'Rust', 'egui'],
    featured: false,
    insigniaId: 'prism',
    category: 'education',
    metrics: 'ARM64 assembly · C++ with OpenGL · Rust with egui',
  },
  {
    name: 'Qala',
    slug: 'qala',
    description:
      "A small typed language where a function can promise it's pure or say that it does I/O, and the compiler checks that it's true. Built in Rust, with its own virtual machine and an ARM64 backend.",
    image: qalaArt,
    github: 'https://github.com/Abdalla-Eldoumani/qala-lang',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'qala-lang' },
    live: 'https://qala-lang.vercel.app',
    tech: ['Rust', 'WebAssembly', 'ARM64', 'Compilers', 'crates.io'],
    featured: true,
    insigniaId: 'forge',
    category: 'systems',
    metrics: 'crates.io release · Browser playground',
  },
  {
    name: 'Deadzone',
    slug: 'deadzone',
    description:
      'A survival game written in ARM64 assembly and drawn in the terminal. Waves of enemies close in, the gun aims itself, and you pick an upgrade every time you level up.',
    image: deadzoneArt,
    github: 'https://github.com/Abdalla-Eldoumani/deadzone',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'deadzone' },
    tech: ['AArch64 Assembly', 'ANSI Terminal', 'QEMU', 'm4', 'Make'],
    featured: true,
    insigniaId: 'horde',
    category: 'systems',
    metrics: 'ARM64 assembly · Terminal graphics · Boss at wave 10',
  },
  {
    name: 'Regex FSM',
    slug: 'regex-fsm',
    description:
      'Watch a regular expression turn into a state machine one step at a time, then draw your own and have it checked. Built with Ibrahim Ahmed for the theory of computation course at the University of Calgary.',
    image: regexFsmArt,
    github: 'https://github.com/Abdalla-Eldoumani/regex-fsm',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'regex-fsm' },
    live: 'https://regex-fsm.vercel.app',
    tech: ['TypeScript', 'React 19', 'Vite', 'Cytoscape', 'fast-check'],
    featured: true,
    insigniaId: 'automaton',
    category: 'education',
    metrics: 'CPSC 351 notation · Challenges checked by what they accept',
  },
  {
    name: 'Whittle',
    slug: 'whittle',
    description:
      'Give it a few examples of inputs and outputs, and it searches for a small program that fits all of them, while you watch it throw the wrong ones away.',
    image: whittleArt,
    tech: ['Haskell', 'React', 'TypeScript', 'SSE', 'QuickCheck'],
    featured: false,
    insigniaId: 'chisel',
    category: 'ai',
    metrics: 'Haskell engine · Every answer passes the examples',
  },
  {
    name: 'Rust HTTP Server',
    slug: 'rust-http-server',
    description:
      'An HTTP and WebSocket server I built to learn how the real ones are put together. It has logins, file uploads, live updates, and exports that carry on where they stopped if the server dies halfway.',
    image: rustServerArt,
    github: 'https://github.com/Abdalla-Eldoumani/rust-http-server',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'rust-http-server' },
    tech: ['Rust', 'Axum', 'SQLite', 'WebSocket', 'JWT'],
    featured: true,
    insigniaId: 'server',
    category: 'performance',
    metrics: 'JWT logins · WebSocket updates · Background jobs',
  },
  {
    name: 'QEMU MCP Server',
    slug: 'qemu-mcp-server',
    description:
      "Lets an AI assistant run virtual machines. It can boot one, type on its console, pause it, read what's in it, and put it back the way it was a minute ago.",
    image: qemuMcpArt,
    github: 'https://github.com/Abdalla-Eldoumani/qemu-mcp-server',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'qemu-mcp-server' },
    tech: ['TypeScript', 'MCP', 'QEMU', 'QMP', 'npm'],
    featured: false,
    insigniaId: 'hypervisor',
    category: 'ai',
    metrics: '19 MCP tools · ARM64 and x86-64 guests',
  },
  {
    name: 'Termpilot',
    slug: 'termpilot',
    description:
      'Gives an AI assistant a terminal. It can start a program, type into it, wait for something to show up, and read the screen as text or as a picture.',
    image: termpilotArt,
    github: 'https://github.com/Abdalla-Eldoumani/termpilot',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'termpilot' },
    tech: ['TypeScript', 'MCP', 'node-pty', 'Vitest', 'npm'],
    featured: false,
    insigniaId: 'cockpit',
    category: 'ai',
    metrics: '10 MCP tools · Text or screenshots',
  },
  {
    name: 'Credence',
    slug: 'credence',
    description:
      'A small language for probability models, inside Haskell. You describe how the data came about, give it the data, and watch the guess settle, next to the exact answer where there is one.',
    image: credenceArt,
    github: 'https://github.com/Abdalla-Eldoumani/credence',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'credence' },
    live: 'https://abdalla-eldoumani.github.io/credence/',
    tech: ['Haskell', 'Probabilistic PL', 'SMC', 'MCMC'],
    featured: false,
    insigniaId: 'dice',
    category: 'ai',
    metrics: '3 ways to work out the answer · Checked against exact ones',
  },
  {
    name: 'ARM String Ops',
    slug: 'arm-string-ops',
    description:
      'Upper case, lower case and a character count for C strings, written in ARM64 assembly. It works on 16 bytes in one go.',
    image: armStringOpsArt,
    github: 'https://github.com/Abdalla-Eldoumani/arm-string-ops',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'arm-string-ops' },
    tech: ['AArch64 Assembly', 'NEON SIMD', 'C'],
    featured: false,
    insigniaId: 'lanes',
    category: 'performance',
    metrics: 'NEON SIMD · 16 bytes a step · 3 functions',
  },
  {
    name: 'Dossier',
    slug: 'dossier',
    description:
      "PDF tools for the files you'd rather not upload to some website. It merges, splits, crops, numbers and locks them right in your browser, and nothing gets sent anywhere.",
    image: dossierArt,
    github: 'https://github.com/Abdalla-Eldoumani/dossier',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'dossier' },
    live: 'https://dossier-web-five.vercel.app',
    tech: ['TypeScript', 'MCP', 'Next.js', 'Static Export'],
    featured: true,
    insigniaId: 'vault',
    category: 'web',
    metrics: '35 tools · 0 uploads · MCP server',
  },
  {
    name: 'Qalam',
    slug: 'qalam',
    description:
      "A paint program that is its own operating system. It's written entirely in ARM64 assembly, boots straight on QEMU, and draws every pixel itself.",
    image: qalamArt,
    github: 'https://github.com/Abdalla-Eldoumani/qalam',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'qalam' },
    tech: ['AArch64 Assembly', 'QEMU', 'VirtIO', 'ramfb', 'm4'],
    featured: false,
    insigniaId: 'easel',
    category: 'systems',
    metrics: '0 lines of C · 10 drawing tools · 1024×768 display',
  },
  {
    name: 'BinDiff MCP',
    slug: 'bindiff-mcp',
    description:
      'Tells an AI assistant what changed between two builds of a program. It names the functions whose code is different and shows the first instruction that changed.',
    image: bindiffArt,
    github: 'https://github.com/Abdalla-Eldoumani/bindiff-mcp',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'bindiff-mcp' },
    tech: ['TypeScript', 'MCP', 'GNU Binutils', 'ELF'],
    featured: false,
    insigniaId: 'lens',
    category: 'ai',
    metrics: '10 MCP tools · Works on ELF files',
  },
  {
    name: 'DUST',
    slug: 'dust',
    description:
      'A multiplayer game about digging lost websites out of a dying internet.',
    image: dustArt,
    github: 'https://github.com/Abdalla-Eldoumani/DUST',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'DUST' },
    tech: ['Next.js', 'TypeScript', 'Convex', 'Clerk Auth'],
    featured: false,
    insigniaId: 'ruin',
    category: 'web',
    metrics: '24 hours to build · Calgary Hacks 2026',
  },
  {
    name: 'Budget Buddy',
    slug: 'budget-buddy',
    description:
      'A small site about personal finance for young Canadians, with short pages on TFSAs, FHSAs and the basics of investing. I did the landing page, sign-in, the layouts and the budget page.',
    image: budgetBuddyArt,
    github: 'https://github.com/Abdalla-Eldoumani/CalgaryHacks24',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'CalgaryHacks24' },
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk Auth'],
    featured: false,
    insigniaId: 'ledger',
    category: 'web',
    metrics: '6 people · CalgaryHacks 2024',
  },
  {
    name: 'Cloud Practitioner Prep',
    slug: 'cloud-practitioner-prep',
    description:
      "A free study site for the AWS Cloud Practitioner exam, with lessons, practice questions and timed mock exams. There's no account, and your progress stays in your browser.",
    image: cloudPrepArt,
    github: 'https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep',
    githubRepo: { owner: 'Abdalla-Eldoumani', repo: 'cloud-practitioner-prep' },
    live: 'https://cloud-practitioner-prep.vercel.app',
    tech: ['Astro', 'React', 'TypeScript', 'Tailwind v4', 'MDX'],
    featured: false,
    insigniaId: 'cloud',
    category: 'education',
    metrics: '900+ original questions · 24 lessons · CLF-C02 exam',
  },
] satisfies readonly Project[];

// Helper functions for filtering projects.
export const getFeaturedProjects = () => projects.filter((p) => p.featured);

export const getProjectByName = (name: string) =>
  projects.find((p) => p.name === name);
