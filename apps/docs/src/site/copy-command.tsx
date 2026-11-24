import { useState } from "react"

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(command).catch(() => undefined)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex h-11 w-fit max-w-full items-center gap-3 rounded-full bg-surface pr-2 pl-5 font-mono text-[14px] text-ink transition-[scale] duration-spring ease-spring active:scale-press"
      aria-label={`Copy ${command}`}
    >
      <span className="truncate">{command}</span>
      <span className="rounded-full bg-press px-3 py-1 font-sans text-footnote font-semibold text-ink-2" aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  )
}
