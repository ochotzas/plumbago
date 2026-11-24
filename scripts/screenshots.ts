import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import { chromium } from "playwright"

const rootDir = join(import.meta.dir, "..")
const outDir = join(rootDir, ".tmp/shots")
const port = 4400 + Math.floor(Math.random() * 400)
const sections = process.argv.slice(2)
const views = [
  { name: "1440-light", width: 1440, height: 900, colorScheme: "light" as const },
  { name: "1440-dark", width: 1440, height: 900, colorScheme: "dark" as const },
  { name: "390-light", width: 390, height: 844, colorScheme: "light" as const },
]

const run = (cmd: string[], cwd = rootDir) => {
  const result = Bun.spawnSync(cmd, { cwd, stdout: "ignore", stderr: "inherit" })
  if (result.exitCode !== 0) throw new Error(`${cmd.join(" ")} failed`)
}

run(["bun", "run", "build:registry"])
run(["bun", "run", "build"], join(rootDir, "apps/docs"))
await mkdir(outDir, { recursive: true })

const server = Bun.spawn(["bunx", "vite", "preview", "--port", String(port), "--strictPort"], {
  cwd: join(rootDir, "apps/docs"),
  stdout: "ignore",
  stderr: "ignore",
})
const url = `http://localhost:${port}/`
for (let attempt = 0; attempt < 50; attempt++) {
  if (
    await fetch(url)
      .then((response) => response.ok)
      .catch(() => false)
  )
    break
  await Bun.sleep(100)
}

const browser = await chromium.launch()
const problems: string[] = []
try {
  for (const view of views) {
    const page = await browser.newPage({ viewport: { width: view.width, height: view.height }, colorScheme: view.colorScheme })
    page.on("pageerror", (error) => problems.push(`${view.name}: ${error.message}`))
    page.on("console", (message) => message.type() === "error" && problems.push(`${view.name}: ${message.text()}`))
    await page.goto(url)
    await page.waitForTimeout(400)
    if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) problems.push(`${view.name}: the page scrolls sideways`)
    if (sections.length === 0) {
      await page.screenshot({ path: join(outDir, `page-${view.name}.png`), fullPage: true })
      continue
    }
    for (const section of sections) {
      const locator = page.locator(`section#${section}`)
      if ((await locator.count()) === 0) {
        problems.push(`${view.name}: no section #${section}`)
        continue
      }
      await locator.scrollIntoViewIfNeeded()
      await locator.screenshot({ path: join(outDir, `${section}-${view.name}.png`) })
    }
  }
} finally {
  await browser.close()
  server.kill()
}

console.log(`Screenshots in ${outDir}`)
if (problems.length > 0) {
  console.log(problems.join("\n"))
  process.exitCode = 1
}
