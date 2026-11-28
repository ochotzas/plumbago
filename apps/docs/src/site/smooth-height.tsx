import { type ReactNode, useLayoutEffect, useRef, useState } from "react"

export function SmoothHeight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()

  useLayoutEffect(() => {
    const inner = innerRef.current
    if (!inner) return
    const observer = new ResizeObserver(() => setHeight(inner.offsetHeight))
    observer.observe(inner)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`transition-[height] duration-spring ease-spring motion-reduce:transition-none ${className}`} style={{ height }}>
      <div ref={innerRef}>{children}</div>
    </div>
  )
}
