import { Toast } from "@base-ui/react/toast"
import { cn } from "@plumbago/lib/cn"
import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react"

const shortTimeout = 2500

const manager = Toast.createToastManager()
let nextId = 0

export type ToastAction = {
  label: string
  onClick: () => void
}

export type ToastOptions = {
  title: ReactNode
  description?: ReactNode
  action?: ToastAction
  timeout?: number
}

type ToastInput = ReactNode | ToastOptions

const isOptions = (input: ToastInput): input is ToastOptions => typeof input === "object" && input !== null && !Array.isArray(input) && "title" in input

function show(input: ToastInput, type: "default" | "error") {
  const options: ToastOptions = isOptions(input) ? input : { title: input }
  nextId += 1
  const id = `plumbago-toast-${nextId}`
  manager.add({
    id,
    type,
    title: options.title,
    description: options.description,
    priority: type === "error" ? "high" : "low",
    timeout: options.timeout ?? shortTimeout,
    actionProps: options.action && {
      children: options.action.label,
      onClick: () => {
        options.action?.onClick()
        manager.close(id)
      },
    },
  })
  return id
}

export const toast = Object.assign((input: ToastInput) => show(input, "default"), {
  error: (input: ToastInput) => show(input, "error"),
  dismiss: (id?: string) => manager.close(id),
})

const mountedToasters: symbol[] = []
const toasterListeners = new Set<() => void>()

function notifyToasters() {
  for (const listener of toasterListeners) listener()
}

function subscribeToToasters(listener: () => void) {
  toasterListeners.add(listener)
  return () => {
    toasterListeners.delete(listener)
  }
}

function useIsFirstToaster() {
  const [id] = useState(() => Symbol("toaster"))

  useEffect(() => {
    mountedToasters.push(id)
    notifyToasters()
    return () => {
      mountedToasters.splice(mountedToasters.indexOf(id), 1)
      notifyToasters()
    }
  }, [id])

  return useSyncExternalStore(
    subscribeToToasters,
    () => mountedToasters[0] === id,
    () => false,
  )
}

export type ToasterProps = {
  className?: string
}

export function Toaster({ className }: ToasterProps) {
  const first = useIsFirstToaster()
  if (!first) return null

  return (
    <Toast.Provider toastManager={manager}>
      <Toast.Portal>
        <Toast.Viewport
          data-slot="toaster"
          className={cn(
            "pointer-events-none fixed inset-x-0 bottom-[calc(24px+env(safe-area-inset-bottom))] z-[60] mx-auto h-11 w-[calc(100%-40px)] max-w-[420px] outline-none",
            className,
          )}
        >
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function ToastList() {
  const { toasts } = Toast.useToastManager()
  return toasts.map((item) => (
    <Toast.Root
      key={item.id}
      toast={item}
      swipeDirection={["down", "left", "right"]}
      data-slot="toast"
      className={cn(
        "pointer-events-auto absolute inset-x-0 bottom-0 mx-auto flex w-fit max-w-full origin-bottom items-center rounded-full bg-ink text-on-ink shadow-float outline-none select-none",
        "[--gap:8px] [--peek:7px] [--scale:calc(1-var(--toast-index)*0.05)] z-[calc(100-var(--toast-index))]",
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-var(--toast-index)*var(--peek)))_scale(var(--scale))]",
        "opacity-[clamp(0,calc(2-var(--toast-index)),1)]",
        "data-expanded:opacity-100 data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-offset-y)*-1-var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y)))]",
        "[transition:transform_var(--pb-dur-spring)_var(--pb-spring),opacity_var(--pb-dur-base)_var(--pb-ease-out),filter_var(--pb-dur-spring)_var(--pb-spring)]",
        "data-starting-style:opacity-0 data-starting-style:[transform:translateY(160%)] motion-safe:data-starting-style:blur-[8px]",
        "data-ending-style:opacity-0 motion-safe:data-ending-style:blur-[8px] data-ending-style:[transition:transform_250ms_var(--pb-ease-in),opacity_250ms_var(--pb-ease-in),filter_250ms_var(--pb-ease-in)]",
        "data-ending-style:[transform:translateY(160%)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+160%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-120%))_translateY(calc(var(--toast-index)*var(--peek)*-1))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+120%))_translateY(calc(var(--toast-index)*var(--peek)*-1))]",
        "data-limited:opacity-0",
        "motion-reduce:data-starting-style:[transform:none] motion-reduce:data-ending-style:[transform:none]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      )}
    >
      <Toast.Content
        data-slot="toast-content"
        className="flex h-11 items-center gap-2.5 px-[18px] text-[15px] leading-5 font-medium whitespace-nowrap transition-opacity duration-base ease-out data-behind:opacity-0 data-expanded:opacity-100"
      >
        {item.type === "error" && <ErrorIcon />}
        <Toast.Title data-slot="toast-title" render={<span />} className="truncate" />
        <Toast.Description data-slot="toast-description" render={<span />} className="truncate opacity-70" />
        <Toast.Action
          data-slot="toast-action"
          className="relative -mr-1 ml-1.5 cursor-pointer font-semibold opacity-70 transition-opacity duration-fast ease-out after:absolute after:-inset-x-2.5 after:-inset-y-3 hover:opacity-100 focus-visible:opacity-100"
        />
      </Toast.Content>
    </Toast.Root>
  ))
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[18px] shrink-0 text-[color-mix(in_oklab,var(--color-danger)_60%,var(--color-on-ink))]">
      <circle cx="10" cy="10" r="8.25" className="fill-current" />
      <path d="M10 5.75v5" className="stroke-ink" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="10" cy="13.75" r="1.1" className="fill-ink" />
    </svg>
  )
}
