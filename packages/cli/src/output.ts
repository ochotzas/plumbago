const useColor = process.stdout.isTTY && !process.env.NO_COLOR

const paint = (code: number) => (text: string) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text)

export const dim = paint(2)
export const bold = paint(1)
export const green = paint(32)
export const yellow = paint(33)
export const red = paint(31)

export function say(line = "") {
  process.stdout.write(`${line}\n`)
}

export class CliError extends Error {}
