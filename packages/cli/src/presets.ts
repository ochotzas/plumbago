export type ThemeMode = "light" | "dark"

export type TokenSet = Record<string, string>

export type ToneOption = { id: string; label: string; description: string; light: TokenSet; dark: TokenSet }

export type AccentOption = { id: string; label: string; light: TokenSet | null; dark: TokenSet | null; hex?: string }

export type CornerOption = { id: string; label: string; radii: { sm: number; md: number; lg: number; xl: number } }

export type FontOption = { id: string; label: string; stack: string; googleFamily: string | null }

export const tones: ToneOption[] = [
  {
    id: "graphite",
    label: "Graphite",
    description: "Cool graphite, the Graphite default",
    light: {
      bg: "#e8e9ed",
      surface: "#f6f7f9",
      press: "#ecedf0",
      track: "#d3d6dc",
      line: "#e0e1e5",
      ring: "#aeb1b9",
      ink: "#2f333c",
      "ink-2": "#63666f",
      "ink-3": "#9c9ea4",
      "on-ink": "#f6f7f9",
    },
    dark: {
      bg: "#0f0f11",
      surface: "#1b1c1f",
      press: "#232427",
      track: "#2c2e32",
      line: "#252629",
      ring: "#4b4d53",
      ink: "#e2e4eb",
      "ink-2": "#96989f",
      "ink-3": "#5b5d63",
      "on-ink": "#0f0f11",
    },
  },
  {
    id: "slate",
    label: "Slate",
    description: "A little cooler and bluer",
    light: {
      bg: "#e5eaef",
      surface: "#f4f7fb",
      press: "#eaeef2",
      track: "#d0d7df",
      line: "#dde2e7",
      ring: "#a9b2bc",
      ink: "#2a343f",
      "ink-2": "#5d6772",
      "ink-3": "#989fa7",
      "on-ink": "#f4f7fb",
    },
    dark: {
      bg: "#0d1012",
      surface: "#191d21",
      press: "#212529",
      track: "#2a2f34",
      line: "#23272b",
      ring: "#474e55",
      ink: "#dde5ee",
      "ink-2": "#9199a2",
      "ink-3": "#575e66",
      "on-ink": "#0d1012",
    },
  },
  {
    id: "stone",
    label: "Stone",
    description: "A little warmer, like paper",
    light: {
      bg: "#ece9e4",
      surface: "#f9f7f4",
      press: "#efede9",
      track: "#dad5cf",
      line: "#e4e1dc",
      ring: "#b6b0a9",
      ink: "#383229",
      "ink-2": "#6c655d",
      "ink-3": "#a29d97",
      "on-ink": "#f9f7f4",
    },
    dark: {
      bg: "#110f0d",
      surface: "#1e1c18",
      press: "#262420",
      track: "#312d29",
      line: "#282622",
      ring: "#514c47",
      ink: "#e9e3dd",
      "ink-2": "#9d9791",
      "ink-3": "#615c57",
      "on-ink": "#110f0d",
    },
  },
  {
    id: "neutral",
    label: "Neutral",
    description: "Pure gray with no tint",
    light: {
      bg: "#e9e9e9",
      surface: "#f7f7f7",
      press: "#ededed",
      track: "#d6d6d6",
      line: "#e1e1e1",
      ring: "#b1b1b1",
      ink: "#333333",
      "ink-2": "#666666",
      "ink-3": "#9e9e9e",
      "on-ink": "#f7f7f7",
    },
    dark: {
      bg: "#0f0f0f",
      surface: "#1c1c1c",
      press: "#242424",
      track: "#2e2e2e",
      line: "#262626",
      ring: "#4d4d4d",
      ink: "#e4e4e4",
      "ink-2": "#989898",
      "ink-3": "#5d5d5d",
      "on-ink": "#0f0f0f",
    },
  },
]

export const accents: AccentOption[] = [
  {
    id: "blue",
    label: "Blue",
    light: {
      accent: "#3d5f9e",
      "accent-tint": "#d8e5fd",
    },
    dark: {
      accent: "#9ebef8",
      "accent-tint": "#202b3f",
    },
  },
  {
    id: "indigo",
    label: "Indigo",
    light: {
      accent: "#58579c",
      "accent-tint": "#e0e2fc",
    },
    dark: {
      accent: "#b4b7f6",
      "accent-tint": "#28293e",
    },
  },
  {
    id: "teal",
    label: "Teal",
    light: {
      accent: "#026266",
      "accent-tint": "#caecee",
    },
    dark: {
      accent: "#71cfd4",
      "accent-tint": "#0e3133",
    },
  },
  {
    id: "violet",
    label: "Violet",
    light: {
      accent: "#6f4f92",
      "accent-tint": "#eadff8",
    },
    dark: {
      accent: "#cbafec",
      "accent-tint": "#30263b",
    },
  },
  { id: "graphite", label: "Graphite", light: null, dark: null },
]

export type DensityOption = { id: string; label: string; description: string; rowMin: number; rowPy: number; islandPad: number; islandGap: number }

export type MenuOption = { id: string; label: string; description: string; fill: string; blur: number }

export type HeadingOption = { id: string; label: string; stack: string | null; googleFamily: string | null }

export const corners: CornerOption[] = [
  { id: "standard", label: "Standard", radii: { sm: 8, md: 14, lg: 22, xl: 34 } },
  { id: "tight", label: "Tight", radii: { sm: 6, md: 10, lg: 16, xl: 26 } },
  { id: "soft", label: "Soft", radii: { sm: 10, md: 18, lg: 28, xl: 42 } },
]

const fallbackStack = "-apple-system, BlinkMacSystemFont, system-ui, sans-serif"
const serifFallback = 'ui-serif, "New York", Georgia, serif'

export const fonts: FontOption[] = [
  { id: "figtree", label: "Figtree", stack: `"Figtree", ${fallbackStack}`, googleFamily: "Figtree" },
  { id: "inter", label: "Inter", stack: `"Inter", ${fallbackStack}`, googleFamily: "Inter" },
  { id: "geist", label: "Geist", stack: `"Geist", ${fallbackStack}`, googleFamily: "Geist" },
  { id: "system", label: "System", stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif`, googleFamily: null },
]

export const headings: HeadingOption[] = [
  { id: "same", label: "Same as text", stack: null, googleFamily: null },
  { id: "fraunces", label: "Fraunces", stack: `"Fraunces", ${serifFallback}`, googleFamily: "Fraunces" },
  { id: "newsreader", label: "Newsreader", stack: `"Newsreader", ${serifFallback}`, googleFamily: "Newsreader" },
  { id: "bricolage", label: "Bricolage", stack: `"Bricolage Grotesque", ${fallbackStack}`, googleFamily: "Bricolage Grotesque" },
]

export const densities: DensityOption[] = [
  { id: "comfortable", label: "Comfortable", description: "Graphite's roomy rows and islands", rowMin: 52, rowPy: 13, islandPad: 24, islandGap: 12 },
  { id: "compact", label: "Compact", description: "Tighter rows for busy screens, same 44px touch targets", rowMin: 44, rowPy: 9, islandPad: 16, islandGap: 8 },
]

export const menus: MenuOption[] = [
  { id: "solid", label: "Solid", description: "Panels in the surface color", fill: "var(--pb-surface)", blur: 0 },
  {
    id: "glass",
    label: "Glass",
    description: "See-through panels that blur what's behind",
    fill: "color-mix(in srgb, var(--pb-surface) 68%, transparent)",
    blur: 24,
  },
]

export type Preset = {
  accent: AccentOption
  tone: ToneOption
  corner: CornerOption
  font: FontOption
  heading: HeadingOption
  density: DensityOption
  menu: MenuOption
}

const first = <T>(list: T[]) => list[0] as T

export const defaultPreset: Preset = {
  accent: first(accents),
  tone: first(tones),
  corner: first(corners),
  font: first(fonts),
  heading: first(headings),
  density: first(densities),
  menu: first(menus),
}

const customDigit = "z"
const hexPattern = /^#?([0-9a-f]{6})$/i

export function customAccent(hex: string): AccentOption | null {
  const match = hexPattern.exec(hex.trim())
  if (!match) return null
  const value = `#${(match[1] ?? "").toLowerCase()}`
  return { id: "custom", label: value, light: null, dark: null, hex: value }
}

export function encodePreset(preset: Preset) {
  const accent = preset.accent.hex ? customDigit : Math.max(0, accents.indexOf(preset.accent)).toString(36)
  const rest = [
    tones.indexOf(preset.tone),
    corners.indexOf(preset.corner),
    fonts.indexOf(preset.font),
    headings.indexOf(preset.heading),
    densities.indexOf(preset.density),
    menus.indexOf(preset.menu),
  ].map((index) => Math.max(0, index).toString(36))
  return `b${accent}${rest.join("")}${preset.accent.hex ? preset.accent.hex.slice(1) : ""}`
}

export function decodePreset(code: string): Preset | null {
  const text = code.trim().toLowerCase()
  const legacy = /^a([0-9a-y])([0-9a-z])([0-9a-z])([0-9a-z])$/.exec(text)
  const current = /^b([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-f]{6})?$/.exec(text)
  const digits = legacy ? [...legacy.slice(1), "0", "0", "0"] : current ? current.slice(1, 8) : null
  if (!digits) return null
  const [accentDigit, ...others] = digits as string[]
  const [tone, corner, font, heading, density, menu] = others.map((digit) => Number.parseInt(digit, 36))
  const hex = current?.[8]
  const accent = accentDigit === customDigit ? (hex ? customAccent(hex) : null) : hex ? null : accents[Number.parseInt(accentDigit ?? "", 36)]
  const chosen = {
    accent,
    tone: tones[tone ?? -1],
    corner: corners[corner ?? -1],
    font: fonts[font ?? -1],
    heading: headings[heading ?? -1],
    density: densities[density ?? -1],
    menu: menus[menu ?? -1],
  }
  return Object.values(chosen).every(Boolean) ? (chosen as Preset) : null
}

export function describePreset(preset: Preset) {
  const heading = preset.heading.stack ? `, ${preset.heading.label} titles` : ""
  const accent = preset.accent.hex ? `${preset.accent.hex} accent` : `${preset.accent.label} accent`
  return `${accent}, ${preset.tone.label} grays, ${preset.corner.label} corners, ${preset.font.label}${heading}, ${preset.density.label}, ${preset.menu.label} menus`
}

const toLinear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
const toGamma = (channel: number) => (channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055)

const channelsOf = (hex: string) => {
  const value = Number.parseInt(hex.replace("#", ""), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => channel / 255) as [number, number, number]
}

const hexOf = (channels: number[]) =>
  `#${channels
    .map((channel) =>
      Math.round(Math.min(1, Math.max(0, channel)) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`

function toOklch(hex: string) {
  const [r, g, b] = channelsOf(hex).map(toLinear) as [number, number, number]
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { lightness, chroma: Math.hypot(a, bb), hue: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360 }
}

function fromOklch(lightness: number, chroma: number, hue: number) {
  let reach = chroma
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const a = reach * Math.cos((hue * Math.PI) / 180)
    const b = reach * Math.sin((hue * Math.PI) / 180)
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
    const linear = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
    if (linear.every((channel) => channel >= -0.0001 && channel <= 1.0001) || attempt === 39)
      return hexOf(linear.map((channel) => toGamma(Math.min(1, Math.max(0, channel)))))
    reach *= 0.95
  }
  return "#000000"
}

const luminance = (hex: string) => {
  const [r, g, b] = channelsOf(hex).map(toLinear) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(first: string, second: string) {
  const [high, low] = [luminance(first), luminance(second)].sort((x, y) => y - x) as [number, number]
  return (high + 0.05) / (low + 0.05)
}

function derivedAccent(hex: string, grays: TokenSet, mode: ThemeMode): TokenSet {
  const { chroma, hue } = toOklch(hex)
  const backgrounds = [grays.bg ?? "#ffffff", grays.surface ?? "#ffffff"]
  const passes = (color: string) => backgrounds.every((background) => contrast(color, background) >= 4.5)
  const start = mode === "light" ? Math.min(Math.max(toOklch(hex).lightness, 0.3), 0.62) : Math.min(Math.max(toOklch(hex).lightness, 0.78), 0.9)
  let lightness = start
  let accent = fromOklch(lightness, chroma, hue)
  while (!passes(accent) && lightness > 0.05 && lightness < 0.98) {
    lightness += mode === "light" ? -0.01 : 0.01
    accent = fromOklch(lightness, chroma, hue)
  }
  const tint = mode === "light" ? fromOklch(0.92, Math.min(chroma, 0.04), hue) : fromOklch(0.29, Math.min(chroma, 0.045), hue)
  return { accent, "accent-tint": tint }
}

const rgbOf = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16)
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`
}

export function colorTokens(preset: Preset, mode: ThemeMode): TokenSet {
  const grays = preset.tone[mode]
  const accent = preset.accent.hex
    ? derivedAccent(preset.accent.hex, grays, mode)
    : (preset.accent[mode] ?? { accent: grays.ink ?? "", "accent-tint": grays.track ?? "" })
  const shadow =
    mode === "light"
      ? `0 1px 2px rgba(${rgbOf(grays.ink ?? "#000000")}, 0.06), 0 12px 32px rgba(${rgbOf(grays.ink ?? "#000000")}, 0.12)`
      : `0 0 0 1px ${grays.line}, 0 12px 32px rgba(0, 0, 0, 0.5)`
  return { ...grays, ...accent, "shadow-float": shadow }
}

export function shapeTokens(preset: Preset): TokenSet {
  const { radii } = preset.corner
  const { density, menu } = preset
  return {
    "radius-sm": `calc(${radii.sm}px * var(--pb-corner-scale))`,
    "radius-md": `calc(${radii.md}px * var(--pb-corner-scale))`,
    "radius-lg": `calc(${radii.lg}px * var(--pb-corner-scale))`,
    "radius-xl": `calc(${radii.xl}px * var(--pb-corner-scale))`,
    font: preset.font.stack,
    "font-heading": preset.heading.stack ?? preset.font.stack,
    "row-min": `${density.rowMin}px`,
    "row-py": `${density.rowPy}px`,
    "island-pad": `${density.islandPad}px`,
    "island-gap": `${density.islandGap}px`,
    "popup-fill": menu.fill,
    "popup-blur": `${menu.blur}px`,
  }
}

const familyParam = (family: string) => `family=${family.replaceAll(" ", "+")}:wght@400;500;600;700`

export function fontImport(preset: Preset) {
  const families = [
    preset.font.googleFamily ? familyParam(preset.font.googleFamily) : null,
    preset.heading.googleFamily && preset.heading.googleFamily !== preset.font.googleFamily ? familyParam(preset.heading.googleFamily) : null,
  ].filter(Boolean)
  return families.length > 0 ? `@import url("https://fonts.googleapis.com/css2?${families.join("&")}&display=swap");` : null
}

export const fontImportPattern = /^@import url\("https:\/\/fonts\.googleapis\.com\/css2\?family=[^"]*"\);\s*$/

export function applyPresetToCss(css: string, preset: Preset) {
  const light = { ...colorTokens(preset, "light"), ...shapeTokens(preset) }
  const dark = colorTokens(preset, "dark")
  const seen = new Set<string>()
  return css.replace(/(^|\n)(\s*)--pb-([a-z0-9-]+):\s*([^;]*);/g, (whole, start: string, indent: string, name: string, current: string) => {
    const firstTime = !seen.has(name)
    seen.add(name)
    if (!firstTime && current.trim().startsWith("var(")) return whole
    const value = firstTime ? light[name] : dark[name]
    return value === undefined ? whole : `${start}${indent}--pb-${name}: ${value};`
  })
}
