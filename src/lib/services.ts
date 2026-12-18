export type Offering = {
  title: string
  summary: string
}

export type Practice = {
  id: string
  index: string
  title: string
  lede: string
  offerings: Offering[]
}

export const practices: Practice[] = [
  {
    id: "software",
    index: "01",
    title: "Software engineering & product development",
    lede: "Web and desktop applications, SaaS products, APIs, and the work of making an existing codebase something you can keep building on.",
    offerings: [
      {
        title: "Web Application Development",
        summary:
          "Products people use in the browser, structured so the interface and the system behind it stay coherent.",
      },
      {
        title: "Desktop Application Development",
        summary:
          "Software that installs and runs on the machine, built to be updated and supported.",
      },
      {
        title: "SaaS Product Development",
        summary:
          "A service other people depend on: accounts, boundaries between customers, and a way to operate it.",
      },
      {
        title: "Backend & API Development",
        summary:
          "The services behind the product. Stable contracts, sensible data, and room to change.",
      },
      {
        title: "Full-Stack Development",
        summary:
          "Interface and server designed as one system, not two projects taped together.",
      },
      {
        title: "System Integration",
        summary:
          "Connecting the systems you already have, without a tangle of one-off glue.",
      },
      {
        title: "Application Modernization",
        summary:
          "An existing product moved onto a structure you can keep changing.",
      },
      {
        title: "Codebase Refactoring & Optimization",
        summary:
          "The code you have, made clearer, faster, and cheaper to work on.",
      },
    ],
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud & infrastructure architecture",
    lede: "Architecture and day-to-day engineering for AWS, Azure, Linux, containers, storage, recovery, and the network that ties them together.",
    offerings: [
      {
        title: "Cloud Architecture & Engineering",
        summary:
          "An environment designed around how the business actually runs.",
      },
      {
        title: "AWS & Microsoft Azure",
        summary:
          "The two clouds I work in, from the account structure down to day-to-day operation.",
      },
      {
        title: "Linux Systems Administration",
        summary:
          "The servers underneath, kept current, observable, and understandable.",
      },
      {
        title: "Docker & Containerization",
        summary:
          "Workloads packaged so they run the same way from a laptop to production.",
      },
      {
        title: "Virtualization & Infrastructure Management",
        summary: "The hosts, machines, and boundaries your systems sit on.",
      },
      {
        title: "Storage & Backup Solutions",
        summary:
          "Data kept where it belongs, with copies you can actually restore.",
      },
      {
        title: "Disaster Recovery & Business Continuity",
        summary:
          "A plan for when something important fails — one you can actually carry out.",
      },
      {
        title: "Infrastructure Security",
        summary:
          "Access, exposure, and the controls that make a system trustworthy.",
      },
      {
        title: "Networking & Systems Architecture",
        summary: "How the pieces are allowed to reach each other.",
      },
    ],
  },
  {
    id: "operations",
    index: "03",
    title: "DevOps, operations & engineering",
    lede: "Deployment, monitoring, delivery, and the troubleshooting that keeps a system reliable after it ships.",
    offerings: [
      {
        title: "Infrastructure Deployment & Management",
        summary: "Environments stood up and kept in a known state.",
      },
      {
        title: "System Monitoring & Optimization",
        summary:
          "Seeing what the system is doing before a user has to report it.",
      },
      {
        title: "CI/CD & Deployment Automation",
        summary:
          "A path from a change to production that doesn’t depend on memory.",
      },
      {
        title: "Testing & Quality Assurance",
        summary:
          "Checks that protect the behavior you can’t afford to break.",
      },
      {
        title: "Troubleshooting & Root Cause Analysis",
        summary: "The actual failure, not the nearest symptom.",
      },
      {
        title: "Performance & Reliability Optimization",
        summary: "Faster, and less likely to fall over under real use.",
      },
      {
        title: "Infrastructure Modernization",
        summary:
          "Replacing setups that have become risky or expensive to touch.",
      },
      {
        title: "Technical Consulting & Project Management",
        summary:
          "Scope, sequence, and tradeoffs, from someone who can also do the work.",
      },
    ],
  },
]

export const inquiries = [
  { id: "new-business", label: "Starting a new business" },
  { id: "saas", label: "Developing a SaaS platform" },
  { id: "modernize", label: "Modernizing an existing application" },
  { id: "infrastructure", label: "Improving infrastructure" },
  { id: "problem", label: "A difficult technical problem" },
  { id: "ai-draft", label: "An AI-generated application" },
  { id: "other", label: "Something else" },
] as const

export type InquiryId = (typeof inquiries)[number]["id"]

export function inquiryById(id: string) {
  return inquiries.find((item) => item.id === id)
}

export const situations = inquiries.filter((item) => item.id !== "other")
