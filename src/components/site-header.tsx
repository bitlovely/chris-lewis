"use client"

import { Container } from "@/components/container"
import { CtaLink } from "@/components/cta-link"
import { Button } from "@/components/ui/button"
import { nav, site } from "@/lib/site"
import { cn } from "cn"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

function sheetNumber(pathname: string) {
  if (pathname.startsWith("/services")) return "02"
  if (pathname.startsWith("/contact")) return "03"
  return "01"
}

export function SiteHeader() {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const sheet = sheetNumber(pathname)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-heading text-xl tracking-tight text-ink"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm tracking-tight transition-colors",
                  active
                    ? "text-ink"
                    : "text-muted-foreground hover:text-ink",
                )}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <span
                    aria-hidden
                    className="mr-2 inline-block size-1.5 translate-y-[-1px] bg-verdigris"
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <p className="hidden font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase lg:block">
            Sheet {sheet}
          </p>
          <CtaLink href="/contact" className="h-10 px-4">
            Start a project
          </CtaLink>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="size-10 rounded-md md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X /> : <Menu />}
        </Button>
      </Container>

      {open && (
        <nav
          id="site-menu"
          aria-label="Primary"
          className="border-t border-rule md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between py-3 text-lg",
                    active ? "text-ink" : "text-muted-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span className="font-mono text-xs tracking-[0.16em] text-verdigris uppercase">
                    {item.href === "/"
                      ? "01"
                      : item.href === "/services"
                        ? "02"
                        : "03"}
                  </span>
                </Link>
              )
            })}
            <CtaLink href="/contact" className="mt-3">
              Start a project
            </CtaLink>
          </Container>
        </nav>
      )}
    </header>
  )
}
