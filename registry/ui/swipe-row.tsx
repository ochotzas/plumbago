import { cn } from "@plumbago/lib/cn"
import { createVelocityTracker, type Settle, settleSpring, springEasing } from "@plumbago/lib/spring"
import { ListRow } from "@plumbago/ui/island"
import { type ComponentProps, createContext, type ReactNode, type RefObject, useContext, useEffect, useMemo, useRef, useState } from "react"

const deleteWidth = 90
const snapOpenDistance = 45
const removeFraction = 0.55
const armedFraction = 0.38
const armedLimitFraction = 0.62
const flickSpeed = 900
const resistance = 5
const rightDragResistance = 0.25
const lockDistance = 8
const lockRatio = 1.2
const clickSuppressDistance = 8
const actionDelayMs = 120
const slideOutMs = 220
const collapseMs = 350
const easeIn = "cubic-bezier(0.4, 0, 1, 1)"
const fadeOutMs = 220
const blurredOut: Keyframe = { opacity: 0, filter: "blur(8px)", transform: "translateY(-4px) scale(0.98)" }
const sharp: Keyframe = { opacity: 1, filter: "blur(0px)", transform: "none" }

const tones = {
  success: { layer: "bg-success-tint", disc: "bg-success" },
  warning: { layer: "bg-warning-tint", disc: "bg-warning" },
  danger: { layer: "bg-danger-tint", disc: "bg-danger" },
  accent: { layer: "bg-accent-tint", disc: "bg-accent" },
}

export type SwipeRowTone = keyof typeof tones

export type SwipeRowAction = {
  label: string
  icon: ReactNode
  tone?: SwipeRowTone
  onAction: () => void
}

type Behavior = { onDelete?: () => void; deleteLabel?: string; action?: never } | { action: SwipeRowAction; onDelete?: never; deleteLabel?: never }

export type SwipeRowProps = Omit<ComponentProps<"div">, "className"> &
  Behavior & {
    done?: boolean
    appear?: boolean
    className?: string
  }

type Controller = { remove: () => void; close: () => void }

const SwipeRowContext = createContext<Controller | null>(null)

export function useSwipeRow(): Controller {
  const controller = useContext(SwipeRowContext)
  if (!controller) throw new Error("useSwipeRow must be used inside a SwipeRow.")
  return controller
}

export function SwipeRow({ onDelete, deleteLabel = "Delete", action, done, appear = false, className, children, ...props }: SwipeRowProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const frontRef = useRef<HTMLDivElement | null>(null)
  const controllerRef = useRef<Controller | null>(null)
  const callbacks = useRef({ onDelete, onAction: action?.onAction })
  callbacks.current = { onDelete, onAction: action?.onAction }
  const [open, setOpen] = useState(false)
  const [shifted, setShifted] = useState(false)
  const settledAction = useRef(action)
  if (!shifted) settledAction.current = action
  const shownAction = settledAction.current
  const mode = action ? "armed" : onDelete ? "delete" : "none"
  const tone = tones[shownAction?.tone ?? "success"]
  const rowApi = useMemo<Controller>(() => ({ remove: () => controllerRef.current?.remove(), close: () => controllerRef.current?.close() }), [])

  useEffect(() => {
    const root = rootRef.current
    const front = frontRef.current
    if (!root || !front || mode === "none") return
    const controller = createSwipeController({ mode, root, front, callbacks, setOpen, setShifted })
    controllerRef.current = controller.api
    return () => {
      controllerRef.current = null
      controller.dispose()
    }
  }, [mode])

  useEffect(() => {
    const root = rootRef.current
    const front = frontRef.current
    if (!appear || !root || !front) return
    const easing = springEasing(root)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const height = root.offsetHeight
    const animations = [root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: collapseMs, easing })]
    if (!reduced) {
      animations.push(root.animate([{ height: "0px" }, { height: `${height}px` }], { duration: collapseMs, easing }))
      animations.push(
        front.animate(
          [
            { filter: "blur(8px)", transform: "translateY(6px) scale(0.98)" },
            { filter: "blur(0)", transform: "none" },
          ],
          { duration: collapseMs, easing },
        ),
      )
    }
    return () => {
      for (const animation of animations) animation.cancel()
    }
  }, [appear])

  return (
    <SwipeRowContext value={rowApi}>
      <div
        ref={rootRef}
        data-slot="swipe-row"
        data-open={open ? "" : undefined}
        className={cn(
          "group/swipe relative overflow-hidden",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:pointer-events-none [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:absolute [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:inset-x-0 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:top-0 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:z-10 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:ml-4 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:h-px",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:bg-line [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:transition-opacity [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:before:duration-fast",
          "[:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:hover:before:opacity-0 [:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])+&]:data-shifted:before:opacity-0",
          "[&:hover+:is([data-slot=list-row],[data-slot=swipe-row],[data-slot=reorder-row])]:before:opacity-0",
          className,
        )}
        {...props}
      >
        {mode === "delete" && (
          <button
            type="button"
            data-slot="swipe-row-delete"
            inert={!open}
            onClick={() => controllerRef.current?.remove()}
            className="invisible absolute inset-0 flex items-center justify-end bg-danger group-data-shifted/swipe:visible pr-[22px] text-body font-semibold text-on-ink outline-none focus-visible:-outline-offset-4"
          >
            {deleteLabel}
          </button>
        )}
        {shownAction && (
          <div
            data-slot="swipe-row-action"
            aria-hidden="true"
            inert
            className={cn(
              "invisible absolute inset-0 flex items-center justify-end gap-2.5 group-data-shifted/swipe:visible pr-[18px] text-body font-semibold text-ink",
              tone.layer,
            )}
          >
            <span>{shownAction.label}</span>
            <span
              data-slot="swipe-row-disc"
              className={cn(
                "grid size-8 scale-[0.6] place-items-center rounded-full text-on-ink [&_svg]:size-4",
                "transition-[transform,background-color] duration-spring ease-spring group-data-armed/swipe:scale-[1.12] motion-reduce:scale-100 motion-reduce:group-data-armed/swipe:scale-100",
                tone.disc,
              )}
            >
              {shownAction.icon}
            </span>
          </div>
        )}
        <ListRow
          ref={frontRef}
          done={done}
          className={cn(
            "bg-surface",
            mode !== "none" && "cursor-grab touch-pan-y select-none in-data-dragging:cursor-grabbing [&:is(a,button,label)]:cursor-pointer",
          )}
          data-slot="swipe-row-front"
          data-interactive=""
        >
          {children}
        </ListRow>
      </div>
    </SwipeRowContext>
  )
}

const resistDelete = (raw: number) => {
  if (raw > 0) return raw * rightDragResistance
  if (raw < -deleteWidth) return -deleteWidth - Math.sqrt(-deleteWidth - raw) * resistance
  return raw
}

const resistArmed = (raw: number, width: number) => {
  const clamped = Math.min(0, raw)
  const limit = width * armedLimitFraction
  return clamped < -limit ? -limit - Math.sqrt(-clamped - limit) * resistance : clamped
}

type ControllerInput = {
  mode: "delete" | "armed"
  root: HTMLElement
  front: HTMLElement
  callbacks: RefObject<{ onDelete?: () => void; onAction?: () => void }>
  setOpen: (open: boolean) => void
  setShifted: (shifted: boolean) => void
}

function createSwipeController({ mode, root, front, callbacks, setOpen, setShifted }: ControllerInput) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  let x = 0
  let raw = 0
  let startX = 0
  let startY = 0
  let downX = 0
  let travel = 0
  let pointerId: number | null = null
  let locked = false
  let armed = false
  let isOpen = false
  let removing = false
  let disposed = false
  let tracker = createVelocityTracker()
  let settling: Settle | null = null
  let actionTimer: ReturnType<typeof setTimeout> | null = null
  let animations: Animation[] = []

  const paint = (value: number) => {
    x = value
    front.style.translate = value === 0 ? "" : `${value}px 0`
    const shifted = value !== 0
    if (root.hasAttribute("data-shifted") !== shifted) {
      root.toggleAttribute("data-shifted", shifted)
      setShifted(shifted)
    }
  }

  const setArmed = (next: boolean) => {
    armed = next
    root.toggleAttribute("data-armed", next)
  }

  const settleTo = (target: number, velocity: number) => {
    settling?.stop()
    if (reducedMotion.matches) {
      paint(target)
      settling = null
      return
    }
    settling = settleSpring(x, target, velocity, paint, () => {
      settling = null
    })
  }

  const closeOnOutsidePointer = (event: PointerEvent) => {
    if (event.target instanceof Node && root.contains(event.target)) return
    close()
  }

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") close()
  }

  const setOpenState = (next: boolean) => {
    if (isOpen === next) return
    isOpen = next
    setOpen(next)
    if (next) {
      document.addEventListener("pointerdown", closeOnOutsidePointer, true)
      document.addEventListener("keydown", closeOnEscape)
    } else {
      document.removeEventListener("pointerdown", closeOnOutsidePointer, true)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }

  const close = () => {
    if (removing) return
    setOpenState(false)
    settleTo(0, 0)
  }

  const finishRemoval = () => {
    if (!disposed) callbacks.current?.onDelete?.()
  }

  const remove = () => {
    if (removing) return
    removing = true
    setOpenState(false)
    settling?.stop()
    root.setAttribute("data-removing", "")
    root.style.pointerEvents = "none"
    if (reducedMotion.matches) {
      const fade = root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: slideOutMs, easing: "ease-out", fill: "forwards" })
      animations = [fade]
      fade.finished.then(finishRemoval, () => {})
      return
    }
    const collapse = (layer: Element | null) => {
      if (disposed) return
      const easing = springEasing(root)
      const shrink = root.animate([{ height: `${root.offsetHeight}px` }, { height: "0px" }], { duration: collapseMs, easing, fill: "forwards" })
      animations.push(shrink)
      if (layer) animations.push(layer.animate([sharp, blurredOut], { duration: fadeOutMs, easing: easeIn, fill: "forwards" }))
      shrink.finished.then(finishRemoval, () => {})
    }
    if (x === 0) {
      const fade = front.animate([sharp, blurredOut], { duration: fadeOutMs, easing: easeIn, fill: "forwards" })
      animations = [fade]
      fade.finished.then(
        () => collapse(null),
        () => {},
      )
      return
    }
    const width = root.offsetWidth
    const slide = front.animate([{ translate: `${x}px 0` }, { translate: `${-width}px 0` }], { duration: slideOutMs, easing: easeIn, fill: "forwards" })
    animations = [slide]
    slide.finished.then(
      () => collapse(root.querySelector("[data-slot=swipe-row-delete]")),
      () => {},
    )
  }

  const onPointerDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0 || removing) return
    settling?.stop()
    settling = null
    pointerId = event.pointerId
    startX = event.clientX - x
    startY = event.clientY
    downX = event.clientX
    travel = 0
    raw = x
    tracker = createVelocityTracker()
    tracker.add(event.clientX)
    locked = x !== 0
    if (locked) lock()
  }

  const lock = () => {
    locked = true
    if (pointerId !== null) front.setPointerCapture(pointerId)
    root.setAttribute("data-dragging", "")
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return
    if (event.pointerType === "mouse" && event.buttons === 0) {
      onPointerEnd(event)
      return
    }
    tracker.add(event.clientX)
    travel = Math.max(travel, Math.abs(event.clientX - downX))
    const dx = event.clientX - startX
    const dy = event.clientY - startY
    if (!locked) {
      if (Math.abs(dx) > lockDistance && Math.abs(dx) > Math.abs(dy) * lockRatio) lock()
      else if (Math.abs(dy) > lockDistance) {
        pointerId = null
        return
      } else return
    }
    raw = dx
    if (mode === "delete") paint(resistDelete(dx))
    else {
      paint(resistArmed(dx, root.offsetWidth))
      const nextArmed = -x > root.offsetWidth * armedFraction
      if (nextArmed !== armed) setArmed(nextArmed)
    }
  }

  const releaseDelete = (velocity: number) => {
    const width = root.offsetWidth
    if (velocity < flickSpeed && raw < -width * removeFraction) {
      remove()
      return
    }
    const snapsOpen = velocity < flickSpeed && (x < -snapOpenDistance || velocity < -flickSpeed)
    setOpenState(snapsOpen)
    settleTo(snapsOpen ? -deleteWidth : 0, velocity)
  }

  const releaseArmed = (velocity: number) => {
    const commit = armed ? velocity < flickSpeed : velocity < -flickSpeed
    setArmed(false)
    settleTo(0, velocity)
    if (commit) {
      actionTimer = setTimeout(() => {
        actionTimer = null
        callbacks.current?.onAction?.()
      }, actionDelayMs)
    }
  }

  function onPointerEnd(event: PointerEvent) {
    if (event.pointerId !== pointerId) return
    pointerId = null
    root.removeAttribute("data-dragging")
    if (!locked) return
    const velocity = event.type === "pointercancel" ? 0 : tracker.velocity()
    if (mode === "delete") releaseDelete(velocity)
    else releaseArmed(velocity)
  }

  const onClickCapture = (event: MouseEvent) => {
    const dragged = travel > clickSuppressDistance
    travel = 0
    if (dragged) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    if (isOpen) {
      event.preventDefault()
      event.stopPropagation()
      close()
    }
  }

  front.addEventListener("pointerdown", onPointerDown)
  front.addEventListener("pointermove", onPointerMove)
  window.addEventListener("pointerup", onPointerEnd, true)
  window.addEventListener("pointercancel", onPointerEnd, true)
  front.addEventListener("click", onClickCapture, true)

  return {
    api: { remove, close },
    dispose() {
      disposed = true
      settling?.stop()
      if (actionTimer) clearTimeout(actionTimer)
      for (const animation of animations) animation.cancel()
      document.removeEventListener("pointerdown", closeOnOutsidePointer, true)
      document.removeEventListener("keydown", closeOnEscape)
      front.removeEventListener("pointerdown", onPointerDown)
      front.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerEnd, true)
      window.removeEventListener("pointercancel", onPointerEnd, true)
      front.removeEventListener("click", onClickCapture, true)
      front.style.translate = ""
      root.removeAttribute("data-shifted")
      root.removeAttribute("data-armed")
      root.removeAttribute("data-dragging")
    },
  }
}
