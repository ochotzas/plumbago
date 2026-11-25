import { expect, test } from "bun:test"
import { pageTransitionFor } from "../registry/ui/page-stack.tsx"

test("a path that extends the old one pushes", () => {
  expect(pageTransitionFor("/menu", "/menu/mains")).toBe("push")
  expect(pageTransitionFor("/menu", "/menu/mains/risotto")).toBe("push")
  expect(pageTransitionFor("/menu/", "/menu/mains/")).toBe("push")
  expect(pageTransitionFor("/", "/menu")).toBe("push")
  expect(pageTransitionFor("/menu", "/menu/mains?sort=price#top")).toBe("push")
})

test("an old path that extends the new one pops", () => {
  expect(pageTransitionFor("/menu/mains", "/menu")).toBe("pop")
  expect(pageTransitionFor("/menu/mains/risotto", "/menu", "pop")).toBe("pop")
  expect(pageTransitionFor("/menu/mains/", "/menu/")).toBe("pop")
  expect(pageTransitionFor("/menu", "/")).toBe("pop")
})

test("a different first segment is a tab change", () => {
  expect(pageTransitionFor("/menu/mains", "/orders")).toBe("tab")
  expect(pageTransitionFor("/menu", "/orders/4021")).toBe("tab")
  expect(pageTransitionFor("/menu/mains", "/orders", "traverse")).toBe("tab")
})

test("siblings, jumps, replaces and the same path swap", () => {
  expect(pageTransitionFor("/menu/mains", "/menu/desserts")).toBe("swap")
  expect(pageTransitionFor("/menu/mains/risotto", "/menu/desserts/tiramisu")).toBe("swap")
  expect(pageTransitionFor("/menu", "/menu/mains", "traverse")).toBe("swap")
  expect(pageTransitionFor("/menu/mains", "/menu", "traverse")).toBe("swap")
  expect(pageTransitionFor("/menu", "/menu/mains", "replace")).toBe("swap")
  expect(pageTransitionFor("/menu", "/menu/")).toBe("swap")
  expect(pageTransitionFor("/", "/")).toBe("swap")
})

test("segments are compared whole, not as text prefixes", () => {
  expect(pageTransitionFor("/menu", "/menus")).toBe("tab")
  expect(pageTransitionFor("/menu/main", "/menu/mains")).toBe("swap")
})
