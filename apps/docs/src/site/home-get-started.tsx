import { Button } from "@plumbago/ui/button"
import { Accessibility, ArrowRight, Bot, FileCheck, FileCode, Hand, Moon, RotateCcw, Zap } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { CopyButton } from "./code-block.tsx"
import { components } from "./content.ts"
import { componentItems } from "./nav.ts"
import { Link } from "./router.tsx"

type Line =
  | { kind: "command"; text: string; step: number }
  | { kind: "note"; label: string; text: string }
  | { kind: "written"; path: string; detail?: string }
  | { kind: "done"; text: string; command: string }
  | { kind: "blank" }

const session: Line[] = [
  { kind: "command", text: "npx plumbago init", step: 0 },
  { kind: "note", label: "Plumbago", text: "components go to src/components/ui, helpers to src/lib, theme next to src/index.css" },
  { kind: "written", path: "src/plumbago.css" },
  { kind: "written", path: "src/index.css", detail: "(imports the theme)" },
  { kind: "written", path: "src/lib/cn.ts" },
  { kind: "done", text: "Done. Add components with", command: "npx plumbago add button" },
  { kind: "blank" },
  { kind: "command", text: "npx plumbago add sheet", step: 1 },
  { kind: "written", path: "src/components/ui/sheet.tsx" },
  { kind: "written", path: "src/components/ui/button.tsx" },
  { kind: "written", path: "src/lib/morph.ts" },
  { kind: "written", path: "src/lib/spring.ts" },
]

const steps = [
  { title: "Set up", body: "Adds the theme, the cn helper and a plumbago.json to your React and Tailwind project." },
  { title: "Add components", body: "Copies each component's source into components/ui, with the helpers it uses." },
  { title: "Make it yours", body: "Open src/components/ui/sheet.tsx and change it like any code you wrote. There's no package to update." },
]

const benefits = [
  { icon: FileCode, title: "Source you own", body: "Plain TypeScript and Tailwind in components/ui. No wrapper package." },
  { icon: Accessibility, title: "Keyboard and screen readers", body: "Base UI handles focus, keys and ARIA for every part." },
  { icon: Moon, title: "Light and dark", body: "Every component reads the theme tokens, so dark mode comes with it." },
  { icon: Zap, title: "Respects Reduce Motion", body: "With Reduce Motion on, movement becomes a simple fade." },
  { icon: Hand, title: "Made for touch", body: "Small controls get an invisible hit area, so every target reaches 44px." },
  { icon: FileCheck, title: "Strict TypeScript", body: "Works in a fresh Vite app with strict settings. No enums or namespaces." },
]

const lineKey = (line: Line) => {
  if (line.kind === "command" || line.kind === "done" || line.kind === "note") return `${line.kind}:${line.text}`
  if (line.kind === "written") return `written:${line.path}`
  return "blank"
}

const commandPause = 650
const linePause = 110
const replayPause = 360

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function useSessionPlayback() {
  const terminalRef = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const terminal = terminalRef.current
    if (!terminal) return
    let timer = 0
    const play = () => {
      if (reducedMotion()) {
        setShown(session.length)
        return
      }
      let index = 0
      const next = () => {
        index += 1
        setShown(index)
        if (index >= session.length) return
        timer = window.setTimeout(next, session[index]?.kind === "command" ? commandPause : linePause)
      }
      timer = window.setTimeout(next, run > 0 ? replayPause : 0)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        play()
      },
      { threshold: 0.5 },
    )
    setShown(0)
    observer.observe(terminal)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [run])

  const reached = session.slice(0, shown).reduce((step, line) => (line.kind === "command" ? line.step : step), -1)
  const finished = shown >= session.length
  return { terminalRef, shown, finished, activeStep: finished ? 2 : reached, replay: () => setRun((count) => count + 1) }
}

function TerminalLine({ line }: { line: Line }) {
  if (line.kind === "blank") return <span className="block h-[22px]" />
  if (line.kind === "command")
    return (
      <span className="block text-ink">
        <span className="mr-3 text-ink-3 select-none">$</span>
        {line.text}
      </span>
    )
  if (line.kind === "note")
    return (
      <span className="block text-ink-2">
        <span className="font-semibold text-ink">{line.label}</span> {line.text}
      </span>
    )
  if (line.kind === "written")
    return (
      <span className="block text-ink">
        <span className="mr-2 text-success">✓</span>
        {line.path}
        {line.detail && <span className="text-ink-3"> {line.detail}</span>}
      </span>
    )
  return (
    <span className="block pt-[22px] text-ink-2">
      {line.text} <span className="font-semibold text-ink">{line.command}</span>
    </span>
  )
}

function Terminal({ playback }: { playback: ReturnType<typeof useSessionPlayback> }) {
  return (
    <div ref={playback.terminalRef} className="on-surface flex min-w-0 flex-col overflow-hidden rounded-lg bg-surface">
      <div className="flex h-11 items-center gap-1 border-b border-line pr-1.5 pl-5 font-mono text-[13px] text-ink-2">
        <span className="min-w-0 flex-1 truncate">~/my-app</span>
        <Button
          variant="plain"
          size="icon"
          aria-label="Play again"
          onClick={playback.replay}
          className={`transition-[opacity,filter,scale] duration-base ease-out ${playback.finished ? "" : "pointer-events-none opacity-0 motion-safe:blur-[3px]"}`}
        >
          <RotateCcw strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CopyButton text={"npx plumbago init\nnpx plumbago add sheet"} label="Copy commands" />
      </div>
      <pre className="m-0 px-5 py-4 font-mono text-[12.5px]/[22px] break-words whitespace-pre-wrap sm:text-[13px]/[22px]">
        <code>
          {session.map((line, index) => (
            <span
              key={lineKey(line)}
              aria-hidden={index >= playback.shown || undefined}
              className={`block transition-[opacity,filter,translate] ${line.kind === "note" || line.kind === "done" ? "max-sm:hidden" : ""} ${
                index < playback.shown ? "duration-spring ease-spring" : "opacity-0 duration-base ease-in motion-safe:-translate-y-0.5 motion-safe:blur-[3px]"
              }`}
            >
              <TerminalLine line={line} />
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

function StepList({ activeStep }: { activeStep: number }) {
  return (
    <ol className="flex flex-col gap-5 max-sm:hidden">
      {steps.map((step, index) => {
        const reached = index <= activeStep
        return (
          <li key={step.title} className="flex gap-4">
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full text-footnote font-semibold tabular-nums transition-colors duration-base ease-out ${
                reached ? "bg-ink text-on-ink" : "bg-fill-secondary text-ink-2"
              }`}
            >
              {index + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-1 pt-1">
              <h3 className="text-headline font-semibold">{step.title}</h3>
              <p className="max-w-read text-body text-ink-2 text-pretty">{step.body}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function GetStarted() {
  const playback = useSessionPlayback()
  return (
    <section aria-labelledby="get-started" className="@container mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-10 sm:gap-14">
      <div className="flex flex-col gap-3 max-sm:order-first">
        <h2 id="get-started" className="text-title1 font-bold text-balance">
          Two commands, then it’s your code
        </h2>
        <p className="max-w-read text-body text-ink-2 text-pretty sm:text-headline sm:font-normal">
          It works the way shadcn/ui does: you copy the source in and own it.
        </p>
      </div>
      <div className="grid min-w-0 gap-6 max-sm:contents sm:gap-10 @3xl:grid-cols-2 @3xl:items-start @3xl:gap-x-12 @5xl:gap-x-16">
        <div className="flex min-w-0 flex-col gap-6 max-sm:contents sm:gap-8">
          <StepList activeStep={playback.activeStep} />
          <div className="grid gap-3 max-sm:order-last sm:flex">
            <Button size="lg" nativeButton={false} render={<Link href="/installation" />}>
              Installation guide
            </Button>
            <Button size="lg" variant="secondary" nativeButton={false} render={<Link href={componentItems[0]?.path ?? "/installation"} />}>
              Browse all {components.length} components
            </Button>
          </div>
        </div>
        <div className="min-w-0 @max-3xl:order-first">
          <Terminal playback={playback} />
        </div>
      </div>
      <ul className="on-surface grid rounded-lg bg-surface max-sm:px-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8 sm:p-8 @4xl:grid-cols-3">
        {benefits.map((item) => (
          <li key={item.title} className="flex min-w-0 items-start gap-3 max-sm:border-line max-sm:py-3.5 max-sm:not-last:border-b sm:gap-3.5">
            <span className="grid size-6 shrink-0 place-items-center text-ink-2 sm:size-9 sm:rounded-full sm:bg-fill-secondary">
              <item.icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5 sm:gap-1 sm:pt-1.5">
              <h3 className="text-body font-semibold">{item.title}</h3>
              <p className="text-footnote text-ink-2 text-pretty">{item.body}</p>
            </div>
          </li>
        ))}
        <li className="flex min-w-0 items-start gap-3 max-sm:py-3.5 sm:col-span-full sm:gap-3.5 sm:border-t sm:border-line sm:pt-8">
          <span className="grid size-6 shrink-0 place-items-center text-ink-2 sm:size-9 sm:rounded-full sm:bg-fill-secondary">
            <Bot className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-6 sm:pt-0.5">
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:gap-1">
              <h3 className="text-body font-semibold">Works with agents</h3>
              <p className="max-w-read text-footnote text-ink-2 text-pretty">
                A Claude Code skill, an MCP server and Markdown docs, so Claude Code and Cursor add components instead of writing look-alikes.
              </p>
            </div>
            <Link
              href="/agents"
              className="group/agents mt-1.5 inline-flex shrink-0 items-center gap-1 self-start text-footnote font-semibold text-ink sm:mt-0 sm:self-center"
            >
              Set up your agent
              <ArrowRight
                className="size-4 transition-transform duration-fast ease-out group-hover/agents:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </li>
      </ul>
    </section>
  )
}
