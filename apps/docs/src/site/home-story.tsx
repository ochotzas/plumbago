import { Button } from "@plumbago/ui/button"
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react"
import { accents } from "../../../../packages/cli/src/presets.ts"
import { CodeBlock } from "./code-block.tsx"
import { accentClasses, accentStyle, type IncomingPosts, Phone, type PhoneAccent } from "./home-phone.tsx"
import { Link } from "./router.tsx"

const customAccent: PhoneAccent = { light: "#b24404", dark: "#fe9970", tintLight: "#f6dccb", tintDark: "#3a2519" }

const presetAccents: PhoneAccent[] = []
for (const accent of accents) {
  const light = accent.light?.accent
  const dark = accent.dark?.accent
  const tintLight = accent.light?.["accent-tint"]
  const tintDark = accent.dark?.["accent-tint"]
  if (light && dark && tintLight && tintDark) presetAccents.push({ light, dark, tintLight, tintDark })
}

const accentSequence = [...presetAccents.slice(0, 4), customAccent]
const accentStepMs = 560

type Step = { title: string; body: string; link?: { label: string; path: string }; extra?: ReactNode }

const steps: Step[] = [
  {
    title: "Sheets you drag",
    body: "Pull a sheet down and it follows your finger, then flies off or settles back where you let go.",
    link: { label: "Sheet", path: "/components/sheet" },
  },
  {
    title: "Rows you swipe",
    body: "Swipe a row to the left to reach its action. Pull far enough and it runs by itself.",
    link: { label: "Swipe row", path: "/components/swipe-row" },
  },
  {
    title: "Numbers that roll",
    body: "Change a count and each digit rolls to its new place, up or down.",
    link: { label: "Stat", path: "/components/stat" },
  },
  {
    title: "Changes fade in, never cut",
    body: "New rows, labels and messages arrive with a soft blur and settle into place. Nothing jumps.",
    link: { label: "Toast", path: "/components/toast" },
  },
  {
    title: "Your colors, one code",
    body: "Pick an accent, grays, corners and fonts on the Create page. The whole look is one preset code.",
  },
]

const lastStep = steps.length - 1

const desktopQuery = "(min-width: 1024px)"
const headerHeight = 64

function useActiveStep(
  stepRefs: React.RefObject<(HTMLElement | null)[]>,
  sectionRef: React.RefObject<HTMLElement | null>,
  stageRef: React.RefObject<HTMLElement | null>,
) {
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery)
    let observer: IntersectionObserver | null = null
    let frame = 0

    const readProgress = () => {
      frame = 0
      const section = sectionRef.current
      const stage = stageRef.current
      if (!section || !stage) return
      const travel = section.offsetHeight - stage.offsetHeight
      const scrolled = headerHeight - section.getBoundingClientRect().top
      if (scrolled < 0 || travel <= 0) return setActive(-1)
      setActive(Math.min(steps.length - 1, Math.floor((scrolled / travel) * steps.length)))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(readProgress)
    }

    const connect = () => {
      observer?.disconnect()
      window.removeEventListener("scroll", onScroll)
      if (desktop.matches) {
        const viewport = window.innerHeight
        observer = new IntersectionObserver(
          (entries) => {
            const entering = entries.filter((entry) => entry.isIntersecting)
            const latest = entering[entering.length - 1]
            if (!latest) return
            const index = stepRefs.current.indexOf(latest.target as HTMLElement)
            if (index >= 0) setActive(index)
          },
          { rootMargin: `-${viewport * 0.45}px 0px -${viewport * 0.45}px 0px` },
        )
        for (const element of stepRefs.current) if (element) observer.observe(element)
        return
      }
      window.addEventListener("scroll", onScroll, { passive: true })
      readProgress()
    }

    connect()
    window.addEventListener("resize", connect)
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", connect)
    }
  }, [stepRefs, sectionRef, stageRef])

  return active
}

const phoneWidth = 340
const phoneHeight = 736

function useStageScale(areaRef: React.RefObject<HTMLElement | null>) {
  const [scale, setScale] = useState<number | null>(null)

  useEffect(() => {
    const area = areaRef.current
    if (!area) return
    const measure = () => {
      if (window.matchMedia(desktopQuery).matches) return setScale(null)
      setScale(Math.min(1, area.clientWidth / phoneWidth, area.clientHeight / phoneHeight))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    window.addEventListener("resize", measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [areaRef])

  return scale
}

function AccentButton({ accent }: { accent: PhoneAccent | null }) {
  return (
    <span style={accentStyle(accent)} className={accent ? accentClasses : undefined}>
      <Button
        nativeButton={false}
        render={<Link href="/create" />}
        className={`transition-[background-color,color,scale] duration-base ease-out ${accent ? "bg-accent text-on-ink" : ""}`}
      >
        Create a theme
      </Button>
    </span>
  )
}

function AccentDots({ value, onChange, compact = false }: { value: PhoneAccent | null; onChange: (accent: PhoneAccent) => void; compact?: boolean }) {
  return (
    <ul className={`flex items-center ${compact ? "shrink-0" : "flex-wrap gap-1"}`} aria-label="Accent colors">
      {[...presetAccents, customAccent].map((accent) => (
        <li key={accent.light}>
          <button
            type="button"
            onClick={() => onChange(accent)}
            aria-label={`Accent ${accent.light}`}
            aria-pressed={value?.light === accent.light}
            style={{ "--dot-light": accent.light, "--dot-dark": accent.dark } as CSSProperties}
            className={`relative grid h-11 place-items-center rounded-full outline-none after:absolute after:-inset-x-0.5 after:inset-y-0 focus-visible:ring-2 focus-visible:ring-ring ${compact ? "w-9" : "w-11"}`}
          >
            <span
              className={`${compact ? "size-6" : "size-7"} rounded-full bg-(--dot-light) ring-offset-2 ring-offset-bg transition-[box-shadow] duration-fast dark:bg-(--dot-dark) ${value?.light === accent.light ? "ring-2 ring-(--dot-light) dark:ring-(--dot-dark)" : "ring-1 ring-line ring-inset"}`}
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

function StepLink({ link }: { link: { label: string; path: string } }) {
  return (
    <Link href={link.path} className="relative w-fit text-footnote font-semibold text-ink underline-offset-4 after:absolute after:-inset-3 hover:underline">
      {link.label} →
    </Link>
  )
}

function Caption({
  step,
  index,
  active,
  accent,
  onAccent,
}: {
  step: Step
  index: number
  active: number
  accent: PhoneAccent | null
  onAccent: (accent: PhoneAccent) => void
}) {
  const current = active === index
  const hiddenOffset = index < active ? "motion-safe:-translate-y-1" : "motion-safe:translate-y-1.5"
  return (
    <div
      aria-hidden={!current}
      inert={!current}
      className={`col-start-1 row-start-1 flex min-w-0 flex-col gap-2 transition-[opacity,filter,translate,scale] ${
        current
          ? "opacity-100 duration-spring ease-spring delay-100"
          : `pointer-events-none opacity-0 duration-base ease-in motion-safe:scale-98 motion-safe:blur-[8px] ${hiddenOffset}`
      }`}
    >
      <div className="flex items-baseline gap-3">
        <p className="text-caption font-semibold text-ink-2 tabular-nums">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="text-title2 font-bold text-balance">{step.title}</h3>
      </div>
      <p className="text-body text-ink-2 text-pretty">{step.body}</p>
      {step.link && <StepLink link={step.link} />}
      {index === lastStep && (
        <div className="flex items-center gap-2">
          <AccentDots value={accent} onChange={onAccent} compact />
          <AccentButton accent={accent} />
        </div>
      )}
    </div>
  )
}

function Progress({ active }: { active: number }) {
  return (
    <div aria-hidden="true" className="flex gap-1.5">
      {steps.map((step, index) => (
        <span key={step.title} className={`h-1 w-6 rounded-full transition-colors duration-base ease-out ${index <= active ? "bg-ink" : "bg-line"}`} />
      ))}
    </div>
  )
}

function StepText({
  step,
  index,
  active,
  accent,
  onAccent,
  setRef,
}: {
  step: Step
  index: number
  active: boolean
  accent: PhoneAccent | null
  onAccent: (accent: PhoneAccent) => void
  setRef: (element: HTMLElement | null) => void
}) {
  return (
    <article
      ref={setRef}
      aria-current={active ? "step" : undefined}
      className={`flex min-w-0 flex-col justify-center gap-4 transition-[color,filter] duration-spring ease-spring lg:min-h-[78vh] ${
        active ? "text-ink" : "text-ink-3 motion-safe:blur-[2px]"
      }`}
    >
      <p className="text-caption font-semibold tabular-nums">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="max-w-[18ch] text-title2 font-bold text-balance lg:text-title1">{step.title}</h3>
      <p className="max-w-read text-body text-pretty lg:text-headline">{step.body}</p>
      {step.link && <StepLink link={step.link} />}
      {index === lastStep && (
        <div className="flex flex-col items-start gap-4 text-ink">
          <AccentDots value={accent} onChange={onAccent} />
          <CodeBlock code="npx plumbago init --preset bz000000d9622b" language="shell" className="w-full max-w-lg max-lg:hidden" />
          <AccentButton accent={accent} />
        </div>
      )}
    </article>
  )
}

export function Story() {
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const step = useActiveStep(stepRefs, sectionRef, stageRef)
  const scale = useStageScale(areaRef)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [topLiked, setTopLiked] = useState(false)
  const [incoming, setIncoming] = useState<IncomingPosts>("none")
  const [nudge, setNudge] = useState(0)
  const [accent, setAccent] = useState<PhoneAccent | null>(null)

  useEffect(() => {
    const timers: number[] = []
    const later = (delay: number, run: () => void) => timers.push(window.setTimeout(run, delay))
    setSheetOpen(false)
    setTopLiked(step > 2)
    setIncoming("none")
    if (step < lastStep) setAccent(null)
    if (step === 0) later(450, () => setSheetOpen(true))
    if (step === 1) later(450, () => setNudge((count) => count + 1))
    if (step === 2) later(500, () => setTopLiked(true))
    if (step === 3) {
      later(350, () => setIncoming("pill"))
      later(1400, () => setIncoming("shown"))
    }
    if (step === lastStep) {
      for (const [index, next] of accentSequence.entries()) later(350 + index * accentStepMs, () => setAccent(next))
    }
    return () => {
      for (const timer of timers) window.clearTimeout(timer)
    }
  }, [step])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story"
      className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-24 max-lg:h-[450svh] lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 2xl:gap-28"
    >
      <h2 id="story" className="sr-only">
        How it feels
      </h2>
      <ol className="sr-only lg:hidden">
        {steps.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
      <div
        ref={stageRef}
        className="sticky top-16 z-10 flex h-[calc(100svh-4rem)] flex-col items-center gap-4 pb-4 max-lg:order-first max-lg:pt-6 lg:col-start-2 lg:row-start-1 lg:top-0 lg:h-dvh lg:justify-center lg:p-0"
      >
        <div ref={areaRef} className="flex min-h-0 w-full flex-1 items-center justify-center lg:w-auto lg:flex-none">
          <div style={scale === null ? undefined : { width: phoneWidth * scale, height: phoneHeight * scale }}>
            <div style={scale === null ? undefined : { width: phoneWidth, height: phoneHeight, transform: `scale(${scale})`, transformOrigin: "top left" }}>
              <Phone sheetOpen={sheetOpen} onSheetOpenChange={setSheetOpen} topLiked={topLiked} incoming={incoming} nudge={nudge} accent={accent} />
            </div>
          </div>
        </div>
        <div className="grid h-[168px] w-full shrink-0 items-start px-gutter lg:hidden">
          {steps.map((item, index) => (
            <Caption key={item.title} step={item} index={index} active={step} accent={accent} onAccent={setAccent} />
          ))}
        </div>
        <div className="lg:hidden">
          <Progress active={step} />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-24 max-lg:hidden lg:col-start-1 lg:row-start-1 lg:gap-0">
        {steps.map((item, index) => (
          <StepText
            key={item.title}
            step={item}
            index={index}
            active={step === index}
            accent={accent}
            onAccent={setAccent}
            setRef={(element) => {
              stepRefs.current[index] = element
            }}
          />
        ))}
      </div>
    </section>
  )
}
