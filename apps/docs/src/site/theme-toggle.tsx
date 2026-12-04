import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { useSyncExternalStore } from "react"

type Theme = "light" | "dark"

const systemTheme = (): Theme => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")

const storedTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem("plumbago-theme")
    return value === "light" || value === "dark" ? value : null
  } catch {
    return null
  }
}

let currentTheme: Theme = storedTheme() ?? systemTheme()
document.documentElement.dataset.theme = currentTheme
const listeners = new Set<() => void>()

const setTheme = (next: Theme) => {
  currentTheme = next
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem("plumbago-theme", next)
  } catch {}
  for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const useTheme = () => useSyncExternalStore(subscribe, () => currentTheme)

export function ThemeToggle() {
  const theme = useTheme()
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? "Use light appearance" : "Use dark appearance"}
      className="grid size-11 place-items-center rounded-full bg-surface text-ink transition-[scale] duration-spring ease-spring active:scale-press"
    >
      <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  )
}

export function ThemePicker({ className }: { className?: string }) {
  const theme = useTheme()
  return (
    <SegmentedControl aria-label="Appearance" value={theme} onValueChange={(value) => setTheme(value === "dark" ? "dark" : "light")} className={className}>
      <SegmentedControlItem value="light">Light</SegmentedControlItem>
      <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
    </SegmentedControl>
  )
}
