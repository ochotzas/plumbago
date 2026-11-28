import { Button } from "@plumbago/ui/button"
import { Checkbox } from "@plumbago/ui/checkbox"
import { TextField } from "@plumbago/ui/input"
import { Island, ListRow, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Progress } from "@plumbago/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { Sheet, SheetClose, SheetContent, SheetFooter } from "@plumbago/ui/sheet"
import { Skeleton } from "@plumbago/ui/skeleton"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Toaster, toast } from "@plumbago/ui/toast"
import { Accessibility, FileCode, Palette, Plus } from "lucide-react"
import { type FormEvent, Suspense, useEffect, useRef, useState } from "react"
import { CodeBlock } from "./code-block.tsx"
import { previewComponent } from "./content.ts"
import { useScrollToHash } from "./doc-page.tsx"
import { componentItems } from "./nav.ts"
import { HB, PencilNote } from "./pencil.tsx"
import { Link } from "./router.tsx"

type PreviewChoice = { slug?: string; scale?: number; top?: boolean }

const previewChoices: Record<string, PreviewChoice> = {
  "page-header": { scale: 0.6, top: true },
  "page-stack": { scale: 0.6, top: true },
  sheet: { slug: "confirm-dialog" },
  "tab-bar": { scale: 0.6, top: true },
  "zoom-open": { scale: 0.6, top: true },
  table: { scale: 0.6, top: true },
  island: { scale: 0.6, top: true },
  "reorder-list": { scale: 0.6, top: true },
  "swipe-row": { scale: 0.6, top: true },
  "scroll-fade": { scale: 0.6, top: true },
  sidebar: { scale: 0.6 },
  empty: { scale: 0.6 },
  spinner: { scale: 1.6 },
  tooltip: { scale: 1.3 },
}

export function HomePage() {
  useScrollToHash()
  useEffect(() => {
    document.title = "Plumbago"
  }, [])
  return (
    <div className="flex flex-col gap-24 pt-6 pb-24 lg:pt-14">
      <Hero />
      <WhatYouGet />
      <ComponentGrid />
    </div>
  )
}

function Hero() {
  return (
    <header data-pencil-scope className="relative grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,496px)] xl:gap-16">
      <div className="flex min-w-0 flex-col gap-10">
        <div className="flex flex-col gap-6">
          <h1 className="text-title1 md:max-w-[14ch] font-bold text-balance md:text-display">Calm components you copy in and own.</h1>
          <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">
            One command puts a component's source in your project, and from then on it's yours to change. Built on Base UI and Tailwind CSS v4, styled by the
            Graphite design system.
          </p>
        </div>
        <CodeBlock code="npx plumbago init" language="shell" className="max-w-md" />
        <div className="flex flex-wrap gap-3">
          <Button size="lg" nativeButton={false} render={<Link href="/installation" />}>
            Get started
          </Button>
          <Button size="lg" variant="secondary" nativeButton={false} render={<Link href="#components" />}>
            Browse components
          </Button>
        </div>
      </div>
      <div className="pointer-events-none absolute top-0 bottom-0 left-0 right-[calc(496px+4rem)] z-10 hidden xl:block">
        <div className="absolute top-[420px] right-10">
          <PencilNote pointsTo="[data-slot=segmented-control-list]" tilt="right">
            the filter is real too.
          </PencilNote>
        </div>
        <div className="absolute top-[510px] right-28">
          <PencilNote pointsTo="[data-slot=checkbox]">tick one. the count rolls.</PencilNote>
        </div>
        <div className="absolute top-[596px] right-16">
          <PencilNote pointsTo="[data-new-task]">new tasks come in a sheet.</PencilNote>
        </div>
      </div>
      <Showcase />
    </header>
  )
}

type Task = { id: number; title: string; done: boolean }

const initialTasks: Task[] = [
  { id: 1, title: "Fold the agnolotti", done: false },
  { id: 2, title: "Reduce the veal jus", done: false },
  { id: 3, title: "Pickle the shallots", done: true },
  { id: 4, title: "Order lemons and thyme", done: false },
  { id: 5, title: "Label the walk-in shelves", done: true },
]

const filters = ["all", "open", "done"] as const
type Filter = (typeof filters)[number]

const todayLabel = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date())

function Showcase() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState<Filter>("all")
  const [sheetOpen, setSheetOpen] = useState(false)
  const [look, setLook] = useState<{ x: number; y: number }>()
  const pencilRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(initialTasks.length + 1)
  const doneCount = tasks.filter((task) => task.done).length
  const visible = tasks.filter((task) => filter === "all" || (filter === "done") === task.done)

  const lookAt = (target: EventTarget) => {
    const pencil = pencilRef.current
    if (!pencil || !(target instanceof Element)) return
    const element = target.closest("button, label, [role=tab], input") ?? target
    const from = pencil.getBoundingClientRect()
    const to = element.getBoundingClientRect()
    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height / 2 - (from.top + from.height / 3)
    const length = Math.hypot(dx, dy) || 1
    setLook({ x: dx / length, y: dy / length })
  }

  const toggle = (id: number, done: boolean) => setTasks((current) => current.map((task) => (task.id === id ? { ...task, done } : task)))

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = String(new FormData(event.currentTarget).get("title")).trim()
    if (!title) return
    setTasks((current) => [{ id: nextId.current++, title, done: false }, ...current])
    setSheetOpen(false)
    toast("Task added")
  }

  return (
    <div className="relative mx-auto w-full max-w-[400px] md:mx-0 md:mr-24">
      <Toaster />
      <Island onPointerDownCapture={(event) => lookAt(event.target)} className="flex flex-col gap-5 px-0 pt-6 pb-4">
        <div className="flex flex-col gap-1 px-6">
          <p className="text-footnote text-ink-2">{todayLabel}</p>
          <h2 className="text-title1 font-bold">Today</h2>
        </div>
        <Stat className="px-6">
          <StatValue>{doneCount}</StatValue>
          <StatLabel>of {tasks.length} done</StatLabel>
          <Progress value={doneCount} max={tasks.length} aria-label="Tasks done" className="basis-full" />
        </Stat>
        <div className="px-6">
          <SegmentedControl aria-label="Filter tasks" value={filter} onValueChange={(value) => setFilter(value as Filter)} className="w-full">
            {filters.map((name) => (
              <SegmentedControlItem key={name} value={name}>
                {name.charAt(0).toUpperCase() + name.slice(1)}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <div className="min-h-[260px]">
          {visible.length === 0 ? (
            <p className="px-6 py-4 text-body text-ink-2">{filter === "done" ? "Nothing done yet." : "All clear."}</p>
          ) : (
            visible.map((task) => <TaskRow key={task.id} task={task} onToggle={(done) => toggle(task.id, done)} />)
          )}
        </div>
        <div className="px-6">
          <Button variant="secondary" data-new-task className="w-full" onClick={() => setSheetOpen(true)}>
            <Plus strokeWidth={1.75} aria-hidden="true" />
            New task
          </Button>
        </div>
      </Island>
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent title="New task" description="It lands at the top of today.">
          <form onSubmit={addTask} className="flex flex-col">
            <TextField label="Task" name="title" placeholder="Portion the focaccia" required autoComplete="off" />
            <SheetFooter>
              <Button type="submit">Save</Button>
              <SheetClose render={<Button variant="secondary" />}>Cancel</SheetClose>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <div ref={pencilRef} className="pointer-events-none absolute bottom-6 left-[calc(100%-24px)] hidden md:block">
        <HB pose="lean" look={look} className="pointer-events-auto h-48 w-auto" />
      </div>
    </div>
  )
}

function TaskRow({ task, onToggle }: { task: Task; onToggle: (done: boolean) => void }) {
  return (
    <ListRow done={task.done} className="px-6">
      <Checkbox id={`task-${task.id}`} checked={task.done} onCheckedChange={onToggle} />
      <ListRowText>
        <ListRowTitle>
          <label htmlFor={`task-${task.id}`} className="cursor-pointer after:absolute after:inset-0 after:content-['']">
            {task.title}
          </label>
        </ListRowTitle>
      </ListRowText>
    </ListRow>
  )
}

const benefits = [
  { icon: FileCode, title: "Source you own", body: "Plain TypeScript and Tailwind in components/ui. No wrapper package, no version lock." },
  { icon: Accessibility, title: "Accessible behavior", body: "Base UI handles focus, keyboard and ARIA, so you can change the look without breaking them." },
  { icon: Palette, title: "One calm look", body: "Graphite surfaces, ink for emphasis, soft color only for meaning, one spring for motion." },
]

function WhatYouGet() {
  return (
    <section aria-labelledby="what-you-get" className="flex flex-col gap-4">
      <h2 id="what-you-get" className="text-title2 font-bold">
        What you get
      </h2>
      <div className="on-surface grid divide-y divide-line overflow-hidden rounded-lg bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {benefits.map((item) => (
          <div key={item.title} className="flex items-start gap-4 px-6 py-5">
            <item.icon className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-footnote text-ink-2">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ComponentGrid() {
  return (
    <section aria-labelledby="components" className="flex flex-col gap-4">
      <h2 id="components" className="scroll-mt-20 text-title2 font-bold lg:scroll-mt-8">
        Components
      </h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 min-[2200px]:grid-cols-4">
        {componentItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className="flex min-w-0 flex-col gap-4 rounded-lg bg-surface p-3 transition-[scale] duration-spring ease-spring active:scale-[0.98]"
          >
            <Preview name={item.path.split("/").at(-1) ?? ""} />
            <span className="flex min-w-0 flex-col gap-1 px-2 pb-2">
              <span className="font-semibold">{item.title}</span>
              <span className="text-footnote text-ink-2">{item.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function Preview({ name }: { name: string }) {
  const choice = previewChoices[name]
  const Demo = previewComponent(name, choice?.slug ?? "demo")
  const scale = choice?.scale ?? 0.7
  return (
    <div
      className={`on-bg pointer-events-none relative grid h-40 overflow-hidden rounded-md bg-bg ${choice?.top ? "place-items-start justify-items-center pt-4" : "place-items-center"}`}
      inert
      aria-hidden="true"
    >
      {name === "toast" && <span className="rounded-full bg-ink px-4 py-2.5 text-footnote font-medium text-on-ink">Menu saved</span>}
      {Demo && name !== "toast" && (
        <Suspense fallback={<Skeleton className="size-full rounded-md" />}>
          <div className={`flex w-full justify-center ${choice?.top ? "origin-top" : ""}`} style={{ scale }}>
            <Demo />
          </div>
        </Suspense>
      )}
    </div>
  )
}
