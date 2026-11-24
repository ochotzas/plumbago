import { expect, test } from "bun:test"
import { buildRegistry } from "../scripts/build-registry.ts"

test("every item has a title, a description and files without code comments", async () => {
  const items = await buildRegistry()
  expect(items.length).toBeGreaterThan(2)
  for (const item of items) {
    expect(item.title.length).toBeGreaterThan(0)
    expect(item.description.length).toBeGreaterThan(10)
    for (const file of item.files) {
      if (file.type === "style") continue
      const withoutStrings = file.content.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "")
      expect(withoutStrings).not.toMatch(/(^|\s)\/\/|\/\*/)
    }
  }
})

test("ui items merge classes through the registry cn helper", async () => {
  const items = await buildRegistry()
  for (const item of items.filter((entry) => entry.type === "ui")) expect(item.registryDependencies).toContain("cn")
})
