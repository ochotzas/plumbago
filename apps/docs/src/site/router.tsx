import { type ComponentProps, type MouseEvent, useSyncExternalStore } from "react"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("popstate", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("popstate", listener)
  }
}

const currentPath = () => window.location.pathname.replace(/\/+$/, "") || "/"

export function usePath() {
  return useSyncExternalStore(subscribe, currentPath)
}

export function navigate(to: string) {
  const [path, hash] = to.split("#")
  if (path && path !== currentPath()) {
    window.history.pushState(null, "", to)
    for (const listener of listeners) listener()
    if (!hash) window.scrollTo({ top: 0 })
  } else if (hash) {
    window.history.pushState(null, "", to)
  }
  if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }))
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
