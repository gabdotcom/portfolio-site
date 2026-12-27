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
    role: "Full-Stack Developer · Capstone",
    org: "Barangay E-Serve",
    period: "Jun 2025 - Mar 2026",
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
    role: "Full-Stack Developer · IT Intern",
    org: "Department of Education · Regional Office V",
    period: "Feb 2026 - May 2026",
    location: "Legazpi City, Albay",
    kind: "work",
    summary:
      "Built and debugged internal tools for a paperless HR workflow and applicant evaluation.",
    bullets: [
      "Built the paperless workflow screens and SQL tables used for applicant evaluation.",
      "Added validation rules and access constraints for applicant records.",
      "Debugged execution issues during stakeholder reviews and documented fixes for the team.",
    ],
    tags: ["Full-stack", "SQL", "Requirements", "Debugging"],
  },
  {
    role: "Independent Network Study",
    org: "Cisco Packet Tracer · Public lab archive",
    period: "Oct 2026 - present",
    location: "Remote",
    kind: "practice",
    summary:
      "A public archive of Packet Tracer labs with topologies, configurations, verification output, and notes on what failed.",
    bullets: [
      "Built labs on VLANs, 802.1Q trunking, VTP, router-on-a-stick, STP, PortFast and BPDU Guard, in-band management, and SSH hardening.",
      "Broke a working trunk four ways, diagnosed each fault from show output, and tested STP failover and BPDU Guard err-disable behavior.",
    ],
    tags: ["VLANs", "802.1Q", "VTP", "STP", "Troubleshooting", "SSH", "Packet Tracer"],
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

export type TimelineItem =
  | { type: "experience"; entry: ProfileEntry }
  | { type: "education"; education: typeof education };

const capstone = experienceEntries.find((entry) => entry.kind === "project");
const internship = experienceEntries.find((entry) => entry.kind === "work");
const practice = experienceEntries.find((entry) => entry.kind === "practice");

if (!capstone || !internship || !practice) {
  throw new Error("Experience timeline is missing an entry.");
}

export const timeline: TimelineItem[] = [
  { type: "experience", entry: capstone },
  { type: "experience", entry: internship },
  { type: "education", education },
  { type: "experience", entry: practice },
];

export const skillLines = [
  {
    label: "Networking",
    value:
      "TCP/IP, DNS, DHCP, subnetting, VLANs, 802.1Q trunking, VTP, STP/PVST+, PortFast and BPDU Guard, router-on-a-stick, SVI/VTY, SSH, basic ACLs, Cisco Packet Tracer",
  },
  {
    label: "Systems",
    value:
      "Fedora Linux (CLI), Windows 10/11, Windows Server, troubleshooting, access constraints",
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
  "CCNA 200-301 in progress (target early 2027)",
];
