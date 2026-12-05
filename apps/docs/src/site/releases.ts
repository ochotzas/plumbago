import changelog from "../../../../CHANGELOG.md?raw"
import { parseReleases } from "./parse-releases.ts"

export type { Release } from "./parse-releases.ts"

export const releases = parseReleases(changelog)
