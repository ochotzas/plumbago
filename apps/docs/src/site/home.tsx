import { Button } from "@plumbago/ui/button"
import { Toaster } from "@plumbago/ui/toast"
import { Accessibility, Check, FileCheck, FileCode, Hand, Moon, Zap } from "lucide-react"
import { useEffect } from "react"
import { CodeBlock } from "./code-block.tsx"
import { components } from "./content.ts"
import { useScrollToHash } from "./doc-page.tsx"
import { HeroMark } from "./hero-mark.tsx"
import { HomeBackdrop } from "./home-backdrop.tsx"
import { Story } from "./home-story.tsx"
import { componentItems } from "./nav.ts"
import { Link } from "./router.tsx"

export function HomePage() {
  useScrollToHash()
  useEffect(() => {
    document.title = "Plumbago"
  }, [])
  return (
    <div className="relative isolate flex flex-col gap-12 pt-6 pb-24 lg:gap-32 lg:pt-10">
      <HomeBackdrop />
      <Toaster />
      <Hero />
      <Story />
      <GetStarted />
    </div>
  )
}

function Hero() {
  return (
    <header className="mx-auto grid w-full min-w-0 max-w-5xl items-center gap-2 lg:min-h-[min(640px,calc(100dvh-120px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16">
      <HeroMark className="mx-auto mt-4 aspect-[4/3] w-full max-w-60 lg:order-last lg:mt-0 lg:aspect-square lg:max-w-none" />
      <div className="flex min-w-0 flex-col items-center gap-6 text-center lg:items-start lg:text-left">
        <div className="flex flex-col items-center gap-5 lg:items-start md:gap-6">
          <h1 className="text-title1 font-bold text-balance md:text-display">Components that move like iOS</h1>
          <p className="max-w-read text-headline font-normal text-ink-2 text-balance lg:text-pretty">
            Sheets you drag, rows you swipe, numbers that roll. One command copies the source into your React app, and from then on it’s yours to change.
          </p>
        </div>
        <CodeBlock code="npx plumbago init" language="shell" className="w-full text-left sm:max-w-md" />
        <div className="grid w-full gap-3 sm:flex sm:w-auto sm:justify-center">
          <Button size="lg" nativeButton={false} render={<Link href="/installation" />}>
            Get started
          </Button>
          <Button size="lg" variant="secondary" nativeButton={false} render={<Link href={componentItems[0]?.path ?? "/installation"} />}>
            Browse components
          </Button>
        </div>
      </div>
    </header>
  )
}

const steps = [
  { title: "Set up", body: "Adds the theme and helpers to your project.", code: "npx plumbago init" },
  { title: "Add components", body: "Copies the source into components/ui.", code: "npx plumbago add sheet" },
  { title: "Make it yours", body: "Edit the file like any code you wrote.", code: "components/ui/sheet.tsx" },
]

const benefits = [
  { icon: FileCode, title: "Source you own" },
  { icon: Accessibility, title: "Keyboard and screen readers" },
  { icon: Moon, title: "Light and dark" },
  { icon: Zap, title: "Respects Reduce Motion" },
  { icon: Hand, title: "Made for touch" },
  { icon: FileCheck, title: "Strict TypeScript" },
]

function GetStarted() {
  return (
    <section aria-labelledby="get-started" className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h2 id="get-started" className="text-title1 font-bold">
          Get started
        </h2>
        <p className="max-w-read text-body text-ink-2">Works the way shadcn/ui does: you copy the source in and own it.</p>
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
      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((item) => (
          <li key={item.title} className="flex min-h-11 items-center gap-3 text-body">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fill-secondary text-ink-2">
              <Check className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
            </span>
            {item.title}
          </li>
        ))}
      </ul>
      <div>
        <Button size="lg" variant="secondary" nativeButton={false} render={<Link href={componentItems[0]?.path ?? "/installation"} />}>
          Browse all {components.length} components
        </Button>
      </div>
    </section>
  )
}
