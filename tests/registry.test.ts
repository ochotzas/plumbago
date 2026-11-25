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

test("tailwind classes are written out in full so the scanner can find them", async () => {
  const items = await buildRegistry()
  const interpolatedVariant = /\$\{[^}]+\}:[a-z[]/
  const interpolatedUtility =
    /(?:^|[\s"'`])-?(?:bg|text|border|ring|fill|stroke|shadow|rounded|p[xytrbl]?|m[xytrbl]?|w|h|size|gap|z|inset|top|left|right|bottom|translate-[xy]|scale|opacity|duration|ease|animate)-\$\{/
  for (const item of items.filter((entry) => entry.type === "ui")) {
    for (const file of item.files) {
      expect(file.content, `${file.path} builds a class from a variable`).not.toMatch(interpolatedVariant)
      expect(file.content, `${file.path} builds a class from a variable`).not.toMatch(interpolatedUtility)
    }
  }
})
