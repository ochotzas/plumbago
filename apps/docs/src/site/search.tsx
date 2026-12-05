import { Autocomplete } from "@base-ui/react/autocomplete"
import { cn } from "@plumbago/lib/cn"
import { morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { CornerDownLeft, Search, X } from "lucide-react"
import { type RefObject, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { type NavItem, searchGroups } from "./nav.ts"
import { navigate } from "./router.tsx"

const pages: NavItem[] = searchGroups.flatMap((group) => group.items)

const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

const levelOf = (text: string, token: string, startsWith: number) => {
  const lower = text.toLowerCase()
  if (lower.startsWith(token)) return startsWith
  if (words(text).some((word) => word.startsWith(token))) return startsWith + 1
  if (lower.includes(token)) return startsWith + 2
  return null
}

const bestLevel = (item: NavItem, token: string) => {
  const levels = [levelOf(item.title, token, 0), ...(item.keywords ?? []).map((keyword) => levelOf(keyword, token, 3))]
  const found = levels.filter((level): level is number => level !== null)
  return found.length ? Math.min(...found) : null
}

export function rankPages(query: string): NavItem[] {
  const tokens = words(query)
  if (!tokens.length) return []
  const ranked = pages
    .map((item, order) => {
      const levels = tokens.map((token) => bestLevel(item, token))
      if (levels.some((level) => level === null)) return null
      return { item, order, level: Math.max(...(levels as number[])) }
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => a.level - b.level || a.order - b.order)
  if (ranked.length) return ranked.map((entry) => entry.item)
  return pages.filter((item) => tokens.every((token) => item.description.toLowerCase().includes(token)))
}

export function useSearchShortcut(focus: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [focus])
}

const fadeIn =
  "motion-safe:starting:translate-y-1.5 motion-safe:starting:scale-98 motion-safe:starting:blur-[8px] starting:opacity-0 transition-[opacity,filter,scale,translate] duration-spring ease-spring"

function ResultRow({ item, onChoose }: { item: NavItem; onChoose: (item: NavItem) => void }) {
  return (
    <Autocomplete.Item
      value={item}
      onClick={() => onChoose(item)}
      className={cn(
        "group flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-[15px] text-ink-2 outline-none select-none data-highlighted:bg-press data-highlighted:text-ink",
        fadeIn,
      )}
    >
      <item.icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate font-medium text-ink">{item.title}</span>
      <CornerDownLeft
        className="size-4 shrink-0 text-ink-3 opacity-0 transition-opacity duration-fast group-data-highlighted:opacity-100"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </Autocomplete.Item>
  )
}

function EmptyMessage({ query, className }: { query: string; className?: string }) {
  return (
    <Autocomplete.Empty className={cn("empty:hidden", className)}>
      <p className={cn("px-3 py-6 text-center text-ink-2", fadeIn)}>No pages match “{query.trim()}”.</p>
    </Autocomplete.Empty>
  )
}

const itemToString = (item: NavItem) => item.title

export function SidebarSearch({ inputRef }: { inputRef: RefObject<HTMLInputElement | null> }) {
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(false)
  const fieldRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)
  const results = useMemo(() => rankPages(query), [query])
  const hasQuery = query.trim().length > 0

  const finish = () => {
    setQuery("")
    inputRef.current?.blur()
  }

  const choose = (item: NavItem) => {
    finish()
    navigate(item.path)
  }

  return (
    <Autocomplete.Root
      items={results}
      filter={null}
      value={query}
      onValueChange={(value, details) => {
        if (details.reason !== "item-press") setQuery(value)
      }}
      open={focused && hasQuery}
      itemToStringValue={itemToString}
      autoHighlight="always"
    >
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-10 bg-[rgba(15,15,17,0.22)] backdrop-blur-[3px] transition-opacity duration-base ease-out [@media(prefers-reduced-transparency:reduce)]:bg-[rgba(15,15,17,0.4)] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
          focused ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div ref={layerRef} />
      <div
        ref={fieldRef}
        className="relative z-30 flex h-11 w-full items-center gap-3 rounded-full bg-surface pr-2 pl-4 text-ink-2 transition-colors duration-fast focus-within:text-ink"
      >
        <Search className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <Autocomplete.Input
          ref={inputRef}
          aria-label="Search the docs"
          placeholder="Search"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault()
              finish()
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-2"
        />
        <kbd
          className={cn(
            "absolute right-2 rounded-full bg-press px-2.5 py-0.5 font-sans text-caption font-semibold text-ink-2 transition-[opacity,filter] duration-spring ease-spring",
            (hasQuery || focused) && "pointer-events-none opacity-0 motion-safe:blur-[3px]",
          )}
        >
          ⌘K
        </kbd>
        <button
          type="button"
          aria-label="Clear"
          tabIndex={-1}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setQuery("")
            inputRef.current?.focus()
          }}
          className={cn(
            "absolute right-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-press text-ink-2 transition-[opacity,filter,scale] duration-spring ease-spring after:absolute after:-inset-2 after:content-[''] hover:text-ink active:scale-press",
            !hasQuery && "pointer-events-none opacity-0 motion-safe:blur-[3px] motion-safe:scale-90",
          )}
        >
          <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <Autocomplete.Portal container={layerRef}>
        <Autocomplete.Positioner
          anchor={fieldRef}
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={8}
          className={cn(morphFromTrigger, "z-20 outline-none [--morph-color-start:var(--pb-surface)] [--morph-gap:6px]")}
        >
          <Autocomplete.Popup
            onMouseDown={(event) => event.preventDefault()}
            className={cn(
              "flex max-h-[min(var(--available-height),26rem)] w-(--anchor-width) min-w-72 max-w-(--available-width) flex-col overflow-hidden rounded-md text-ink",
              morphPanel,
            )}
          >
            <EmptyMessage query={query} />
            <Autocomplete.List className="flex min-h-0 flex-col overflow-y-auto overscroll-contain p-1.5 outline-none [scroll-padding-block:6px] empty:hidden">
              {(item: NavItem) => <ResultRow key={item.path} item={item} onChoose={choose} />}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

type MobileSearchProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  iconRef: RefObject<HTMLElement | null>
  inputRef: RefObject<HTMLInputElement | null>
}

const searchContentMotion = (open: boolean) =>
  open
    ? "transition-[opacity,filter,translate,scale] delay-100 duration-spring ease-spring"
    : "opacity-0 transition-[opacity,filter,translate,scale] duration-fast ease-in motion-safe:-translate-y-1 motion-safe:scale-98 motion-safe:blur-[8px]"

export function MobileSearch({ open, onOpenChange, iconRef, inputRef }: MobileSearchProps) {
  const [query, setQuery] = useState("")
  const rowRef = useRef<HTMLDivElement>(null)
  const navigated = useRef(false)
  const results = useMemo(() => rankPages(query), [query])
  const hasQuery = query.trim().length > 0

  const measure = useCallback(() => {
    const row = rowRef.current
    const icon = iconRef.current
    if (!row || !icon) return
    const rowBox = row.getBoundingClientRect()
    const iconBox = icon.getBoundingClientRect()
    row.style.setProperty("--from-left", `${iconBox.left - rowBox.left}px`)
    row.style.setProperty("--from-right", `${rowBox.right - iconBox.right}px`)
  }, [iconRef])

  useLayoutEffect(() => {
    if (open) return
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [open, measure])

  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !open && !navigated.current) iconRef.current?.focus()
    wasOpen.current = open
    navigated.current = false
  }, [open, iconRef])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    const heldY = window.scrollY
    const holdScroll = () => {
      if (window.scrollY !== heldY) window.scrollTo(0, heldY)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("scroll", holdScroll)
    return () => {
      window.removeEventListener("scroll", holdScroll)
      document.body.style.overflow = previous
    }
  }, [open])

  const close = () => {
    setQuery("")
    onOpenChange(false)
  }

  const choose = (item: NavItem) => {
    navigated.current = true
    setQuery("")
    onOpenChange(false)
    navigate(item.path)
  }

  return (
    <Autocomplete.Root
      items={results}
      filter={null}
      value={query}
      onValueChange={(value, details) => {
        if (details.reason !== "item-press") setQuery(value)
      }}
      open
      inline
      itemToStringValue={itemToString}
      autoHighlight="always"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center px-gutter">
        <div
          ref={rowRef}
          inert={!open}
          data-open={open ? "" : undefined}
          className={cn(
            "group/search flex h-11 w-full items-center gap-1",
            open
              ? "pointer-events-auto [clip-path:inset(0_0_0_0_round_999px)] opacity-100 transition-[clip-path] duration-spring ease-spring"
              : "[clip-path:inset(0_var(--from-right,0px)_0_var(--from-left,0px)_round_999px)] opacity-0 [transition:clip-path_220ms_var(--pb-ease-out),opacity_70ms_linear_150ms] motion-reduce:[clip-path:inset(0_0_0_0_round_999px)] motion-reduce:[transition:opacity_var(--pb-dur-base)_var(--pb-ease-out)]",
          )}
        >
          <div className="flex h-full min-w-0 flex-1 items-center gap-3 rounded-full bg-surface pr-2 pl-4 text-ink-2">
            <Search
              className={cn(
                "size-5 shrink-0",
                open
                  ? "text-ink-2 transition-[translate,color] duration-spring ease-spring"
                  : "text-ink transition-[translate,color] duration-[220ms] ease-out motion-safe:translate-x-[calc(var(--from-left,0px)-4px)]",
              )}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <Autocomplete.Input
              ref={inputRef}
              aria-label="Search the docs"
              placeholder="Search"
              enterKeyHint="go"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault()
                  close()
                }
              }}
              className={cn("h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-ink-2", searchContentMotion(open))}
            />
            <button
              type="button"
              aria-label="Clear"
              tabIndex={-1}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setQuery("")
                inputRef.current?.focus({ preventScroll: true })
              }}
              className={cn(
                "relative flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-press text-ink-2 transition-[opacity,filter,scale] duration-spring ease-spring after:absolute after:-inset-2 after:content-['']",
                !hasQuery && "pointer-events-none opacity-0 motion-safe:blur-[3px] motion-safe:scale-90",
              )}
            >
              <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={close}
            className={cn("h-11 shrink-0 cursor-pointer rounded-full px-3 text-[15px] font-medium text-ink active:scale-press", searchContentMotion(open))}
          >
            Cancel
          </button>
        </div>
      </div>
      {createPortal(
        <div
          inert={!open}
          className={cn(
            "fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-bg px-gutter pb-[env(keyboard-inset-height,0px)] [scroll-padding-block:72px_8px] transition-opacity duration-base ease-out lg:hidden",
            open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <div aria-hidden="true" className="pointer-events-none sticky top-16 z-10 -mx-gutter mt-16 -mb-6 h-6">
            <div className="scroll-edge-self size-full bg-linear-to-b from-bg/85 to-transparent" />
          </div>
          {hasQuery && <EmptyMessage query={query} className="pt-6" />}
          <Autocomplete.List className="flex flex-col gap-0.5 pt-1 pb-6 outline-none empty:hidden">
            {(item: NavItem) => <ResultRow key={item.path} item={item} onChoose={choose} />}
          </Autocomplete.List>
        </div>,
        document.body,
      )}
    </Autocomplete.Root>
  )
}
