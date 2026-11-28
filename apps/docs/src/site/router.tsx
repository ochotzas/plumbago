import { type ComponentProps, type MouseEvent, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

const listeners = new Set<() => void>()

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

let pageSwap: Promise<unknown> = Promise.resolve()

export const pageSettled = () => pageSwap

function swapPage(update: () => void) {
  if (!document.startViewTransition || reducedMotion()) return update()
  pageSwap = document.startViewTransition(() => flushSync(update)).finished.catch(() => undefined)
}

const notify = () => {
  for (const listener of listeners) listener()
}

const onPopState = () => void pageReady(currentPath()).then(() => swapPage(notify))

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("popstate", onPopState)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener("popstate", onPopState)
  }
}

const currentPath = () => window.location.pathname.replace(/\/+$/, "") || "/"

export function usePath() {
  return useSyncExternalStore(subscribe, currentPath)
}

let preparePage: (path: string) => Promise<unknown> = () => Promise.resolve()

export function setPagePreparer(prepare: (path: string) => Promise<unknown>) {
  preparePage = prepare
}

const pageReady = (path: string) => Promise.race([preparePage(path).catch(() => undefined), new Promise((resolve) => window.setTimeout(resolve, 400))])

const scrollToHash = (hash: string, behavior: ScrollBehavior = "smooth") => document.getElementById(hash)?.scrollIntoView({ block: "start", behavior })

const nearTop = 24

function glideToTop() {
  if (window.scrollY <= nearTop || reducedMotion()) return Promise.resolve()
  return new Promise<void>((resolve) => {
    const done = () => {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(timeout)
      resolve()
    }
    const onScroll = () => {
      if (window.scrollY <= nearTop) done()
    }
    const timeout = window.setTimeout(done, 600)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.scrollTo({ top: 0, behavior: "smooth" })
  })
}

export function navigate(to: string) {
  const [path, hash] = to.split("#")
  if (path && path !== currentPath()) {
    void Promise.all([pageReady(path), glideToTop()]).then(() =>
      swapPage(() => {
        window.history.pushState(null, "", to)
        notify()
        window.scrollTo({ top: 0, behavior: "instant" })
      }),
    )
    return
  }
  if (hash) {
    window.history.pushState(null, "", to)
    requestAnimationFrame(() => scrollToHash(hash))
  }
}

const isPlainClick = (event: MouseEvent) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

export function Link({ href, onClick, ...props }: ComponentProps<"a"> & { href: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || !isPlainClick(event) || !href.startsWith("/")) return
    event.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handleClick} {...props} />
}
