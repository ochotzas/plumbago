import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Radio, RadioGroup } from "@plumbago/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  accents,
  colorTokens,
  corners,
  decodePreset,
  defaultPreset,
  describePreset,
  encodePreset,
  fontImport,
  fonts,
  type Preset,
  type ThemeMode,
  tones,
} from "../../../../packages/cli/src/presets.ts"
import { CodeBlock } from "./code-block.tsx"
import { CreatePreview } from "./create-preview.tsx"
import { guides } from "./nav.ts"

type TransitionHost = { startViewTransition?: (update: () => void) => { ready: Promise<unknown>; finished: Promise<unknown> } }

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function siteMode(): ThemeMode {
  const chosen = document.documentElement.dataset.theme
  if (chosen === "light" || chosen === "dark") return chosen
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function presetFromUrl() {
  const code = new URLSearchParams(window.location.search).get("preset")
  return (code && decodePreset(code)) || defaultPreset
}

const loadedFonts = new Set<string>()

function loadFont(preset: Preset) {
  const href = /url\("([^"]+)"\)/.exec(fontImport(preset) ?? "")?.[1]
  if (!href || loadedFonts.has(href)) return
  loadedFonts.add(href)
  const link = document.createElement("link")
  link.rel = "stylesheet"
  link.href = href
  document.head.appendChild(link)
}

function transitionPreview(shell: HTMLElement | null, update: () => void) {
  const scoped = shell as (HTMLElement & TransitionHost) | null
  const start =
    reducedMotion() || !scoped
      ? undefined
      : scoped.startViewTransition
        ? scoped.startViewTransition.bind(scoped)
        : (document as TransitionHost).startViewTransition?.bind(document)
  if (!start || !scoped) {
    update()
    return
  }
  scoped.style.viewTransitionName = "create-preview"
  const transition = start(() => flushSync(update))
  transition.ready.catch(() => undefined)
  void transition.finished
    .catch(() => undefined)
    .finally(() => {
      scoped.style.viewTransitionName = ""
    })
}

function ControlGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex flex-col">
      <IslandLabel>{label}</IslandLabel>
      {children}
    </section>
  )
}

type Option = { id: string; label: string; description?: string }

function OptionRows({
  label,
  options,
  value,
  onChange,
  swatch,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (id: string) => void
  swatch: (option: Option) => ReactNode
}) {
  return (
    <Island variant="list">
      <RadioGroup aria-label={label} value={value} onValueChange={(next) => onChange(String(next))} className="gap-0">
        {options.map((option) => (
          <ListRow key={option.id} data-interactive="">
            {swatch(option)}
            <ListRowText>
              <ListRowTitle>
                <label htmlFor={`${label}-${option.id}`} className="cursor-pointer after:absolute after:inset-0 after:content-['']">
                  {option.label}
                </label>
              </ListRowTitle>
              {option.description && <ListRowSubtitle>{option.description}</ListRowSubtitle>}
            </ListRowText>
            <Radio id={`${label}-${option.id}`} variant="check" value={option.id} />
          </ListRow>
        ))}
      </RadioGroup>
    </Island>
  )
}

function AccentSwatch({ preset, id, mode }: { preset: Preset; id: string; mode: ThemeMode }) {
  const accent = accents.find((item) => item.id === id) ?? preset.accent
  const color = colorTokens({ ...preset, accent }, mode).accent
  return <span aria-hidden="true" className="size-7 shrink-0 rounded-full ring-1 ring-line ring-inset" style={{ background: color }} />
}

function ToneSwatch({ preset, id, mode }: { preset: Preset; id: string; mode: ThemeMode }) {
  const tone = tones.find((item) => item.id === id) ?? preset.tone
  const colors = colorTokens({ ...preset, tone }, mode)
  return (
    <span aria-hidden="true" className="relative size-9 shrink-0 overflow-hidden rounded-sm ring-1 ring-line ring-inset" style={{ background: colors.bg }}>
      <span className="absolute inset-x-1.5 top-1.5 bottom-0 rounded-t-[6px]" style={{ background: colors.surface }} />
      <span className="absolute bottom-0 left-3 h-4 w-3 rounded-t-[3px]" style={{ background: colors.ink }} />
    </span>
  )
}

export function CreatePage() {
  const { title, description } = guides.find((item) => item.path === "/create") ?? { title: "Create", description: "" }
  const [preset, setPreset] = useState<Preset>(presetFromUrl)
  const [mode, setMode] = useState<ThemeMode>(siteMode)
  const shellRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const code = encodePreset(preset)

  useEffect(() => {
    document.title = `${title} · Plumbago`
  }, [title])

  useEffect(() => {
    for (const font of fonts) loadFont({ ...defaultPreset, font })
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set("preset", code)
    window.history.replaceState(window.history.state, "", url)
  }, [code])

  const change = (next: Partial<Preset>) => transitionPreview(shellRef.current, () => setPreset((current) => ({ ...current, ...next })))
  const pick = <T extends { id: string }>(list: T[], id: string) => list.find((item) => item.id === id)

  return (
    <div className="flex flex-col gap-8 pt-6 pb-24 lg:gap-10 lg:pt-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-title1 font-bold text-balance">{title}</h1>
        <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">{description}</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <SegmentedControl
              aria-label="Preview appearance"
              value={mode}
              onValueChange={(next) => transitionPreview(shellRef.current, () => setMode(next === "dark" ? "dark" : "light"))}
              className="w-44"
            >
              <SegmentedControlItem value="light">Light</SegmentedControlItem>
              <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
            </SegmentedControl>
            <Button variant="secondary" size="sm" disabled={code === encodePreset(defaultPreset)} onClick={() => change(defaultPreset)}>
              Reset to Graphite
            </Button>
          </div>
          <ControlGroup label="Accent">
            <OptionRows
              label="Accent"
              options={accents}
              value={preset.accent.id}
              onChange={(id) => change({ accent: pick(accents, id) ?? preset.accent })}
              swatch={(option) => <AccentSwatch preset={preset} id={option.id} mode={mode} />}
            />
          </ControlGroup>
          <ControlGroup label="Grays">
            <OptionRows
              label="Grays"
              options={tones}
              value={preset.tone.id}
              onChange={(id) => change({ tone: pick(tones, id) ?? preset.tone })}
              swatch={(option) => <ToneSwatch preset={preset} id={option.id} mode={mode} />}
            />
          </ControlGroup>
          <ControlGroup label="Corners">
            <SegmentedControl
              aria-label="Corners"
              value={preset.corner.id}
              onValueChange={(id) => change({ corner: pick(corners, String(id)) ?? preset.corner })}
              className="w-full"
            >
              {corners.map((corner) => (
                <SegmentedControlItem key={corner.id} value={corner.id}>
                  {corner.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </ControlGroup>
          <ControlGroup label="Font">
            <SegmentedControl
              aria-label="Font"
              value={preset.font.id}
              onValueChange={(id) => change({ font: pick(fonts, String(id)) ?? preset.font })}
              className="w-full"
            >
              {fonts.map((font) => (
                <SegmentedControlItem key={font.id} value={font.id} style={{ fontFamily: font.stack }}>
                  {font.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </ControlGroup>
          <section aria-label="Your preset" className="flex flex-col gap-4 pt-2">
            <Island className="flex flex-col gap-2">
              <span className="text-caption font-semibold text-ink-2">Preset code</span>
              <BlurSwap text={code} live className="font-mono text-title1 font-bold tracking-tight tabular-nums" />
              <p key={describePreset(preset)} className="text-footnote text-ink-2 motion-safe:animate-pop-in">
                {describePreset(preset)}
              </p>
            </Island>
            <div>
              <IslandLabel>New project</IslandLabel>
              <CodeBlock code={`npx plumbago init --preset ${code}`} language="shell" />
            </div>
            <div>
              <IslandLabel>Existing project</IslandLabel>
              <CodeBlock code={`npx plumbago apply ${code}`} language="shell" />
            </div>
          </section>
        </div>
        <PreviewShell shellRef={shellRef}>
          <CreatePreview preset={preset} mode={mode} frameRef={frameRef} />
        </PreviewShell>
      </div>
    </div>
  )
}

function PreviewShell({ shellRef, children }: { shellRef: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  return (
    <section
      ref={shellRef}
      aria-label="Live preview"
      className="min-w-0 overflow-hidden rounded-xl ring-1 ring-line flex flex-col lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)]"
    >
      {children}
    </section>
  )
}
