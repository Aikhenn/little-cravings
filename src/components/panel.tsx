import type { ReactNode } from "react"
import { cn } from "cn"

export function Panel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "flex flex-col md:rounded-[20px] md:border md:border-border md:bg-card md:p-7 md:shadow-[0px_8px_28px_0px_rgba(107,71,36,0.04)] xl:p-8",
        className,
      )}
    >
      {children}
    </section>
  )
}
