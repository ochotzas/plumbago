import { AlertDialog } from "@base-ui/react/alert-dialog"
import { Dialog } from "@base-ui/react/dialog"
import { cn } from "@plumbago/lib/cn"
import { isVisibleColor } from "@plumbago/lib/morph"
import { createVelocityTracker, type Settle, settleSpring } from "@plumbago/lib/spring"
import { Button } from "@plumbago/ui/button"
import { type ComponentProps, createContext, type ReactElement, type ReactNode, type RefObject, useCallback, useContext, useRef } from "react"

type Closer = { close: () => void }

type SheetContextValue = {
  actions: RefObject<Closer | null>
  onClosed: RefObject<(() => void) | null>
  photoSource?: RefObject<HTMLElement | null | undefined>
  trigger?: RefObject<HTMLElement | null>
}

const SheetContext = createContext<SheetContextValue | null>(null)

const flingSpeed = 700
const pullUpResistance = 4
const dragIgnoredTargets = "input, textarea, select, button, a, label, [contenteditable], [data-sheet-no-drag]"

const scrimClasses = cn(
  "fixed inset-0 z-50 bg-scrim sm:backdrop-blur-[6px] sm:[@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
  "transition-opacity duration-base ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:ease-in",
)

const mobilePanelClasses = cn(
  "max-sm:fixed max-sm:z-50 max-sm:inset-x-0 max-sm:bottom-0 max-sm:max-h-[calc(100dvh-40px)] max-sm:rounded-t-xl max-sm:px-gutter max-sm:pt-3 max-sm:pb-[calc(32px+env(safe-area-inset-bottom))]",
  "max-sm:cursor-grab max-sm:touch-none max-sm:data-scrollable:touch-pan-y max-sm:data-dragging:cursor-grabbing max-sm:data-dragging:select-none",
  "max-sm:transition-[translate,opacity] max-sm:duration-spring max-sm:ease-spring",
  "max-sm:data-starting-style:translate-y-[105%] max-sm:data-ending-style:translate-y-[105%] max-sm:data-ending-style:duration-[250ms] max-sm:data-ending-style:ease-in",
  "max-sm:motion-reduce:data-starting-style:translate-y-0 max-sm:motion-reduce:data-starting-style:opacity-0 max-sm:motion-reduce:data-ending-style:translate-y-0 max-sm:motion-reduce:data-ending-style:opacity-0",
)

const dialogShellClasses = cn(
  "group/morph max-sm:contents sm:fixed sm:top-1/2 sm:left-1/2 sm:z-50 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:[--morph-radius-end:34px] sm:[--morph-radius-start:34px]",
  "sm:before:pointer-events-none sm:before:absolute sm:before:inset-0 sm:before:rounded-(--morph-radius-end) sm:before:bg-(--morph-color-end) sm:before:shadow-float sm:before:content-['']",
  "sm:before:transition-[inset,border-radius,opacity,background-color] sm:before:duration-spring sm:before:ease-spring sm:data-[morph=fade]:before:hidden",
  "sm:has-[>[data-starting-style]]:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] sm:has-[>[data-starting-style]]:before:rounded-(--morph-radius-start) sm:has-[>[data-starting-style]]:before:bg-[var(--morph-color-start,var(--morph-color-end))] sm:has-[>[data-starting-style]]:before:transition-none",
  "sm:has-[>[data-ending-style]]:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] sm:has-[>[data-ending-style]]:before:rounded-(--morph-radius-start) sm:has-[>[data-ending-style]]:before:bg-[var(--morph-color-start,var(--morph-color-end))] sm:has-[>[data-ending-style]]:before:opacity-0",
  "sm:has-[>[data-ending-style]]:before:[transition:inset_350ms_var(--pb-ease-out),border-radius_350ms_var(--pb-ease-out),background-color_350ms_var(--pb-ease-out),opacity_80ms_linear_270ms]",
)

const dialogPanelClasses = cn(
  "sm:relative sm:max-h-[calc(100dvh-48px)] sm:w-full sm:rounded-xl sm:p-6",
  "sm:transition-[clip-path,opacity,filter,translate,scale] sm:duration-spring sm:ease-spring sm:[clip-path:inset(0_round_var(--morph-radius-end))]",
  "sm:group-data-[morph=grow]/morph:bg-transparent sm:group-data-[morph=grow]/morph:shadow-none sm:group-data-[morph=grow]/morph:[&>*]:animate-content-in",
  "sm:group-data-[morph=grow]/morph:data-starting-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_var(--morph-radius-start))] sm:group-data-[morph=grow]/morph:data-starting-style:transition-none",
  "sm:group-data-[morph=grow]/morph:data-ending-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_var(--morph-radius-start))] sm:group-data-[morph=grow]/morph:data-ending-style:opacity-0 sm:group-data-[morph=grow]/morph:data-ending-style:blur-[4px]",
  "sm:group-data-[morph=grow]/morph:data-ending-style:[transition:clip-path_350ms_var(--pb-ease-out),opacity_140ms_var(--pb-ease-out),filter_140ms_var(--pb-ease-out)]",
  "sm:group-data-[morph=fade]/morph:[clip-path:none]",
  "sm:group-data-[morph=fade]/morph:data-starting-style:translate-y-[4%] sm:group-data-[morph=fade]/morph:data-starting-style:scale-96 sm:group-data-[morph=fade]/morph:data-starting-style:opacity-0 sm:group-data-[morph=fade]/morph:motion-safe:data-starting-style:blur-[8px]",
  "sm:group-data-[morph=fade]/morph:data-ending-style:-translate-y-1 sm:group-data-[morph=fade]/morph:data-ending-style:scale-96 sm:group-data-[morph=fade]/morph:data-ending-style:opacity-0 sm:group-data-[morph=fade]/morph:motion-safe:data-ending-style:blur-[8px]",
  "sm:group-data-[morph=fade]/morph:data-ending-style:duration-[220ms] sm:group-data-[morph=fade]/morph:data-ending-style:ease-in",
  "sm:group-data-[morph=fade]/morph:motion-reduce:data-starting-style:translate-y-0 sm:group-data-[morph=fade]/morph:motion-reduce:data-starting-style:scale-100 sm:group-data-[morph=fade]/morph:motion-reduce:data-ending-style:translate-y-0 sm:group-data-[morph=fade]/morph:motion-reduce:data-ending-style:scale-100",
)

const closeHitArea = "after:absolute after:-inset-1.5"

const photoSourceSelector = "[data-sheet-photo-source], [data-slot=list-row-thumb]"
const photoGhostLayer = 60
const photoInViewTolerance = 8

export type SheetProps = Dialog.Root.Props & {
  photoSource?: HTMLElement | null
}

export function Sheet({ actionsRef, onOpenChangeComplete, photoSource, ...props }: SheetProps) {
  const ownActions = useRef<Dialog.Root.Actions | null>(null)
  const onClosed = useRef<(() => void) | null>(null)
  const photoSourceRef = useRef(photoSource)
  photoSourceRef.current = photoSource
  const trigger = useRef<HTMLElement | null>(null)
  const actions = actionsRef ?? ownActions
  const handleOpenChangeComplete = (open: boolean) => {
    if (!open) {
      onClosed.current?.()
      trigger.current = null
    }
    onOpenChangeComplete?.(open)
  }
  return (
    <SheetContext value={{ actions, onClosed, photoSource: photoSourceRef, trigger }}>
      <Dialog.Root actionsRef={actions} onOpenChangeComplete={handleOpenChangeComplete} {...props} />
    </SheetContext>
  )
}

export type SheetPushBackProps = Omit<ComponentProps<"div">, "className"> & { className?: string }

export function SheetPushBack({ className, children, ...props }: SheetPushBackProps) {
  return (
    <div data-slot="sheet-push-back" className="bg-black" {...props}>
      <div
        data-slot="sheet-push-back-screen"
        className={cn(
          "relative origin-top overflow-clip bg-bg",
          "max-sm:transition-[transform,border-radius] max-sm:duration-spring max-sm:ease-spring",
          "max-sm:in-data-sheet-open:[transform:translateY(14px)_scale(0.92)] max-sm:in-data-sheet-open:rounded-[26px]",
          "max-sm:motion-reduce:in-data-sheet-open:transform-none max-sm:motion-reduce:in-data-sheet-open:rounded-none max-sm:motion-reduce:duration-base",
          className,
        )}
      >
        {children}
        <div
          data-slot="sheet-push-back-dim"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 bg-black opacity-0 max-sm:transition-opacity max-sm:duration-spring max-sm:ease-spring max-sm:in-data-sheet-open:opacity-25 max-sm:motion-reduce:duration-base"
        />
      </div>
    </div>
  )
}

export type SheetTriggerProps = Omit<Dialog.Trigger.Props, "className"> & { className?: string }

export function SheetTrigger({ className, onClick, ...props }: SheetTriggerProps) {
  const context = useContext(SheetContext)
  return (
    <Dialog.Trigger
      data-slot="sheet-trigger"
      className={className}
      onClick={(event) => {
        if (context?.trigger) context.trigger.current = event.currentTarget
        onClick?.(event)
      }}
      {...props}
    />
  )
}

export type SheetContentProps = Omit<Dialog.Popup.Props, "className" | "title"> & {
  title?: ReactNode
  description?: ReactNode
  showClose?: boolean
  className?: string
}

export function SheetContent({ title, description, showClose = true, className, children, ...props }: SheetContentProps) {
  const context = useContext(SheetContext)
  const { scrimRef, panelRef } = useDragToDismiss(context)
  return (
    <Dialog.Portal>
      <Dialog.Backdrop ref={scrimRef} data-slot="sheet-scrim" className={scrimClasses} />
      <DialogShell triggerRef={context?.trigger} className="sm:w-[min(440px,calc(100%-48px))] sm:[--morph-color-end:var(--pb-bg)]">
        <Dialog.Popup
          {...props}
          ref={panelRef}
          data-slot="sheet"
          className={cn(
            "group/sheet [--pb-fill-field:var(--pb-surface)] [--pb-fill-secondary:var(--pb-track)] flex flex-col overflow-y-auto overscroll-contain bg-bg text-ink shadow-float outline-none",
            mobilePanelClasses,
            dialogPanelClasses,
            className,
          )}
        >
          <div
            data-slot="sheet-grabber"
            aria-hidden="true"
            className="relative z-10 mx-auto mb-4 h-[5px] w-9 shrink-0 touch-none rounded-full bg-track group-has-data-[slot=sheet-photo]/sheet:bg-surface/80 sm:hidden"
          />
          {title !== undefined && (
            <SheetHeader showClose={showClose}>
              <SheetTitle>{title}</SheetTitle>
              {description !== undefined && <SheetDescription>{description}</SheetDescription>}
            </SheetHeader>
          )}
          {children}
        </Dialog.Popup>
      </DialogShell>
    </Dialog.Portal>
  )
}

type DialogShellProps = {
  triggerRef?: RefObject<HTMLElement | null>
  className: string
  children: ReactNode
}

function DialogShell({ triggerRef, className, children }: DialogShellProps) {
  const shellRef = useDialogMorph(triggerRef)
  return (
    <div ref={shellRef} data-slot="dialog-shell" className={cn(dialogShellClasses, className)}>
      {children}
    </div>
  )
}

export type SheetPhotoProps = Omit<ComponentProps<"div">, "className"> & { className?: string }

export function SheetPhoto({ className, ...props }: SheetPhotoProps) {
  return (
    <div
      data-slot="sheet-photo"
      className={cn(
        "relative mb-4 aspect-[16/10] shrink-0 overflow-hidden bg-track [&_img]:pointer-events-none [&_img]:size-full [&_img]:object-cover [&_img]:select-none max-sm:-mx-gutter max-sm:-mt-[33px] sm:-mx-6 sm:-mt-6",
        className,
      )}
      {...props}
    />
  )
}

export type SheetHeaderProps = Omit<ComponentProps<"div">, "className"> & {
  showClose?: boolean
  className?: string
}

export function SheetHeader({ showClose = true, className, children, ...props }: SheetHeaderProps) {
  return (
    <div data-slot="sheet-header" className={cn("mb-5 flex shrink-0 items-start gap-3 max-sm:touch-none", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pt-[5px]">{children}</div>
      {showClose && (
        <Dialog.Close
          data-slot="sheet-close"
          aria-label="Close"
          render={<Button variant="secondary" size="icon-sm" className={cn("size-8 [&_svg]:size-4", closeHitArea)} />}
        >
          <CloseIcon />
        </Dialog.Close>
      )}
    </div>
  )
}

export type SheetTitleProps = Omit<Dialog.Title.Props, "className"> & { className?: string }

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return <Dialog.Title data-slot="sheet-title" className={cn("text-headline font-semibold text-ink", className)} {...props} />
}

export type SheetDescriptionProps = Omit<Dialog.Description.Props, "className"> & { className?: string }

export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return <Dialog.Description data-slot="sheet-description" className={cn("text-footnote text-ink-2", className)} {...props} />
}

export type SheetFooterProps = Omit<ComponentProps<"div">, "className"> & { className?: string }

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return <div data-slot="sheet-footer" className={cn("mt-6 flex shrink-0 flex-col gap-2 *:w-full", className)} {...props} />
}

export type SheetCloseProps = Omit<Dialog.Close.Props, "className"> & { className?: string }

export function SheetClose({ className, ...props }: SheetCloseProps) {
  return <Dialog.Close data-slot="sheet-close" className={className} {...props} />
}

export type ConfirmDialogProps = Omit<AlertDialog.Root.Props, "children"> & {
  trigger?: ReactElement
  title: ReactNode
  description?: ReactNode
  confirmLabel: ReactNode
  cancelLabel?: ReactNode
  onConfirm: () => void
  className?: string
}

export function ConfirmDialog({ trigger, title, description, confirmLabel, cancelLabel = "Cancel", onConfirm, className, ...props }: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const ownActions = useRef<AlertDialog.Root.Actions | null>(null)
  const onClosed = useRef<(() => void) | null>(null)
  const { actionsRef, onOpenChangeComplete, ...rootProps } = props
  const actions = actionsRef ?? ownActions
  const handleOpenChangeComplete = (open: boolean) => {
    if (!open) onClosed.current?.()
    onOpenChangeComplete?.(open)
  }
  return (
    <AlertDialog.Root actionsRef={actions} onOpenChangeComplete={handleOpenChangeComplete} {...rootProps}>
      {trigger && (
        <AlertDialog.Trigger
          data-slot="confirm-dialog-trigger"
          render={trigger}
          onClick={(event) => {
            triggerRef.current = event.currentTarget
          }}
        />
      )}
      <AlertDialog.Portal>
        <ConfirmPanel actions={actions} onClosed={onClosed} cancelRef={cancelRef} triggerRef={triggerRef} className={className}>
          <AlertDialog.Title data-slot="confirm-dialog-title" className="text-headline font-semibold text-ink">
            {title}
          </AlertDialog.Title>
          {description !== undefined && (
            <AlertDialog.Description data-slot="confirm-dialog-description" className="text-body text-ink-2">
              {description}
            </AlertDialog.Description>
          )}
          <div className="mt-4 flex flex-col gap-2">
            <AlertDialog.Close render={<Button variant="destructive-solid" size="lg" className="w-full" />} onClick={onConfirm}>
              {confirmLabel}
            </AlertDialog.Close>
            <AlertDialog.Close ref={cancelRef} render={<Button variant="plain" className="w-full" />}>
              {cancelLabel}
            </AlertDialog.Close>
          </div>
        </ConfirmPanel>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

type ConfirmPanelProps = {
  actions: RefObject<Closer | null>
  onClosed: RefObject<(() => void) | null>
  cancelRef: RefObject<HTMLButtonElement | null>
  triggerRef: RefObject<HTMLElement | null>
  className?: string
  children: ReactNode
}

function ConfirmPanel({ actions, onClosed, cancelRef, triggerRef, className, children }: ConfirmPanelProps) {
  const { scrimRef, panelRef } = useDragToDismiss({ actions, onClosed })
  return (
    <>
      <AlertDialog.Backdrop ref={scrimRef} data-slot="confirm-dialog-scrim" className={scrimClasses} />
      <DialogShell triggerRef={triggerRef} className="sm:w-[min(400px,calc(100%-48px))] sm:[--morph-color-end:var(--pb-surface)]">
        <AlertDialog.Popup
          ref={panelRef}
          data-slot="confirm-dialog"
          initialFocus={cancelRef}
          className={cn("on-surface flex flex-col gap-2 bg-surface text-ink shadow-float outline-none", mobilePanelClasses, dialogPanelClasses, className)}
        >
          <div data-slot="confirm-dialog-grabber" aria-hidden="true" className="mx-auto mb-2 h-[5px] w-9 shrink-0 touch-none rounded-full bg-track sm:hidden" />
          {children}
        </AlertDialog.Popup>
      </DialogShell>
    </>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

type Rect = { x: number; y: number; w: number; h: number }

const rectOf = (element: Element): Rect => {
  const rect = element.getBoundingClientRect()
  return { x: rect.left, y: rect.top, w: rect.width, h: rect.height }
}

const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress

const lerpRect = (from: Rect, to: Rect, progress: number): Rect => ({
  x: lerp(from.x, to.x, progress),
  y: lerp(from.y, to.y, progress),
  w: lerp(from.w, to.w, progress),
  h: lerp(from.h, to.h, progress),
})

const cornerRadius = (element: Element) => Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0

function findPhotoSource(origin: HTMLElement | null | undefined) {
  if (!origin?.isConnected) return null
  return origin.matches(photoSourceSelector) ? origin : origin.querySelector<HTMLElement>(photoSourceSelector)
}

type PhotoFlight = {
  close: () => void
  grab: () => void
  abort: () => void
}

function startPhotoFlight(panel: HTMLElement, source: HTMLElement, photo: HTMLElement, image: HTMLImageElement): PhotoFlight {
  const base = { w: photo.offsetWidth, h: photo.offsetHeight }
  const sourceRadius = cornerRadius(source)
  const photoRadius = cornerRadius(panel)
  let lastSource = rectOf(source)
  let lastPhoto = rectOf(photo)
  let progress = 0
  let ghost: HTMLImageElement | null = null
  let settling: Settle | null = null
  let closing = false

  const setPhotoVisible = (visible: boolean) => {
    photo.style.visibility = visible ? "" : "hidden"
  }

  const setSourceVisible = (visible: boolean) => {
    source.style.visibility = visible ? "" : "hidden"
  }

  const readRects = () => {
    if (source.isConnected) lastSource = rectOf(source)
    if (photo.isConnected) lastPhoto = rectOf(photo)
  }

  const place = () => {
    if (!ghost) return
    readRects()
    const t = Math.min(1, Math.max(0, progress))
    const rect = lerpRect(lastSource, lastPhoto, t)
    const scale = Math.max(rect.w / base.w, rect.h / base.h)
    const cropX = (base.w * scale - rect.w) / 2
    const cropY = (base.h * scale - rect.h) / 2
    const top = lerp(sourceRadius, photoRadius, t) / scale
    const bottom = lerp(sourceRadius, 0, t) / scale
    ghost.style.transform = `translate(${rect.x - cropX}px, ${rect.y - cropY}px) scale(${scale})`
    ghost.style.clipPath = `inset(${cropY / scale}px ${cropX / scale}px round ${top}px ${top}px ${bottom}px ${bottom}px)`
  }

  const addGhost = () => {
    const clone = image.cloneNode() as HTMLImageElement
    clone.removeAttribute("class")
    clone.removeAttribute("id")
    clone.alt = ""
    clone.setAttribute("aria-hidden", "true")
    clone.setAttribute("data-slot", "sheet-photo-ghost")
    Object.assign(clone.style, {
      position: "fixed",
      left: "0",
      top: "0",
      margin: "0",
      maxWidth: "none",
      width: `${base.w}px`,
      height: `${base.h}px`,
      objectFit: "cover",
      transformOrigin: "0 0",
      pointerEvents: "none",
      willChange: "transform, clip-path",
      zIndex: String(photoGhostLayer),
    })
    document.body.appendChild(clone)
    ghost = clone
  }

  const dropGhost = () => {
    settling?.stop()
    settling = null
    ghost?.remove()
    ghost = null
  }

  const flyTo = (target: number, onLanded: () => void) => {
    settling?.stop()
    settling = settleSpring(
      progress,
      target,
      0,
      (value) => {
        progress = value
        place()
      },
      () => {
        progress = target
        if (target === 1) followUntilStill(onLanded)
        else {
          dropGhost()
          onLanded()
        }
      },
      { restSpeed: 0.002, restDistance: 0.001 },
    )
  }

  const followUntilStill = (onLanded: () => void) => {
    let previous = lastPhoto
    let frame = 0
    const step = () => {
      place()
      const moved = Math.abs(lastPhoto.x - previous.x) + Math.abs(lastPhoto.y - previous.y) + Math.abs(lastPhoto.w - previous.w)
      previous = lastPhoto
      frame += 1
      if (moved > 0.05 && frame < 60) {
        settling = { stop: () => cancelAnimationFrame(handle) }
        handle = requestAnimationFrame(step)
        return
      }
      dropGhost()
      onLanded()
    }
    let handle = requestAnimationFrame(step)
    settling = { stop: () => cancelAnimationFrame(handle) }
  }

  setPhotoVisible(false)
  setSourceVisible(false)
  addGhost()
  place()
  flyTo(1, () => setPhotoVisible(true))

  return {
    grab() {
      if (closing || !ghost) return
      dropGhost()
      progress = 1
      setPhotoVisible(true)
    },
    close() {
      if (closing) return
      closing = true
      const stillInView = !photo.isConnected || rectOf(photo).y >= rectOf(panel).y - photoInViewTolerance
      if (!stillInView) {
        dropGhost()
        setPhotoVisible(true)
        setSourceVisible(true)
        return
      }
      setPhotoVisible(false)
      if (!ghost) {
        progress = 1
        addGhost()
      }
      place()
      flyTo(0, () => setSourceVisible(true))
    },
    abort() {
      if (closing) return
      dropGhost()
      setPhotoVisible(true)
      setSourceVisible(true)
    },
  }
}

const root = () => document.documentElement

const pushBackFade = 0.25
const pushBackLift = 14
const pushBackShrink = 0.08
const layerReleaseDelay = 500

const layerTimers = new WeakMap<HTMLElement, number>()

const holdLayer = (element: HTMLElement) => {
  window.clearTimeout(layerTimers.get(element))
  element.style.willChange = "transform"
}

const releaseLayer = (element: HTMLElement, delay = layerReleaseDelay) => {
  window.clearTimeout(layerTimers.get(element))
  layerTimers.set(
    element,
    window.setTimeout(() => {
      element.style.willChange = ""
    }, delay),
  )
}

type PushBackLayers = { screens: HTMLElement[]; dims: HTMLElement[] }

const findPushBackLayers = (): PushBackLayers => ({
  screens: Array.from(document.querySelectorAll<HTMLElement>("[data-slot=sheet-push-back-screen]")),
  dims: Array.from(document.querySelectorAll<HTMLElement>("[data-slot=sheet-push-back-dim]")),
})

const setPushBackActive = (active: boolean) => root().toggleAttribute("data-sheet-open", active)

const pushBackTransform = (progress: number) => `translateY(${progress * pushBackLift}px) scale(${1 - progress * pushBackShrink})`

const writePushBack = ({ screens, dims }: PushBackLayers, progress: number) => {
  const transform = pushBackTransform(progress)
  const opacity = String(progress * pushBackFade)
  for (const screen of screens) screen.style.transform = transform
  for (const dim of dims) dim.style.opacity = opacity
}

const freezePushBack = ({ screens, dims }: PushBackLayers) => {
  for (const element of [...screens, ...dims]) {
    holdLayer(element)
    element.style.transition = "none"
  }
}

const unwindPushBack = (layers: PushBackLayers, radiusTransition = "") => {
  for (const screen of layers.screens) {
    screen.style.transition = radiusTransition
    screen.style.borderRadius = "0px"
  }
  for (const dim of layers.dims) dim.style.transition = ""
  writePushBack(layers, 0)
}

const clearPushBack = ({ screens, dims }: PushBackLayers) => {
  for (const screen of screens) {
    screen.style.transition = ""
    screen.style.transform = ""
    screen.style.borderRadius = ""
    releaseLayer(screen)
  }
  for (const dim of dims) {
    dim.style.transition = ""
    dim.style.opacity = ""
    releaseLayer(dim)
  }
}

const resistPullUp = (offset: number) => (offset >= 0 ? offset : -Math.sqrt(-offset) * pullUpResistance)

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"
const compactQuery = "(max-width: 639.98px)"

function growTarget(trigger: HTMLElement | null | undefined) {
  if (!trigger?.isConnected || trigger.closest("[inert]")) return null
  if (window.matchMedia(reducedMotionQuery).matches) return null
  const rect = trigger.getBoundingClientRect()
  const visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth
  return visible ? rect : null
}

function applyMorph(shell: HTMLElement, trigger: HTMLElement | null | undefined) {
  const target = growTarget(trigger)
  if (!target || !trigger) {
    shell.dataset.morph = "fade"
    return
  }
  const box = shell.getBoundingClientRect()
  const capsuleRadius = Math.min(target.width, target.height) / 2
  const radius = Math.min(Number.parseFloat(getComputedStyle(trigger).borderTopLeftRadius) || 0, capsuleRadius)
  shell.style.setProperty("--morph-top", `${target.top - box.top}px`)
  shell.style.setProperty("--morph-right", `${box.right - target.right}px`)
  shell.style.setProperty("--morph-bottom", `${box.bottom - target.bottom}px`)
  shell.style.setProperty("--morph-left", `${target.left - box.left}px`)
  shell.style.setProperty("--morph-radius-start", `${radius}px`)
  const color = getComputedStyle(trigger).backgroundColor
  if (isVisibleColor(color)) shell.style.setProperty("--morph-color-start", color)
  else shell.style.removeProperty("--morph-color-start")
  shell.dataset.morph = "grow"
}

function useDialogMorph(triggerRef: RefObject<HTMLElement | null> | undefined) {
  return useCallback(
    (shell: HTMLDivElement | null) => {
      if (!shell) return
      if (window.matchMedia(compactQuery).matches) {
        shell.dataset.morph = "fade"
        return
      }
      applyMorph(shell, triggerRef?.current)
      const popup = shell.querySelector('[role="dialog"], [role="alertdialog"]')
      if (!popup) return
      const observer = new MutationObserver(() => {
        if (popup.hasAttribute("data-ending-style")) applyMorph(shell, triggerRef?.current)
      })
      observer.observe(popup, { attributes: true, attributeFilter: ["data-ending-style"] })
      return () => observer.disconnect()
    },
    [triggerRef],
  )
}

function useDragToDismiss(context: SheetContextValue | null) {
  const scrim = useRef<HTMLDivElement | null>(null)
  const contextRef = useRef(context)
  contextRef.current = context

  const scrimRef = useCallback((element: HTMLDivElement | null) => {
    scrim.current = element
  }, [])

  const panelRef = useCallback((panel: HTMLDivElement | null) => {
    if (!panel) return
    const compact = window.matchMedia(compactQuery)
    const reducedMotion = window.matchMedia(reducedMotionQuery)
    const pushBack = compact.matches ? findPushBackLayers() : { screens: [], dims: [] }
    let pointerId: number | null = null
    let startY = 0
    let offset = 0
    let height = 0
    let pendingY: number | null = null
    let paintFrame = 0
    let tracker = createVelocityTracker()
    let settling: Settle | null = null

    const paint = (y: number) => {
      const progress = Math.min(1, Math.max(0, y / height))
      panel.style.translate = `0 ${y}px`
      if (scrim.current) scrim.current.style.opacity = String(1 - progress)
      writePushBack(pushBack, 1 - progress)
    }

    const schedulePaint = (y: number) => {
      pendingY = y
      if (paintFrame) return
      paintFrame = requestAnimationFrame(() => {
        paintFrame = 0
        if (pendingY === null) return
        paint(pendingY)
        pendingY = null
      })
    }

    const cancelScheduledPaint = () => {
      cancelAnimationFrame(paintFrame)
      paintFrame = 0
      pendingY = null
    }

    const freezeStyles = () => {
      holdLayer(panel)
      panel.style.transition = "none"
      if (scrim.current) scrim.current.style.transition = "none"
      freezePushBack(pushBack)
    }

    const reset = () => {
      cancelScheduledPaint()
      panel.style.transition = ""
      panel.style.translate = ""
      releaseLayer(panel)
      if (scrim.current) {
        scrim.current.style.transition = ""
        scrim.current.style.opacity = ""
      }
      clearPushBack(pushBack)
    }

    const close = () => {
      const actions = contextRef.current?.actions.current
      if (actions) actions.close()
      else reset()
    }

    if (contextRef.current)
      contextRef.current.onClosed.current = () => {
        reset()
        setPushBackActive(false)
      }

    const startFlight = () => {
      if (reducedMotion.matches) return null
      const photo = panel.querySelector<HTMLElement>("[data-slot=sheet-photo]")
      const source = findPhotoSource(contextRef.current?.photoSource?.current ?? contextRef.current?.trigger?.current)
      if (!photo || !source) return null
      const loaded = (image: HTMLImageElement | null | undefined) => (image?.complete && image.naturalWidth > 0 ? image : null)
      const image = loaded(photo.querySelector("img")) ?? loaded(source instanceof HTMLImageElement ? source : source.querySelector("img"))
      return image ? startPhotoFlight(panel, source, photo, image) : null
    }
    let flight: PhotoFlight | null = null
    let flightStarted = false
    const waitingPhoto = reducedMotion.matches ? null : panel.querySelector<HTMLElement>("[data-slot=sheet-photo]")
    if (waitingPhoto) waitingPhoto.style.visibility = "hidden"
    const releaseWaitingPhoto = () => {
      if (waitingPhoto && !flight) waitingPhoto.style.visibility = ""
    }
    const flightFrame = requestAnimationFrame(() => {
      flightStarted = true
      if (!panel.hasAttribute("data-ending-style")) flight = startFlight()
      releaseWaitingPhoto()
    })

    const pushBackWhileOpen = new MutationObserver(() => {
      if (!panel.hasAttribute("data-ending-style")) return
      flight?.close()
      if (panel.hasAttribute("data-dragging")) return
      holdLayer(panel)
      releaseLayer(panel, 400)
      unwindPushBack(pushBack)
    })
    pushBackWhileOpen.observe(panel, { attributes: true, attributeFilter: ["data-ending-style"] })
    if (compact.matches) {
      setPushBackActive(true)
      holdLayer(panel)
      releaseLayer(panel)
      for (const element of [...pushBack.screens, ...pushBack.dims]) {
        holdLayer(element)
        releaseLayer(element)
      }
    }

    const markScrollable = () => {
      panel.toggleAttribute("data-scrollable", panel.scrollHeight > panel.clientHeight + 1)
    }
    const sizeObserver = new ResizeObserver(markScrollable)
    sizeObserver.observe(panel)
    for (const child of Array.from(panel.children)) sizeObserver.observe(child)

    const onPointerDown = (event: PointerEvent) => {
      if (!compact.matches || !event.isPrimary || event.button !== 0) return
      if (panel.hasAttribute("data-ending-style")) return
      if (event.target instanceof Element && event.target.closest(dragIgnoredTargets)) return
      if (panel.scrollTop > 0) return
      settling?.stop()
      settling = null
      height = panel.offsetHeight
      const visibleOffset = Math.max(0, panel.getBoundingClientRect().top - panel.offsetTop)
      offset = visibleOffset
      startY = event.clientY - visibleOffset
      tracker = createVelocityTracker()
      tracker.add(event.clientY)
      pointerId = event.pointerId
      flight?.grab()
      panel.setPointerCapture(event.pointerId)
      panel.setAttribute("data-dragging", "")
      freezeStyles()
      paint(visibleOffset)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return
      tracker.add(event.clientY)
      offset = event.clientY - startY
      schedulePaint(resistPullUp(offset))
    }

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return
      pointerId = null
      cancelScheduledPaint()
      panel.removeAttribute("data-dragging")
      const velocity = tracker.velocity()
      const flungDown = velocity > flingSpeed
      const pulledFarEnough = offset > height / 3 && velocity > -flingSpeed
      const dismiss = event.type === "pointerup" && (flungDown || pulledFarEnough)
      const from = resistPullUp(offset)
      if (dismiss) {
        flight?.close()
        for (const screen of pushBack.screens) {
          screen.style.transition = "border-radius 250ms var(--pb-ease-out)"
          screen.style.borderRadius = "0px"
        }
      }
      if (reducedMotion.matches) {
        if (dismiss) {
          unwindPushBack(pushBack)
          close()
        } else {
          reset()
        }
        return
      }
      settling = settleSpring(
        from,
        dismiss ? height + 24 : 0,
        velocity,
        paint,
        () => {
          settling = null
          if (dismiss) close()
          else reset()
        },
        { stopPastTarget: dismiss },
      )
    }

    panel.addEventListener("pointerdown", onPointerDown)
    panel.addEventListener("pointermove", onPointerMove)
    panel.addEventListener("pointerup", onPointerEnd)
    panel.addEventListener("pointercancel", onPointerEnd)
    return () => {
      settling?.stop()
      if (!flightStarted) cancelAnimationFrame(flightFrame)
      releaseWaitingPhoto()
      flight?.abort()
      pushBackWhileOpen.disconnect()
      cancelScheduledPaint()
      clearPushBack(pushBack)
      setPushBackActive(false)
      sizeObserver.disconnect()
      panel.removeEventListener("pointerdown", onPointerDown)
      panel.removeEventListener("pointermove", onPointerMove)
      panel.removeEventListener("pointerup", onPointerEnd)
      panel.removeEventListener("pointercancel", onPointerEnd)
    }
  }, [])

  return { scrimRef, panelRef }
}
