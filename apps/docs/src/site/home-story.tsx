import { Button } from "@plumbago/ui/button"
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react"
import { accents } from "../../../../packages/cli/src/presets.ts"
import { CodeBlock } from "./code-block.tsx"
import { Phone, type PhoneAccent } from "./home-phone.tsx"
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
    body: "Swipe a row to the left to reach its action. Pull far enough and it deletes itself.",
    link: { label: "Swipe row", path: "/components/swipe-row" },
  },
  {
    title: "Numbers that roll",
    body: "Change the count and each digit rolls to its new place, up or down.",
    link: { label: "Stepper", path: "/components/stepper" },
  },
  {
    title: "Popups grow out of their button",
    body: "A menu opens from the button you pressed and shrinks back into it when it closes.",
    link: { label: "Menu", path: "/components/menu" },
  },
  {
    title: "Your colors, one code",
    body: "Pick an accent, grays, corners and fonts on the Create page. The whole look is one preset code.",
  },
]

const lastStep = steps.length - 1

function useActiveStep(stepRefs: React.RefObject<(HTMLElement | null)[]>, phoneRef: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)")
    let observer: IntersectionObserver | null = null

    const connect = () => {
      observer?.disconnect()
      const viewport = window.innerHeight
      const phoneBottom = 64 + (phoneRef.current?.offsetHeight ?? 0) + 28
      const topInset = desktop.matches ? viewport * 0.45 : Math.min(phoneBottom, viewport - 120)
      const bottomInset = desktop.matches ? viewport * 0.45 : Math.max(0, viewport - topInset - 56)
      observer = new IntersectionObserver(
        (entries) => {
          const entering = entries.filter((entry) => entry.isIntersecting)
          const latest = entering[entering.length - 1]
          if (!latest) return
          const index = stepRefs.current.indexOf(latest.target as HTMLElement)
          if (index >= 0) setActive(index)
        },
        { rootMargin: `-${topInset}px 0px -${bottomInset}px 0px` },
      )
      for (const element of stepRefs.current) if (element) observer.observe(element)
    }

    connect()
    window.addEventListener("resize", connect)
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", connect)
    }
  }, [stepRefs, phoneRef])

  return active
}

function AccentDots({ value, onChange }: { value: PhoneAccent | null; onChange: (accent: PhoneAccent) => void }) {
  return (
    <ul className="flex flex-wrap items-center gap-1" aria-label="Accent colors">
      {[...presetAccents, customAccent].map((accent) => (
        <li key={accent.light}>
          <button
            type="button"
            onClick={() => onChange(accent)}
            aria-label={`Accent ${accent.light}`}
            aria-pressed={value?.light === accent.light}
            style={{ "--dot-light": accent.light, "--dot-dark": accent.dark } as CSSProperties}
            className="relative grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={`size-7 rounded-full bg-(--dot-light) ring-offset-2 ring-offset-bg transition-[box-shadow] duration-fast dark:bg-(--dot-dark) ${value?.light === accent.light ? "ring-2 ring-ink" : "ring-1 ring-line ring-inset"}`}
            />
          </button>
        </li>
      ))}
    </ul>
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
      className={`flex min-w-0 flex-col justify-center gap-4 transition-[color,filter] duration-spring ease-spring max-lg:on-surface max-lg:rounded-lg max-lg:bg-surface max-lg:p-5 lg:min-h-[78vh] ${
        active ? "text-ink" : "text-ink-3 motion-safe:blur-[2px]"
      }`}
    >
      <p className="text-caption font-semibold tabular-nums">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="max-w-[18ch] text-title2 font-bold text-balance lg:text-title1">{step.title}</h3>
      <p className="max-w-read text-body text-pretty lg:text-headline">{step.body}</p>
      {step.link && (
        <Link
          href={step.link.path}
          className="relative w-fit text-footnote font-semibold text-ink underline-offset-4 after:absolute after:-inset-3 hover:underline"
        >
          {step.link.label} →
        </Link>
      )}
      {index === lastStep && (
        <div className="flex flex-col items-start gap-4 text-ink">
          <AccentDots value={accent} onChange={onAccent} />
          <CodeBlock code="npx plumbago init --preset bz000000d9622b" language="shell" className="w-full max-w-lg max-lg:hidden" />
          <Button nativeButton={false} render={<Link href="/create" />}>
            Create a theme
          </Button>
        </div>
      )}
    </article>
  )
}

export function Story() {
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const phoneRef = useRef<HTMLDivElement>(null)
  const step = useActiveStep(stepRefs, phoneRef)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [guests, setGuests] = useState<number | null>(4)
  const [menuOpen, setMenuOpen] = useState(false)
  const [nudge, setNudge] = useState(0)
  const [accent, setAccent] = useState<PhoneAccent | null>(null)

  useEffect(() => {
    const timers: number[] = []
    const later = (delay: number, run: () => void) => timers.push(window.setTimeout(run, delay))
    setSheetOpen(false)
    setMenuOpen(false)
    setGuests(step >= 2 ? 6 : 4)
    if (step < lastStep) setAccent(null)
    if (step === 0) later(450, () => setSheetOpen(true))
    if (step === 1) later(750, () => setNudge((count) => count + 1))
    if (step === 2) {
      setGuests(4)
      later(450, () => setGuests(6))
    }
    if (step === 3) later(400, () => setMenuOpen(true))
    if (step === lastStep) {
      for (const [index, next] of accentSequence.entries()) later(350 + index * accentStepMs, () => setAccent(next))
    }
    return () => {
      for (const timer of timers) window.clearTimeout(timer)
    }
  }, [step])

  return (
    <section
      aria-labelledby="story"
      className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-24 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 2xl:gap-28"
    >
      <h2 id="story" className="sr-only">
        How it feels
      </h2>
      <div className="sticky top-16 z-10 -mx-gutter flex justify-center px-gutter pb-2 max-lg:order-first lg:col-start-2 lg:row-start-1 lg:mx-0 lg:top-0 lg:h-dvh lg:items-center lg:p-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-bg/85 backdrop-blur-xl lg:hidden">
          <div className="absolute inset-x-0 top-full h-6 bg-linear-to-b from-bg/85 to-transparent" />
        </div>
        <div ref={phoneRef}>
          <Phone
            sheetOpen={sheetOpen}
            onSheetOpenChange={setSheetOpen}
            guests={guests}
            onGuestsChange={setGuests}
            menuOpen={menuOpen}
            onMenuOpenChange={setMenuOpen}
            nudge={nudge}
            accent={accent}
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-24 lg:col-start-1 lg:row-start-1 lg:gap-0">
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
