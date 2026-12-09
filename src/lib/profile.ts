export type ProfileEntry = {
  role: string;
  org: string;
  period: string;
  location: string;
  kind: "work" | "project" | "practice";
  summary: string;
  bullets: string[];
  tags: string[];
};

export const experienceEntries: ProfileEntry[] = [
  {
    role: "IT Intern / Systems Analyst",
    org: "Department of Education · Regional Office V",
    period: "Feb 2026 – May 2026",
    location: "Legazpi City, Albay",
    kind: "work",
    summary:
      "Worked with regional staff on a paperless transition for HR workflows and applicant evaluation.",
    bullets: [
      "Audited manual workflows and gathered technical requirements for a paperless system transition.",
      "Designed SQL tables and ranking logic for applicant evaluation, including validation rules and access constraints.",
      "Debugged execution issues during stakeholder reviews and documented fixes for the team.",
    ],
    tags: ["SQL", "Systems analysis", "Requirements", "Debugging"],
  },
  {
    role: "Full-Stack Developer · Capstone",
    org: "Barangay E-Serve",
    period: "Jun 2025 – Mar 2026",
    location: "Legazpi City, Albay",
    kind: "project",
    summary:
      "An online document requisition and appointment scheduling platform for a barangay office.",
    bullets: [
      "Built the system from the database up: document requests, appointment scheduling, staff workflows, and the resident-facing interface.",
      "Added analytics on the busiest request days and months so staff could plan ahead for signature bottlenecks and missing requirements.",
      "Built a resident progress tracker that staff update as a request moves, replacing status guesses with a visible timeline.",
    ],
    tags: ["Full-stack", "SQL", "Scheduling", "Analytics", "UX"],
  },
  {
    role: "Independent Network Lab Practice",
    org: "Cisco Packet Tracer · Public lab archive",
    period: "2025 – present",
    location: "Remote",
    kind: "practice",
    summary:
      "Five documented labs with topologies, configurations, verification output, and failure notes.",
    bullets: [
      "Built VLAN, 802.1Q trunking, router-on-a-stick, SVI/VTY management, and SSH hardening labs.",
      "Verified each design with show output and ping tests, then kept the failures and fixes in the write-up.",
    ],
    tags: ["VLANs", "802.1Q", "Inter-VLAN routing", "SSH", "Packet Tracer"],
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Divine Word College of Legazpi",
  period: "Graduated June 2026",
  location: "Legazpi City, Albay",
  details:
    "Foundations in networking, database design, systems administration, and software development.",
};

export const skillLines = [
  {
    label: "Networking",
    value:
      "TCP/IP, DNS, DHCP, subnetting, VLANs, 802.1Q trunking, router-on-a-stick, SVI/VTY, SSH, basic ACLs, Cisco Packet Tracer",
  },
  {
    label: "Systems",
    value:
      "Windows 10/11, Windows Server, Linux (Fedora / Ubuntu CLI), troubleshooting, access constraints",
  },
  {
    label: "Data & development",
    value:
      "SQL, MySQL, database design, validation, requirements gathering, full-stack web development",
  },
  {
    label: "Documentation",
    value:
      "Root-cause analysis, verification output, topology diagrams, runbooks, technical writing",
  },
];

export const certifications = [
  "CCNA 200-301 — in progress (target early 2027)",
];
