import type { Experience, Education } from '@/lib/types/experience';

/** The roles on the Combat Record and the resume page, newest start first. */
export const experiences = [
  {
    role: 'Undergraduate Researcher',
    company: 'University of Calgary',
    location: 'Calgary, Alberta',
    duration: 'May 2026 – August 2026',
    type: 'Academic',
    description: 'Two PURE Award projects over the summer.',
    achievements: [
      'Led the AArch64 Playground, the ARM emulator our assembly course uses, with Prof. Joyeeta Barai and two collaborators.',
      'With Prof. Sara Elsayed, compared two ways of handing out copies of a task to devices that might drop it. The proposed one dropped 35% fewer tasks than the published one.',
    ],
    skills: ['Rust', 'WebAssembly', 'Next.js', 'Python', 'Gurobi'],
    insigniaId: 'rank-researcher',
  },
  {
    role: 'Teaching Assistant',
    company: 'University of Calgary',
    location: 'Calgary, Alberta',
    duration: 'September 2025 – December 2026',
    type: 'Academic',
    description:
      'Head TA for CPSC 355 (computer architecture and ARM assembly) for two terms, after a term as a regular TA, and TA for CPSC 413 (algorithms).',
    achievements: [
      'Led seven TAs for about 280 students in Fall 2026, and five TAs for about 120 students the winter before.',
      'Built the autograders in Python, Docker and QEMU, so ARM programs run and grade the same way on ordinary x86 servers.',
      'Wrote the weekly tutorials and 100+ practice problems, and gave a lecture to about 100 students.',
      'Ran the CPSC 413 tutorials and built an autograder that fails a solution for being too slow, even when its answers are right.',
    ],
    skills: ['ARMv8 Assembly', 'C', 'Python', 'Docker', 'QEMU', 'Autograders', 'Teaching'],
    insigniaId: 'rank-instructor',
  },
  {
    role: 'AI Training Specialist',
    company: 'Outlier',
    location: 'Remote, Canada',
    duration: 'October 2024 – October 2025',
    type: 'Remote',
    description: 'Graded AI-written Python.',
    achievements: [
      'Compared 500+ pairs of AI-written Python answers for correctness and efficiency, and wrote up which one was better and why.',
    ],
    skills: ['Python', 'Code Review', 'Algorithms'],
    insigniaId: 'rank-specialist',
  },
  {
    role: 'Software Engineering Fellow',
    company: 'Headstarter AI',
    location: 'Remote, Canada',
    duration: 'July 2024 – September 2024',
    type: 'Fellowship',
    description: 'A summer of weekend hackathons and a capstone app.',
    achievements: [
      'Shipped 5 AI applications in Python and Docker over five weekend hackathons.',
      'Built the capstone web app in React and TypeScript, which reached 1,000+ users.',
    ],
    skills: ['Python', 'Docker', 'React', 'TypeScript'],
    insigniaId: 'rank-fellow',
  },
  {
    role: 'Python Mentor',
    company: 'Al Oruba International School',
    location: 'Riyadh, Saudi Arabia',
    duration: 'July 2021 – July 2022',
    type: 'Mentorship',
    description: 'Weekly Python workshops for high school students.',
    achievements: [
      'Taught Python to 30+ high school students, starting from the basics and working up to data structures and simple algorithms.',
      'Helped them build their own projects.',
    ],
    skills: ['Python', 'Teaching'],
    insigniaId: 'rank-mentor',
  },
] satisfies readonly Experience[];

export const education = {
  degree: 'B.Sc. Honours Computer Science',
  institution: 'University of Calgary',
  location: 'Calgary, Alberta',
  duration: 'Sep 2022 – Jun 2027',
  gpa: '3.6/4.0',
  honors: "Dean's List (2023-2024, 2024-2025)",
  description:
    "For my honours thesis I'm testing how well language models write ARM assembly, by running what they write.",
  highlights: [
    'Computing Machinery I & II (C, ARMv8 Assembly, Computer Architecture, Embedded Systems)',
    'Principles of Operating Systems, Design & Analysis of Algorithms, Data Structures & Algorithms',
    'Computer Networks, Database Management Systems, Artificial Intelligence',
    'Computer Security, Network Systems Security, Software Engineering, Reverse Engineering',
  ],
} satisfies Education;
