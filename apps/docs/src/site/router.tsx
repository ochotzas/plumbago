import { type ComponentProps, type MouseEvent, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

const listeners = new Set<() => void>()

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

let pageSwap: Promise<unknown> = Promise.resolve()
let swapCount = 0

export const pageSettled = () => pageSwap

const blurred = { opacity: 0, filter: "blur(8px)" }
const sharp = { opacity: 1, filter: "blur(0px)", transform: "translateY(0)" }
const glideEasing = "cubic-bezier(0.65, 0, 0.35, 1)"
const springEasing = () => getComputedStyle(document.documentElement).getPropertyValue("--pb-spring").trim() || "ease-out"
const pageElement = () => document.querySelector<HTMLElement>("[data-page]")

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function glideScrollToTop(duration: number) {
  const start = window.scrollY
  if (start === 0) return Promise.resolve()
  const began = performance.now()
  return new Promise<void>((resolve) => {
    const step = (now: number) => {
      const progress = Math.min(1, (now - began) / duration)
      window.scrollTo({ top: start * (1 - easeInOut(progress)), behavior: "instant" })
      if (progress < 1) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  })
}

async function swapPage(update: () => void, prepared: Promise<unknown>, glide: boolean) {
  const page = pageElement()
  if (!page || reducedMotion()) {
    await prepared
    flushSync(update)
    shownPath = currentPath()
    return
  }
  const swap = ++swapCount
  const distance = glide ? window.scrollY : 0
  const outDuration = Math.round(Math.min(420, Math.max(160, distance * 0.22)))
  const fadeOut = page.animate([sharp, blurred], { duration: outDuration, easing: glide ? glideEasing : "ease-in", fill: "forwards" })
  await Promise.all([prepared, fadeOut.finished.catch(() => undefined), glide ? glideScrollToTop(outDuration) : undefined])
  if (swap !== swapCount) return
  flushSync(update)
  shownPath = currentPath()
  fadeOut.cancel()
  const fadeIn = page.animate([{ ...blurred, transform: "translateY(6px)" }, sharp], { duration: 350, easing: springEasing() })
  pageSwap = fadeIn.finished.catch(() => undefined)
}

const notify = () => {
  for (const listener of listeners) listener()
}

const onPopState = () => {
  if (currentPath() === shownPath) return
  void swapPage(notify, pageReady(currentPath()), false)
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("popstate", onPopState)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener("popstate", onPopState)
  }
}

const currentPath = () => (typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "") || "/")

let shownPath = currentPath()

export function usePath() {
  return useSyncExternalStore(subscribe, currentPath, currentPath)
}

let preparePage: (path: string) => Promise<unknown> = () => Promise.resolve()

export function setPagePreparer(prepare: (path: string) => Promise<unknown>) {
  preparePage = prepare
}

const pageReady = (path: string) => Promise.race([preparePage(path).catch(() => undefined), new Promise((resolve) => window.setTimeout(resolve, 400))])

const scrollToHash = (hash: string, behavior: ScrollBehavior = "smooth") => document.getElementById(hash)?.scrollIntoView({ block: "start", behavior })

export function navigate(to: string) {
  const [path, hash] = to.split("#")
  if (path && path !== currentPath()) {
    void swapPage(
      () => {
        window.history.pushState(null, "", to)
        notify()
        window.scrollTo({ top: 0, behavior: "instant" })
      },
      pageReady(path),
      true,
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
