import { mkdir } from "node:fs/promises"
import { join } from "node:path"
import { chromium } from "playwright"

const rootDir = join(import.meta.dir, "..")
const outDir = join(rootDir, ".tmp/shots")
const port = 4400 + Math.floor(Math.random() * 400)
const guidePaths: Record<string, string> = {
  introduction: "/",
  installation: "/installation",
  theming: "/theming",
  agents: "/agents",
  create: "/create",
  cli: "/cli",
  changelog: "/changelog",
  privacy: "/privacy",
}
const pages = process.argv.slice(2).length > 0 ? process.argv.slice(2) : ["introduction"]
const pathOf = (page: string) => guidePaths[page] ?? `/components/${page}`
const views = [
  { name: "1440-light", width: 1440, height: 900, colorScheme: "light" as const },
  { name: "1440-dark", width: 1440, height: 900, colorScheme: "dark" as const },
  { name: "1920-light", width: 1920, height: 1080, colorScheme: "light" as const },
  { name: "2560-light", width: 2560, height: 1440, colorScheme: "light" as const },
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
    for (const name of pages) {
      await page.goto(new URL(pathOf(name), url).href)
      await page.waitForTimeout(400)
      if ((await page.locator("h1").first().textContent()) === "Page not found") problems.push(`${view.name}: no page for "${name}"`)
      if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) problems.push(`${view.name}: ${name} scrolls sideways`)
      await page.screenshot({ path: join(outDir, `${name}-${view.name}.png`), fullPage: true })
    }
    await page.close()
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
