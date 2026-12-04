import { Popover } from "@base-ui/react/popover"
import { morphColor, morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { Button } from "@plumbago/ui/button"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { ChevronRight, Search, X } from "lucide-react"
import { type CSSProperties, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { createItem, navGroups } from "./nav.ts"
import { Link, usePath } from "./router.tsx"
import { MobileSearch, SidebarSearch, useSearchShortcut } from "./search.tsx"
import { ThemeToggle } from "./theme-toggle.tsx"

export function Layout({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const sidebarInputRef = useRef<HTMLInputElement>(null)
  const mobileInputRef = useRef<HTMLInputElement>(null)
  const searchIconRef = useRef<HTMLButtonElement>(null)
  const openSearch = useCallback(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      sidebarInputRef.current?.focus()
      return
    }
    flushSync(() => setSearchOpen(true))
    mobileInputRef.current?.focus()
  }, [])
  useSearchShortcut(openSearch)

  return (
    <div className="mx-auto grid max-w-[2000px] px-gutter lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-x-12 2xl:gap-x-16">
      <aside className="sticky top-0 z-50 hidden h-dvh flex-col gap-5 py-8 lg:flex">
        <Logo />
        <SidebarSearch inputRef={sidebarInputRef} />
        <ScrollFade className="-mx-1 min-h-0 flex-1">
          <SidebarNav className="px-1 pb-4" />
        </ScrollFade>
        <div className="flex items-center gap-2">
          <CreateLink />
          <ThemeToggle />
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-40 -mx-gutter h-16 bg-bg/85 backdrop-blur-xl lg:hidden">
          <div
            inert={searchOpen}
            className={`flex h-full items-center gap-2 px-gutter transition-[opacity,filter] duration-spring ease-spring ${searchOpen ? "opacity-0 motion-safe:blur-[6px]" : ""}`}
          >
            <Logo className="-ml-2" />
            <div className="ml-auto flex items-center gap-1">
              <Button ref={searchIconRef} variant="plain" size="icon" aria-label="Search" onClick={openSearch}>
                <Search strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <MobileMenu />
            </div>
          </div>
          <MobileSearch open={searchOpen} onOpenChange={setSearchOpen} iconRef={searchIconRef} inputRef={mobileInputRef} />
        </header>
        {children}
      </div>
    </div>
  )
}

type OffsetData = { anchor: { height: number } }

const overTrigger = ({ anchor }: OffsetData) => -anchor.height

const stayBelow = { side: "shift", align: "shift", fallbackAxisSide: "none" } as const

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger render={<Button variant="secondary" size="sm" />}>Menu</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          ref={morphColor}
          side="bottom"
          align="end"
          sideOffset={overTrigger}
          collisionPadding={8}
          collisionAvoidance={stayBelow}
          className={`${morphFromTrigger} z-50 outline-none [--morph-gap:calc(-1_*_var(--anchor-height))] [--morph-radius-end:var(--pb-radius-lg)] [--morph-color-end:var(--pb-surface)] before:backdrop-blur-none`}
        >
          <Popover.Popup
            data-slot="docs-menu"
            initialFocus={currentNavLink}
            className={`on-surface flex h-[min(var(--available-height),calc(100dvh-22px))] w-[min(420px,calc(100vw-16px))] flex-col rounded-lg text-ink outline-none ${morphPanel}`}
          >
            <div className="flex shrink-0 items-center justify-between py-2 pr-2 pl-5">
              <Popover.Title className="text-headline font-semibold">Menu</Popover.Title>
              <Popover.Close render={<Button variant="plain" size="icon-sm" aria-label="Close menu" />}>
                <X strokeWidth={1.75} aria-hidden="true" />
              </Popover.Close>
            </div>
            <MobileNav onNavigate={close} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

function CreateLink({ fill = "bg-surface", onNavigate }: { fill?: string; onNavigate?: () => void }) {
  const path = usePath()
  return (
    <Link
      href={createItem.path}
      onClick={onNavigate}
      aria-current={path === createItem.path ? "page" : undefined}
      className={`group/create flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full ${fill} pr-3 pl-3 text-[15px] font-medium text-ink transition-[scale] duration-spring ease-spring active:scale-press aria-[current=page]:font-semibold`}
    >
      <createItem.icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="truncate">{createItem.title}</span>
      <ChevronRight
        className="ml-auto size-4 shrink-0 text-ink-3 transition-transform duration-spring ease-spring group-hover/create:translate-x-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </Link>
  )
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex h-11 items-center gap-2.5 px-2 text-headline font-semibold ${className}`}>
      <LogoMark className="size-7 fill-ink stroke-ink" />
      Plumbago
    </Link>
  )
}

function LogoMark({ className }: { className: string }) {
  return (
    <svg viewBox="4 4 56 56" strokeWidth={3} strokeLinejoin="round" className={className} aria-hidden="true">
      <polygon points="32,11.1 41.01,16.3 41.01,26.7 32,31.9 22.99,26.7 22.99,16.3" />
      <polygon points="20,31.9 29.01,37.1 29.01,47.5 20,52.7 10.99,47.5 10.99,37.1" />
      <polygon points="44,31.9 53.01,37.1 53.01,47.5 44,52.7 34.99,47.5 34.99,37.1" />
    </svg>
  )
}

function SidebarNav({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const path = usePath()
  const navRef = useRef<HTMLElement>(null)
  const settled = useRef(false)

  useLayoutEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>(`a[href="${path}"]`)
    const viewport = active?.closest<HTMLElement>('[data-slot="scroll-fade-viewport"]')
    if (!active || !viewport) return
    const activeBox = active.getBoundingClientRect()
    const viewportBox = viewport.getBoundingClientRect()
    const top = viewport.scrollTop + activeBox.top - viewportBox.top - (viewport.clientHeight - activeBox.height) / 2
    const instant = !settled.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    viewport.scrollTo({ top, behavior: instant ? "instant" : "smooth" })
    settled.current = true
  }, [path])

  return (
    <nav ref={navRef} aria-label="Docs" className={`flex flex-col gap-6 ${className}`}>
      {navGroups.map((group) => (
        <div key={group.title} className="flex flex-col gap-0.5">
          <h2 className="px-3 pb-1.5 text-footnote font-medium text-ink-2">{group.title}</h2>
          {group.items.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={onNavigate}
              aria-current={path === item.path ? "page" : undefined}
              className={`h-10 text-[15px] ${navRowClasses}`}
            >
              <item.icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="truncate">{item.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}

const currentNavLink = () => document.querySelector<HTMLElement>('[data-slot="docs-menu"] [aria-current="page"]') ?? true

const navRowBase =
  "flex shrink-0 items-center gap-3 rounded-md px-3 text-ink-2 transition-colors duration-fast hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"

const navRowClasses = `${navRowBase} aria-[current=page]:bg-surface`

const menuRowClasses = `${navRowBase} aria-[current=page]:bg-fill-secondary`

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const path = usePath()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ top: false, bottom: false })

  const readEdges = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const top = scroller.scrollTop > 0
    const bottom = scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 1
    setEdges((current) => (current.top === top && current.bottom === bottom ? current : { top, bottom }))
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const scroller = scrollerRef.current
      const active = scroller?.querySelector<HTMLElement>('[aria-current="page"]')
      if (scroller && active) {
        const offset = active.getBoundingClientRect().top - scroller.getBoundingClientRect().top
        scroller.scrollTop += offset - (scroller.clientHeight - active.offsetHeight) / 2
      }
      readEdges()
    })
    return () => cancelAnimationFrame(frame)
  }, [readEdges])

  return (
    <>
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div
          ref={scrollerRef}
          onScroll={readEdges}
          style={edgeMask(edges)}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2 [transition:--edge-top_var(--pb-dur-base)_var(--pb-ease-out),--edge-bottom_var(--pb-dur-base)_var(--pb-ease-out)]"
        >
          <nav aria-label="Docs" className="flex flex-col gap-6">
            {navGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-0.5">
                <h2 className="px-3 pb-1.5 text-footnote font-medium text-ink-2">{group.title}</h2>
                {group.items.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={onNavigate}
                    aria-current={path === item.path ? "page" : undefined}
                    className={`h-11 text-body ${menuRowClasses}`}
                  >
                    <item.icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{item.title}</span>
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <ScrollEdge side="top" visible={edges.top} />
        <ScrollEdge side="bottom" visible={edges.bottom} />
      </div>
      <div className="flex shrink-0 items-center gap-2 p-3 pt-2">
        <CreateLink onNavigate={onNavigate} fill="bg-fill-secondary" />
        <ThemeToggle fill="bg-fill-secondary" />
      </div>
    </>
  )
}

const edgeSize = 40

const edgeMask = (edges: { top: boolean; bottom: boolean }) => {
  const mask = "linear-gradient(to bottom, transparent, black var(--edge-top), black calc(100% - var(--edge-bottom)), transparent)"
  return {
    "--edge-top": `${edges.top ? edgeSize : 0}px`,
    "--edge-bottom": `${edges.bottom ? edgeSize : 0}px`,
    maskImage: mask,
    WebkitMaskImage: mask,
  } as CSSProperties
}

const edgeBlurs = [0.5, 1, 2, 4, 8]

const edgeBand = (index: number, side: "top" | "bottom") => {
  const step = 100 / (edgeBlurs.length + 1)
  const towardEdge = side === "top" ? "to top" : "to bottom"
  const rise = `transparent ${index * step}%, black ${(index + 1) * step}%`
  const fall = index < edgeBlurs.length - 1 ? `black ${(index + 2) * step}%, transparent ${(index + 3) * step}%` : "black 100%"
  return `linear-gradient(${towardEdge}, ${rise}, ${fall})`
}

function ScrollEdge({ side, visible }: { side: "top" | "bottom"; visible: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{ height: edgeSize }}
      className={`pointer-events-none absolute inset-x-0 [@media(prefers-reduced-transparency:reduce)]:hidden ${side === "top" ? "top-0" : "bottom-0"}`}
    >
      {edgeBlurs.map((amount, index) => {
        const blur = `blur(${visible ? amount : 0}px)`
        const band = edgeBand(index, side)
        return (
          <span
            key={amount}
            style={{ backdropFilter: blur, WebkitBackdropFilter: blur, maskImage: band, WebkitMaskImage: band }}
            className="absolute inset-0 transition-[backdrop-filter,-webkit-backdrop-filter] duration-base ease-out"
          />
        )
      })}
    </div>
  )
}
