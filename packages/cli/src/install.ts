import { spawn } from "node:child_process"
import { existsSync } from "node:fs"
import { join } from "node:path"
import { CliError } from "./output.ts"

export function detectPackageManager(cwd: string) {
  if (existsSync(join(cwd, "bun.lock")) || existsSync(join(cwd, "bun.lockb"))) return "bun"
  if (existsSync(join(cwd, "pnpm-lock.yaml"))) return "pnpm"
  if (existsSync(join(cwd, "yarn.lock"))) return "yarn"
  const agent = process.env.npm_config_user_agent ?? ""
  if (agent.startsWith("bun")) return "bun"
  if (agent.startsWith("pnpm")) return "pnpm"
  if (agent.startsWith("yarn")) return "yarn"
  return "npm"
}

export function installPackages(cwd: string, packages: string[]) {
  const manager = detectPackageManager(cwd)
  const args = manager === "npm" ? ["install", ...packages] : ["add", ...packages]
  return new Promise<void>((resolve, reject) => {
    const child = spawn(manager, args, { cwd, stdio: "inherit", shell: process.platform === "win32" })
    child.on("error", () => reject(new CliError(`Couldn't run ${manager}. Install these yourself: ${packages.join(" ")}`)))
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new CliError(`${manager} exited with code ${code}. Install these yourself: ${packages.join(" ")}`)),
    )
  })
}
