import { existsSync } from "node:fs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { dim, green, say, yellow } from "../output.ts"
import { skillMarkdown, skillPath } from "../skill.ts"

export async function skill(options: { cwd: string; overwrite: boolean }) {
  const target = join(options.cwd, skillPath)
  if (existsSync(target)) {
    const current = await readFile(target, "utf8")
    if (current === skillMarkdown) return say(`${dim("·")} ${skillPath} ${dim("already up to date")}`)
    if (!options.overwrite) return say(`${yellow("!")} ${skillPath} ${dim("changed locally, kept yours. Use --overwrite to replace it.")}`)
  }
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, skillMarkdown)
  say(`${green("✓")} ${skillPath}`)
  say(dim("Claude Code picks it up the next time it starts in this project."))
}
