import { cn } from "@plumbago/lib/cn"
import { createVelocityTracker, type Settle, settleSpring } from "@plumbago/lib/spring"
import { ListRow, type ListRowProps } from "@plumbago/ui/island"
import { Children, type ComponentProps, createContext, isValidElement, type ReactElement, type ReactNode, useContext, useEffect, useMemo, useRef } from "react"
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
const interactiveSelector = "button, a, input, select, textarea, [role=menuitem], [role=switch], [role=checkbox]"
const rowSelector = "[data-slot=reorder-row]"
const gripSelector = "[data-slot=reorder-grip]"

type ReorderListContextValue = { move: (index: number, delta: number) => void }

type ReorderRowContextValue = { index: number; count: number }

const ReorderListContext = createContext<ReorderListContextValue | null>(null)
const ReorderRowContext = createContext<ReorderRowContextValue | null>(null)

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
  const items = Children.toArray(children)
  const count = items.filter(isReorderRow).length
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
          {items.map((item) =>
            isReorderRow(item) ? (
              <ReorderRowContext key={item.key} value={{ index: index++, count }}>
                {item}
              </ReorderRowContext>
            ) : (
              item
            ),
          )}
        </ReorderListContext>
      </div>
      <div ref={statusRef} role="status" aria-live="polite" className="sr-only" />
    </>
  )
}

function isReorderRow(node: ReactNode): node is ReactElement {
  return isValidElement(node) && node.type === ReorderRow
}

export type ReorderRowProps = ListRowProps

export function ReorderRow({ className, ...props }: ReorderRowProps) {
  return (
    <ListRow
      data-slot="reorder-row"
      data-interactive=""
      className={cn(
        "touch-pan-y pr-1.5 select-none [-webkit-touch-callout:none]",
        "transition-[background-color,box-shadow,border-radius] duration-fast ease-out",
        "data-dropping:z-30 data-lifted:z-30 data-lifted:rounded-md data-lifted:bg-surface data-lifted:shadow-float",
        "data-lifted:hover:bg-surface data-lifted:active:bg-surface data-lifted:before:opacity-0 [[data-lifted]+&]:before:opacity-0",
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

type Dropping = { commit: () => void }

type Press = { row: HTMLElement; pointerId: number; x: number; y: number; lastY: number; timer: ReturnType<typeof setTimeout> }

type ReorderController = { move: (index: number, delta: number) => void; dispose: () => void }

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

  const getRows = () => Array.from(list.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.matches(rowSelector))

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
    row.animate([{ backgroundColor: "var(--pb-press)" }, { backgroundColor: "transparent" }], {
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
      commit: () => {
        if (dropping !== settle) return
        dropping = null
        moveSpring?.stop()
        scaleSpring?.stop()
        if (moved) flushSync(() => onReorder(target.from, target.to))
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

  return {
    move(index, delta) {
      const rows = getRows()
      const to = index + delta
      const row = rows[index]
      if (!row || to < 0 || to >= rows.length) return
      dropping?.commit()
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
