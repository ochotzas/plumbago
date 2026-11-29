import { cn } from "@plumbago/lib/cn"
import { type ComponentProps, createContext, type ReactNode, type RefObject, useContext, useEffect, useLayoutEffect, useRef, useState } from "react"

const collapseDistance = 34
const overscrollRange = 60
const overscrollDivisor = 400

type PageHeaderContextValue = {
  label: ReactNode
  setLabel: (label: ReactNode) => void
  titleRef: RefObject<HTMLDivElement | null>
  barRef: RefObject<HTMLDivElement | null>
}

const PageHeaderState = createContext<PageHeaderContextValue | null>(null)

function usePageHeader() {
  const value = useContext(PageHeaderState)
  if (!value) throw new Error("PageHeader parts must be used inside PageHeader")
  return value
}

function nearestScroller(element: HTMLElement) {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node)
    if (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") return node
  }
  return null
}

export type PageHeaderProps = Omit<ComponentProps<"div">, "className"> & {
  scrollRef?: RefObject<HTMLElement | null>
  className?: string
}

export function PageHeader({ scrollRef, className, children, ...props }: PageHeaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<ReactNode>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const scroller = scrollRef?.current ?? nearestScroller(root)
    const source: HTMLElement | Window = scroller ?? window
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0

    const update = () => {
      frame = 0
      const offset = scroller ? scroller.scrollTop : window.scrollY
      const title = titleRef.current
      if (title) {
        const collapsed = Math.min(1, Math.max(0, offset / collapseDistance))
        title.style.opacity = String(1 - collapsed)
        title.style.filter = collapsed > 0 && !reducedMotion.matches ? `blur(${collapsed * 6}px)` : ""
        const stretch = offset < 0 && !reducedMotion.matches ? 1 + Math.min(-offset, overscrollRange) / overscrollDivisor : 1
        title.style.transform = stretch === 1 ? "" : `scale(${stretch})`
      }
      const bar = barRef.current
      if (bar) {
        if (offset > collapseDistance) bar.setAttribute("data-scrolled", "")
        else bar.removeAttribute("data-scrolled")
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    source.addEventListener("scroll", schedule, { passive: true })
    return () => {
      source.removeEventListener("scroll", schedule)
      cancelAnimationFrame(frame)
    }
  }, [scrollRef])

  return (
    <PageHeaderState.Provider value={{ label, setLabel, titleRef, barRef }}>
      <div ref={rootRef} data-slot="page-header" className={cn("contents", className)} {...props}>
        {children}
      </div>
    </PageHeaderState.Provider>
  )
}

export type PageHeaderBarProps = Omit<ComponentProps<"div">, "className" | "children"> & {
  leading?: ReactNode
  trailing?: ReactNode
  className?: string
}

export function PageHeaderBar({ leading, trailing, className, ...props }: PageHeaderBarProps) {
  const { label, barRef } = usePageHeader()
  return (
    <div
      ref={barRef}
      data-slot="page-header-bar"
      className={cn(
        "group/bar sticky top-0 z-10 pt-[env(safe-area-inset-top)]",
        "before:pointer-events-none before:absolute before:inset-0 before:border-b before:border-line before:bg-[color-mix(in_srgb,var(--pb-bg)_78%,transparent)] before:opacity-0 before:backdrop-blur-[20px] before:backdrop-saturate-180 before:transition-opacity before:duration-base before:ease-out before:content-['']",
        "data-scrolled:before:opacity-100",
        "[@media(prefers-reduced-transparency:reduce)]:before:bg-bg [@media(prefers-reduced-transparency:reduce)]:before:backdrop-filter-none",
        className,
      )}
      {...props}
    >
      <div className="relative mx-auto flex h-12 w-full max-w-app items-center justify-between gap-3 px-gutter">
        <div data-slot="page-header-leading" className="relative z-1 flex min-w-0 items-center">
          {leading}
        </div>
        <div
          data-slot="page-header-bar-title"
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 mx-auto w-1/2 translate-y-1.5 truncate text-center text-[17px] font-semibold text-ink opacity-0",
            "transition-[opacity,translate,filter] duration-spring ease-spring motion-safe:blur-[4px]",
            "group-data-scrolled/bar:translate-y-0 group-data-scrolled/bar:opacity-100 group-data-scrolled/bar:blur-none motion-reduce:translate-y-0",
          )}
        >
          {label}
        </div>
        <div data-slot="page-header-trailing" className="relative z-1 flex items-center gap-1">
          {trailing}
        </div>
      </div>
    </div>
  )
}

export type PageHeaderContextProps = Omit<ComponentProps<"p">, "className"> & {
  className?: string
}

export function PageHeaderContext({ className, ...props }: PageHeaderContextProps) {
  return <p data-slot="page-header-context" className={cn("mx-auto w-full max-w-app px-gutter text-footnote text-ink-2", className)} {...props} />
}

export type PageHeaderTitleProps = Omit<ComponentProps<"h1">, "className" | "children"> & {
  as?: "h1" | "h2"
  children: ReactNode
  className?: string
}

export function PageHeaderTitle({ as: Heading = "h1", children, className, ...props }: PageHeaderTitleProps) {
  const { setLabel, titleRef } = usePageHeader()
  useLayoutEffect(() => {
    setLabel(children)
  }, [children, setLabel])
  return (
    <div data-slot="page-header-title-area" className="mx-auto w-full max-w-app px-gutter pb-3">
      <div ref={titleRef} className="w-fit origin-left">
        <Heading data-slot="page-header-title" className={cn("text-title1 font-bold text-ink", className)} {...props}>
          {children}
        </Heading>
      </div>
    </div>
  )
}
