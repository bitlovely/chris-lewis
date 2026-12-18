import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"
import { SystemSheet } from "@/components/system-sheet"
import Image from "next/image"
import {
  engagements,
  formatPrice,
  levels,
  practices,
  results,
} from "@/lib/services"
import { site } from "@/lib/site"
import Link from "next/link"

const featured = engagements.filter((item) => item.featured)

export default function Home() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              Preferred service
              <span className="text-rule"> / </span>
              <span className="text-muted-foreground">
                Web and desktop applications
              </span>
            </p>
            <h1 className="mt-5 max-w-3xl text-[2.55rem] leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.15rem]">
              Enterprise-level IT expertise{" "}
              <em className="text-verdigris italic">
                without the enterprise-level overhead.
              </em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I’m Christopher Lewis. The work I prefer is building web and
              desktop applications. Around that, I reduce IT cost, modernize
              infrastructure, migrate to the cloud, and advise on the strategy.
              Nearly 30 years in IT. I do the engineering, and I advise the
              people who fund it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/contact?intent=applications">
                Discuss an application
              </CtaLink>
              <CtaLink href="/engagements" variant="outline">
                Fixed-price engagements
              </CtaLink>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-6 sm:grid-cols-3">
              <Fact term="Experience" detail="Nearly 30 years in IT" />
              <Fact term="Stance" detail="Vendor-neutral" />
              <Fact
                term="Based"
                detail={site.location}
                className="col-span-2 sm:col-span-1"
              />
            </dl>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <figure className="border border-ink/15 bg-card">
              <div className="relative aspect-[5/4]">
                <Image
                  src="/christopher-lewis.jpg"
                  alt="Christopher Lewis"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover object-[center_12%]"
                />
              </div>
              <figcaption className="border-t border-ink/10 px-4 py-3 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">
                Christopher Lewis · {site.location}
              </figcaption>
            </figure>
            <SystemSheet />
          </div>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="results-heading">
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
            01 / Proven results
          </p>
          <h2
            id="results-heading"
            className="mt-4 max-w-2xl text-4xl tracking-[-0.03em] sm:text-5xl"
          >
            Work that changed the bill, the uptime, or the plan.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            From infrastructure programs I led. No client names — the numbers
            are the point.
          </p>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <li key={item.figure} className="border-t border-ink py-6">
                <p className="font-heading text-4xl tracking-tight sm:text-5xl">
                  {item.figure}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ink text-paper" aria-labelledby="levels-heading">
        <Container className="py-16 lg:py-28">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-tide uppercase">
            02 / Three levels
          </p>
          <h2
            id="levels-heading"
            className="mt-4 max-w-3xl text-4xl leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl"
          >
            Most practices stop at one of these. The useful part is having all
            three.
          </h2>
          <ol className="mt-12 grid gap-10 lg:grid-cols-3">
            {levels.map((level) => (
              <li key={level.index} className="border-t border-paper/20 pt-6">
                <p className="font-mono text-[0.72rem] tracking-[0.16em] text-tide">
                  {level.index}
                </p>
                <h3 className="mt-3 text-3xl tracking-tight">{level.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-paper/80">
                  {level.summary}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="help-heading">
        <Container className="py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
              03 / How I can help
            </p>
            <h2
              id="help-heading"
              className="mt-4 text-4xl tracking-[-0.03em] sm:text-5xl"
            >
              The preferred work, and five around it.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Technology should solve a business problem, cut expense that is
              not earning its keep, and leave an operation that can grow.
            </p>
          </div>
          <ul className="mt-10 border-b border-rule">
            {practices.map((practice) => (
              <li key={practice.id}>
                <Link
                  href={`/services#${practice.id}`}
                  className="group grid gap-3 border-t border-rule py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-verdigris sm:col-span-2">
                    {practice.preferred ? "Preferred" : practice.index}
                  </span>
                  <span className="text-2xl tracking-tight transition-colors group-hover:text-verdigris sm:col-span-4">
                    {practice.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground sm:col-span-6">
                    {practice.blurb ?? practice.lede}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-rule" aria-labelledby="price-heading">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
                04 / A place to start
              </p>
              <h2
                id="price-heading"
                className="mt-4 text-4xl tracking-[-0.03em] sm:text-5xl"
              >
                Fixed prices, when the scope is already clear.
              </h2>
            </div>
            <Link
              href="/engagements"
              className="text-sm text-verdigris underline-offset-4 hover:underline"
            >
              All nine engagements
            </Link>
          </div>
          <ul className="mt-12 grid gap-8 lg:grid-cols-3">
            {featured.map((item) => (
              <li key={item.id} className="flex flex-col border-t border-ink pt-6">
                <p className="font-heading text-4xl tracking-tight">
                  {formatPrice(item.price, item.unit)}
                </p>
                <h3 className="mt-4 text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <Link
                  href={`/contact?intent=${item.intent}&offer=${item.id}`}
                  className="mt-6 text-sm text-verdigris underline-offset-4 hover:underline"
                >
                  Start from this
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            Starting prices. The final number depends on complexity and scope.
          </p>
        </Container>
      </section>

      <section aria-labelledby="close-heading">
        <Container className="py-20 lg:py-28">
          <h2
            id="close-heading"
            className="max-w-4xl text-4xl leading-[1.08] tracking-[-0.03em] text-balance sm:text-6xl"
          >
            A smaller business that needs a senior opinion, or an enterprise in
            the middle of a transformation.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Let’s discuss the challenge and put a practical, cost-effective
            plan around it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact">Discuss a challenge</CtaLink>
            <CtaLink href="/services" variant="outline">
              See the services
            </CtaLink>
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
