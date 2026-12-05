import { ArrowLeft, ArrowRight } from "lucide-react"
import { type ReactNode, useEffect, useState } from "react"
import { neighbours } from "./nav.ts"
import { Link, pageSettled, usePath } from "./router.tsx"

export type TocItem = { id: string; title: string; depth?: 1 | 2 }

type DocPageProps = {
  title: string
  description: string
  toc: TocItem[]
  actions?: ReactNode
  children: ReactNode
}

export function DocPage({ title, description, toc, actions, children }: DocPageProps) {
  const path = usePath()
  const { previous, next } = neighbours(path)
  const inSequence = Boolean(previous || next)
  useScrollToHash()
  useEffect(() => {
    document.title = title === "Introduction" ? "Plumbago" : `${title} · Plumbago`
  }, [title])

  return (
    <div className="grid gap-x-16 pt-6 pb-24 lg:pt-14 xl:grid-cols-[minmax(0,1fr)_200px]">
      <main className="flex min-w-0 flex-col gap-14">
        <header className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-6">
            <h1 className="text-title1 font-bold text-balance">{title}</h1>
            {inSequence && <PagerIcons previous={previous} next={next} />}
          </div>
          <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">{description}</p>
          {actions && <div className="flex flex-wrap gap-2 pt-1">{actions}</div>}
        </header>
        {children}
        {inSequence && <Pager previous={previous} next={next} />}
      </main>
      <OnThisPage items={toc} />
    </div>
  )
}

type Neighbour = { title: string; path: string } | undefined

function PagerIcons({ previous, next }: { previous: Neighbour; next: Neighbour }) {
  const iconLink =
    "grid size-11 shrink-0 place-items-center rounded-full bg-surface text-ink transition-[scale] duration-spring ease-spring active:scale-press aria-disabled:pointer-events-none aria-disabled:opacity-40"
  return (
    <div className="hidden shrink-0 gap-2 pt-0.5 sm:flex">
      <Link
        href={previous?.path ?? "#"}
        aria-disabled={!previous || undefined}
        aria-label={previous ? `Previous: ${previous.title}` : "No previous page"}
        className={iconLink}
      >
        <ArrowLeft className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </Link>
      <Link href={next?.path ?? "#"} aria-disabled={!next || undefined} aria-label={next ? `Next: ${next.title}` : "No next page"} className={iconLink}>
        <ArrowRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  )
}

function Pager({ previous, next }: { previous: Neighbour; next: Neighbour }) {
  const card = "flex min-w-0 flex-1 flex-col gap-1 rounded-lg bg-surface px-5 py-4 transition-[scale] duration-spring ease-spring active:scale-[0.98]"
  return (
    <nav aria-label="More pages" className="flex flex-col gap-3 pt-6 sm:flex-row">
      {previous ? (
        <Link href={previous.path} className={card}>
          <span className="flex items-center gap-1.5 text-footnote font-medium text-ink-2">
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Previous
          </span>
          <span className="truncate font-semibold">{previous.title}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next ? (
        <Link href={next.path} className={`${card} items-end text-right`}>
          <span className="flex items-center gap-1.5 text-footnote font-medium text-ink-2">
            Next
            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="max-w-full truncate font-semibold">{next.title}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
    </nav>
  )
}

function OnThisPage({ items }: { items: TocItem[] }) {
  const active = useActiveSection(items)
  if (items.length === 0) return null
  return (
    <aside className="sticky top-0 hidden h-fit max-h-dvh flex-col gap-2 overflow-y-auto pt-14 pb-8 xl:flex">
      <h2 className="text-footnote font-semibold text-ink">On this page</h2>
      <nav aria-label="On this page" className="flex flex-col">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className={`py-1.5 text-footnote text-ink-2 transition-colors duration-fast hover:text-ink aria-[current=location]:font-semibold aria-[current=location]:text-ink ${item.depth === 2 ? "pl-3" : ""}`}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function useActiveSection(items: TocItem[]) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id)
  const ids = items.map((item) => item.id).join(" ")
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.3
        const passed = ids
          .split(" ")
          .map((id) => document.getElementById(id))
          .filter((element): element is HTMLElement => element !== null && element.getBoundingClientRect().top <= line)
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        const lastId = ids.split(" ").at(-1)
        const linked = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
        const linkedOnScreen = linked !== null && ids.split(" ").includes(linked.id) && linked.getBoundingClientRect().top >= 0
        const bottomPick = linkedOnScreen ? linked.id : lastId
        setActive(atBottom && bottomPick && document.getElementById(bottomPick) ? bottomPick : (passed.at(-1)?.id ?? ids.split(" ")[0]))
      })
    }
    update()
    const mutations = new MutationObserver(update)
    mutations.observe(document.body, { childList: true, subtree: true })
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      mutations.disconnect()
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [ids])
  return active
}

export function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    let cancelled = false
    void pageSettled().then(() =>
      requestAnimationFrame(() => {
        if (!cancelled) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" })
      }),
    )
    return () => {
      cancelled = true
    }
  }, [])
}

export function Section({ id, title, children, level = 2 }: { id: string; title: string; children: ReactNode; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3"
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-4">
      <Heading id={id} className={`scroll-mt-20 lg:scroll-mt-8 ${level === 2 ? "text-title2 font-bold" : "text-headline font-semibold"}`}>
        <a href={`#${id}`} className="hover:underline hover:decoration-ink-3 hover:underline-offset-4">
          {title}
        </a>
      </Heading>
      {children}
    </section>
  )
}

export function Prose({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`flex ${wide ? "" : "max-w-read"} flex-col gap-4 text-ink-2 text-pretty [&_code]:font-mono [&_code]:text-[14px] [&_code]:text-ink [&_strong]:font-semibold [&_strong]:text-ink`}
    >
      {children}
    </div>
  )
}
