export type Sidequest = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  status: string;
  accent: string;
  glow: string;
  demonstrates: string[];
  plannedFeatures: string[];
};

export const sidequests: Sidequest[] = [
  {
    slug: "matchdaysec",
    title: "MatchdaySec",
    shortTitle: "SOC/NOC",
    eyebrow: "Interactive Simulator",
    description:
      "Follow one matchday incident path as an analyst: review alerts, choose response actions, and learn what good triage looks like.",
    status: "Flagship build",
    accent: "from-stadium-gold to-orange-500",
    glow: "shadow-goldGlow",
    demonstrates: [
      "SOC/NOC triage and alert prioritization",
      "Incident response decision-making",
      "Service-impact thinking during high-traffic events",
      "Clear post-incident documentation",
    ],
    plannedFeatures: [
      "Operations dashboard",
      "Alert queue",
      "One guided incident path",
      "Response feedback",
      "End-of-simulation summary",
    ],
  },
  {
    slug: "stadiumnet",
    title: "StadiumNet",
    shortTitle: "Networks",
    eyebrow: "Architecture Lab",
    description:
      "Explore a stadium-style network map with real network meaning: zones, controls, firewall notes, logs, and example alerts.",
    status: "Planned module",
    accent: "from-stadium-blue to-cyan-400",
    glow: "shadow-glow",
    demonstrates: [
      "Network segmentation and zone design",
      "Firewall logic and monitoring points",
      "DNS/DHCP and service dependency awareness",
      "Secure architecture communication",
    ],
    plannedFeatures: [
      "Clickable stadium/network map",
      "Public Wi-Fi and staff network zones",
      "Ticketing, payment, media, and CCTV zones",
      "Firewall and log-monitoring notes",
    ],
  },
  {
    slug: "uptime",
    title: "Matchday Uptime",
    shortTitle: "Uptime",
    eyebrow: "NOC Dashboard",
    description:
      "View simulated service health for ticketing, DNS, payments, APIs, latency, and regional degradation during normal and surge states.",
    status: "Planned module",
    accent: "from-emerald-300 to-stadium-green",
    glow: "shadow-glow",
    demonstrates: [
      "NOC-style service monitoring",
      "Uptime and degradation tracking",
      "DNS/API/latency dependency thinking",
      "Operational status communication",
    ],
    plannedFeatures: [
      "Rotating mock service states",
      "Incident history cards",
      "Regional latency indicators",
      "Status tags for degraded services",
    ],
  },
  {
    slug: "domain-watch",
    title: "Domain Watch",
    shortTitle: "Threat Intel",
    eyebrow: "Scam Dashboard",
    description:
      "Review fictional suspicious domains with risk scores, scam patterns, suggested actions, and analyst notes with a little personality.",
    status: "Planned module",
    accent: "from-violet-300 to-purple-500",
    glow: "shadow-glow",
    demonstrates: [
      "Phishing and scam-domain analysis",
      "DNS and domain-pattern awareness",
      "Threat-intel style reporting",
      "Safe use of simulated indicators",
    ],
    plannedFeatures: [
      "Expandable domain rows",
      "Risk filters",
      "Scam-type labels",
      "Recommended analyst actions",
    ],
  },
  {
    slug: "access-board",
    title: "Access Board",
    shortTitle: "IAM",
    eyebrow: "Access Review Lab",
    description:
      "Review vendor, staff, media, volunteer, and operations access requests with least privilege, expiration, decisions, and audit notes.",
    status: "Planned module",
    accent: "from-amber-200 to-stadium-gold",
    glow: "shadow-goldGlow",
    demonstrates: [
      "IAM and RBAC decision-making",
      "Least privilege and temporary access planning",
      "Vendor access review logic",
      "Audit evidence and documentation habits",
    ],
    plannedFeatures: [
      "Vendor-heavy access table",
      "Approve/deny/modify decisions",
      "Expiration and owner fields",
      "Audit note panels",
    ],
  },
  {
    slug: "ticketshield",
    title: "TicketShield",
    shortTitle: "Awareness",
    eyebrow: "Scam Awareness Lab",
    description:
      "Classify fake ticket, livestream, QR code, and payment scam examples as safe, suspicious, or malicious, then review the red flags.",
    status: "Planned module",
    accent: "from-stadium-rose to-pink-500",
    glow: "shadow-glow",
    demonstrates: [
      "Security awareness and user education",
      "Phishing red-flag analysis",
      "Clear communication for non-technical users",
      "Human-centered security thinking",
    ],
    plannedFeatures: [
      "Light interactive classification",
      "Fake scam examples",
      "Red flag explanations",
      "Safer action tips",
    ],
  },
];

export function getSidequest(slug: string) {
  return sidequests.find((sidequest) => sidequest.slug === slug);
}
