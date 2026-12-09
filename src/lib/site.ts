const fallbackUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const site = {
  name: "Gabriel Reyes",
  firstName: "Gabriel",
  lastName: "Reyes",
  fullName: "Gabriel Cano Reyes",
  initials: "GR",
  role: "Entry-Level Network Operations",
  roleLine: "BSIT graduate · NOC / network operations",
  email: "gabreyes.tech@gmail.com",
  phone: "+63 962 530 1194",
  phoneHref: "+639625301194",
  location: "Makati City, Philippines",
  locationShort: "Makati City, PH",
  github: "https://github.com/gabdotcom",
  githubHandle: "gabdotcom",
  labRepo: "https://github.com/gabdotcom/networking-labs-portfolio",
  linkedin: "https://www.linkedin.com/in/gabriel-reyes-a7643a41a/",
  resumeUrl: "/resume/gabriel-reyes-resume.pdf",
  cvPage: "/cv",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl,
  status: "Open to entry-level NOC roles",
  availability: "Open to entry-level NOC / network operations roles",
  study: "CCNA 200-301 in progress",
  target: "CCNA target · early 2027",
  school: "Divine Word College of Legazpi",
  degree: "BS Information Technology",
  description:
    "Gabriel Reyes is a BSIT graduate in Makati City building toward entry-level NOC and network operations work. His portfolio documents five Cisco Packet Tracer labs with topologies, configurations, verification output, and failure notes.",
  nav: [
    { href: "/labs", label: "Labs" },
    { href: "/#experience", label: "Experience" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type Site = typeof site;
