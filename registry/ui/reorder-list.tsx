import { cn } from "@plumbago/lib/cn"
import { createVelocityTracker, type Settle, settleSpring, springEasing } from "@plumbago/lib/spring"
import { ListRow, type ListRowProps } from "@plumbago/ui/island"
import {
  Children,
  type ComponentProps,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { flushSync } from "react-dom"

const longPressMs = 380
const longPressCancelDistance = 8
const clickSuppressMs = 120
const liftScale = 1.035
const rubberBand = 3
const edgeZone = 90
const edgeScrollPerFrame = 7
const frameMs = 1000 / 60
const highlightMs = 700
const enterDelayMs = 100
const slideId = "reorder-slide"
const interactiveSelector = "button, a, input, select, textarea, [role=menuitem], [role=switch], [role=checkbox]"
const rowSelector = "[data-slot=reorder-row]"
const gripSelector = "[data-slot=reorder-grip]"

type Presence = "present" | "entering" | "leaving"

type ReorderListContextValue = { move: (index: number, delta: number) => void }

type ReorderRowContextValue = { index: number; count: number; presence: Presence; finish: () => void }

const ReorderListContext = createContext<ReorderListContextValue | null>(null)
const ReorderRowContext = createContext<ReorderRowContextValue | null>(null)

type Entry = { key: string; node: ReactNode; leaving: boolean; entering: boolean }

function keyOf(node: ReactNode, index: number) {
  return isValidElement(node) && node.key !== null ? String(node.key) : `node-${index}`
}

function reconcile(previous: Entry[] | null, items: ReactNode[], latest: Map<string, ReactNode>) {
  const known = new Map((previous ?? []).map((entry) => [entry.key, entry]))
  const result: Entry[] = items.map((node, index) => {
    const key = keyOf(node, index)
    return { key, node, leaving: false, entering: previous === null ? false : (known.get(key)?.entering ?? true) }
  })
  if (!previous) return result
  const currentKeys = new Set(result.map((entry) => entry.key))
  let anchor: string | null = null
  for (const entry of previous) {
    if (currentKeys.has(entry.key)) {
      anchor = entry.key
      continue
    }
    if (!isReorderRow(entry.node)) continue
    const at: number = anchor === null ? 0 : result.findIndex((candidate) => candidate.key === anchor) + 1
    result.splice(at, 0, { ...entry, node: latest.get(entry.key) ?? entry.node, leaving: true })
    anchor = entry.key
  }
  return result
}

function sameEntries(a: Entry[], b: Entry[]) {
  return (
    a.length === b.length &&
    a.every((entry, index) => entry.key === b[index]?.key && entry.leaving === b[index]?.leaving && entry.entering === b[index]?.entering)
  )
}

export type ReorderListProps = Omit<ComponentProps<"div">, "className" | "onReorder"> & {
  onReorder: (from: number, to: number) => void
  className?: string
}

export function ReorderList({ onReorder, className, children, ...props }: ReorderListProps) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const statusRef = useRef<HTMLDivElement | null>(null)
  const controllerRef = useRef<ReorderController | null>(null)
  const onReorderRef = useRef(onReorder)
  onReorderRef.current = onReorder
  const items = Children.toArray(children)
  const [entries, setEntries] = useState<Entry[]>(() => reconcile(null, items, new Map()))
  const latestNodes = useRef(new Map<string, ReactNode>())
  const committedKeys = useRef<string[]>([])
  const committedSignature = useRef("")
  const topsBefore = useRef<Map<string, number> | null>(null)

  useEffect(() => {
    const list = listRef.current
    const status = statusRef.current
    if (!list || !status) return
    const controller = createReorderController({
      list,
      onReorder: (from, to) => onReorderRef.current(from, to),
      announce: (message) => {
        status.textContent = message
      },
    })
    controllerRef.current = controller
    return () => {
      controllerRef.current = null
      controller.dispose()
    }
  }, [])

  const listContext = useMemo<ReorderListContextValue>(() => ({ move: (index, delta) => controllerRef.current?.move(index, delta) }), [])
  const merged = reconcile(entries, items, latestNodes.current)
  latestNodes.current = new Map(items.map((node, index) => [keyOf(node, index), node]))
  if (!sameEntries(merged, entries)) setEntries(merged)
  topsBefore.current = controllerRef.current?.measure(committedKeys.current) ?? null

  const rowEntries = merged.filter((entry) => isReorderRow(entry.node))
  const count = rowEntries.filter((entry) => !entry.leaving).length
  const signature = rowEntries.map((entry) => `${entry.key}${entry.leaving ? "-" : "+"}`).join("|")

  useLayoutEffect(() => {
    if (committedSignature.current === signature) return
    committedSignature.current = signature
    const rows = rowEntries.map((entry) => ({ key: entry.key, leaving: entry.leaving }))
    controllerRef.current?.sync(rows, topsBefore.current)
    committedKeys.current = rows.map((row) => row.key)
  })

  let index = 0

  return (
    <>
      <div
        ref={listRef}
        data-slot="reorder-list"
        className={cn("on-surface relative overflow-hidden rounded-lg bg-surface data-active:overflow-visible", className)}
        {...props}
      >
        <ReorderListContext value={listContext}>
          {merged.map((entry) => {
            if (!isReorderRow(entry.node)) return entry.node
            const presence: Presence = entry.leaving ? "leaving" : entry.entering ? "entering" : "present"
            const value: ReorderRowContextValue = {
              index: entry.leaving ? index : index++,
              count,
              presence,
              finish: () => setEntries((current) => current.filter((candidate) => !(candidate.key === entry.key && candidate.leaving))),
            }
            return (
              <ReorderRowContext key={entry.key} value={value}>
                {entry.node}
              </ReorderRowContext>
            )
          })}
        </ReorderListContext>
      </div>
      <div ref={statusRef} role="status" aria-live="polite" className="sr-only" />
    </>
  )
}

function isReorderRow(node: ReactNode): node is ReactElement {
  return isValidElement(node) && node.type === ReorderRow
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function cssMs(element: Element, name: string, fallback: number) {
  const value = Number.parseFloat(getComputedStyle(element).getPropertyValue(name))
  return Number.isFinite(value) ? value : fallback
}

function cssValue(element: Element, name: string, fallback: string) {
  return getComputedStyle(element).getPropertyValue(name).trim() || fallback
}

const collapsedBox: Keyframe = { height: "0px", minHeight: "0px", paddingTop: "0px", paddingBottom: "0px" }
const blurredOut: Keyframe = { opacity: 0, filter: "blur(8px)", transform: "translateY(-4px) scale(0.98)" }
const blurredIn: Keyframe = { opacity: 0, filter: "blur(8px)", transform: "translateY(6px) scale(0.98)" }
const sharp: Keyframe = { opacity: 1, filter: "blur(0px)", transform: "translateY(0px) scale(1)" }

function boxOf(row: HTMLElement): Keyframe {
  const style = getComputedStyle(row)
  const height = `${row.offsetHeight}px`
  return { height, minHeight: height, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom }
}

function contentOf(row: HTMLElement): Keyframe {
  const style = getComputedStyle(row)
  return { opacity: style.opacity, filter: style.filter, transform: style.transform }
}

function useRowPresence(presence: Presence, finish: () => void, externalRef: Ref<HTMLDivElement> | undefined) {
  const rowRef = useRef<HTMLDivElement | null>(null)
  const previous = useRef<Presence | null>(null)
  const running = useRef<Animation[]>([])
  const finishRef = useRef(finish)
  finishRef.current = finish

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      rowRef.current = node
      if (typeof externalRef === "function") externalRef(node)
      else if (externalRef) externalRef.current = node
    },
    [externalRef],
  )

  useLayoutEffect(() => {
    const row = rowRef.current
    const before = previous.current
    previous.current = presence
    if (!row) return

    const stopAll = () => {
      for (const animation of running.current) animation.cancel()
      running.current = []
      row.style.overflow = ""
    }
    const track = (animation: Animation) => {
      running.current.push(animation)
      return animation
    }
    const base = cssMs(row, "--pb-dur-base", 220)
    const duration = cssMs(row, "--pb-dur-spring", 350)
    const spring = springEasing(row)
    const easeIn = cssValue(row, "--pb-ease-in", "ease-in")
    const easeOut = cssValue(row, "--pb-ease-out", "ease-out")
    const reduced = prefersReducedMotion()

    if (presence === "leaving") {
      const from = contentOf(row)
      const expanded = boxOf(row)
      stopAll()
      if (reduced) {
        const fade = track(row.animate([{ opacity: from.opacity }, { opacity: 0 }], { duration: base, easing: easeIn, fill: "forwards" }))
        fade.onfinish = () => finishRef.current()
        return
      }
      const fade = track(row.animate([from, blurredOut], { duration: base, easing: easeIn, fill: "forwards" }))
      fade.onfinish = () => {
        row.style.overflow = "hidden"
        const collapse = track(row.animate([expanded, collapsedBox], { duration, easing: spring, fill: "forwards" }))
        collapse.onfinish = () => finishRef.current()
      }
      return
    }

    if (before === "leaving") {
      const from = { ...contentOf(row), ...boxOf(row) }
      stopAll()
      const to = { ...sharp, ...boxOf(row) }
      if (reduced) {
        track(row.animate([{ opacity: from.opacity }, { opacity: 1 }], { duration: base, easing: easeOut }))
        return
      }
      row.style.overflow = "hidden"
      const restore = track(row.animate([from, to], { duration, easing: spring }))
      restore.onfinish = () => {
        row.style.overflow = ""
      }
      restore.oncancel = restore.onfinish
      return
    }

    if (before === null && presence === "entering") {
      if (reduced) {
        track(row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: base, easing: easeOut }))
        return
      }
      row.style.overflow = "hidden"
      const grow = track(row.animate([collapsedBox, boxOf(row)], { duration, easing: spring }))
      grow.onfinish = () => {
        row.style.overflow = ""
      }
      grow.oncancel = grow.onfinish
      track(row.animate([blurredIn, sharp], { duration, delay: enterDelayMs, easing: spring, fill: "backwards" }))
    }
  }, [presence])

  return setRef
}

export type ReorderRowProps = ListRowProps

export function ReorderRow({ className, ref, ...props }: ReorderRowProps) {
  const row = useContext(ReorderRowContext)
  const presence = row?.presence ?? "present"
  const leaving = presence === "leaving"
  const setRef = useRowPresence(presence, row?.finish ?? (() => undefined), ref as Ref<HTMLDivElement> | undefined)

  return (
    <ListRow
      ref={setRef}
      data-slot="reorder-row"
      data-leaving={leaving ? "" : undefined}
      aria-hidden={leaving || undefined}
      inert={leaving || undefined}
      className={cn(
        "touch-pan-y pr-1.5 select-none [-webkit-touch-callout:none]",
        "transition-[background-color,box-shadow,border-radius] duration-fast ease-out",
        "pointer-coarse:active:bg-line",
        "data-dropping:z-30 data-lifted:z-30 data-lifted:rounded-md data-lifted:bg-surface data-lifted:shadow-float",
        "pointer-coarse:data-lifted:active:bg-surface data-lifted:before:opacity-0 [[data-lifted]+&]:before:opacity-0",
        "data-leaving:pointer-events-none [[data-leaving]:first-child+&]:before:opacity-0",
        className,
      )}
      {...props}
    />
  )
}

export type ReorderGripProps = Omit<ComponentProps<"button">, "className" | "type"> & { className?: string }

export function ReorderGrip({ className, "aria-label": ariaLabel = "Reorder", ...props }: ReorderGripProps) {
  return (
    <button
      type="button"
      data-slot="reorder-grip"
      aria-label={ariaLabel}
      className={cn(
        "relative grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-full text-ink-3 transition-colors duration-fast ease-out",
        "hover:text-ink-2 active:cursor-grabbing after:absolute after:-inset-0.5 after:content-['']",
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
        <circle cx="9" cy="6" r="1.25" />
        <circle cx="9" cy="12" r="1.25" />
        <circle cx="9" cy="18" r="1.25" />
        <circle cx="15" cy="6" r="1.25" />
        <circle cx="15" cy="12" r="1.25" />
        <circle cx="15" cy="18" r="1.25" />
      </svg>
    </button>
  )
}

export function useReorderRow() {
  const list = useContext(ReorderListContext)
  const row = useContext(ReorderRowContext)
  if (!list || !row) throw new Error("useReorderRow must be used inside a ReorderRow.")
  const { index, count } = row
  return {
    index,
    count,
    moveBy: (delta: number) => list.move(index, delta),
  }
}

type Lift = {
  row: HTMLElement
  rows: HTMLElement[]
  from: number
  to: number
  tops: number[]
  heights: number[]
  y: number
  scale: number
  pointerId: number | null
  startY: number
  pointerY: number
  startScroll: number
  scroller: HTMLElement
  tracker: ReturnType<typeof createVelocityTracker>
  autoFrame: number
  autoLast: number
  autoRemainder: number
  moveSpring: Settle | null
  scaleSpring: Settle | null
  grip: HTMLElement | null
}

type Dropping = { commit: () => void; abort: () => void }

type Press = { row: HTMLElement; pointerId: number; x: number; y: number; lastY: number; timer: ReturnType<typeof setTimeout> }

type SyncRow = { key: string; leaving: boolean }

type ReorderController = {
  move: (index: number, delta: number) => void
  measure: (keys: string[]) => Map<string, number>
  sync: (rows: SyncRow[], topsBefore: Map<string, number> | null) => void
  dispose: () => void
}

type ControllerInput = {
  list: HTMLElement
  onReorder: (from: number, to: number) => void
  announce: (message: string) => void
}

function findScroller(list: HTMLElement) {
  let node = list.parentElement
  while (node && node !== document.body && node !== document.documentElement) {
    const overflow = getComputedStyle(node).overflowY
    if ((overflow === "auto" || overflow === "scroll" || overflow === "overlay") && node.scrollHeight > node.clientHeight) return node
    node = node.parentElement
  }
  return document.scrollingElement instanceof HTMLElement ? document.scrollingElement : document.documentElement
}

function scrollerBounds(scroller: HTMLElement) {
  if (scroller === document.scrollingElement || scroller === document.documentElement) return { top: 0, bottom: window.innerHeight }
  const rect = scroller.getBoundingClientRect()
  return { top: rect.top, bottom: rect.bottom }
}

const vibrate = (duration: number) => navigator.vibrate?.(duration)

function createReorderController({ list, onReorder, announce }: ControllerInput): ReorderController {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  let lift: Lift | null = null
  let dropping: Dropping | null = null
  let press: Press | null = null
  let suppressClickUntil = 0

  let suppressSlide = false
  let pickedRow: HTMLElement | null = null

  const getAllRows = () => Array.from(list.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.matches(rowSelector))
  const getRows = () => getAllRows().filter((row) => !row.hasAttribute("data-leaving"))
  const slidesOf = (row: HTMLElement) => row.getAnimations().filter((animation) => animation.id === slideId)
  const slideOffset = (row: HTMLElement) => (slidesOf(row).length > 0 ? new DOMMatrixReadOnly(getComputedStyle(row).transform).m42 : 0)

  const paintLifted = (target: Lift) => {
    target.row.style.transform = `translateY(${target.y}px)${target.scale === 1 ? "" : ` scale(${target.scale})`}`
  }

  const offsetFor = (target: Lift, to: number) => {
    let offset = 0
    if (to > target.from) for (let index = target.from + 1; index <= to; index++) offset += target.heights[index] ?? 0
    if (to < target.from) for (let index = to; index < target.from; index++) offset -= target.heights[index] ?? 0
    return offset
  }

  const shiftNeighbours = (target: Lift) => {
    const liftedHeight = target.heights[target.from] ?? 0
    target.rows.forEach((row, index) => {
      if (index === target.from) return
      let shift = 0
      if (target.from < target.to && index > target.from && index <= target.to) shift = -liftedHeight
      if (target.from > target.to && index < target.from && index >= target.to) shift = liftedHeight
      row.style.transform = shift === 0 ? "" : `translateY(${shift}px)`
    })
  }

  const setTarget = (target: Lift, to: number) => {
    if (to === target.to) return
    target.to = to
    shiftNeighbours(target)
    vibrate(4)
  }

  const slotForY = (target: Lift) => {
    const top = (target.tops[target.from] ?? 0) + target.y
    const bottom = top + (target.heights[target.from] ?? 0)
    let to = target.from
    for (let index = target.from + 1; index < target.rows.length; index++) {
      if (bottom > (target.tops[index] ?? 0) + (target.heights[index] ?? 0) / 2) to = index
      else break
    }
    for (let index = target.from - 1; index >= 0; index--) {
      if (top < (target.tops[index] ?? 0) + (target.heights[index] ?? 0) / 2) to = index
      else break
    }
    return to
  }

  const applyPointer = (target: Lift) => {
    const scrolled = target.scroller.scrollTop - target.startScroll
    const raw = target.pointerY - target.startY + scrolled
    const min = -((target.tops[target.from] ?? 0) - (target.tops[0] ?? 0))
    const lastIndex = target.rows.length - 1
    const max = (target.tops[lastIndex] ?? 0) + (target.heights[lastIndex] ?? 0) - ((target.tops[target.from] ?? 0) + (target.heights[target.from] ?? 0))
    target.y = raw < min ? min - Math.sqrt(min - raw) * rubberBand : raw > max ? max + Math.sqrt(raw - max) * rubberBand : raw
    paintLifted(target)
    setTarget(target, slotForY(target))
  }

  const autoScroll = (now: number) => {
    const target = lift
    if (!target || target.pointerId === null) return
    const bounds = scrollerBounds(target.scroller)
    const direction = target.pointerY > bounds.bottom - edgeZone ? 1 : target.pointerY < bounds.top + edgeZone ? -1 : 0
    if (direction !== 0) {
      target.autoRemainder += ((edgeScrollPerFrame * (now - target.autoLast)) / frameMs) * direction
      const whole = Math.trunc(target.autoRemainder)
      target.autoRemainder -= whole
      if (whole !== 0) {
        target.scroller.scrollTop += whole
        applyPointer(target)
      }
    }
    target.autoLast = now
    target.autoFrame = requestAnimationFrame(autoScroll)
  }

  const highlight = (row: HTMLElement) => {
    row.animate([{ boxShadow: "inset 0 0 0 100vmax var(--pb-press)" }, { boxShadow: "inset 0 0 0 100vmax transparent" }], {
      duration: highlightMs,
      easing: getComputedStyle(row).getPropertyValue("--pb-ease-out").trim() || "ease-out",
    })
  }

  const positionMessage = (position: number, total: number) => `position ${position} of ${total}`

  const startLift = (row: HTMLElement, origin: { pointerId: number; y: number } | null, grip: HTMLElement | null) => {
    dropping?.commit()
    if (lift) return null
    const rows = getRows()
    const from = rows.indexOf(row)
    if (from < 0) return null
    for (const item of rows) for (const slide of slidesOf(item)) slide.cancel()
    const scroller = findScroller(list)
    const reduced = reducedMotion.matches
    const target: Lift = {
      row,
      rows,
      from,
      to: from,
      tops: rows.map((item) => item.offsetTop),
      heights: rows.map((item) => item.offsetHeight),
      y: 0,
      scale: 1,
      pointerId: origin?.pointerId ?? null,
      startY: origin?.y ?? 0,
      pointerY: origin?.y ?? 0,
      startScroll: scroller.scrollTop,
      scroller,
      tracker: createVelocityTracker(),
      autoFrame: 0,
      autoLast: performance.now(),
      autoRemainder: 0,
      moveSpring: null,
      scaleSpring: null,
      grip,
    }
    lift = target
    list.setAttribute("data-active", "")
    row.setAttribute("data-lifted", "")
    row.removeAttribute("data-dropping")
    for (const item of rows) {
      if (item !== row) item.style.transition = reduced ? "none" : "transform var(--pb-dur-spring) var(--pb-spring)"
    }
    row.style.transition = "none"
    if (origin) {
      try {
        row.setPointerCapture(origin.pointerId)
      } catch {}
      target.tracker.add(origin.y)
      target.autoFrame = requestAnimationFrame(autoScroll)
    }
    if (!reduced) {
      target.scaleSpring = settleSpring(
        1,
        liftScale,
        0,
        (value) => {
          target.scale = value
          paintLifted(target)
        },
        () => {
          target.scaleSpring = null
        },
        { restSpeed: 0.005, restDistance: 0.0005 },
      )
    }
    return target
  }

  const clearStyles = (rows: HTMLElement[]) => {
    for (const row of rows) {
      row.style.transform = ""
      row.style.transition = ""
      row.removeAttribute("data-lifted")
      row.removeAttribute("data-dropping")
    }
    list.removeAttribute("data-active")
  }

  const release = (velocity: number, cancel: boolean) => {
    const target = lift
    if (!target) return
    lift = null
    cancelAnimationFrame(target.autoFrame)
    target.moveSpring?.stop()
    target.scaleSpring?.stop()
    if (cancel && target.to !== target.from) {
      target.to = target.from
      shiftNeighbours(target)
    }
    const total = target.rows.length
    const moved = target.to !== target.from
    const reduced = reducedMotion.matches
    const keyboard = target.pointerId === null
    let moveSpring: Settle | null = null
    let scaleSpring: Settle | null = null
    let remaining = 2
    const settle: Dropping = {
      abort: () => {
        if (dropping !== settle) return
        dropping = null
        moveSpring?.stop()
        scaleSpring?.stop()
        clearStyles(target.rows)
      },
      commit: () => {
        if (dropping !== settle) return
        dropping = null
        moveSpring?.stop()
        scaleSpring?.stop()
        if (moved) {
          suppressSlide = true
          flushSync(() => onReorder(target.from, target.to))
          suppressSlide = false
        }
        clearStyles(target.rows)
        if (keyboard) target.grip?.focus({ preventScroll: true })
        if (moved && (keyboard || reduced)) highlight(target.row)
        if (moved) announce(`${keyboard ? "Dropped at" : "Moved to"} ${positionMessage(target.to + 1, total)}`)
        else if (keyboard) announce(`${cancel ? "Put back at" : "Dropped at"} ${positionMessage(target.from + 1, total)}`)
      },
    }
    target.grip?.removeAttribute("aria-pressed")
    target.row.removeAttribute("data-lifted")
    target.row.setAttribute("data-dropping", "")
    dropping = settle
    if (reduced) {
      settle.commit()
      return
    }
    const arrived = () => {
      remaining -= 1
      if (remaining === 0) settle.commit()
    }
    moveSpring = settleSpring(
      target.y,
      offsetFor(target, target.to),
      velocity,
      (value) => {
        target.y = value
        paintLifted(target)
      },
      arrived,
    )
    scaleSpring = settleSpring(
      target.scale,
      1,
      0,
      (value) => {
        target.scale = value
        paintLifted(target)
      },
      arrived,
      { restSpeed: 0.005, restDistance: 0.0005 },
    )
  }

  const rowOf = (node: EventTarget | null) => {
    const row = node instanceof Element ? node.closest(rowSelector) : null
    return row instanceof HTMLElement && list.contains(row) ? row : null
  }

  const clearPress = () => {
    if (press) clearTimeout(press.timer)
    press = null
  }

  const onPointerDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0 || lift) return
    const row = rowOf(event.target)
    if (!row) return
    const grip = event.target instanceof Element ? event.target.closest(gripSelector) : null
    if (grip) {
      event.preventDefault()
      startLift(row, { pointerId: event.pointerId, y: event.clientY }, null)
      return
    }
    if (event.pointerType === "mouse") return
    const interactive = event.target instanceof Element ? event.target.closest(interactiveSelector) : null
    if (interactive && interactive !== row) return
    clearPress()
    const pending: Press = {
      row,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastY: event.clientY,
      timer: setTimeout(() => {
        if (press !== pending) return
        press = null
        vibrate(8)
        startLift(row, { pointerId: pending.pointerId, y: pending.lastY }, null)
      }, longPressMs),
    }
    press = pending
  }

  const onPointerMove = (event: PointerEvent) => {
    if (press && event.pointerId === press.pointerId) {
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > longPressCancelDistance) clearPress()
      else press.lastY = event.clientY
    }
    if (lift && lift.pointerId === event.pointerId) {
      lift.tracker.add(event.clientY)
      lift.pointerY = event.clientY
      applyPointer(lift)
    }
  }

  const onPointerEnd = (event: PointerEvent) => {
    if (press && event.pointerId === press.pointerId) clearPress()
    if (lift && lift.pointerId === event.pointerId) {
      suppressClickUntil = performance.now() + clickSuppressMs
      release(event.type === "pointercancel" ? 0 : lift.tracker.velocity(), false)
    }
  }

  const onTouchMove = (event: TouchEvent) => {
    if (lift && lift.pointerId !== null && event.cancelable) event.preventDefault()
  }

  const onContextMenu = (event: Event) => {
    if (press || (lift && lift.pointerId !== null)) event.preventDefault()
  }

  const onClickCapture = (event: MouseEvent) => {
    if (performance.now() > suppressClickUntil) return
    suppressClickUntil = 0
    event.preventDefault()
    event.stopPropagation()
  }

  const moveKeyboard = (target: Lift, to: number) => {
    if (to < 0 || to >= target.rows.length || to === target.to) return
    setTarget(target, to)
    target.moveSpring?.stop()
    const goal = offsetFor(target, to)
    if (reducedMotion.matches) {
      target.y = goal
      paintLifted(target)
    } else {
      target.moveSpring = settleSpring(
        target.y,
        goal,
        0,
        (value) => {
          target.y = value
          paintLifted(target)
        },
        () => {
          target.moveSpring = null
        },
      )
    }
    announce(`Moved to ${positionMessage(to + 1, target.rows.length)}`)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const grip = event.target instanceof Element ? event.target.closest(gripSelector) : null
    const row = rowOf(grip)
    if (!grip || !row || !(grip instanceof HTMLElement)) return
    const target = lift && lift.pointerId === null && lift.row === row ? lift : null
    if (!target) {
      if (lift || (event.key !== " " && event.key !== "Enter")) return
      event.preventDefault()
      const started = startLift(row, null, grip)
      if (started) {
        grip.setAttribute("aria-pressed", "true")
        announce(`Lifted at ${positionMessage(started.from + 1, started.rows.length)}. Use the arrow keys to move, Space to drop, Escape to put it back.`)
      }
      return
    }
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault()
      release(0, false)
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault()
      moveKeyboard(target, target.to + (event.key === "ArrowUp" ? -1 : 1))
    } else if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      release(0, true)
    }
  }

  const onFocusOut = (event: FocusEvent) => {
    if (lift && lift.pointerId === null && event.target === lift.grip) release(0, true)
  }

  list.addEventListener("pointerdown", onPointerDown)
  list.addEventListener("pointermove", onPointerMove)
  list.addEventListener("pointerup", onPointerEnd)
  list.addEventListener("pointercancel", onPointerEnd)
  list.addEventListener("touchmove", onTouchMove, { passive: false })
  list.addEventListener("contextmenu", onContextMenu)
  list.addEventListener("click", onClickCapture, true)
  list.addEventListener("keydown", onKeyDown)
  list.addEventListener("focusout", onFocusOut)

  const cancelInteraction = () => {
    clearPress()
    if (lift) {
      cancelAnimationFrame(lift.autoFrame)
      lift.moveSpring?.stop()
      lift.scaleSpring?.stop()
      lift.grip?.removeAttribute("aria-pressed")
      clearStyles(lift.rows)
      lift = null
    }
    dropping?.abort()
  }

  return {
    measure(keys) {
      const rows = getAllRows()
      const tops = new Map<string, number>()
      if (rows.length !== keys.length) return tops
      keys.forEach((key, index) => {
        const row = rows[index]
        if (row) tops.set(key, row.offsetTop + slideOffset(row))
      })
      return tops
    },
    sync(entries, topsBefore) {
      cancelInteraction()
      const rows = getAllRows()
      if (rows.length !== entries.length) return
      const settled = entries.map((entry, index) => ({ ...entry, row: rows[index] })).filter((entry) => !entry.leaving)
      const previousKeys = topsBefore ? Array.from(topsBefore.keys()) : []
      const nowKeys = settled.map((entry) => entry.key)
      const commonBefore = previousKeys.filter((key) => nowKeys.includes(key))
      const commonNow = nowKeys.filter((key) => topsBefore?.has(key))
      const reordered = commonBefore.some((key, index) => key !== commonNow[index])
      for (const row of rows) for (const slide of slidesOf(row)) slide.cancel()
      if (!reordered || !topsBefore || suppressSlide || reducedMotion.matches) return
      const moved = settled
        .map((entry) => ({ row: entry.row, delta: (topsBefore.get(entry.key) ?? Number.NaN) - (entry.row?.offsetTop ?? 0) }))
        .filter((slide): slide is { row: HTMLElement; delta: number } => slide.row !== undefined && Math.abs(slide.delta) >= 0.5)
        .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta) || (a.row === pickedRow ? 1 : b.row === pickedRow ? -1 : 0))
      moved.forEach(({ row, delta }, layer) => {
        const still = { backgroundColor: "var(--pb-surface)", zIndex: String(layer + 1) }
        row.animate(
          [
            { ...still, transform: `translateY(${delta}px)` },
            { ...still, transform: "translateY(0px)" },
          ],
          {
            id: slideId,
            duration: Number.parseFloat(getComputedStyle(row).getPropertyValue("--pb-dur-spring")) || 350,
            easing: springEasing(row),
          },
        )
      })
      pickedRow = null
    },
    move(index, delta) {
      const rows = getRows()
      const to = index + delta
      const row = rows[index]
      if (!row || to < 0 || to >= rows.length) return
      dropping?.commit()
      pickedRow = row
      onReorder(index, to)
      highlight(row)
      announce(`Moved to ${positionMessage(to + 1, rows.length)}`)
    },
    dispose() {
      clearPress()
      dropping?.commit()
      if (lift) {
        cancelAnimationFrame(lift.autoFrame)
        lift.moveSpring?.stop()
        lift.scaleSpring?.stop()
        clearStyles(lift.rows)
        lift = null
      }
      list.removeEventListener("pointerdown", onPointerDown)
      list.removeEventListener("pointermove", onPointerMove)
      list.removeEventListener("pointerup", onPointerEnd)
      list.removeEventListener("pointercancel", onPointerEnd)
      list.removeEventListener("touchmove", onTouchMove)
      list.removeEventListener("contextmenu", onContextMenu)
      list.removeEventListener("click", onClickCapture, true)
      list.removeEventListener("keydown", onKeyDown)
      list.removeEventListener("focusout", onFocusOut)
    },
  }
}
