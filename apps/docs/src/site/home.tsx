import { Button } from "@plumbago/ui/button"
import { Island, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetTrigger } from "@plumbago/ui/sheet"
import { Skeleton } from "@plumbago/ui/skeleton"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Stepper } from "@plumbago/ui/stepper"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Toaster, toast } from "@plumbago/ui/toast"
import { Accessibility, FileCheck, FileCode, Hand, Moon, Palette, Smartphone, Sparkles, WifiOff, Zap } from "lucide-react"
import { type ComponentType, type CSSProperties, type ReactNode, Suspense, useEffect, useState } from "react"
import { accents } from "../../../../packages/cli/src/presets.ts"
import { CodeBlock } from "./code-block.tsx"
import { components, previewComponent } from "./content.ts"
import { useScrollToHash } from "./doc-page.tsx"
import { HomeBackdrop } from "./home-backdrop.tsx"
import { componentItems } from "./nav.ts"
import { Link } from "./router.tsx"

export function HomePage() {
  useScrollToHash()
  useEffect(() => {
    document.title = "Plumbago"
  }, [])
  return (
    <div className="relative isolate flex flex-col gap-16 pt-6 pb-24 lg:gap-24 lg:pt-14">
      <HomeBackdrop />
      <Toaster />
      <Hero />
      <FeelIt />
      <HowItWorks />
      <MakeItYours />
      <ForShadcnUsers />
      <WhatYouGet />
      <AllComponents />
    </div>
  )
}

function Hero() {
  return (
    <header className="mx-auto flex w-full min-w-0 max-w-[760px] flex-col items-center gap-8 pt-4 text-center md:gap-10 md:pt-10 lg:pt-14">
      <div className="flex flex-col items-center gap-5 md:gap-6">
        <h1 className="text-title1 font-bold text-balance md:text-display">Components that move like iOS</h1>
        <p className="max-w-read text-headline font-normal text-ink-2 text-balance">
          Sheets you drag, rows you swipe, numbers that roll. One command copies the source into your React app, and from then on it’s yours to change.
        </p>
      </div>
      <CodeBlock code="npx plumbago init" language="shell" className="w-full text-left sm:max-w-md" />
      <div className="grid w-full gap-3 sm:flex sm:w-auto sm:justify-center">
        <Button size="lg" nativeButton={false} render={<Link href="/installation" />}>
          Get started
        </Button>
        <Button size="lg" variant="secondary" nativeButton={false} render={<Link href="#components" />}>
          Browse components
        </Button>
      </div>
    </header>
  )
}

function StageFallback() {
  return <Skeleton className="h-12 w-48 rounded-full" />
}

function Preview({ name, slug = "demo" }: { name: string; slug?: string }) {
  const Demo: ComponentType | null = previewComponent(name, slug)
  if (!Demo) return null
  return (
    <Suspense fallback={<StageFallback />}>
      <Demo />
    </Suspense>
  )
}

const startingTasks = ["Count the wine stock", "Call the fish supplier"]

function SwipeStage() {
  const [tasks, setTasks] = useState(startingTasks)
  if (tasks.length === 0) {
    return (
      <Button variant="secondary" onClick={() => setTasks(startingTasks)}>
        Bring them back
      </Button>
    )
  }
  return (
    <Island variant="list" className="w-full max-w-xs">
      {tasks.map((task) => (
        <SwipeRow key={task} onDelete={() => setTasks((current) => current.filter((title) => title !== task))}>
          <ListRowText>
            <ListRowTitle>{task}</ListRowTitle>
            <ListRowSubtitle>Today</ListRowSubtitle>
          </ListRowText>
        </SwipeRow>
      ))}
    </Island>
  )
}

function RollingStage() {
  const [guests, setGuests] = useState<number | null>(4)
  return (
    <div className="flex flex-col items-center gap-5">
      <Stat>
        <StatValue>{guests ?? 0}</StatValue>
        <StatLabel>guests tonight</StatLabel>
      </Stat>
      <Stepper label="Guests" value={guests} onValueChange={setGuests} min={0} max={99} />
    </div>
  )
}

function SheetStage() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>Edit dish</SheetTrigger>
      <SheetContent title="Edit dish" description="Changes show on the menu right away.">
        <SheetFooter>
          <SheetClose render={<Button size="lg" />}>Save</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function ToastStage() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          title: "Menu saved",
          action: { label: "Undo", onClick: () => toast("Change undone") },
        })
      }
    >
      Save menu
    </Button>
  )
}

type Effect = { name: string; line: string; link: { title: string; path: string }; stage: ReactNode }

const effects: Effect[] = [
  {
    name: "Liquid tabs",
    line: "Tap a segment. The pill stretches as it slides.",
    link: { title: "Segmented control", path: "/components/segmented-control" },
    stage: <Preview name="segmented-control" />,
  },
  {
    name: "Rolling numbers",
    line: "Change the count. Digits roll up or down.",
    link: { title: "Stepper", path: "/components/stepper" },
    stage: <RollingStage />,
  },
  {
    name: "Swipe to delete",
    line: "Swipe a row left. Pull far and it deletes itself.",
    link: { title: "Swipe row", path: "/components/swipe-row" },
    stage: <SwipeStage />,
  },
  {
    name: "Sheet",
    line: "Open it, then drag it down or press Esc.",
    link: { title: "Sheet", path: "/components/sheet" },
    stage: <SheetStage />,
  },
  {
    name: "Morphing button",
    line: "Press it. It shrinks to a ring, then shows the result.",
    link: { title: "Morphing button", path: "/components/morph-button" },
    stage: <Preview name="morph-button" />,
  },
  {
    name: "Toast",
    line: "Press it. It rises in with a blur and leaves on its own.",
    link: { title: "Toast", path: "/components/toast" },
    stage: <ToastStage />,
  },
]

function FeelIt() {
  return (
    <section aria-labelledby="feel-it" className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 id="feel-it" className="text-title2 font-bold">
          Feel it
        </h2>
        <p className="text-footnote text-ink-2">Every component moves on one spring. Try these.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {effects.map((effect) => (
          <article key={effect.name} className="flex min-w-0 flex-col gap-4 rounded-lg bg-surface p-3">
            <div className="on-bg flex h-[220px] items-center justify-center overflow-hidden rounded-md bg-bg p-4 md:h-60">{effect.stage}</div>
            <div className="flex min-w-0 flex-1 flex-col gap-1 px-2 pb-2">
              <h3 className="text-headline font-semibold">{effect.name}</h3>
              <p className="text-footnote text-ink-2">{effect.line}</p>
              <Link href={effect.link.path} className="mt-2 w-fit text-footnote font-semibold text-ink underline-offset-4 hover:underline">
                {effect.link.title} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const benefits = [
  { icon: FileCode, title: "Source you own", body: "Plain TypeScript and Tailwind in components/ui. No wrapper package, no version lock." },
  {
    icon: Accessibility,
    title: "Keyboard and screen readers",
    body: "Base UI handles focus, keyboard and ARIA, so you can change the look without breaking them.",
  },
  { icon: Moon, title: "Light and dark", body: "Every component reads the theme tokens, so dark mode comes with it." },
  { icon: Zap, title: "Respects Reduce Motion", body: "With Reduce Motion on, movement becomes a simple fade." },
  { icon: Hand, title: "Made for touch", body: "Small controls get an invisible hit area, so every tap target reaches 44px." },
  { icon: FileCheck, title: "Strict TypeScript", body: "Works in a fresh Vite app with strict settings, no enums or namespaces." },
]

const steps = [
  { title: "Set up", body: "Adds the theme, the helpers and a plumbago.json to your project.", code: "npx plumbago init" },
  { title: "Add components", body: "Copies each component’s source into components/ui and installs what it needs.", code: "npx plumbago add sheet" },
  { title: "Make it yours", body: "Edit the files like any code you wrote. There’s no package to update.", code: "components/ui/sheet.tsx" },
]

function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 id="how-it-works" className="text-title2 font-bold">
          How it works
        </h2>
        <p className="text-footnote text-ink-2">Three steps, then it’s your code</p>
      </div>
      <ol className="grid gap-3 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="on-surface flex min-w-0 flex-col gap-4 rounded-lg bg-surface p-5">
            <span className="grid size-8 place-items-center rounded-full bg-fill-secondary text-footnote font-semibold tabular-nums">{index + 1}</span>
            <div className="flex flex-1 flex-col gap-1">
              <h3 className="text-headline font-semibold">{step.title}</h3>
              <p className="text-footnote text-ink-2">{step.body}</p>
            </div>
            <div className="on-surface rounded-md bg-fill-field">
              <pre className="m-0 overflow-x-auto px-4 py-3 font-mono text-[13px]/[22px] text-ink">
                <code className={index < 2 ? "before:mr-3 before:text-ink-3 before:content-['$']" : undefined}>{step.code}</code>
              </pre>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function AccentDots() {
  return (
    <ul className="flex items-center gap-3">
      {accents.map((accent) => (
        <li
          key={accent.id}
          title={accent.label}
          style={{ "--dot-light": accent.light?.accent, "--dot-dark": accent.dark?.accent } as CSSProperties}
          className={`size-8 rounded-full ring-1 ring-line ring-inset ${accent.light ? "bg-(--dot-light) dark:bg-(--dot-dark)" : "bg-ink"}`}
        >
          <span className="sr-only">{accent.label}</span>
        </li>
      ))}
      <li title="Custom #d9622b" className="size-8 rounded-full bg-[#d9622b] ring-2 ring-ink ring-offset-2 ring-offset-surface">
        <span className="sr-only">Custom #d9622b, picked</span>
      </li>
    </ul>
  )
}

function MakeItYours() {
  return (
    <section aria-labelledby="make-it-yours" className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-12">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <div className="flex max-w-read flex-col gap-1">
          <h2 id="make-it-yours" className="text-title2 font-bold">
            Make it yours
          </h2>
          <p className="text-footnote text-ink-2">
            Pick an accent, grays, corners, density, menus and fonts on the Create page. The whole look becomes one preset code.
          </p>
        </div>
        <CodeBlock code="npx plumbago init --preset bz000000d9622b" language="shell" className="w-full max-w-lg" />
        <Button nativeButton={false} render={<Link href="/create" />}>
          Create a theme
        </Button>
      </div>
      <Island className="flex flex-col justify-between gap-6 p-6 [--pb-accent:#b24404] dark:[--pb-accent:#fe9970]">
        <AccentDots />
        <div aria-hidden="true" className="flex flex-col gap-4">
          <div className="flex h-11 items-center rounded-md bg-fill-field px-4 text-body text-ink ring-2 ring-accent">Elena Costa</div>
          <span className="w-fit text-body text-accent underline decoration-accent/40 underline-offset-[3px]">Check allergen notes</span>
        </div>
        <p className="text-footnote text-ink-2">#d9622b accent, Graphite grays, Standard corners, Figtree</p>
      </Island>
    </section>
  )
}

const shadcnPoints = [
  { icon: Sparkles, title: "Motion built in", body: "One spring, blur fades, and popups that grow out of the button that opened them." },
  { icon: Smartphone, title: "Phone patterns, finished", body: "A sheet you drag down, rows you swipe, stacked pages and cards that zoom open." },
  { icon: Palette, title: "Themes as presets", body: "Build a look on the Create page and set it up with one code." },
  { icon: WifiOff, title: "Works offline", body: "The CLI carries its own registry, so adding components needs no network." },
]

function ForShadcnUsers() {
  return (
    <section aria-labelledby="shadcn" className="flex min-w-0 flex-col gap-6">
      <div className="flex max-w-read flex-col gap-1">
        <h2 id="shadcn" className="text-title2 font-bold">
          If you know shadcn/ui
        </h2>
        <p className="text-footnote text-ink-2">It works the same way: you copy the source in and own it. Here’s what Plumbago brings.</p>
      </div>
      <div className="grid gap-x-16 gap-y-8 md:grid-cols-[repeat(2,minmax(0,28rem))]">
        {shadcnPoints.map((item) => (
          <div key={item.title} className="flex items-start gap-4">
            <item.icon className="mt-0.5 size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
            <div className="flex min-w-0 max-w-read flex-col gap-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-footnote text-ink-2">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function WhatYouGet() {
  return (
    <section aria-labelledby="what-you-get" className="flex min-w-0 flex-col gap-4">
      <h2 id="what-you-get" className="text-title2 font-bold">
        What you get
      </h2>
      <div className="on-surface grid gap-px overflow-hidden rounded-lg bg-line md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((item) => (
          <div key={item.title} className="flex items-start gap-4 bg-surface px-6 py-5">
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

const groups = [
  {
    title: "Inputs",
    names: [
      "input",
      "textarea",
      "field",
      "checkbox",
      "radio-group",
      "switch",
      "slider",
      "stepper",
      "select",
      "combobox",
      "date-picker",
      "time-picker",
      "segmented-control",
    ],
  },
  { title: "Actions", names: ["button", "back-button", "morph-button", "link", "chip"] },
  { title: "Navigation", names: ["page-header", "page-stack", "tab-bar", "zoom-open"] },
  { title: "Overlays", names: ["menu", "popover", "tooltip", "sheet"] },
  { title: "Lists & layout", names: ["island", "separator", "scroll-fade", "table", "reorder-list", "swipe-row", "sidebar"] },
  { title: "Feedback", names: ["banner", "toast", "progress", "spinner", "skeleton", "empty", "count-badge", "tag", "stat", "avatar"] },
]

const itemNamed = (name: string) => componentItems.find((item) => item.path === `/components/${name}`)

function AllComponents() {
  return (
    <section aria-labelledby="components" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 id="components" className="scroll-mt-20 text-title2 font-bold lg:scroll-mt-8">
          Components
        </h2>
        <p className="text-footnote text-ink-2">{components.length} components in six groups.</p>
      </div>
      <div className="columns-2 gap-x-4 md:gap-x-6 lg:columns-3">
        {groups.map((group) => (
          <div key={group.title} className="mb-8 flex min-w-0 break-inside-avoid flex-col gap-1">
            <h3 className="px-3 pb-1 text-footnote font-semibold text-ink-2">{group.title}</h3>
            <ul className="flex flex-col">
              {group.names.map((name) => {
                const item = itemNamed(name)
                if (!item) return null
                return (
                  <li key={name}>
                    <Link
                      href={item.path}
                      className="relative flex min-h-11 items-center gap-2.5 rounded-md px-2 py-1.5 text-[15px] leading-tight text-ink md:gap-3 md:px-3 outline-none transition-colors duration-fast hover:bg-press focus-visible:ring-2 focus-visible:ring-ring md:min-h-10"
                    >
                      <item.icon className="size-[18px] shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
                      <span className="min-w-0">{item.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
