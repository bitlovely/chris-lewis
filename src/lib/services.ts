export type Offering = {
  title: string
  summary: string
}

export type Practice = {
  id: string
  index: string
  short: string
  title: string
  lede: string
  blurb?: string
  preferred?: boolean
  offerings: Offering[]
}

export const practices: Practice[] = [
  {
    id: "applications",
    index: "01",
    short: "Applications",
    title: "Web and desktop application development",
    preferred: true,
    blurb:
      "The preferred work. Web applications and desktop software, built to be used and kept.",
    lede: "This is the work I most want to take. A web application, a desktop application, or both, engineered so you can run them and change them. The infrastructure practice is here when the software needs a place to live.",
    offerings: [
      {
        title: "Web application development",
        summary:
          "Applications people use in the browser, structured so the interface and the system behind it stay coherent.",
      },
      {
        title: "Desktop application development",
        summary:
          "Software that installs and runs on the machine, built to be updated and supported.",
      },
    ],
  },
  {
    id: "cloud",
    index: "02",
    short: "Cloud",
    title: "Cloud architecture and cost",
    lede: "Azure is the center of the work. AWS and Oracle Cloud too, when they are the right place for the workload. The point is a migration you can finish and a bill you can defend.",
    offerings: [
      {
        title: "Microsoft Azure, AWS, and Oracle Cloud",
        summary:
          "Architecture and day-to-day engineering on the clouds where the environment actually lives.",
      },
      {
        title: "Cloud infrastructure assessments",
        summary:
          "What you have, what it costs, and what is carrying risk you have not named yet.",
      },
      {
        title: "Cloud migration planning and execution",
        summary:
          "What moves, in what order, and the cutover itself — not a slide that stops at the recommendation.",
      },
      {
        title: "Cloud cost reduction",
        summary:
          "Spend brought back in line with what the business uses. One Azure environment came down 20%.",
      },
      {
        title: "Hybrid cloud architecture",
        summary:
          "The data center and the cloud designed as one environment, not two projects that share a name.",
      },
    ],
  },
  {
    id: "infrastructure",
    index: "03",
    short: "Infrastructure",
    title: "Infrastructure and enterprise architecture",
    lede: "Design, modernization, and the unglamorous work of making a data center or a virtual estate something you can still operate.",
    offerings: [
      {
        title: "Infrastructure design and modernization",
        summary:
          "Replace what has become risky to touch, in an order the business can absorb.",
      },
      {
        title: "VMware, VxRail, and virtualization",
        summary:
          "The virtual estate: capacity, design, and whether it still fits the workloads on it.",
      },
      {
        title: "Data center architecture and consolidation",
        summary:
          "Fewer rooms, fewer platforms, and a design you can explain to the people who fund it.",
      },
      {
        title: "Network administration",
        summary:
          "How systems are allowed to reach each other, and what should stop being able to.",
      },
      {
        title: "Technology evaluation and vendor selection",
        summary:
          "A vendor-neutral read on what to buy, and what not to, before the purchase order.",
      },
    ],
  },
  {
    id: "recovery",
    index: "04",
    short: "Recovery",
    title: "Storage, backup, and disaster recovery",
    lede: "Backup that restores, storage that performs, and a disaster-recovery plan someone has actually thought through.",
    offerings: [
      {
        title: "Enterprise backup architecture",
        summary:
          "What is protected, how long you can stand to be without it, and whether a restore has been proven.",
      },
      {
        title: "Commvault, Cohesity, and Microsoft Data Protection Manager",
        summary: "The backup platforms I design and assess in production environments.",
      },
      {
        title: "Pure Storage, NetApp, and Dell EMC",
        summary:
          "The arrays themselves: performance, capacity, and whether the design still matches the data.",
      },
      {
        title: "Disaster recovery planning",
        summary:
          "What fails over, what does not, and the order of operations when something important is down.",
      },
      {
        title: "Storage performance and capacity assessments",
        summary:
          "Where the storage is actually the constraint, and where it is about to be.",
      },
    ],
  },
  {
    id: "microsoft",
    index: "05",
    short: "Microsoft",
    title: "Microsoft enterprise",
    lede: "Identity, mail, endpoints, and Windows. The Microsoft estate most companies already depend on, put in order.",
    offerings: [
      {
        title: "Microsoft 365",
        summary:
          "The tenant, the configuration, and the gap between what was purchased and what is in use.",
      },
      {
        title: "Active Directory and Windows Server",
        summary:
          "The directory and the servers the rest of the environment still trusts.",
      },
      {
        title: "Microsoft Exchange",
        summary: "Mail that is supported, recoverable, and not an archaeology project.",
      },
      {
        title: "Microsoft Intune and Windows Autopilot",
        summary:
          "Endpoints enrolled, configured, and replaced without a bench full of USB drives.",
      },
      {
        title: "Endpoint management and application deployment",
        summary:
          "How software gets to the machines, and how you know it arrived.",
      },
    ],
  },
  {
    id: "strategy",
    index: "06",
    short: "Strategy",
    title: "Strategy and fractional CTO consulting",
    blurb:
      "Roadmaps, budgets, and fractional CTO consulting when leadership needs a senior owner every month.",
    lede: "Executive guidance on roadmaps, budgets, and the decisions that should still make sense in five years. Fractional CTO consulting is a monthly engagement for that guidance. It is not a title I have held.",
    offerings: [
      {
        title: "Executive technology consulting",
        summary:
          "A senior view in the room where the technical decision is actually made.",
      },
      {
        title: "IT infrastructure roadmaps",
        summary:
          "A sequence the organization can follow, not a diagram that expires when the meeting ends.",
      },
      {
        title: "Technology budget planning",
        summary:
          "What to fund, what to stop funding, and how to talk about both. I have advised leadership on a $3.5 million IT budget.",
      },
      {
        title: "Technical project leadership",
        summary:
          "Someone who can run the work and still understand the design.",
      },
      {
        title: "Infrastructure risk assessments",
        summary:
          "The failures that would actually hurt the business, named before they happen.",
      },
      {
        title: "Technology purchasing recommendations",
        summary: "What to buy, from whom, and what the quote is leaving out.",
      },
      {
        title: "Technical team mentoring",
        summary:
          "The engineers you already have, pointed at the right problems.",
      },
    ],
  },
]

export const inquiries = [
  { id: "applications", label: "Build a web or desktop application" },
  { id: "cost", label: "Reduce cloud or IT cost" },
  { id: "modernize", label: "Modernize infrastructure" },
  { id: "migrate", label: "Migrate to the cloud" },
  { id: "reliability", label: "Improve reliability or disaster recovery" },
  { id: "microsoft", label: "Microsoft 365, identity, or endpoints" },
  { id: "strategy", label: "Technology strategy or fractional CTO guidance" },
  { id: "assessment", label: "A fixed-price assessment" },
  { id: "other", label: "Something else" },
] as const

export type InquiryId = (typeof inquiries)[number]["id"]

export function inquiryById(id: string) {
  return inquiries.find((item) => item.id === id)
}

export type Engagement = {
  id: string
  title: string
  price: number
  unit?: string
  summary: string
  intent: InquiryId
  featured?: boolean
}

export const engagements: Engagement[] = [
  {
    id: "strategy-call",
    title: "60-minute IT strategy consultation",
    price: 150,
    summary:
      "A working session on the decision in front of you: cost, risk, a migration, or what to do next.",
    intent: "strategy",
    featured: true,
  },
  {
    id: "azure-cost",
    title: "Azure cloud cost optimization assessment",
    price: 495,
    summary:
      "A review of Azure spend and a practical list of what to change.",
    intent: "cost",
    featured: true,
  },
  {
    id: "m365-review",
    title: "Microsoft 365 configuration review",
    price: 395,
    summary:
      "How 365 and the tenant are actually configured, and what to fix first.",
    intent: "microsoft",
  },
  {
    id: "backup-dr",
    title: "Backup and disaster recovery assessment",
    price: 595,
    summary:
      "Whether you can restore what matters, and what the plan is missing.",
    intent: "reliability",
  },
  {
    id: "vmware",
    title: "VMware infrastructure assessment",
    price: 750,
    summary:
      "The virtual environment: capacity, risk, and whether the design still fits.",
    intent: "modernize",
  },
  {
    id: "smb-audit",
    title: "Small business IT infrastructure audit",
    price: 995,
    summary:
      "A full pass over a smaller environment: servers, cloud, Microsoft, backup, and the gaps.",
    intent: "assessment",
  },
  {
    id: "migration-roadmap",
    title: "Cloud migration roadmap",
    price: 1500,
    summary:
      "What moves, in what order, and what it will take. Azure is the usual destination.",
    intent: "migrate",
  },
  {
    id: "modernization-plan",
    title: "Enterprise infrastructure modernization plan",
    price: 2500,
    summary:
      "A plan to replace what is aging: sequence, risk, and cost.",
    intent: "modernize",
  },
  {
    id: "fractional-cto",
    title: "Fractional CTO consulting, 10 hours monthly",
    price: 1500,
    unit: " / month",
    summary:
      "Ongoing executive guidance on roadmaps, budget, vendors, and the calls that need a senior owner.",
    intent: "strategy",
    featured: true,
  },
]

export function engagementById(id: string) {
  return engagements.find((item) => item.id === id)
}

export function formatPrice(amount: number, unit = "") {
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
  return `${money}${unit}`
}

export const results = [
  {
    figure: "20%",
    label: "Microsoft Azure cloud cost reduced.",
  },
  {
    figure: "250+",
    label: "Servers, and 40 TB of data, migrated into Microsoft Azure.",
  },
  {
    figure: "99.95%",
    label:
      "Availability, up from 99.5%, after infrastructure and operational changes.",
  },
  {
    figure: "$3.5M",
    label:
      "IT budget. Strategic planning, purchasing recommendations, and architectural guidance for executive leadership.",
  },
  {
    figure: "30",
    label:
      "Legacy applications modernized. Technical leadership of a six-person infrastructure team.",
  },
  {
    figure: "5+ years",
    label: "Infrastructure strategies still in use after they were put in place.",
  },
] as const

export const levels = [
  {
    index: "01",
    title: "Senior engineer",
    summary:
      "I still do the work. Troubleshoot, implement, and stay with a problem until the system behaves.",
  },
  {
    index: "02",
    title: "Enterprise architect",
    summary:
      "Design infrastructure that is scalable, reliable, and cheaper to run than the one it replaces.",
  },
  {
    index: "03",
    title: "Executive technology advisor",
    summary:
      "Guide leadership on budgets, investments, and a plan that should still hold five years out.",
  },
] as const
