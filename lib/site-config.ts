// og:url has to be the domain people are on, or a shared link shows the wrong
// card. NEXT_PUBLIC_SITE_URL wins, then the domain Vercel sets at build time.
const githubHandle = "Abdalla-Eldoumani";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "https://bo2-portfolio.vercel.app"),
  name: "Abdalla Eldoumani",
  jobTitle: "Software Developer",
  email: "aamsdoumani@gmail.com",
  phone: "+1 (403) 708-6931",
  portfolio: "https://abdallaeldoumani.com",
  github: `https://github.com/${githubHandle}`,
  source: `https://github.com/${githubHandle}/bo2-portfolio`,
  callsign: githubHandle,
  linkedin: "https://www.linkedin.com/in/abdallaeldoumani/",
} as const;
