import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"
import { SystemSheet } from "@/components/system-sheet"
import { practices, situations } from "@/lib/services"
import { site } from "@/lib/site"
import Link from "next/link"

export default function Home() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              {site.role}
              <span className="text-rule"> / </span>
              <span className="text-muted-foreground">{site.discipline}</span>
            </p>
            <h1 className="mt-5 max-w-3xl text-[2.65rem] leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.4rem]">
              Have an ambitious idea, or a{" "}
              <em className="text-verdigris italic">
                complex technical challenge
              </em>
              ?
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I’m a US-based senior software engineer. I help businesses,
              startups, and entrepreneurs design, build, modernize, and manage
              reliable software and the infrastructure it runs on.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/contact">Start a project</CtaLink>
              <CtaLink href="/services" variant="outline">
                See how I can help
              </CtaLink>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-6 sm:grid-cols-3">
              <Fact term="Based" detail={site.location} />
              <Fact term="Practice" detail="Software, cloud, infrastructure" />
              <Fact
                term="Approach"
                detail="Architecture before a quick fix"
                className="col-span-2 sm:col-span-1"
              />
            </dl>
          </div>
          <div className="lg:col-span-5">
            <SystemSheet />
          </div>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="belief-heading">
        <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <h2
            id="belief-heading"
            className="text-3xl leading-[1.15] tracking-[-0.03em] text-balance sm:text-4xl lg:col-span-6"
          >
            Successful technology requires more than writing code or making
            systems work.
          </h2>
          <div className="max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8 lg:text-lg">
            <p>
              It requires the right architecture, thoughtful engineering,
              security, reliability, and a clear understanding of the bigger
              picture.
            </p>
            <p>
              From web and desktop applications to cloud environments,
              AI-powered systems, and complex infrastructure, I bring that
              wider view to the problem in front of you.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="help-heading">
        <Container className="py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              01 / How I can help
            </p>
            <h2
              id="help-heading"
              className="mt-4 text-4xl tracking-[-0.03em] sm:text-5xl"
            >
              Three practices. One standard.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Practical, secure, scalable, and maintainable — whether the work
              is a product, the environment it runs in, or the systems that
              keep it up.
            </p>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {practices.map((practice) => (
              <article key={practice.id} className="border-t border-ink pt-6">
                <p className="font-mono text-[0.72rem] tracking-[0.16em] text-verdigris">
                  {practice.index}
                </p>
                <h3 className="mt-3 text-3xl leading-tight tracking-[-0.03em]">
                  {practice.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {practice.lede}
                </p>
                <ul className="mt-6 space-y-2 text-sm text-ink">
                  {practice.offerings.slice(0, 4).map((offering) => (
                    <li key={offering.title} className="flex gap-3">
                      <span aria-hidden className="mt-2 size-1 shrink-0 bg-verdigris" />
                      <span>{offering.title}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${practice.id}`}
                  className="mt-6 inline-flex items-center text-sm text-verdigris underline-offset-4 hover:underline"
                >
                  All {practice.offerings.length} in this practice
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-paper" aria-labelledby="beyond-heading">
        <Container className="py-16 lg:py-28">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-tide uppercase">
            02 / Engineering beyond code
          </p>
          <h2
            id="beyond-heading"
            className="mt-4 max-w-4xl text-4xl leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl"
          >
            You shouldn’t have to pay twice to solve the same problem.
          </h2>
          <div className="mt-10 grid gap-8 text-base leading-relaxed text-paper/80 lg:grid-cols-2 lg:text-lg">
            <p>
              I take a holistic approach to technology. I can help you build
              the application, design the infrastructure it runs on, integrate
              intelligent capabilities, and establish the systems needed to
              operate it reliably.
            </p>
            <p>
              I also specialize in taking AI-generated applications and turning
              them into properly engineered software products that are ready
              for real-world deployment. The goal is simple: the right
              technical solution, built properly, so you can depend on it and
              grow.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="work-heading">
        <Container className="py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              03 / Where this starts
            </p>
            <h2
              id="work-heading"
              className="mt-4 text-4xl tracking-[-0.03em] sm:text-5xl"
            >
              Bring the problem, not a specification.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A new business, a SaaS platform, an application that needs to be
              modernized, infrastructure that’s getting in the way, or a
              technical problem that hasn’t yielded yet.
            </p>
          </div>
          <ul className="mt-10 border-b border-rule">
            {situations.map((item, index) => (
              <li key={item.id}>
                <Link
                  href={`/contact?intent=${item.id}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-t border-rule py-5 sm:gap-8"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-verdigris">
                    0{index + 1}
                  </span>
                  <span className="text-xl tracking-tight transition-colors group-hover:text-verdigris sm:text-2xl">
                    {item.label}
                  </span>
                  <span className="hidden text-sm text-muted-foreground sm:inline">
                    Start a brief
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="close-heading">
        <Container className="py-20 lg:py-28">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
            04 / The standard
          </p>
          <h2
            id="close-heading"
            className="mt-4 max-w-4xl text-4xl leading-[1.08] tracking-[-0.03em] text-balance sm:text-6xl"
          >
            Your technology deserves more than a quick fix. It deserves solid
            engineering.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Let’s build something together.
          </p>
          <div className="mt-8">
            <CtaLink href="/contact">Start a project</CtaLink>
          </div>
        </Container>
      </section>
    </>
  )
}

function Fact({
  term,
  detail,
  className,
}: {
  term: string
  detail: string
  className?: string
}) {
  return (
    <div className={className}>
      <dt className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
        {term}
      </dt>
      <dd className="mt-2 text-sm leading-snug text-ink">{detail}</dd>
    </div>
  )
}
