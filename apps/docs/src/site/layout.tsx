import { Button } from "@plumbago/ui/button"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { Sheet, SheetContent } from "@plumbago/ui/sheet"
import { Check, ChevronRight, Menu, Search, SunMoon } from "lucide-react"
import { type ReactNode, useCallback, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { createItem, type NavItem, navGroups } from "./nav.ts"
import { Link, usePath } from "./router.tsx"
import { MobileSearch, SidebarSearch, useSearchShortcut } from "./search.tsx"
import { ThemePicker, ThemeToggle } from "./theme-toggle.tsx"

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
                  <Menu strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <SheetContent title="Docs" initialFocus={currentNavLink}>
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
              className="flex h-10 shrink-0 items-center gap-3 rounded-md px-3 text-[15px] text-ink-2 transition-colors duration-fast hover:text-ink aria-[current=page]:bg-surface aria-[current=page]:font-semibold aria-[current=page]:text-ink"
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

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const path = usePath()
  const navRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]')
    const sheet = active?.closest<HTMLElement>('[data-slot="sheet"]')
    if (!active || !sheet) return
    const offset = active.getBoundingClientRect().top - sheet.getBoundingClientRect().top
    sheet.scrollTop += offset - (sheet.clientHeight - active.offsetHeight) / 2
  }, [])

  return (
    <nav ref={navRef} aria-label="Docs" className="flex flex-col gap-6 pb-2">
      {navGroups.map((group) => (
        <section key={group.title} className="flex flex-col gap-2">
          <h2 className="px-4 text-footnote font-medium text-ink-2">{group.title}</h2>
          <div className="overflow-hidden rounded-lg bg-surface">
            {group.items.map((item) => (
              <MobileNavRow key={item.path} item={item} current={path === item.path} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      ))}
      <div className="flex flex-col overflow-hidden rounded-lg bg-surface">
        <MobileNavRow item={createItem} current={path === createItem.path} onNavigate={onNavigate} />
        <div className="relative flex min-h-13 items-center gap-3 px-4 py-1.5 before:absolute before:top-0 before:right-0 before:left-13 before:h-px before:bg-line">
          <SunMoon className="size-6 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-body font-medium">Appearance</span>
          <ThemePicker className="ml-auto" />
        </div>
      </div>
    </nav>
  )
}

function MobileNavRow({ item, current, onNavigate }: { item: NavItem; current: boolean; onNavigate: () => void }) {
  return (
    <Link
      href={item.path}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className="relative flex min-h-13 items-center gap-3 px-4 text-body font-medium text-ink transition-colors duration-fast hover:bg-press active:bg-line [&+&]:before:absolute [&+&]:before:top-0 [&+&]:before:right-0 [&+&]:before:left-13 [&+&]:before:h-px [&+&]:before:bg-line"
    >
      <item.icon className="size-6 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{item.title}</span>
      {current ? (
        <Check className="size-5 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
      ) : (
        <ChevronRight className="size-4 shrink-0 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
      )}
    </Link>
  )
}
