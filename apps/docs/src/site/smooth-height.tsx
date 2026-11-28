import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react"

const glideWindow = 700

type SmoothHeightProps = { children: ReactNode; trigger: unknown; className?: string }

export function SmoothHeight({ children, trigger, className = "" }: SmoothHeightProps) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  const [gliding, setGliding] = useState(false)
  const previousTrigger = useRef(trigger)

  useLayoutEffect(() => {
    const inner = innerRef.current
    if (!inner) return
    const observer = new ResizeObserver(() => setHeight(inner.offsetHeight))
    observer.observe(inner)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (previousTrigger.current === trigger) return
    previousTrigger.current = trigger
    setGliding(true)
    const timer = window.setTimeout(() => setGliding(false), glideWindow)
    return () => window.clearTimeout(timer)
  }, [trigger])

  return (
    <div className={`${gliding ? "transition-[height] duration-spring ease-spring motion-reduce:transition-none" : ""} ${className}`} style={{ height }}>
      <div ref={innerRef}>{children}</div>
    </div>
  )
}
