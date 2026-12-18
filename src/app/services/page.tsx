import type { Metadata } from "next"
import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"
import { practices } from "@/lib/services"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web and desktop application development is the preferred service, with cloud, infrastructure, disaster recovery, Microsoft enterprise, and fractional CTO consulting around it.",
}

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
            Sheet 02 / Services
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl tracking-[-0.03em] text-balance sm:text-6xl">
            How I can help your business.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Web and desktop application development is the preferred service.
            Around it: cloud, infrastructure, recovery, Microsoft, and the
            strategy that holds them together.
          </p>
        </Container>
      </section>

      <nav
        aria-label="Practices"
        className="sticky top-16 z-30 border-b border-rule bg-background/90 backdrop-blur-md"
      >
        <Container className="flex gap-6 overflow-x-auto py-3">
          {practices.map((practice) => (
            <a
              key={practice.id}
              href={`#${practice.id}`}
              className="shrink-0 font-mono text-[0.72rem] tracking-[0.14em] text-muted-foreground uppercase hover:text-ink"
            >
              <span className="text-verdigris">{practice.index}</span>{" "}
              {practice.short}
            </a>
          ))}
        </Container>
      </nav>

      {practices.map((practice) => (
        <section
          key={practice.id}
          id={practice.id}
          aria-labelledby={`${practice.id}-heading`}
          className="scroll-mt-32 border-b border-rule"
        >
          <Container className="py-16 lg:py-24">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              {practice.preferred
                ? `${practice.index} / Preferred`
                : practice.index}
            </p>
            <div className="mt-4 grid gap-6 lg:grid-cols-12">
              <h2
                id={`${practice.id}-heading`}
                className="text-4xl tracking-[-0.03em] text-balance lg:col-span-6"
              >
                {practice.title}
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
                {practice.lede}
              </p>
            </div>
            <ul className="mt-12 border-b border-rule">
              {practice.offerings.map((offering) => (
                <li
                  key={offering.title}
                  className="grid gap-3 border-t border-rule py-6 sm:grid-cols-12 sm:gap-8 sm:py-7"
                >
                  <h3 className="text-2xl tracking-tight sm:col-span-5">
                    {offering.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground sm:col-span-7 sm:pt-1">
                    {offering.summary}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}

      <section aria-labelledby="services-close">
        <Container className="py-20 lg:py-28">
          <h2
            id="services-close"
            className="max-w-3xl text-4xl tracking-[-0.03em] text-balance sm:text-5xl"
          >
            If the work spans more than one of these, that is the usual case.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Tell me what you are trying to reduce, move, or replace. I’ll tell
            you what is worth doing, and what can wait.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact">Discuss a challenge</CtaLink>
            <CtaLink href="/engagements" variant="outline">
              See fixed prices
            </CtaLink>
          </div>
        </Container>
      </section>
    </>
  )
}
