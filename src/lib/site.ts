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
  role: "Senior software engineer",
  discipline: "Cloud & infrastructure architect",
  description:
    "US-based senior software engineer for software development, cloud infrastructure, and systems architecture. Practical systems you can depend on and grow.",
} as const

export const nav = [
  { href: "/", label: "Practice" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const

export function inbox() {
  const email = site.contactEmail.trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : ""
}
