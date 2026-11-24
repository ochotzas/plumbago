#!/usr/bin/env node
import { run } from "./index.ts"
import { CliError, red, say } from "./output.ts"

run(process.argv.slice(2)).catch((error: unknown) => {
  const known = error instanceof CliError || (error instanceof TypeError && "code" in error)
  const message = known ? (error as Error).message : error instanceof Error ? (error.stack ?? error.message) : String(error)
  say(`${red("✗")} ${message}`)
  process.exitCode = 1
})
