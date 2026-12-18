import type { Metadata } from "next"
import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"
import { engagements, formatPrice } from "@/lib/services"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Engagements",
  description:
    "Fixed-price infrastructure engagements, from a one-hour strategy consultation to a monthly fractional CTO retainer. Starting prices, adjusted for scope.",
}

export default function EngagementsPage() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
            Sheet 03 / Engagements
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl tracking-[-0.03em] text-balance sm:text-6xl">
            A defined engagement, with a starting price.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            These are places to begin when the question is already clear. The
            figure is a starting price. The final number depends on complexity
            and scope. If the work is larger than any of these, say so.
          </p>
        </Container>
      </section>

      <section aria-labelledby="catalog-heading">
        <Container className="py-16 lg:py-20">
          <h2 id="catalog-heading" className="sr-only">
            Fixed-price catalog
          </h2>
          <ul className="border-b border-rule">
            {engagements.map((item) => (
              <li
                key={item.id}
                className="grid gap-4 border-t border-rule py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <p className="font-heading text-4xl tracking-tight lg:col-span-3">
                  {formatPrice(item.price, item.unit)}
                </p>
                <div className="lg:col-span-6">
                  <h3 className="text-2xl tracking-tight">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <Link
                    href={`/contact?intent=${item.intent}&offer=${item.id}`}
                    className="text-sm text-verdigris underline-offset-4 hover:underline"
                  >
                    Start from this
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-16 max-w-2xl">
            <h2 className="text-4xl tracking-[-0.03em]">
              Not sure which one fits?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              The one-hour consultation is the cheapest way to find out. Or
              describe the environment and I’ll tell you which engagement, if
              any, is the right size.
            </p>
            <div className="mt-8">
              <CtaLink href="/contact?intent=strategy&offer=strategy-call">
                Book the strategy hour
              </CtaLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
