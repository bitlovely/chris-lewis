import { inquiryById } from "@/lib/services"

export type BriefInput = {
  name: string
  email: string
  company: string
  need: string
  message: string
}

export function buildBrief(input: BriefInput) {
  const need = inquiryById(input.need)?.label ?? input.need
  const company = input.company.trim() || "—"
  return [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Company: ${company}`,
    `Need: ${need}`,
    "",
    input.message.trim(),
  ].join("\n")
}

export function buildMailto(email: string, brief: string, need: string) {
  const label = inquiryById(need)?.label ?? "Project brief"
  const subject = `Project brief — ${label}`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`
}
