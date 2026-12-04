import { Button } from "@plumbago/ui/button"
import { Toaster } from "@plumbago/ui/toast"
import { useEffect } from "react"
import { CodeBlock } from "./code-block.tsx"
import { useScrollToHash } from "./doc-page.tsx"
import { HeroMark } from "./hero-mark.tsx"
import { HomeBackdrop } from "./home-backdrop.tsx"
import { GetStarted } from "./home-get-started.tsx"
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
