import { Radio } from "@base-ui/react/radio"
import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { TextField } from "@plumbago/ui/input"
import { Island, IslandLabel } from "@plumbago/ui/island"
import { RadioGroup } from "@plumbago/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { Check, Copy, RotateCcw } from "lucide-react"
import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  accents,
  type CornerOption,
  colorTokens,
  corners,
  customAccent,
  type DensityOption,
  decodePreset,
  defaultPreset,
  densities,
  describePreset,
  encodePreset,
  type FontOption,
  fontImport,
  fonts,
  type HeadingOption,
  headings,
  type MenuOption,
  menus,
  type Preset,
  type ThemeMode,
  type ToneOption,
  tones,
} from "../../../../packages/cli/src/presets.ts"
import { CodeBlock } from "./code-block.tsx"
import { CreatePreview } from "./create-preview.tsx"
import { createItem } from "./nav.ts"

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

const customLabel = "Custom"

const fallbackHex = "#d9622b"

const checkMotion =
  "transition-[scale,opacity,filter] duration-spring ease-spring data-starting-style:scale-60 data-starting-style:opacity-0 data-ending-style:scale-60 data-ending-style:opacity-0 data-ending-style:duration-base data-ending-style:ease-in motion-safe:data-starting-style:blur-[3px] motion-safe:data-ending-style:blur-[3px]"

function ControlGroup({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <section className="flex flex-col">
      <IslandLabel className="mb-0.5">{label}</IslandLabel>
      <p className="mb-3 ml-1 text-footnote text-ink-2">{hint}</p>
      {children}
    </section>
  )
}

function ControlSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-headline font-bold">{title}</h2>
      {children}
    </div>
  )
}

function CheckBadge() {
  return (
    <Radio.Indicator className={`absolute top-2.5 right-2.5 grid size-5 place-items-center rounded-full bg-ink text-on-ink ring-2 ring-surface ${checkMotion}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="size-[11px] fill-none stroke-current"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m2.25 6.25 2.5 2.5 5-5.5" />
      </svg>
    </Radio.Indicator>
  )
}

type Tile = { id: string; label: string; drawing: ReactNode }

const columnClasses = { 2: "grid-cols-2", 3: "grid-cols-3" }

function OptionTiles({
  label,
  tiles,
  value,
  onChange,
  columns,
  detail,
}: {
  label: string
  tiles: Tile[]
  value: string
  onChange: (id: string) => void
  columns: 2 | 3
  detail?: string
}) {
  return (
    <>
      <RadioGroup aria-label={label} value={value} onValueChange={(next) => onChange(String(next))} className={`grid gap-2 ${columnClasses[columns]}`}>
        {tiles.map((tile) => (
          <Radio.Root
            key={tile.id}
            value={tile.id}
            nativeButton
            render={<button type="button" />}
            className="relative flex cursor-pointer flex-col gap-2 rounded-md bg-surface p-1.5 pb-2.5 text-left transition-[background-color,box-shadow] duration-base ease-out [-webkit-tap-highlight-color:transparent] hover:bg-press focus-visible:outline-2 focus-visible:outline-accent data-checked:ring-2 data-checked:ring-ink data-checked:ring-inset"
          >
            {tile.drawing}
            <CheckBadge />
            <span className="truncate px-1.5 text-body font-medium">{tile.label}</span>
          </Radio.Root>
        ))}
      </RadioGroup>
      {detail !== undefined && <BlurSwap text={detail} className="mt-2.5 ml-1 text-footnote text-ink-2" />}
    </>
  )
}

function Stage({
  preset,
  mode,
  tone,
  className,
  children,
}: {
  preset: Preset
  mode: ThemeMode
  tone?: Preset["tone"]
  className?: string
  children: ReactNode
}) {
  const tokens = colorTokens({ ...preset, tone: tone ?? preset.tone }, mode)
  const variables = Object.fromEntries(Object.entries(tokens).map(([name, value]) => [`--pb-${name}`, value])) as CSSProperties
  return (
    <span aria-hidden="true" style={variables} className={`relative block overflow-hidden rounded-sm bg-bg text-ink ${className ?? ""}`}>
      {children}
    </span>
  )
}

type DrawingProps = { preset: Preset; mode: ThemeMode }

function CornerDrawing({ preset, mode, corner }: DrawingProps & { corner: CornerOption }) {
  return (
    <Stage preset={preset} mode={mode} className="h-20">
      <span className="absolute top-2 left-2 -right-6 -bottom-6 flex flex-col gap-1.5 bg-surface p-2.5" style={{ borderRadius: corner.radii.lg }}>
        <span className="h-6 bg-bg" style={{ borderRadius: corner.radii.md }} />
        <span className="h-5 w-12 rounded-full bg-ink" />
      </span>
    </Stage>
  )
}

function DensityDrawing({ preset, mode, density }: DrawingProps & { density: DensityOption }) {
  const scale = 0.4
  return (
    <Stage preset={preset} mode={mode} className="h-[100px]">
      <span className="absolute inset-x-2 top-2 flex flex-col rounded-md bg-surface" style={{ padding: density.islandPad * scale }}>
        {[0, 1, 2].map((row) => (
          <span key={row} className="flex items-center gap-1.5 border-line not-first:border-t" style={{ height: density.rowMin * scale }}>
            <span className="size-2.5 rounded-full bg-ink" />
            <span className="h-1.5 flex-1 rounded-full bg-track" />
          </span>
        ))}
      </span>
    </Stage>
  )
}

function MenuDrawing({ preset, mode, menu }: DrawingProps & { menu: MenuOption }) {
  const filter = menu.blur > 0 ? `blur(${menu.blur / 3}px)` : undefined
  return (
    <Stage preset={preset} mode={mode} className="h-[100px]">
      <span className="absolute inset-x-2.5 top-2.5 flex flex-col gap-2">
        {["a w-full", "b w-3/4", "c w-full", "d w-2/3", "e w-full"].map((line) => (
          <span key={line} className={`h-2.5 rounded-full bg-ink-3 ${line.slice(2)}`} />
        ))}
      </span>
      <span
        className="absolute top-5 right-2 bottom-2.5 left-9 flex flex-col justify-center gap-1.5 rounded-sm p-2 shadow-float"
        style={{ background: menu.fill, backdropFilter: filter, WebkitBackdropFilter: filter }}
      >
        <span className="h-4 rounded-[5px] bg-press px-1.5 py-1">
          <span className="block h-2 w-3/4 rounded-full bg-ink" />
        </span>
        <span className="mx-1.5 h-2 w-2/3 rounded-full bg-ink-2" />
        <span className="mx-1.5 h-2 w-1/2 rounded-full bg-ink-2" />
      </span>
    </Stage>
  )
}

function FontDrawing({ preset, mode, font }: DrawingProps & { font: FontOption }) {
  return (
    <Stage preset={preset} mode={mode} className="grid h-16 place-items-center">
      <span className="text-title2 leading-none font-semibold" style={{ fontFamily: font.stack }}>
        Rag 17
      </span>
    </Stage>
  )
}

function HeadingDrawing({ preset, mode, heading }: DrawingProps & { heading: HeadingOption }) {
  return (
    <Stage preset={preset} mode={mode} className="grid h-16 place-items-center">
      <span className="text-title2 leading-none font-bold" style={{ fontFamily: heading.stack ?? preset.font.stack }}>
        Tonight
      </span>
    </Stage>
  )
}

function ToneDrawing({ preset, mode, tone }: DrawingProps & { tone: ToneOption }) {
  return (
    <Stage preset={preset} mode={mode} tone={tone} className="h-[72px]">
      <span className="absolute inset-x-3 top-3 bottom-0 flex flex-col gap-1.5 rounded-t-md bg-surface p-2.5">
        <span className="h-2 w-12 rounded-full bg-ink" />
        <span className="h-1.5 w-20 rounded-full bg-ink-2" />
        <span className="h-1.5 w-14 rounded-full bg-ink-3" />
      </span>
    </Stage>
  )
}

function AccentPicker({
  preset,
  mode,
  hexText,
  value,
  onChange,
}: {
  preset: Preset
  mode: ThemeMode
  hexText: string
  value: string
  onChange: (id: string) => void
}) {
  const options = [...accents.map((accent) => ({ id: accent.id, label: accent.label })), { id: "custom", label: customLabel }]
  const current = options.find((option) => option.id === value)
  return (
    <div className="flex flex-col gap-1 rounded-md bg-surface p-2">
      <RadioGroup aria-label="Accent" value={value} onValueChange={(next) => onChange(String(next))} className="grid grid-cols-6 gap-0">
        {options.map((option) => {
          const accent = accents.find((item) => item.id === option.id)
          const color = accent ? colorTokens({ ...preset, accent }, mode).accent : (customAccent(hexText)?.hex ?? fallbackHex)
          return (
            <Radio.Root
              key={option.id}
              value={option.id}
              aria-label={option.label}
              nativeButton
              render={<button type="button" />}
              className="grid size-11 cursor-pointer place-items-center justify-self-center rounded-full transition-[background-color,box-shadow] duration-base ease-out [-webkit-tap-highlight-color:transparent] hover:bg-press focus-visible:outline-2 focus-visible:outline-accent data-checked:ring-2 data-checked:ring-ink data-checked:ring-inset"
            >
              <span
                aria-hidden="true"
                className={`size-8 rounded-full ring-1 ring-line ring-inset ${accent ? "" : "border-2 border-dashed border-ink-3"}`}
                style={{ background: color }}
              />
            </Radio.Root>
          )
        })}
      </RadioGroup>
      <BlurSwap text={current?.label ?? ""} className="mb-1 ml-2 text-body font-medium" />
    </div>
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
      <div className="-mx-3 min-h-0 overflow-hidden px-3">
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

export function CreatePage() {
  const { title, description } = createItem
  const [preset, setPreset] = useState<Preset>(presetFromUrl)
  const [mode, setMode] = useState<ThemeMode>(siteMode)
  const shellRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [hexText, setHexText] = useState(() => preset.accent.hex ?? fallbackHex)
  const code = encodePreset(preset)

  useEffect(() => {
    document.title = `${createItem.title} · Plumbago`
  }, [])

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
            <ControlGroup label="Accent" hint="Links, focus rings and today markers">
              <AccentPicker preset={preset} mode={mode} hexText={hexText} value={preset.accent.id} onChange={chooseAccent} />
              <CustomAccentPanel open={preset.accent.id === "custom"} hexText={hexText} onHexText={editHex} preset={preset} />
            </ControlGroup>
            <ControlGroup label="Grays" hint="The page, islands and text">
              <OptionTiles
                label="Grays"
                columns={2}
                value={preset.tone.id}
                onChange={(id) => change({ tone: pick(tones, id) ?? preset.tone })}
                detail={preset.tone.description}
                tiles={tones.map((tone) => ({ id: tone.id, label: tone.label, drawing: <ToneDrawing preset={preset} mode={mode} tone={tone} /> }))}
              />
            </ControlGroup>
          </ControlSection>
          <ControlSection title="Shape">
            <ControlGroup label="Corners" hint="How round buttons, fields and islands are">
              <OptionTiles
                label="Corners"
                columns={3}
                value={preset.corner.id}
                onChange={(id) => change({ corner: pick(corners, id) ?? preset.corner })}
                tiles={corners.map((corner) => ({
                  id: corner.id,
                  label: corner.label,
                  drawing: <CornerDrawing preset={preset} mode={mode} corner={corner} />,
                }))}
              />
            </ControlGroup>
            <ControlGroup label="Density" hint="Row height and the padding inside islands">
              <OptionTiles
                label="Density"
                columns={2}
                value={preset.density.id}
                onChange={(id) => change({ density: pick(densities, id) ?? preset.density })}
                detail={preset.density.description}
                tiles={densities.map((density) => ({
                  id: density.id,
                  label: density.label,
                  drawing: <DensityDrawing preset={preset} mode={mode} density={density} />,
                }))}
              />
            </ControlGroup>
            <ControlGroup label="Menus" hint="Menus and selects when they open">
              <OptionTiles
                label="Menus"
                columns={2}
                value={preset.menu.id}
                onChange={(id) => change({ menu: pick(menus, id) ?? preset.menu })}
                detail={preset.menu.description}
                tiles={menus.map((menu) => ({ id: menu.id, label: menu.label, drawing: <MenuDrawing preset={preset} mode={mode} menu={menu} /> }))}
              />
            </ControlGroup>
          </ControlSection>
          <ControlSection title="Type">
            <ControlGroup label="Font" hint="All text">
              <OptionTiles
                label="Font"
                columns={2}
                value={preset.font.id}
                onChange={(id) => change({ font: pick(fonts, id) ?? preset.font })}
                tiles={fonts.map((font) => ({ id: font.id, label: font.label, drawing: <FontDrawing preset={preset} mode={mode} font={font} /> }))}
              />
            </ControlGroup>
            <ControlGroup label="Headings" hint="Titles only">
              <OptionTiles
                label="Headings"
                columns={2}
                value={preset.heading.id}
                onChange={(id) => change({ heading: pick(headings, id) ?? preset.heading })}
                tiles={headings.map((heading) => ({
                  id: heading.id,
                  label: heading.label,
                  drawing: <HeadingDrawing preset={preset} mode={mode} heading={heading} />,
                }))}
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
        <div className="sticky top-16 z-30 order-first -mx-gutter flex min-w-0 flex-col gap-2 bg-bg px-gutter pt-1 pb-2 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-6 after:bg-linear-to-b after:from-bg after:to-transparent after:content-[''] lg:top-8 lg:order-none lg:mx-0 lg:gap-3 lg:bg-transparent lg:p-0 lg:after:hidden">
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
      className="flex max-h-[40dvh] min-w-0 flex-col overflow-hidden rounded-xl ring-1 ring-line lg:max-h-[calc(100dvh-4rem-64px)]"
    >
      {children}
    </section>
  )
}

const iconSwap =
  "col-start-1 row-start-1 scale-75 opacity-0 transition-[opacity,scale,filter] duration-base ease-in motion-safe:blur-[3px] data-on:scale-100 data-on:opacity-100 data-on:blur-none data-on:duration-spring data-on:ease-spring"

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
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <SegmentedControl
          aria-label="Preview appearance"
          value={mode}
          onValueChange={(next) => onMode(next === "dark" ? "dark" : "light")}
          className="w-32 sm:w-40"
        >
          <SegmentedControlItem value="light">Light</SegmentedControlItem>
          <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
        </SegmentedControl>
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="hidden text-footnote text-ink-2 sm:inline">Preset</span>
          <BlurSwap text={code} className="font-mono text-headline font-semibold tabular-nums" />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="plain" disabled={!canReset} onClick={onReset} className="hidden sm:inline-flex">
          Reset
        </Button>
        <Button variant="plain" size="icon" aria-label="Reset to Graphite" disabled={!canReset} onClick={onReset} className="sm:hidden">
          <RotateCcw strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <Button variant="secondary" size="icon" aria-label={copied ? "Copied" : "Copy init command"} onClick={copy} className="sm:hidden">
          <span className="grid">
            <Copy strokeWidth={1.75} aria-hidden="true" data-on={copied ? undefined : ""} className={iconSwap} />
            <Check strokeWidth={1.75} aria-hidden="true" data-on={copied ? "" : undefined} className={iconSwap} />
          </span>
        </Button>
        <Button variant="secondary" onClick={copy} className="hidden sm:inline-flex">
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
