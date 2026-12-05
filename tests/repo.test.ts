import { expect, test } from "bun:test"
import { readdir } from "node:fs/promises"
import { join } from "node:path"
import { parseReleases } from "../apps/docs/src/site/parse-releases.ts"

const root = join(import.meta.dir, "..")
const read = (path: string) => Bun.file(join(root, path)).text()

test("the newest changelog entry matches the CLI version", async () => {
  const releases = parseReleases(await read("CHANGELOG.md"))
  const cli = JSON.parse(await read("packages/cli/package.json"))
  expect(releases.length).toBeGreaterThan(0)
  expect(releases[0]?.version).toBe(cli.version)
  for (const release of releases) expect(release.changes.length).toBeGreaterThan(0)
})

test("the README lists every component with a link to its docs page", async () => {
  const readme = await read("README.md")
  const names = (await readdir(join(root, "registry/ui"))).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -".json".length))
  for (const name of names) expect(readme, `${name} is missing from the README`).toContain(`https://plumbago.ochotzas.com/components/${name}`)
})
