import type { Metadata } from "next"
import { Suspense } from "react"
import { Container } from "@/components/container"
import { ContactForm, ContactFormFromQuery } from "@/components/contact-form"
import { inbox } from "@/lib/site"

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Describe the infrastructure challenge. A short brief is enough to start, including from a fixed-price engagement.",
}

const prompts = [
  "What you are trying to reduce, modernize, or move",
  "What is in place today: cloud, data center, Microsoft, backup",
  "What is getting in the way",
  "What a good outcome looks like, and when you need it",
]

export default function ContactPage() {
  const address = inbox()

  return (
    <section className="border-b border-rule">
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromQuery />
          </Suspense>
        </div>
        <aside className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
            Sheet 04 / Contact
          </p>
          <h1 className="mt-4 text-5xl tracking-[-0.03em] text-balance">
            Let’s discuss the challenge.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            A few paragraphs is enough. You don’t need a diagram.
          </p>
          <ol className="mt-8 space-y-4">
            {prompts.map((prompt, index) => (
              <li key={prompt} className="flex gap-4">
                <span className="font-mono text-xs tracking-[0.14em] text-verdigris">
                  0{index + 1}
                </span>
                <span className="text-sm leading-relaxed text-ink">{prompt}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-rule pt-6 text-sm leading-relaxed text-muted-foreground">
            {address
              ? "The form opens your email app with the note addressed and ready. Nothing is stored on this site."
              : "The form prepares a brief you can copy and send. Nothing is stored on this site."}
          </p>
        </aside>
      </Container>
    </section>
  )
}
