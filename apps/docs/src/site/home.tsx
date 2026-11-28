import { Button } from "@plumbago/ui/button"
import { Skeleton } from "@plumbago/ui/skeleton"
import { Toaster } from "@plumbago/ui/toast"
import { Accessibility, FileCode, Palette } from "lucide-react"
import { type CSSProperties, Suspense, useEffect } from "react"
import { CodeBlock } from "./code-block.tsx"
import { previewComponent } from "./content.ts"
import { useScrollToHash } from "./doc-page.tsx"
import { HomeCards } from "./home-cards.tsx"
import { componentItems } from "./nav.ts"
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
    <div className="flex flex-col gap-16 pt-6 pb-24 lg:gap-20 lg:pt-14">
      <Toaster />
      <Hero />
      <div className="-mb-12 max-h-[1180px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_calc(100%-220px),transparent)] md:max-h-[1040px] xl:-mb-16 xl:max-h-[960px]">
        <HomeCards />
      </div>
      <WhatYouGet />
      <ComponentGrid />
    </div>
  )
}

function Hero() {
  return (
    <header className="flex min-w-0 flex-col gap-10">
      <div className="flex flex-col gap-6">
        <h1 className="text-title1 md:max-w-[14ch] font-bold text-balance md:text-display">Calm components you copy in and own.</h1>
        <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">
          One command puts a component's source in your project, and from then on it's yours to change. Built on Base UI and Tailwind CSS v4, styled by the
          Graphite design system.
        </p>
      </div>
      <CodeBlock code="npx plumbago init" language="shell" className="sm:max-w-md" />
      <div className="grid gap-3 sm:flex sm:flex-wrap">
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

const benefits = [
  { icon: FileCode, title: "Source you own", body: "Plain TypeScript and Tailwind in components/ui. No wrapper package, no version lock." },
  { icon: Accessibility, title: "Accessible behavior", body: "Base UI handles focus, keyboard and ARIA, so you can change the look without breaking them." },
  { icon: Palette, title: "One calm look", body: "Graphite surfaces, ink for emphasis, soft color only for meaning, one spring for motion." },
]

function WhatYouGet() {
  return (
    <section aria-labelledby="what-you-get" className="flex min-w-0 flex-col gap-4">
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
      <div className="grid grid-cols-2 gap-2 md:gap-3 xl:grid-cols-3 min-[2200px]:grid-cols-4">
        {componentItems.map((item) => (
          <div
            key={item.path}
            className="relative flex min-w-0 flex-col gap-3 rounded-lg bg-surface p-2 transition-[scale] md:gap-4 md:p-3 duration-spring ease-spring has-active:scale-[0.98]"
          >
            <Preview name={item.path.split("/").at(-1) ?? ""} />
            <span className="flex min-w-0 flex-col gap-1 px-1.5 pb-1.5 md:px-2 md:pb-2">
              <Link
                href={item.path}
                className="truncate text-[15px] font-semibold outline-none md:text-body after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-ring"
              >
                {item.title}
              </Link>
              <span className="hidden text-footnote text-ink-2 md:block">{item.description}</span>
            </span>
          </div>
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
      className={`on-bg pointer-events-none relative grid h-28 overflow-hidden rounded-md bg-bg md:h-40 ${choice?.top ? "place-items-start justify-items-center pt-4" : "place-items-center"}`}
      inert
      aria-hidden="true"
    >
      {name === "toast" && <span className="rounded-full bg-ink px-4 py-2.5 text-footnote font-medium text-on-ink">Menu saved</span>}
      {Demo && name !== "toast" && (
        <Suspense fallback={<Skeleton className="size-full rounded-md" />}>
          <div
            className={`flex w-full justify-center [scale:calc(var(--preview-scale)*0.6)] md:[scale:var(--preview-scale)] ${choice?.top ? "origin-top" : ""}`}
            style={{ "--preview-scale": scale } as CSSProperties}
          >
            <Demo />
          </div>
        </Suspense>
      )}
    </div>
  )
}
