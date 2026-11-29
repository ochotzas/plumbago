import { Popover } from "@base-ui/react/popover"
import { cn } from "@plumbago/lib/cn"
import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { Sheet, SheetContent, SheetTrigger } from "@plumbago/ui/sheet"
import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState, useSyncExternalStore } from "react"

export type DateRange = { start: Date | null; end: Date | null }

type SingleSelection = {
  mode?: "single"
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | null) => void
}

type RangeSelection = {
  mode: "range"
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
}

type Selection = DateRange

type DateOptions = {
  locale?: string
  min?: Date
  max?: Date
  isDateUnavailable?: (date: Date) => boolean
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
}

const emptySelection: Selection = { start: null, end: null }
const gridCellCount = 42

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)
const addDays = (date: Date, amount: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount)
const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
const isSameDay = (a: Date | null, b: Date | null) => a !== null && b !== null && a.getTime() === b.getTime()
const isSameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
const monthIndex = (date: Date) => date.getFullYear() * 12 + date.getMonth()
const pad = (value: number) => String(value).padStart(2, "0")
const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

function addMonths(date: Date, amount: number) {
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  target.setDate(Math.min(date.getDate(), daysInMonth(target)))
  return target
}

function toSelection(value: Date | DateRange | null | undefined): Selection {
  if (value === null || value === undefined) return emptySelection
  if (value instanceof Date) return { start: startOfDay(value), end: null }
  return { start: value.start && startOfDay(value.start), end: value.end && startOfDay(value.end) }
}

function useSelectionState(props: SingleSelection | RangeSelection) {
  const [internal, setInternal] = useState(() => toSelection(props.defaultValue))
  const controlled = props.value !== undefined
  const selection = controlled ? toSelection(props.value) : internal
  const mode = props.mode === "range" ? "range" : "single"

  const commit = (next: Selection) => {
    if (!controlled) setInternal(next)
    if (props.mode === "range") props.onValueChange?.(next)
    else props.onValueChange?.(next.start)
  }

  const pick = (date: Date) => {
    let next: Selection
    if (mode === "single") next = { start: date, end: null }
    else if (selection.start && !selection.end && date.getTime() >= selection.start.getTime()) next = { start: selection.start, end: date }
    else next = { start: date, end: null }
    commit(next)
    return next
  }

  return { mode, selection, pick } as const
}

function weekStartOf(locale: string | undefined, override: number | undefined) {
  if (override !== undefined) return override
  try {
    const resolved = new Intl.Locale(locale ?? (typeof navigator === "undefined" ? "en" : navigator.language)) as unknown as {
      getWeekInfo?: () => { firstDay: number }
      weekInfo?: { firstDay: number }
    }
    const firstDay = (resolved.getWeekInfo?.() ?? resolved.weekInfo)?.firstDay
    return firstDay === undefined ? 1 : firstDay % 7
  } catch {
    return 1
  }
}

function useCalendarFormat(locale: string | undefined) {
  const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, options)
  return {
    monthTitle: format({ month: "long", year: "numeric" }),
    fullDate: format({ dateStyle: "full" }),
    shortWeekday: format({ weekday: "short" }),
    longWeekday: format({ weekday: "long" }),
  }
}

type CalendarBaseProps = DateOptions & {
  mode: "single" | "range"
  selection: Selection
  onPick: (date: Date) => void
  defaultMonth?: Date
  autoFocus?: boolean
  className?: string
  "aria-label"?: string
}

type View = { month: Date; focus: Date; direction?: "next" | "prev" }

function CalendarBase({
  mode,
  selection,
  onPick,
  defaultMonth,
  autoFocus,
  locale,
  min,
  max,
  isDateUnavailable,
  weekStartsOn,
  className,
  "aria-label": ariaLabel,
}: CalendarBaseProps) {
  const format = useCalendarFormat(locale)
  const weekStart = weekStartOf(locale, weekStartsOn)
  const headingId = useId()
  const gridRef = useRef<HTMLTableElement | null>(null)
  const focusRequested = useRef(autoFocus ?? false)
  const [hovered, setHovered] = useState<Date | null>(null)
  const [view, setView] = useState<View>(() => {
    const anchor = selection.start ?? defaultMonth ?? startOfDay(new Date())
    return { month: startOfMonth(anchor), focus: anchor }
  })
  const [seenAnchor, setSeenAnchor] = useState(selection.start?.getTime() ?? null)

  const today = startOfDay(new Date())
  const minDay = min && startOfDay(min)
  const maxDay = max && startOfDay(max)
  const outOfBounds = (date: Date) => (minDay !== undefined && date < minDay) || (maxDay !== undefined && date > maxDay)
  const unavailable = (date: Date) => outOfBounds(date) || (isDateUnavailable?.(date) ?? false)
  const clamp = (date: Date) => (minDay !== undefined && date < minDay ? minDay : maxDay !== undefined && date > maxDay ? maxDay : date)

  const showDate = (date: Date, focus: boolean) => {
    const target = clamp(date)
    if (focus) focusRequested.current = true
    setView((current) => ({
      month: startOfMonth(target),
      focus: target,
      direction: isSameMonth(target, current.month) ? current.direction : monthIndex(target) > monthIndex(current.month) ? "next" : "prev",
    }))
  }

  const anchorTime = selection.start?.getTime() ?? null
  if (anchorTime !== seenAnchor) {
    setSeenAnchor(anchorTime)
    if (selection.start) showDate(selection.start, false)
  }

  useEffect(() => {
    if (!focusRequested.current) return
    focusRequested.current = false
    gridRef.current?.querySelector<HTMLElement>(`[data-date="${toIso(view.focus)}"]`)?.focus({ preventScroll: true })
  })

  const goToMonth = (amount: number) => showDate(addMonths(view.focus, amount), false)
  const previousMonthEnd = addDays(view.month, -1)
  const nextMonthStart = new Date(view.month.getFullYear(), view.month.getMonth() + 1, 1)
  const canGoBack = minDay === undefined || previousMonthEnd >= minDay
  const canGoForward = maxDay === undefined || nextMonthStart <= maxDay

  const weekdayOffsets = Array.from({ length: 7 }, (_, index) => (weekStart + index) % 7)
  const weekdayDate = (weekday: number) => new Date(2023, 0, 1 + weekday)
  const leadingBlanks = (view.month.getDay() - weekStart + 7) % 7
  const monthLength = daysInMonth(view.month)
  const cells = Array.from({ length: gridCellCount }, (_, index) => {
    const day = index - leadingBlanks + 1
    const key = `${monthIndex(view.month)}-${index}`
    return { key, date: day < 1 || day > monthLength ? null : new Date(view.month.getFullYear(), view.month.getMonth(), day) }
  })
  const rows = Array.from({ length: gridCellCount / 7 }, (_, row) => cells.slice(row * 7, row * 7 + 7))

  const previewEnd = mode === "range" && selection.start && !selection.end && hovered && hovered > selection.start ? hovered : null
  const rangeStart = mode === "range" ? selection.start : null
  const rangeEnd = mode === "range" ? (selection.end ?? previewEnd) : null
  const hasBand = rangeStart !== null && rangeEnd !== null && rangeEnd > rangeStart

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const weekdayIndex = (view.focus.getDay() - weekStart + 7) % 7
    const moves: Record<string, Date> = {
      ArrowLeft: addDays(view.focus, -1),
      ArrowRight: addDays(view.focus, 1),
      ArrowUp: addDays(view.focus, -7),
      ArrowDown: addDays(view.focus, 7),
      PageUp: addMonths(view.focus, event.shiftKey ? -12 : -1),
      PageDown: addMonths(view.focus, event.shiftKey ? 12 : 1),
      Home: addDays(view.focus, -weekdayIndex),
      End: addDays(view.focus, 6 - weekdayIndex),
    }
    const target = moves[event.key]
    if (!target) return
    event.preventDefault()
    showDate(target, true)
  }

  const pickDate = (date: Date) => {
    if (unavailable(date)) return
    setView((current) => ({ ...current, focus: date }))
    onPick(date)
  }

  return (
    <section
      data-slot="calendar"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : headingId}
      className={cn("flex w-full max-w-88 min-w-0 flex-col gap-3", className)}
    >
      <div data-slot="calendar-header" className="flex items-center gap-1 pl-1">
        <MonthTitle id={headingId} text={format.monthTitle.format(view.month)} value={monthIndex(view.month)} />
        <NavButton label="Previous month" disabled={!canGoBack} onClick={() => goToMonth(-1)}>
          <path d="m15 5-7 7 7 7" />
        </NavButton>
        <NavButton label="Next month" disabled={!canGoForward} onClick={() => goToMonth(1)}>
          <path d="m9 5 7 7-7 7" />
        </NavButton>
      </div>
      <table aria-labelledby={headingId} ref={gridRef} onKeyDown={onKeyDown} onPointerLeave={() => setHovered(null)} className="block w-full">
        <thead className="block pb-1">
          <tr className="grid grid-cols-[repeat(7,minmax(0,1fr))]">
            {weekdayOffsets.map((weekday) => (
              <th
                key={weekday}
                scope="col"
                aria-label={format.longWeekday.format(weekdayDate(weekday))}
                className="grid h-8 place-items-center text-caption font-semibold text-ink-2"
              >
                {format.shortWeekday.format(weekdayDate(weekday)).slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          key={monthIndex(view.month)}
          data-slot="calendar-grid"
          data-direction={view.direction}
          className={cn(
            "flex flex-col gap-1 transition-[opacity,translate,filter] duration-spring ease-spring starting:data-direction:opacity-0 motion-safe:starting:data-direction:blur-[8px]",
            "starting:data-[direction=next]:translate-x-[18px] starting:data-[direction=prev]:-translate-x-[18px]",
            "motion-reduce:starting:data-[direction=next]:translate-x-0 motion-reduce:starting:data-[direction=prev]:translate-x-0",
          )}
        >
          {rows.map((row) => (
            <tr key={row[0]?.key} className="grid grid-cols-[repeat(7,minmax(0,1fr))]">
              {row.map(({ key, date }, column) => {
                if (!date) return <td key={key} aria-hidden="true" className="aspect-square max-h-11" />
                const isStart = isSameDay(date, rangeStart)
                const isEnd = isSameDay(date, rangeEnd)
                const isSelected = mode === "single" ? isSameDay(date, selection.start) : isStart || isSameDay(date, selection.end)
                const inBand = hasBand && rangeStart !== null && rangeEnd !== null && date >= rangeStart && date <= rangeEnd
                const isTabStop = isSameDay(date, view.focus)
                const isUnavailable = unavailable(date)
                const isToday = isSameDay(date, today)
                return (
                  <td
                    key={key}
                    data-band={inBand ? "" : undefined}
                    data-band-start={inBand && isStart ? "" : undefined}
                    data-band-end={inBand && isEnd ? "" : undefined}
                    className={cn(
                      "relative aspect-square max-h-11",
                      "data-band:bg-track data-band-start:rounded-l-full data-band-start:bg-linear-to-r data-band-start:from-transparent data-band-start:from-50% data-band-start:to-track data-band-start:to-50%",
                      "data-band-end:rounded-r-full data-band-end:bg-linear-to-r data-band-end:from-track data-band-end:from-50% data-band-end:to-transparent data-band-end:to-50%",
                      (column === 0 || date.getDate() === 1) && "data-band:rounded-l-full",
                      (column === 6 || date.getDate() === monthLength) && "data-band:rounded-r-full",
                    )}
                  >
                    <button
                      type="button"
                      data-slot="calendar-day"
                      data-date={toIso(date)}
                      data-selected={isSelected ? "" : undefined}
                      data-today={isToday && !isSelected ? "" : undefined}
                      aria-label={format.fullDate.format(date)}
                      aria-pressed={isSelected}
                      aria-current={isToday ? "date" : undefined}
                      aria-disabled={isUnavailable || undefined}
                      tabIndex={isTabStop ? 0 : -1}
                      onClick={() => pickDate(date)}
                      onFocus={() => {
                        setHovered(date)
                        setView((current) => (isSameDay(current.focus, date) ? current : { ...current, focus: date }))
                      }}
                      onPointerEnter={() => setHovered(date)}
                      className={cn(
                        "relative mx-auto grid h-full max-h-11 w-auto max-w-full cursor-pointer place-items-center aspect-square rounded-full text-body tabular-nums text-ink outline-none select-none",
                        "transition-[background-color,color,scale] duration-fast ease-out hover:bg-press focus-visible:ring-2 focus-visible:ring-accent active:scale-press [-webkit-tap-highlight-color:transparent]",
                        "data-today:font-semibold data-today:text-accent",
                        "data-selected:bg-ink data-selected:font-medium data-selected:text-on-ink data-selected:hover:bg-ink",
                        "aria-disabled:cursor-default aria-disabled:text-ink-3 aria-disabled:hover:bg-transparent aria-disabled:active:scale-100",
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

type TitleItem = { id: number; text: string; exiting?: boolean }

function MonthTitle({ id, text, value }: { id: string; text: string; value: number }) {
  const [state, setState] = useState<{ value: number; nextId: number; items: TitleItem[] }>({ value, nextId: 1, items: [{ id: 0, text }] })

  if (value !== state.value) {
    setState({
      value,
      nextId: state.nextId + 1,
      items: [...state.items.map((item) => ({ ...item, exiting: true })), { id: state.nextId, text }],
    })
  }

  useEffect(() => {
    if (!state.items.some((item) => item.exiting)) return
    const timeout = setTimeout(() => setState((current) => ({ ...current, items: current.items.filter((item) => !item.exiting) })), 260)
    return () => clearTimeout(timeout)
  }, [state.items])

  return (
    <div id={id} data-slot="calendar-title" aria-live="polite" className="relative grid min-w-0 flex-1 text-headline font-semibold text-ink">
      {state.items.map((item) => (
        <span
          key={item.id}
          data-exiting={item.exiting ? "" : undefined}
          aria-hidden={item.exiting || undefined}
          className={cn(
            "col-start-1 row-start-1 truncate transition-[opacity,translate,scale,filter] duration-spring ease-spring",
            "starting:translate-y-1.5 starting:scale-98 starting:opacity-0 starting:blur-[8px]",
            "data-exiting:-translate-y-1 data-exiting:scale-98 data-exiting:opacity-0 data-exiting:blur-[8px] data-exiting:duration-[180ms] data-exiting:ease-in",
            "motion-reduce:starting:translate-y-0 motion-reduce:starting:scale-100 motion-reduce:starting:blur-none",
            "motion-reduce:data-exiting:translate-y-0 motion-reduce:data-exiting:scale-100 motion-reduce:data-exiting:blur-none",
          )}
        >
          {item.text}
        </span>
      ))}
    </div>
  )
}

function NavButton({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      data-slot="calendar-nav"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink-2 outline-none after:absolute after:-inset-1",
        "transition-[background-color,scale,opacity] duration-fast ease-out hover:bg-press focus-visible:ring-2 focus-visible:ring-accent active:scale-press",
        "disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:active:scale-100 [-webkit-tap-highlight-color:transparent]",
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  )
}

export type CalendarProps = (SingleSelection | RangeSelection) &
  DateOptions & {
    defaultMonth?: Date
    className?: string
    "aria-label"?: string
  }

export function Calendar(props: CalendarProps) {
  const { mode, selection, pick } = useSelectionState(props)
  const { locale, min, max, isDateUnavailable, weekStartsOn, defaultMonth, className } = props
  return (
    <CalendarBase
      mode={mode}
      selection={selection}
      onPick={pick}
      locale={locale}
      min={min}
      max={max}
      isDateUnavailable={isDateUnavailable}
      weekStartsOn={weekStartsOn}
      defaultMonth={defaultMonth}
      className={className}
      aria-label={props["aria-label"]}
    />
  )
}

const wideQuery = "(min-width: 640px)"

function useIsWide() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(wideQuery)
      query.addEventListener("change", notify)
      return () => query.removeEventListener("change", notify)
    },
    () => window.matchMedia(wideQuery).matches,
    () => true,
  )
}

export type DatePickerProps = (SingleSelection | RangeSelection) &
  DateOptions & {
    placeholder?: string
    title?: string
    name?: string
    disabled?: boolean
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    id?: string
    "aria-label"?: string
    "aria-labelledby"?: string
    "aria-describedby"?: string
    className?: string
  }

export function DatePicker(props: DatePickerProps) {
  const { mode, selection, pick } = useSelectionState(props)
  const { locale, min, max, isDateUnavailable, weekStartsOn, name, disabled, id, className } = props
  const placeholder = props.placeholder ?? (mode === "range" ? "Pick dates" : "Pick a date")
  const [ownOpen, setOwnOpen] = useState(props.defaultOpen ?? false)
  const open = props.open ?? ownOpen
  const wide = useIsWide()
  const panelRef = useRef<HTMLDivElement | null>(null)

  const setOpen = (next: boolean) => {
    setOwnOpen(next)
    props.onOpenChange?.(next)
  }

  const medium = new Intl.DateTimeFormat(locale, { dateStyle: "medium" })
  const inWords = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" })
  const inWordsShort = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "long" })
  const { start, end } = selection

  const valueText = start ? (end ? `${medium.format(start)} – ${medium.format(end)}` : medium.format(start)) : null
  const summary = !start
    ? mode === "range"
      ? "No dates chosen"
      : "No date chosen"
    : mode === "single"
      ? inWords.format(start)
      : end
        ? `${inWordsShort.format(start)} – ${inWordsShort.format(end)}`
        : `${inWordsShort.format(start)} – pick the last day`

  const today = startOfDay(new Date())
  const todayUnavailable =
    (min !== undefined && today < startOfDay(min)) || (max !== undefined && today > startOfDay(max)) || (isDateUnavailable?.(today) ?? false)

  const handlePick = (date: Date) => {
    const next = pick(date)
    if (mode === "single" || next.end) setOpen(false)
  }

  const focusDay = () => panelRef.current?.querySelector<HTMLElement>('[data-slot="calendar-day"][tabindex="0"]') ?? true

  const panel = (
    <div ref={panelRef} data-slot="date-picker-panel" className="flex flex-col gap-3">
      <CalendarBase
        mode={mode}
        selection={selection}
        onPick={handlePick}
        locale={locale}
        min={min}
        max={max}
        isDateUnavailable={isDateUnavailable}
        weekStartsOn={weekStartsOn}
        aria-label={props.title ?? "Choose a date"}
      />
      <div data-slot="date-picker-footer" className="-mb-1 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="min-w-0 truncate text-footnote text-ink-2" aria-live="polite">
          {summary}
        </span>
        <Button variant="plain" size="sm" disabled={todayUnavailable} onClick={() => handlePick(today)} className="-mr-2 shrink-0 px-3 text-accent">
          Today
        </Button>
      </div>
    </div>
  )

  const triggerClassName = cn(
    "flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-md bg-fill-field pr-3 pl-4 text-left text-body text-ink select-none [-webkit-tap-highlight-color:transparent]",
    "transition-shadow duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-popup-open:ring-2 data-popup-open:ring-accent",
    "data-disabled:cursor-default data-disabled:opacity-40",
    className,
  )

  const triggerChildren = (
    <>
      <span
        data-slot="date-picker-value"
        data-placeholder={valueText ? undefined : ""}
        className="min-w-0 flex-1 truncate tabular-nums data-placeholder:text-ink-3"
      >
        {valueText ?? placeholder}
      </span>
      <CalendarIcon />
    </>
  )

  const triggerProps = {
    id,
    disabled,
    "data-slot": "date-picker-trigger",
    "aria-label": props["aria-label"],
    "aria-labelledby": props["aria-labelledby"],
    "aria-describedby": props["aria-describedby"],
    className: triggerClassName,
  }

  const hiddenInputs = name && (
    <>
      <input type="hidden" name={mode === "range" ? `${name}-start` : name} value={start ? toIso(start) : ""} />
      {mode === "range" && <input type="hidden" name={`${name}-end`} value={end ? toIso(end) : ""} />}
    </>
  )

  if (!wide) {
    return (
      <>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger {...triggerProps}>{triggerChildren}</SheetTrigger>
          <SheetContent title={props.title ?? "Choose a date"} initialFocus={focusDay}>
            <Island className="p-4">{panel}</Island>
          </SheetContent>
        </Sheet>
        {hiddenInputs}
      </>
    )
  }

  return (
    <>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger {...triggerProps}>{triggerChildren}</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner data-slot="date-picker-positioner" side="bottom" align="start" sideOffset={6} collisionPadding={8} className="z-50 outline-none">
            <Popover.Popup
              data-slot="date-picker"
              initialFocus={focusDay}
              className={cn(
                "on-surface w-[min(344px,var(--available-width))] overflow-y-auto overscroll-contain rounded-lg bg-surface p-4 text-ink shadow-float outline-none",
                "origin-(--transform-origin) transition-[opacity,scale,translate,filter] duration-spring ease-spring",
                "data-starting-style:opacity-0 motion-safe:data-starting-style:blur-[8px] motion-safe:data-starting-style:scale-96 motion-safe:data-[side=bottom]:data-starting-style:-translate-y-1.5 motion-safe:data-[side=top]:data-starting-style:translate-y-1.5",
                "data-ending-style:opacity-0 motion-safe:data-ending-style:blur-[8px] data-ending-style:duration-fast data-ending-style:ease-in",
              )}
            >
              {panel}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      {hiddenInputs}
    </>
  )
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 shrink-0 fill-none stroke-ink-3"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </svg>
  )
}
