import type { ReactNode } from "react"

type StageProps = {
  children: ReactNode
  tone?: "bg" | "surface"
  label?: string
  className?: string
}

export function Stage({ children, tone = "bg", label, className = "" }: StageProps) {
  const surface = tone === "surface" ? "on-surface bg-surface" : "on-bg bg-bg ring-1 ring-line ring-inset"
  return (
    <figure className={`m-0 flex min-w-0 flex-col gap-3 rounded-lg p-6 ${surface} ${className}`}>
      {label && <figcaption className="text-caption font-semibold text-ink-2">{label}</figcaption>}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-4">{children}</div>
    </figure>
  )
}

export function Stages({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 md:grid-cols-2">{children}</div>
}
