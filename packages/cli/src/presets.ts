export type ThemeMode = "light" | "dark"

export type TokenSet = Record<string, string>

export type ToneOption = { id: string; label: string; description: string; light: TokenSet; dark: TokenSet }

export type AccentOption = { id: string; label: string; light: TokenSet | null; dark: TokenSet | null }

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

export const corners: CornerOption[] = [
  { id: "standard", label: "Standard", radii: { sm: 8, md: 14, lg: 22, xl: 34 } },
  { id: "tight", label: "Tight", radii: { sm: 6, md: 10, lg: 16, xl: 26 } },
  { id: "soft", label: "Soft", radii: { sm: 10, md: 18, lg: 28, xl: 42 } },
]

const fallbackStack = "-apple-system, BlinkMacSystemFont, system-ui, sans-serif"

export const fonts: FontOption[] = [
  { id: "figtree", label: "Figtree", stack: `"Figtree", ${fallbackStack}`, googleFamily: "Figtree" },
  { id: "inter", label: "Inter", stack: `"Inter", ${fallbackStack}`, googleFamily: "Inter" },
  { id: "geist", label: "Geist", stack: `"Geist", ${fallbackStack}`, googleFamily: "Geist" },
  { id: "system", label: "System", stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif`, googleFamily: null },
]

export type Preset = { accent: AccentOption; tone: ToneOption; corner: CornerOption; font: FontOption }

const presetVersion = "a"

const pick = <T>(list: T[], index: number) => list[index] ?? list[0]

export const defaultPreset: Preset = {
  accent: pick(accents, 0) as AccentOption,
  tone: pick(tones, 0) as ToneOption,
  corner: pick(corners, 0) as CornerOption,
  font: pick(fonts, 0) as FontOption,
}

export function encodePreset(preset: Preset) {
  const indexes = [accents.indexOf(preset.accent), tones.indexOf(preset.tone), corners.indexOf(preset.corner), fonts.indexOf(preset.font)]
  return presetVersion + indexes.map((index) => Math.max(0, index).toString(36)).join("")
}

export function decodePreset(code: string): Preset | null {
  const match = /^a([0-9a-z])([0-9a-z])([0-9a-z])([0-9a-z])$/.exec(code.trim().toLowerCase())
  if (!match) return null
  const [accent, tone, corner, font] = match.slice(1).map((digit) => Number.parseInt(digit, 36))
  const chosen = {
    accent: accents[accent ?? -1],
    tone: tones[tone ?? -1],
    corner: corners[corner ?? -1],
    font: fonts[font ?? -1],
  }
  if (!chosen.accent || !chosen.tone || !chosen.corner || !chosen.font) return null
  return chosen as Preset
}

export function describePreset(preset: Preset) {
  return `${preset.accent.label} accent, ${preset.tone.label} grays, ${preset.corner.label} corners, ${preset.font.label}`
}

const rgbOf = (hex: string) => {
  const value = Number.parseInt(hex.slice(1), 16)
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`
}

export function colorTokens(preset: Preset, mode: ThemeMode): TokenSet {
  const grays = preset.tone[mode]
  const accent = preset.accent[mode] ?? { accent: grays.ink ?? "", "accent-tint": grays.track ?? "" }
  const shadow =
    mode === "light"
      ? `0 1px 2px rgba(${rgbOf(grays.ink ?? "#000000")}, 0.06), 0 12px 32px rgba(${rgbOf(grays.ink ?? "#000000")}, 0.12)`
      : `0 0 0 1px ${grays.line}, 0 12px 32px rgba(0, 0, 0, 0.5)`
  return { ...grays, ...accent, "shadow-float": shadow }
}

export function shapeTokens(preset: Preset): TokenSet {
  const { radii } = preset.corner
  return {
    "radius-sm": `calc(${radii.sm}px * var(--pb-corner-scale))`,
    "radius-md": `calc(${radii.md}px * var(--pb-corner-scale))`,
    "radius-lg": `calc(${radii.lg}px * var(--pb-corner-scale))`,
    "radius-xl": `calc(${radii.xl}px * var(--pb-corner-scale))`,
    font: preset.font.stack,
  }
}

export function fontImport(preset: Preset) {
  const family = preset.font.googleFamily
  return family ? `@import url("https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap");` : null
}

export const fontImportPattern = /^@import url\("https:\/\/fonts\.googleapis\.com\/css2\?family=[^"]*"\);\s*$/

export function applyPresetToCss(css: string, preset: Preset) {
  const light = { ...colorTokens(preset, "light"), ...shapeTokens(preset) }
  const dark = colorTokens(preset, "dark")
  const seen = new Set<string>()
  return css.replace(/(^|\n)(\s*)--pb-([a-z0-9-]+):\s*([^;]*);/g, (whole, start: string, indent: string, name: string, current: string) => {
    if (current.trim().startsWith("var(")) return whole
    const firstTime = !seen.has(name)
    seen.add(name)
    const value = firstTime ? light[name] : dark[name]
    return value === undefined ? whole : `${start}${indent}--pb-${name}: ${value};`
  })
}
