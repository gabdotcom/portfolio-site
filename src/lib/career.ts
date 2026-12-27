export const targetSummary =
  "BSIT graduate (June 2026) targeting CCNA certification in early 2027. Building hands-on experience in VLANs, 802.1Q trunking, VTP, STP, inter-VLAN routing, SVI and VTY management, SSH hardening, and trunk troubleshooting. Maintains a public lab archive and is building a home lab with documented incidents and runbooks. Seeking an entry-level NOC or network operations role. Open to shifting and night schedules.";

export const targetCertifications = [
  {
    name: "CCNA 200-301",
    issuer: "Cisco",
    status: "Target: early 2027",
  },
];

export const targetSkills = [
  {
    label: "Networking",
    value:
      "TCP/IP, subnetting, VLANs, 802.1Q trunking, VTP, STP/PVST+, PortFast and BPDU Guard, inter-VLAN routing, EtherChannel, OSPF, ACLs, NAT, DHCP, DNS, SSH, SNMP, Cisco IOS",
  },
  {
    label: "Monitoring",
    value:
      "LibreNMS or Zabbix, SNMP polling, alert rules, dashboards, incident notes",
  },
  {
    label: "Systems",
    value: "Fedora Linux, Windows Server, BIND9, nftables, systemd",
  },
  {
    label: "Automation",
    value: "Python, Netmiko, Ansible, Git",
  },
  {
    label: "Security",
    value:
      "Port security, DHCP snooping, dynamic ARP inspection, SSH hardening, ACLs",
  },
  {
    label: "Documentation",
    value:
      "Runbooks, topology diagrams, verification output, incident reports",
  },
];

export type TargetProject = {
  title: string;
  period: string;
  bullets: string[];
};

export const targetProjects: TargetProject[] = [
  {
    title: "Home Lab: Multi-VLAN Enterprise Network",
    period: "Planned Q1 - Q2 2027",
    bullets: [
      "Build a segmented network with VLANs, 802.1Q trunks, inter-VLAN routing, DHCP, NAT, ACLs, SSH, NTP, syslog, and SNMP.",
      "Verify with show commands, ping and traceroute, syslog, and SNMP polling; publish the topology, configurations, and test results.",
    ],
  },
  {
    title: "Monitoring and Incident Response Lab",
    period: "Planned Q2 2027",
    bullets: [
      "Deploy LibreNMS or Zabbix with SNMP polling for switches, routers, and Linux hosts.",
      "Create alert rules, simulate link and device failures, log incidents in osTicket, and write a runbook for each alert.",
    ],
  },
  {
    title: "Linux Network Services Lab",
    period: "Planned Q2 2027",
    bullets: [
      "Configure BIND9 DNS, DHCP, nftables, VLAN interfaces, and systemd networking on Fedora Linux.",
      "Test resolution, leases, routing, and firewall behavior; document the failure modes and fixes.",
    ],
  },
  {
    title: "Packet Analysis Lab",
    period: "Planned Q2 - Q3 2027",
    bullets: [
      "Capture and analyze TCP handshakes, DNS, DHCP, ARP, and ICMP with Wireshark and tcpdump.",
      "Document the filters, findings, and troubleshooting decision for each capture.",
    ],
  },
  {
    title: "Network Automation Lab",
    period: "Planned Q3 2027",
    bullets: [
      "Use Python and Netmiko to back up configurations, push VLAN changes, and parse show output.",
      "Use Ansible to enforce configuration and Git to track changes; document the rollback steps.",
    ],
  },
  {
    title: "Security Hardening Lab",
    period: "Planned Q3 2027",
    bullets: [
      "Configure port security, DHCP snooping, dynamic ARP inspection, ACLs, and SSH hardening.",
      "Verify before and after behavior, and document the risk each control addresses.",
    ],
  },
  {
    title: "Enterprise Capstone",
    period: "Planned Q3 2027",
    bullets: [
      "Build a small enterprise network with OSPF, redundant links, HSRP or VRRP, site-to-site VPN, and monitoring.",
      "Present the design, failures, verification output, and operational runbook.",
    ],
  },
];

export const roadmap = [
  {
    period: "Dec 2026 - Feb 2027",
    focus:
      "Finish CCNA 200-301 study and sit v1.1 by its last test day, Feb 2, 2027. If that date passes, switch to v2.0, which adds AI and operations topics and more troubleshooting. Apply for entry-level NOC roles in parallel while studying.",
    evidence:
      "Practice exam scores, exam pass (v1.1 or v2.0), applications sent, and a short write-up of weak areas and fixes.",
  },
  {
    period: "Mar - Apr 2027",
    focus:
      "Build the home lab and the monitoring and incident response lab. If the exam moved to v2.0, finish and pass it in this window. Keep applying for NOC roles every week.",
    evidence:
      "Topology, configurations, SNMP dashboard, alert screenshots, osTicket incidents, runbooks, and the v2.0 pass if needed.",
  },
  {
    period: "May - Jun 2027",
    focus:
      "Build the Linux network services, packet analysis, and network automation labs.",
    evidence:
      "DNS and DHCP test results, capture files, Python and Ansible repository, and before and after results.",
  },
  {
    period: "Jul 2027",
    focus:
      "Finish the security hardening lab and enterprise capstone, then finalize the resume.",
    evidence:
      "Hardening checklist, before and after tests, capstone design, monitoring screenshots, and final resume.",
  },
];

export const targetRoles = [
  "NOC Technician",
  "Network Operations Technician",
  "Network Support",
  "Junior Network Engineer",
];
