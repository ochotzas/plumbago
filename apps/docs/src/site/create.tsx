import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Island, IslandLabel, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Radio, RadioGroup } from "@plumbago/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  accents,
  colorTokens,
  corners,
  customAccent,
  decodePreset,
  defaultPreset,
  densities,
  describePreset,
  encodePreset,
  fontImport,
  fonts,
  headings,
  menus,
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

const customOption: Option = { id: "custom", label: "Custom", description: "Any color; adjusted so text stays readable" }

const fallbackHex = "#d9622b"

function ControlSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-headline font-bold">{title}</h2>
      {children}
    </div>
  )
}

function DescribedSegments({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { id: string; label: string; description: string }[]
  value: string
  onChange: (id: string) => void
}) {
  const current = options.find((option) => option.id === value)
  return (
    <ControlGroup label={label}>
      <SegmentedControl aria-label={label} value={value} onValueChange={(id) => onChange(String(id))} className="w-full">
        {options.map((option) => (
          <SegmentedControlItem key={option.id} value={option.id}>
            {option.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <BlurSwap text={current?.description ?? ""} className="mt-2 ml-1 text-footnote text-ink-2" />
    </ControlGroup>
  )
}

function OptionRows({
  label,
  options,
  value,
  onChange,
  swatch,
  face,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (id: string) => void
  swatch: (option: Option) => ReactNode
  face?: (option: Option) => string | undefined
}) {
  return (
    <Island variant="list">
      <RadioGroup aria-label={label} value={value} onValueChange={(next) => onChange(String(next))} className="gap-0">
        {options.map((option) => (
          <ListRow key={option.id} data-interactive="">
            {swatch(option)}
            <ListRowText>
              <ListRowTitle>
                <label
                  htmlFor={`${label}-${option.id}`}
                  style={{ fontFamily: face?.(option) }}
                  className="cursor-pointer after:absolute after:inset-0 after:content-['']"
                >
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

function AccentSwatch({ preset, id, mode, customHex }: { preset: Preset; id: string; mode: ThemeMode; customHex: string }) {
  const accent = accents.find((item) => item.id === id) ?? preset.accent
  const color = id === "custom" ? (customAccent(customHex)?.hex ?? fallbackHex) : colorTokens({ ...preset, accent }, mode).accent
  return <span aria-hidden="true" className="size-7 shrink-0 rounded-full ring-1 ring-line ring-inset" style={{ background: color }} />
}

function HeadingSwatch({ id }: { id: string }) {
  const heading = headings.find((item) => item.id === id)
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-fill-secondary text-headline font-bold ring-1 ring-line ring-inset"
      style={{ fontFamily: heading?.stack ?? undefined }}
    >
      Aa
    </span>
  )
}

function CustomAccentPanel({ open, hexText, onHexText, preset }: { open: boolean; hexText: string; onHexText: (text: string) => void; preset: Preset }) {
  const parsed = customAccent(hexText)
  const picked = parsed?.hex ?? fallbackHex
  const adjusted = (["light", "dark"] as const)
    .map((mode) => ({ mode, color: colorTokens({ ...preset, accent: customAccent(picked) ?? preset.accent }, mode).accent }))
    .filter((item) => item.color !== picked)
  const note =
    !preset.accent.hex || adjusted.length === 0
      ? "Used as picked in light and dark"
      : `Adjusted to ${adjusted.map((item) => `${item.color} in ${item.mode}`).join(" and ")} so text stays readable`
  return (
    <div
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity,filter] duration-spring ease-spring ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 motion-safe:blur-[6px]"}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="flex flex-col gap-3 pt-4">
          <div className="flex items-end gap-3">
            <input
              type="color"
              aria-label="Pick a color"
              value={picked}
              onChange={(event) => onHexText(event.target.value)}
              className="size-11 shrink-0 cursor-pointer appearance-none rounded-md bg-transparent p-0 ring-1 ring-line ring-inset focus-visible:outline-2 focus-visible:outline-accent [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md"
            />
            <TextField
              label="Hex"
              value={hexText}
              onChange={(event) => onHexText(event.target.value)}
              error={parsed ? undefined : "Use six hex digits, like #ffcc00"}
              spellCheck={false}
              autoComplete="off"
              className="min-w-0 flex-1"
            />
          </div>
          <BlurSwap text={note} className="ml-1 text-footnote text-ink-2" />
        </div>
      </div>
    </div>
  )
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
  const [hexText, setHexText] = useState(() => preset.accent.hex ?? fallbackHex)
  const code = encodePreset(preset)

  useEffect(() => {
    document.title = `${title} · Plumbago`
  }, [title])

  useEffect(() => {
    for (const font of fonts) loadFont({ ...defaultPreset, font })
    const system = fonts.find((font) => font.googleFamily === null) ?? defaultPreset.font
    for (const heading of headings) loadFont({ ...defaultPreset, font: system, heading })
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set("preset", code)
    window.history.replaceState(window.history.state, "", url)
  }, [code])

  const change = (next: Partial<Preset>) => transitionPreview(shellRef.current, () => setPreset((current) => ({ ...current, ...next })))
  const editHex = (text: string) => {
    setHexText(text)
    const custom = customAccent(text)
    if (custom) change({ accent: custom })
  }
  const chooseAccent = (id: string) => {
    if (id === "custom") change({ accent: customAccent(hexText) ?? customAccent(fallbackHex) ?? preset.accent })
    else change({ accent: pick(accents, id) ?? preset.accent })
  }
  const pick = <T extends { id: string }>(list: T[], id: string) => list.find((item) => item.id === id)

  return (
    <div className="flex flex-col gap-8 pt-6 pb-24 lg:gap-10 lg:pt-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-title1 font-bold text-balance">{title}</h1>
        <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">{description}</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          <ControlSection title="Color">
            <ControlGroup label="Accent">
              <OptionRows
                label="Accent"
                options={[...accents, customOption]}
                value={preset.accent.id}
                onChange={chooseAccent}
                swatch={(option) => <AccentSwatch preset={preset} id={option.id} mode={mode} customHex={hexText} />}
              />
              <CustomAccentPanel open={preset.accent.id === "custom"} hexText={hexText} onHexText={editHex} preset={preset} />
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
          </ControlSection>
          <ControlSection title="Shape">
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
            <DescribedSegments
              label="Density"
              options={densities}
              value={preset.density.id}
              onChange={(id) => change({ density: pick(densities, id) ?? preset.density })}
            />
            <DescribedSegments label="Menus" options={menus} value={preset.menu.id} onChange={(id) => change({ menu: pick(menus, id) ?? preset.menu })} />
          </ControlSection>
          <ControlSection title="Type">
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
            <ControlGroup label="Headings">
              <OptionRows
                label="Headings"
                options={headings}
                value={preset.heading.id}
                onChange={(id) => change({ heading: pick(headings, id) ?? preset.heading })}
                swatch={(option) => <HeadingSwatch id={option.id} />}
                face={(option) => headings.find((item) => item.id === option.id)?.stack ?? undefined}
              />
            </ControlGroup>
          </ControlSection>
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
        <div className="order-first flex min-w-0 flex-col gap-3 lg:sticky lg:top-8 lg:order-none">
          <PresetBar
            code={code}
            mode={mode}
            onMode={(next) => transitionPreview(shellRef.current, () => setMode(next))}
            canReset={code !== encodePreset(defaultPreset)}
            onReset={() => change(defaultPreset)}
          />
          <PreviewShell shellRef={shellRef}>
            <CreatePreview preset={preset} mode={mode} frameRef={frameRef} />
          </PreviewShell>
        </div>
      </div>
    </div>
  )
}

function PreviewShell({ shellRef, children }: { shellRef: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  return (
    <section
      ref={shellRef}
      aria-label="Live preview"
      className="flex min-w-0 flex-col overflow-hidden rounded-xl ring-1 ring-line lg:max-h-[calc(100dvh-4rem-64px)]"
    >
      {children}
    </section>
  )
}

function PresetBar({
  code,
  mode,
  onMode,
  canReset,
  onReset,
}: {
  code: string
  mode: ThemeMode
  onMode: (mode: ThemeMode) => void
  canReset: boolean
  onReset: () => void
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    await navigator.clipboard.writeText(`npx plumbago init --preset ${code}`).catch(() => undefined)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="on-surface flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-lg bg-surface p-1.5">
      <div className="flex min-w-0 items-center gap-4">
        <SegmentedControl aria-label="Preview appearance" value={mode} onValueChange={(next) => onMode(next === "dark" ? "dark" : "light")} className="w-40">
          <SegmentedControlItem value="light">Light</SegmentedControlItem>
          <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
        </SegmentedControl>
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="text-footnote text-ink-2">Preset</span>
          <BlurSwap text={code} className="font-mono text-headline font-semibold tabular-nums" />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="plain" disabled={!canReset} onClick={onReset}>
          Reset
        </Button>
        <Button variant="secondary" onClick={copy}>
          <span className="grid">
            <span aria-hidden="true" className="invisible col-start-1 row-start-1">
              Copy init command
            </span>
            <BlurSwap text={copied ? "Copied" : "Copy init command"} align="center" className="col-start-1 row-start-1" />
          </span>
        </Button>
      </div>
    </div>
  )
}
