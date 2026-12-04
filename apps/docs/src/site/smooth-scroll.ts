import Lenis from "lenis"
import "lenis/dist/lenis.css"

const wheelDevice = "(hover: hover) and (pointer: fine)"
const reducedMotion = "(prefers-reduced-motion: reduce)"

export function startSmoothScroll() {
  const app = document.getElementById("root")
  if (!app || !window.matchMedia(wheelDevice).matches || window.matchMedia(reducedMotion).matches) return () => {}
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    allowNestedScroll: true,
    autoToggle: true,
    stopInertiaOnNavigate: true,
    prevent: (node) => node !== document.body && !app.contains(node),
  })
  return () => lenis.destroy()
}
