const fallbackUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const site = {
  name: "Gabriel",
  initials: "G",
  role: "Aspiring Network Engineer",
  roleLine: "IT graduate · Networking → Cybersecurity",
  email: "gabrieldv412@gmail.com",
  github: "https://github.com/gabdotcom",
  githubHandle: "gabdotcom",
  labRepo: "https://github.com/gabdotcom/networking-labs-portfolio",
  linkedin: null as string | null,
  resumeUrl: null as string | null,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl,
  status: "Open to entry-level network roles",
  study: "CCNA 200-301 in progress",
  target: "CCNA target · early 2027",
  description:
    "Gabriel is an IT graduate moving from web development into network engineering. A documented Packet Tracer lab portfolio covering VLANs, trunking, inter-VLAN routing, management, and SSH.",
  nav: [
    { href: "/labs", label: "Labs" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type Site = typeof site;
