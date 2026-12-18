import { Container } from "@/components/container"
import { nav, site } from "@/lib/site"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="sm:col-span-2">
          <Link href="/" className="font-heading text-xl tracking-tight">
            {site.legalName}
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            An independent practice in the {site.location}. Web and
            desktop applications first, then the infrastructure around them.
          </p>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
            On this site
          </p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
            Practice
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink">
            {site.role}
            <br />
            {site.discipline}
            <br />
            {site.location}
          </p>
        </div>
      </Container>
      <div className="border-t border-rule">
        <Container className="flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.legalName}</p>
          <p>Enterprise-level expertise. Without the enterprise overhead.</p>
        </Container>
      </div>
    </footer>
  )
}
