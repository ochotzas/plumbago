import { Popover } from "@base-ui/react/popover"
import { BlurSwap } from "@plumbago/lib/blur-swap"
import { cn } from "@plumbago/lib/cn"
import { morphColor, morphFromTrigger, morphPanel } from "@plumbago/lib/morph"
import { Button } from "@plumbago/ui/button"
import { type ComponentProps, type KeyboardEvent, type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"

const ROW = 40
const DAY = 24 * 60
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/
const LOOP_ROWS_EACH_SIDE = 40
const MOUSE_NOTCH_DELTA = 50
const NOTCH_INTERVAL_MS = 60

type WheelItem = { label: string; disabled: boolean }

function parseTime(time: string | null | undefined) {
  const match = time ? TIME_PATTERN.exec(time) : null
  return match ? Number(match[1]) * 60 + Number(match[2]) : null
}

function formatTime(total: number) {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

function nearest(target: number, pool: number[]) {
  return pool.reduce((best, candidate) => (Math.abs(candidate - target) < Math.abs(best - target) ? candidate : best), pool[0] ?? target)
}

function usesTwelveHours(locale: string | undefined) {
  const cycle = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hourCycle
  return cycle === "h12" || cycle === "h11"
}

export type TimePickerProps = Omit<ComponentProps<"button">, "className" | "children" | "value" | "defaultValue" | "onChange" | "type" | "name"> & {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  name?: string
  minuteStep?: number
  min?: string
  max?: string
  locale?: string
  hourCycle?: 12 | 24
  placeholder?: ReactNode
  footnote?: ReactNode
  className?: string
}

export function TimePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  name,
  minuteStep = 5,
  min,
  max,
  locale,
  hourCycle,
  placeholder = "Select a time",
  footnote,
  disabled,
  className,
  ...props
}: TimePickerProps) {
  const [innerValue, setInnerValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const value = valueProp !== undefined ? valueProp : innerValue
  const twelveHours = hourCycle ? hourCycle === 12 : usesTwelveHours(locale)

  const minutes = useMemo(() => Array.from({ length: Math.ceil(60 / Math.max(1, minuteStep)) }, (_, i) => i * Math.max(1, minuteStep)), [minuteStep])
  const minTotal = parseTime(min) ?? 0
  const maxTotal = parseTime(max) ?? DAY - 1
  const allowed = (total: number) => total >= minTotal && total <= maxTotal
  const candidates = useMemo(
    () =>
      Array.from({ length: 24 }, (_, h) => minutes.map((m) => h * 60 + m))
        .flat()
        .filter((t) => t >= minTotal && t <= maxTotal),
    [minutes, minTotal, maxTotal],
  )

  const parsed = parseTime(value)
  const current = parsed ?? nearest(12 * 60, candidates)
  const hour24 = Math.floor(current / 60)
  const minuteIndex = minutes.indexOf(nearest(current % 60, minutes))
  const period = hour24 >= 12 ? 1 : 0

  const commit = (total: number) => {
    const next = formatTime(total)
    if (valueProp === undefined) setInnerValue(next)
    if (next !== value) onValueChange?.(next)
  }

  const hourItems: WheelItem[] = Array.from({ length: twelveHours ? 12 : 24 }, (_, i) => {
    const h24 = twelveHours ? i + 12 * period : i
    return {
      label: twelveHours ? String(i === 0 ? 12 : i) : String(i).padStart(2, "0"),
      disabled: !minutes.some((m) => allowed(h24 * 60 + m)),
    }
  })
  const minuteItems: WheelItem[] = minutes.map((m) => ({ label: String(m).padStart(2, "0"), disabled: !allowed(hour24 * 60 + m) }))
  const periodItems: WheelItem[] = ["AM", "PM"].map((label, p) => ({ label, disabled: !candidates.some((t) => Math.floor(t / 720) === p) }))

  const chooseHour = (index: number) => {
    const h24 = twelveHours ? index + 12 * period : index
    const inHour = minutes.map((m) => h24 * 60 + m).filter(allowed)
    commit(nearest(h24 * 60 + (minutes[minuteIndex] ?? 0), inHour))
  }
  const chooseMinute = (index: number) => commit(hour24 * 60 + (minutes[index] ?? 0))
  const choosePeriod = (index: number) => {
    const pool = candidates.filter((t) => Math.floor(t / 720) === index)
    commit(nearest(current + (index - period) * 720, pool))
  }
  const finish = () => {
    if (parsed === null) commit(current)
    setOpen(false)
  }

  const display =
    parsed === null
      ? null
      : new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hourCycle: twelveHours ? "h12" : "h23" }).format(
          new Date(2000, 0, 1, hour24, parsed % 60),
        )

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        data-slot="time-picker"
        disabled={disabled}
        className={cn(
          "flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-md bg-fill-field pr-3 pl-4 text-left text-body text-ink tabular-nums select-none [-webkit-tap-highlight-color:transparent]",
          "transition-shadow duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-popup-open:ring-2 data-popup-open:ring-accent",
          "data-disabled:cursor-default data-disabled:opacity-40",
          className,
        )}
        {...props}
      >
        <span data-slot="time-picker-value" className="min-w-0 flex-1 truncate">
          {display === null && typeof placeholder !== "string" ? (
            <span className="text-ink-3">{placeholder}</span>
          ) : (
            <BlurSwap text={display ?? String(placeholder)} muted={display === null} />
          )}
        </span>
        <ClockIcon />
      </Popover.Trigger>
      {name && <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />}
      <Popover.Portal>
        <Popover.Positioner
          ref={morphColor}
          data-slot="time-picker-positioner"
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={8}
          className={cn(morphFromTrigger, "z-50 outline-none [--morph-radius-start:var(--pb-radius-md)] [--morph-shape-start:squircle]")}
        >
          <Popover.Popup
            data-slot="time-picker-content"
            aria-label="Choose a time"
            className={cn("w-[min(232px,var(--available-width))] rounded-md p-2.5 text-ink outline-none", morphPanel)}
          >
            <div className="relative grid items-center" style={{ gridTemplateColumns: twelveHours ? "1fr auto 1fr 1fr" : "1fr auto 1fr" }}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -mt-5 h-10 rounded-sm bg-press" />
              <Wheel loop label="Hour" items={hourItems} index={twelveHours ? hour24 % 12 : hour24} onIndexChange={chooseHour} onEnter={finish} />
              <span aria-hidden="true" className="relative px-1 pb-0.5 text-[20px] font-semibold text-ink">
                :
              </span>
              <Wheel loop label="Minutes" items={minuteItems} index={minuteIndex} onIndexChange={chooseMinute} onEnter={finish} />
              {twelveHours && <Wheel label="AM or PM" items={periodItems} index={period} onIndexChange={choosePeriod} onEnter={finish} />}
            </div>
            <div className={cn("mt-2 flex items-center gap-2 px-1 pt-2 shadow-[inset_0_1px_0_var(--pb-line)]", footnote ? "justify-between" : "justify-end")}>
              {footnote && <span className="text-footnote text-ink-2">{footnote}</span>}
              <Button
                variant="plain"
                size="sm"
                className="relative -mr-3 h-8 shrink-0 px-3 text-accent after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']"
                onClick={finish}
              >
                Done
              </Button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

type WheelProps = {
  label: string
  items: WheelItem[]
  index: number
  loop?: boolean
  onIndexChange: (index: number) => void
  onEnter: () => void
}

function wrap(value: number, length: number) {
  return ((value % length) + length) % length
}

function distance(from: number, to: number, length: number, loop: boolean) {
  const direct = Math.abs(from - to)
  return loop ? Math.min(direct, length - direct) : direct
}

function nearestEnabled(items: WheelItem[], target: number, loop: boolean) {
  const length = items.length
  const anchor = loop ? wrap(target, length) : Math.max(0, Math.min(length - 1, target))
  const enabled = items.map((item, i) => (item.disabled ? -1 : i)).filter((i) => i >= 0)
  if (enabled.length === 0) return anchor
  return enabled.reduce((best, i) => (distance(i, anchor, length, loop) < distance(best, anchor, length, loop) ? i : best), enabled[0] ?? anchor)
}

function copiesFor(length: number, loop: boolean) {
  return loop ? 2 * Math.ceil(LOOP_ROWS_EACH_SIDE / Math.max(1, length)) + 1 : 1
}

function rowFor(index: number, length: number, copies: number, fromRow: number) {
  const middle = Math.floor(copies / 2) * length + index
  if (copies === 1) return index
  const lap = Math.round((fromRow - middle) / length)
  return Math.max(index, Math.min((copies - 1) * length + index, middle + lap * length))
}

function scrollToRow(wheel: HTMLElement | null, row: number, smooth: boolean) {
  if (!wheel || Math.abs(wheel.scrollTop - row * ROW) < 1) return
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  wheel.scrollTo({ top: row * ROW, behavior: smooth && !reduced ? "smooth" : "auto" })
}

function Wheel({ label, items, index, loop = false, onIndexChange, onEnter }: WheelProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  const copies = copiesFor(items.length, loop)
  const latest = useRef({ items, index, loop, copies, onIndexChange })
  latest.current = { items, index, loop, copies, onIndexChange }

  const step = (from: number, direction: 1 | -1) => {
    const length = items.length
    for (let offset = 1; offset < length; offset++) {
      const candidate = from + direction * offset
      if (!loop && (candidate < 0 || candidate >= length)) break
      const wrapped = wrap(candidate, length)
      if (!items[wrapped]?.disabled) return wrapped
    }
    return from
  }
  const stepRef = useRef(step)
  stepRef.current = step

  useLayoutEffect(() => {
    const wheel = ref.current
    if (!wheel) return
    const fromRow = mounted.current ? Math.round(wheel.scrollTop / ROW) : Math.floor(copies / 2) * items.length + index
    scrollToRow(wheel, rowFor(index, items.length, copies, fromRow), mounted.current)
    mounted.current = true
  }, [index, items.length, copies])

  useEffect(() => {
    const wheel = ref.current
    if (!wheel) return
    let timer = 0
    let lastNotch = 0
    const settle = () => {
      window.clearTimeout(timer)
      const { items: currentItems, index: currentIndex, loop: looping, copies: currentCopies, onIndexChange: change } = latest.current
      const length = currentItems.length
      const row = Math.round(wheel.scrollTop / ROW)
      const target = nearestEnabled(currentItems, row, looping)
      const settledRow = rowFor(target, length, currentCopies, row)
      const middleRow = rowFor(target, length, currentCopies, Math.floor(currentCopies / 2) * length + target)
      if (settledRow === row && settledRow !== middleRow && looping) scrollToRow(wheel, middleRow, false)
      else scrollToRow(wheel, settledRow, true)
      if (target !== currentIndex) change(target)
    }
    const schedule = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(settle, 120)
    }
    const onWheel = (event: WheelEvent) => {
      const notched = event.deltaMode === WheelEvent.DOM_DELTA_LINE || Math.abs(event.deltaY) >= MOUSE_NOTCH_DELTA
      if (!notched || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()
      if (event.timeStamp - lastNotch < NOTCH_INTERVAL_MS) return
      lastNotch = event.timeStamp
      const { index: currentIndex, onIndexChange: change } = latest.current
      const next = stepRef.current(currentIndex, event.deltaY > 0 ? 1 : -1)
      if (next !== currentIndex) change(next)
    }
    wheel.addEventListener("scroll", schedule, { passive: true })
    wheel.addEventListener("scrollend", settle)
    wheel.addEventListener("wheel", onWheel, { passive: false })
    return () => {
      window.clearTimeout(timer)
      wheel.removeEventListener("scroll", schedule)
      wheel.removeEventListener("scrollend", settle)
      wheel.removeEventListener("wheel", onWheel)
    }
  }, [])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1
    const targets: Record<string, number> = {
      ArrowDown: step(index, 1),
      ArrowUp: step(index, -1),
      PageDown: nearestEnabled(items, index + 4, loop),
      PageUp: nearestEnabled(items, index - 4, loop),
      Home: nearestEnabled(items, 0, false),
      End: nearestEnabled(items, last, false),
    }
    if (event.key in targets) {
      event.preventDefault()
      onIndexChange(targets[event.key] ?? index)
    } else if (event.key === "Enter") {
      event.preventDefault()
      onEnter()
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const wheels = [...(event.currentTarget.parentElement?.querySelectorAll<HTMLElement>("[data-slot=time-picker-wheel]") ?? [])]
      const next = wheels[wheels.indexOf(event.currentTarget) + (event.key === "ArrowRight" ? 1 : -1)]
      if (next) {
        event.preventDefault()
        next.focus()
      }
    }
  }

  const rows = Array.from({ length: copies }, (_, copy) => items.map((item, i) => ({ item, i, key: `${copy}-${item.label}` }))).flat()

  return (
    <div
      ref={ref}
      data-slot="time-picker-wheel"
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={items.length - 1}
      aria-valuenow={index}
      aria-valuetext={items[index]?.label}
      onKeyDown={onKeyDown}
      className={cn(
        "group/wheel relative h-[200px] snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-sm py-20 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "[-webkit-mask-image:linear-gradient(transparent,#000_32%,#000_68%,transparent)] [mask-image:linear-gradient(transparent,#000_32%,#000_68%,transparent)]",
      )}
    >
      {rows.map(({ item, i, key }) => (
        <div
          key={key}
          aria-hidden="true"
          data-selected={i === index || undefined}
          data-disabled={item.disabled || undefined}
          onClick={() => !item.disabled && onIndexChange(i)}
          className={cn(
            "grid h-10 cursor-pointer snap-center place-items-center rounded-sm text-[20px] text-ink-2 tabular-nums select-none",
            "transition-colors duration-fast ease-out data-selected:font-semibold data-selected:text-ink data-disabled:cursor-default data-disabled:text-ink-3 group-focus-visible/wheel:data-selected:ring-2 group-focus-visible/wheel:data-selected:ring-accent group-focus-visible/wheel:data-selected:ring-inset",
          )}
        >
          {item.label}
        </div>
      ))}
    </div>
  )
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 shrink-0 fill-none stroke-ink-3"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}
