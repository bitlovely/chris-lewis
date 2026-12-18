import type { Metadata } from "next"
import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="font-mono text-[0.72rem] tracking-[0.18em] text-verdigris uppercase">
        404
      </p>
      <h1 className="mt-4 max-w-xl text-5xl tracking-[-0.03em]">
        This page doesn’t exist.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
        The address doesn’t match anything on this site.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CtaLink href="/">Back to the practice</CtaLink>
        <CtaLink href="/contact" variant="outline">
          Start a project
        </CtaLink>
      </div>
    </Container>
  )
}
