/**
 * Practice identity. Change this file to use the LLC's real name and inbox.
 * When `contactEmail` is a real address, the contact form opens the
 * visitor's email app with their brief already written. Until then, the
 * form prepares a brief they can copy. Nothing is stored on the server.
 */
export const site = {
  name: "Keel",
  legalName: "Keel LLC",
  contactEmail: "",
  location: "United States",
  role: "IT infrastructure architect",
  discipline: "Azure, cloud, and fractional CTO consulting",
  description:
    "Senior IT infrastructure and enterprise architecture consultant. Azure, cloud migration, Microsoft enterprise, and fractional technology leadership for businesses that want the expertise without the overhead.",
} as const

export const nav = [
  { href: "/", label: "Practice", sheet: "01" },
  { href: "/services", label: "Services", sheet: "02" },
  { href: "/engagements", label: "Engagements", sheet: "03" },
  { href: "/contact", label: "Contact", sheet: "04" },
] as const

export function inbox() {
  const email = site.contactEmail.trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : ""
}
