import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"
import Link from "next/link"
import type { ReactNode } from "react"

export function CtaLink({
  href,
  children,
  variant = "default",
  className,
}: {
  href: string
  children: ReactNode
  variant?: "default" | "outline"
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant, size: "lg" }),
        "h-12 rounded-md px-5 text-[0.95rem] hover:bg-verdigris hover:text-paper",
        variant === "outline" &&
          "hover:border-verdigris hover:bg-transparent hover:text-verdigris",
        className,
      )}
    >
      {children}
    </Link>
  )
}
