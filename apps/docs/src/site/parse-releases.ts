export type Release = { version: string; date: string; changes: string[] }

const releaseHeading = /^## (\d+\.\d+\.\d+\S*) - (\d{4}-\d{2}-\d{2})$/

export function parseReleases(markdown: string): Release[] {
  const releases: Release[] = []
  for (const line of markdown.split("\n")) {
    const heading = releaseHeading.exec(line.trim())
    if (heading?.[1] && heading[2]) {
      releases.push({ version: heading[1], date: heading[2], changes: [] })
      continue
    }
    const current = releases.at(-1)
    if (current && line.startsWith("- ")) current.changes.push(line.slice(2).trim())
  }
  return releases
}
