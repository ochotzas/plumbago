import { useEffect, useState } from "react"
import { catalog } from "./catalog.ts"
import { CopyCommand } from "./copy-command.tsx"
import { ThemeToggle } from "./theme-toggle.tsx"

export function App() {
  const [active, setActive] = useState(catalog[0]?.name ?? "")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-20% 0px -70% 0px" },
    )
    for (const entry of catalog) {
      const element = document.getElementById(entry.name)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <div className="mx-auto grid max-w-[1440px] gap-x-12 px-gutter lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 py-10 lg:flex">
        <a href="#top" className="flex items-center gap-2.5 px-3 text-headline font-semibold">
          <span className="grid size-7 place-items-center rounded-full bg-ink text-[13px] font-bold text-on-ink">P</span>
          Plumbago
        </a>
        <nav aria-label="Components" className="flex flex-col gap-0.5 overflow-y-auto">
          {catalog.map((entry) => (
            <a
              key={entry.name}
              href={`#${entry.name}`}
              aria-current={active === entry.name ? "true" : undefined}
              className="flex h-10 items-center rounded-md px-3 text-[15px] text-ink-2 transition-colors duration-fast hover:text-ink aria-current:bg-surface aria-current:font-semibold aria-current:text-ink"
            >
              {entry.title}
            </a>
          ))}
        </nav>
        <div className="mt-auto px-1">
          <ThemeToggle />
        </div>
      </aside>
      <main id="top" className="min-w-0 pt-10 pb-24 lg:pt-16">
        <header className="flex max-w-read flex-col gap-3">
          <div className="flex items-center justify-between lg:hidden">
            <span className="text-headline font-semibold">Plumbago</span>
            <ThemeToggle />
          </div>
          <h1 className="text-title1 font-bold">Calm components you own.</h1>
          <p className="text-ink-2">Graphite-toned React components built on Base UI and Tailwind. Copy them into your project, then change anything.</p>
          <CopyCommand command="npx plumbago init" />
        </header>
        <div className="mt-16 flex flex-col gap-20">
          {catalog.map((entry) => (
            <section key={entry.name} id={entry.name} className="scroll-mt-10 flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <div className="flex max-w-read flex-col gap-1">
                  <h2 className="text-title2 font-bold">{entry.title}</h2>
                  <p className="text-ink-2">{entry.description}</p>
                </div>
                <CopyCommand command={`npx plumbago add ${entry.name}`} />
              </div>
              {entry.Demo ? <entry.Demo /> : <p className="text-footnote text-ink-2">Demo coming soon.</p>}
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
