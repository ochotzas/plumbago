export const spring = { stiffness: 620, damping: 44 }

const velocityWindowMs = 90

export type Settle = { stop: () => void }

export type SettleOptions = { restSpeed?: number; restDistance?: number; stopPastTarget?: boolean }

export function settleSpring(
  from: number,
  to: number,
  velocity: number,
  onUpdate: (value: number) => void,
  onDone: () => void,
  { restSpeed = 1.2, restDistance = 0.3, stopPastTarget = false }: SettleOptions = {},
): Settle {
  let position = from
  let speed = velocity
  let last = performance.now()
  let frame = requestAnimationFrame(tick)
  const forward = to > from
  function tick(now: number) {
    const elapsed = Math.min(0.05, (now - last) / 1000)
    last = now
    const steps = Math.max(1, Math.ceil(elapsed * 240))
    const step = elapsed / steps
    for (let index = 0; index < steps; index++) {
      speed += (-spring.stiffness * (position - to) - spring.damping * speed) * step
      position += speed * step
    }
    const arrived = Math.abs(speed) < restSpeed && Math.abs(position - to) < restDistance
    const passed = stopPastTarget && (forward ? position >= to : position <= to)
    if (arrived || passed) {
      onUpdate(to)
      onDone()
      return
    }
    onUpdate(position)
    frame = requestAnimationFrame(tick)
  }
  return { stop: () => cancelAnimationFrame(frame) }
}

export function createVelocityTracker() {
  let samples: { value: number; time: number }[] = []
  return {
    add(value: number) {
      const time = performance.now()
      samples = [...samples.filter((sample) => time - sample.time < velocityWindowMs), { value, time }]
    },
    velocity() {
      const first = samples[0]
      const latest = samples[samples.length - 1]
      if (!first || !latest || first === latest) return 0
      return ((latest.value - first.value) / Math.max(1, latest.time - first.time)) * 1000
    },
  }
}

export function springEasing(element: Element) {
  return getComputedStyle(element).getPropertyValue("--pb-spring").trim() || "ease-out"
}
