import { Popover } from "@base-ui/react/popover"
import { BlurSwap } from "@plumbago/lib/blur-swap"
import { morphColor, morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { Button } from "@plumbago/ui/button"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { ChevronDown, ChevronRight, Heart, Search, X } from "lucide-react"
import { type CSSProperties, type ReactNode, type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import cliPackage from "../../../../packages/cli/package.json"
import { createItem, type NavItem, navGroups, searchGroups } from "./nav.ts"
import { Link, usePath } from "./router.tsx"
import { MobileSearch, SidebarSearch, useSearchShortcut } from "./search.tsx"
import { ThemeToggle } from "./theme-toggle.tsx"

const headerFade = (hidden: boolean) => `transition-[opacity,filter] duration-spring ease-spring ${hidden ? "opacity-0 motion-safe:blur-[6px]" : ""}`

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
    mobileInputRef.current?.focus({ preventScroll: true })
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
      <div className="flex min-h-dvh min-w-0 flex-col">
        <div aria-hidden="true" className="h-16 shrink-0 lg:hidden" />
        <header className="fixed inset-x-0 top-0 z-40 h-16 bg-bg/85 backdrop-blur-xl lg:hidden">
          <div inert={searchOpen} className="flex h-full items-center gap-2 px-gutter">
            <Logo className={`-ml-2 ${headerFade(searchOpen)}`} />
            <div className="ml-auto flex items-center gap-1">
              <Button
                ref={searchIconRef}
                variant="plain"
                size="icon"
                aria-label="Search"
                onClick={openSearch}
                className={searchOpen ? "opacity-0" : ""}
                style={{ transition: searchOpen ? "none" : "opacity 70ms linear 150ms, scale var(--pb-dur-spring) var(--pb-spring)" }}
              >
                <Search strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <div className={headerFade(searchOpen)}>
                <MobileMenu />
              </div>
            </div>
          </div>
          <MobileSearch open={searchOpen} onOpenChange={setSearchOpen} iconRef={searchIconRef} inputRef={mobileInputRef} />
        </header>
        {children}
        <SiteFooter />
      </div>
    </div>
  )
}

const footerLink = "relative text-ink underline-offset-4 after:absolute after:-inset-x-1.5 after:-inset-y-3.5 hover:underline"

const footerChip =
  "relative flex h-9 items-center rounded-full bg-fill-secondary px-4 text-footnote font-medium text-ink transition-[scale] duration-spring ease-spring after:absolute after:-inset-y-1 after:inset-x-0 active:scale-press"

const footerPages = [
  { title: "Installation", path: "/installation" },
  { title: "CLI", path: "/cli" },
  { title: "Changelog", path: "/changelog" },
]

function SiteFooter() {
  return (
    <footer className="mt-auto flex flex-col items-center gap-6 pt-20 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1.5rem))] text-center text-footnote text-ink-2">
      <div className="flex flex-col items-center gap-3">
        <Link href="/" aria-label="Plumbago home" className="grid size-11 place-items-center">
          <LogoMark className="size-8 fill-ink stroke-ink" />
        </Link>
        <p className="text-pretty">
          <span className="font-semibold text-ink">Plumbago</span>, the{" "}
          <Link href="/theming" className={footerLink}>
            Graphite
          </Link>{" "}
          design system for React
        </p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
        {footerPages.map((page) => (
          <Link key={page.path} href={page.path} className={footerChip}>
            {page.title}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col items-center gap-1.5">
        <p className="flex items-center gap-1.5">
          <Heart strokeWidth={1.75} aria-hidden="true" className="size-3.5 shrink-0 fill-current text-cat-rose-text" />
          <span>
            Built with love by{" "}
            <a href="https://ochotzas.com" target="_blank" rel="noreferrer" className={footerLink}>
              ochotzas
            </a>{" "}
            and{" "}
            <a href="https://claude.ai" target="_blank" rel="noreferrer" className={footerLink}>
              Claude
            </a>
          </span>
        </p>
        <p className="text-ink-3">Apache 2.0 · Version {cliPackage.version}</p>
      </div>
    </footer>
  )
}

type OffsetData = { anchor: { height: number } }

const overTrigger = ({ anchor }: OffsetData) => -anchor.height

const stayBelow = { side: "shift", align: "shift", fallbackAxisSide: "none" } as const

const fullscreenMorph = [
  "max-sm:fixed! max-sm:inset-0! max-sm:[transform:none]! max-sm:[--morph-radius-end:0px] max-sm:before:shadow-none",
  "max-sm:data-[side=bottom]:[--morph-top:var(--pill-top)] max-sm:data-[side=bottom]:[--morph-bottom:calc(100%_-_var(--pill-top)_-_var(--anchor-height))]",
  "max-sm:data-[align=end]:[--morph-right:var(--pill-right)] max-sm:data-[align=end]:[--morph-left:calc(100%_-_var(--pill-right)_-_var(--anchor-width))]",
].join(" ")

function useWidthSpring(ref: RefObject<HTMLElement | null>, key: string) {
  const restWidth = useRef(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      if (element.dataset.resizing === undefined) restWidth.current = element.offsetWidth
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || !key) return
    const from = element.dataset.resizing === undefined ? restWidth.current : element.offsetWidth
    element.style.width = ""
    element.style.transition = ""
    const to = element.offsetWidth
    restWidth.current = to
    if (!from || from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      delete element.dataset.resizing
      return
    }
    element.dataset.resizing = ""
    element.style.width = `${from}px`
    element.getBoundingClientRect()
    element.style.transition = "width var(--pb-dur-spring) var(--pb-spring), scale var(--pb-dur-spring) var(--pb-spring)"
    element.style.width = `${to}px`
    const settle = (event: TransitionEvent) => {
      if (event.target !== element || event.propertyName !== "width") return
      element.style.width = ""
      element.style.transition = ""
      delete element.dataset.resizing
      element.removeEventListener("transitionend", settle)
    }
    element.addEventListener("transitionend", settle)
    return () => element.removeEventListener("transitionend", settle)
  }, [ref, key])
}

type IconSwapEntry = { item?: NavItem; key: number; leaving: boolean }

function IconSwap({ item }: { item?: NavItem }) {
  const [state, setState] = useState<{ item?: NavItem; nextKey: number; entries: IconSwapEntry[] }>({
    item,
    nextKey: 1,
    entries: [{ item, key: 0, leaving: false }],
  })

  if (item !== state.item) {
    setState({
      item,
      nextKey: state.nextKey + 1,
      entries: [...state.entries.map((entry) => ({ ...entry, leaving: true })), { item, key: state.nextKey, leaving: false }],
    })
  }

  useEffect(() => {
    if (!state.entries.some((entry) => entry.leaving)) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, entries: current.entries.filter((entry) => !entry.leaving) })), 260)
    return () => clearTimeout(timeout)
  }, [state.entries])

  return (
    <span className="grid shrink-0 empty:hidden">
      {state.entries.map(
        ({ item: entry, key, leaving }) =>
          entry && (
            <entry.icon
              key={key}
              data-fresh={key > 0 ? "" : undefined}
              data-leaving={leaving ? "" : undefined}
              className="col-start-1 row-start-1 size-4! text-ink-2 transition-[opacity,scale,filter] duration-spring ease-spring data-fresh:not-data-leaving:delay-100 starting:data-fresh:opacity-0 motion-safe:starting:data-fresh:scale-75 motion-safe:starting:data-fresh:blur-[3px] data-leaving:opacity-0 data-leaving:duration-[180ms] data-leaving:ease-in motion-safe:data-leaving:scale-75 motion-safe:data-leaving:blur-[3px]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          ),
      )}
    </span>
  )
}

const pagesByPath = new Map(searchGroups.flatMap((group) => group.items).map((item) => [item.path, item]))

function MobileMenu() {
  const path = usePath()
  const current = pagesByPath.get(path)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ top: 0, right: 0 })
  const pillRef = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useWidthSpring(pillRef, path)
  const changeOpen = useCallback((next: boolean) => {
    const rect = pillRef.current?.getBoundingClientRect()
    if (next && rect) setPill({ top: rect.top, right: window.innerWidth - rect.right })
    setOpen(next)
  }, [])
  return (
    <Popover.Root open={open} onOpenChange={changeOpen} modal="trap-focus">
      <Popover.Trigger
        ref={pillRef}
        render={<Button variant="secondary" size="sm" className="max-w-48 gap-1.5 pr-3 pl-3.5 data-resizing:[&_[data-slot=blur-swap]>span]:text-clip" />}
      >
        <IconSwap item={current} />
        <BlurSwap text={current?.title ?? "Pages"} className="min-w-0" />
        <ChevronDown className="size-4! text-ink-3" strokeWidth={2} aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          ref={morphColor}
          side="bottom"
          align="end"
          sideOffset={overTrigger}
          collisionPadding={8}
          collisionAvoidance={stayBelow}
          style={{ "--pill-top": `${pill.top}px`, "--pill-right": `${pill.right}px` } as CSSProperties}
          className={`${morphFromTrigger} z-50 outline-none [--morph-gap:calc(-1_*_var(--anchor-height))] [--morph-radius-end:var(--pb-radius-lg)] [--morph-color-end:var(--pb-surface)] before:backdrop-blur-none ${fullscreenMorph}`}
        >
          <Popover.Popup
            data-slot="docs-menu"
            aria-label="Pages"
            initialFocus={currentNavLink}
            className={`on-surface flex h-[min(var(--available-height),calc(100dvh-22px))] w-[min(420px,calc(100vw-16px))] flex-col rounded-lg text-ink outline-none max-sm:h-dvh max-sm:w-screen max-sm:rounded-none ${morphPanel}`}
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-gutter sm:h-auto sm:py-2 sm:pr-2 sm:pl-3">
              <Logo className="-ml-2 sm:ml-0" onNavigate={close} />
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

function Logo({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link href="/" onClick={onNavigate} className={`flex h-11 items-center gap-2.5 px-2 text-headline font-semibold ${className}`}>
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
      <div className="flex shrink-0 items-center gap-2 p-3 pt-2 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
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
