let useColor = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR

export function disableColor() {
  useColor = false
}

const paint = (code: number) => (text: string) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text)

export const dim = paint(2)
export const bold = paint(1)
export const green = paint(32)
export const yellow = paint(33)
export const red = paint(31)

let writeLine = (line: string) => {
  process.stdout.write(`${line}\n`)
}

export function say(line = "") {
  writeLine(line)
}

export async function collectOutput(task: () => Promise<unknown>) {
  const lines: string[] = []
  const previous = writeLine
  writeLine = (line) => {
    lines.push(line)
  }
  try {
    await task()
    return lines
  } finally {
    writeLine = previous
  }
}

export class CliError extends Error {}
