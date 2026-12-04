import { Button } from "@plumbago/ui/button"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { Sheet, SheetContent } from "@plumbago/ui/sheet"
import { ChevronRight, Search } from "lucide-react"
import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { createItem, navGroups } from "./nav.ts"
import { Link, usePath } from "./router.tsx"
import { MobileSearch, SidebarSearch, useSearchShortcut } from "./search.tsx"
import { ThemeToggle } from "./theme-toggle.tsx"

export function Layout({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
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
            <div className="-mr-2.5 ml-auto flex items-center">
              <Button ref={searchIconRef} variant="plain" size="icon" aria-label="Search" onClick={openSearch}>
                <Search strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <Button variant="plain" size="icon" aria-label="Open navigation" onClick={() => setMenuOpen(true)}>
                  <MenuIcon />
                </Button>
                <SheetContent title="Docs" initialFocus={currentNavLink} className="overflow-hidden">
                  <MobileNav onNavigate={() => setMenuOpen(false)} />
                </SheetContent>
              </Sheet>
            </div>
          </div>
          <MobileSearch open={searchOpen} onOpenChange={setSearchOpen} iconRef={searchIconRef} inputRef={mobileInputRef} />
        </header>
        {children}
      </div>
    </div>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
      <path d="M4.5 8.5h15M4.5 15.5h15" />
    </svg>
  )
}

function CreateLink({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const path = usePath()
  return (
    <Link
      href={createItem.path}
      onClick={onNavigate}
      aria-current={path === createItem.path ? "page" : undefined}
      className={`group/create flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full bg-surface pr-3 pl-3 text-[15px] font-medium text-ink transition-[scale] duration-spring ease-spring active:scale-press aria-[current=page]:font-semibold ${className}`}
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

const currentNavLink = () => document.querySelector<HTMLElement>('[data-slot="sheet"] [aria-current="page"]') ?? true

const navRowClasses =
  "flex shrink-0 items-center gap-3 rounded-md px-3 text-ink-2 transition-colors duration-fast hover:text-ink aria-[current=page]:bg-surface aria-[current=page]:font-semibold aria-[current=page]:text-ink"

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
      <div className="relative -mx-gutter flex min-h-0 flex-1 flex-col">
        <div
          ref={scrollerRef}
          onScroll={readEdges}
          data-sheet-no-drag=""
          className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-gutter py-2"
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
                    className={`h-11 text-body ${navRowClasses}`}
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
      <div className="flex shrink-0 items-center gap-2 pt-3">
        <CreateLink onNavigate={onNavigate} />
        <ThemeToggle />
      </div>
    </>
  )
}

function ScrollEdge({ side, visible }: { side: "top" | "bottom"; visible: boolean }) {
  const blur = `blur(${visible ? 6 : 0}px)`
  return (
    <div
      aria-hidden="true"
      style={{ backdropFilter: blur, WebkitBackdropFilter: blur }}
      className={`pointer-events-none absolute inset-x-0 h-10 transition-[opacity,backdrop-filter,-webkit-backdrop-filter] duration-base ease-out [@media(prefers-reduced-transparency:reduce)]:[backdrop-filter:none]! [@media(prefers-reduced-transparency:reduce)]:[-webkit-backdrop-filter:none]! ${
        side === "top"
          ? "top-0 bg-linear-to-b from-bg to-transparent [mask-image:linear-gradient(black,transparent)]"
          : "bottom-0 bg-linear-to-t from-bg to-transparent [mask-image:linear-gradient(transparent,black)]"
      } ${visible ? "opacity-100" : "opacity-0"}`}
    />
  )
}
