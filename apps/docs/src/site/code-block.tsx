import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { Check, Copy } from "lucide-react"
import { useMemo, useRef, useState } from "react"
import { SugarHigh, tokenize } from "sugar-high/core"
import { SmoothHeight } from "./smooth-height.tsx"

type CodeBlockProps = {
  code: string
  language?: "tsx" | "shell" | "css" | "json" | "markdown"
  fileName?: string
  collapsible?: boolean
  className?: string
}

const collapsedLines = 14

export function CodeBlock({ code, language = "tsx", fileName, collapsible = false, className = "" }: CodeBlockProps) {
  const tokens = useMemo(
    () => (language === "shell" || language === "markdown" ? [{ value: code, className: "", offset: 0 }] : highlightedTokens(code)),
    [code, language],
  )
  const long = collapsible && code.split("\n").length > collapsedLines
  const [expanded, setExpanded] = useState(false)
  const collapsed = long && !expanded
  const viewportRef = useRef<HTMLDivElement>(null)
  const toggle = () => {
    if (expanded) viewportRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" })
    setExpanded(!expanded)
  }

  return (
    <div data-code-block className={`group/code on-surface relative min-w-0 overflow-hidden rounded-lg bg-surface ${className}`}>
      <SmoothHeight trigger={expanded}>
        {fileName && (
          <div className="flex h-11 items-center gap-2 border-b border-line pr-1.5 pl-5 font-mono text-[13px] text-ink-2">
            <span className="min-w-0 flex-1 truncate">{fileName}</span>
            <CopyButton text={code} />
          </div>
        )}
        <div className="group/code-scroll relative flex items-start">
          <ScrollFade
            orientation="horizontal"
            sidewaysWheel={false}
            className="min-w-0 flex-1"
            viewportRef={viewportRef}
            viewportClassName={collapsed ? "max-h-[340px] overflow-hidden!" : "max-h-[640px]"}
          >
            <pre
              data-language={language === "shell" ? "sh" : language === "markdown" ? "md" : language}
              className={`m-0 py-4 pl-5 font-mono text-[13px]/[22px] text-ink ${fileName ? "pr-5" : "pr-2"}`}
            >
              <code className={language === "shell" ? "before:mr-3 before:text-ink-3 before:content-['$']" : undefined}>
                {tokens.map((token) => (
                  <span key={token.offset} className={token.className}>
                    {token.value}
                  </span>
                ))}
              </code>
            </pre>
          </ScrollFade>
          {long && !collapsed && (
            <div
              data-code-fade=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-3 h-20 bg-linear-to-b from-transparent to-surface opacity-0 transition-opacity duration-base ease-out group-has-[[data-slot=scroll-fade][data-overflow-y-end]]/code-scroll:opacity-100"
            />
          )}
          {!fileName && (
            <div className="shrink-0 pt-1.5 pr-1.5">
              <CopyButton text={code} />
            </div>
          )}
        </div>
        {long && (
          <div
            className={
              collapsed
                ? "absolute inset-x-0 bottom-0 flex h-28 items-end justify-center bg-linear-to-t from-surface from-30% to-transparent pb-4"
                : "flex justify-center pb-4"
            }
          >
            <button
              type="button"
              onClick={toggle}
              className="h-9 rounded-full bg-fill-secondary px-4 text-[15px] font-semibold text-ink transition-[scale] duration-spring ease-spring active:scale-press"
            >
              {collapsed ? "Show all code" : "Show less"}
            </button>
          </div>
        )}
      </SmoothHeight>
    </div>
  )
}

function copyWithSelection(text: string) {
  const field = document.createElement("textarea")
  field.value = text
  field.setAttribute("readonly", "")
  field.style.position = "fixed"
  field.style.opacity = "0"
  field.style.fontSize = "16px"
  document.body.append(field)
  field.select()
  field.setSelectionRange(0, text.length)
  const copied = document.execCommand("copy")
  field.remove()
  return copied
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithSelection(text)
  }
}

export function CopyButton({ text, label = "Copy code" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!(await copyText(text))) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className="grid size-11 place-items-center rounded-full text-ink-2 transition-[scale,color,background-color] duration-spring ease-spring hover:bg-press hover:text-ink active:scale-press"
    >
      {copied ? (
        <Check className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Copy className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  )
}

const tokenClasses: Record<string, string> = {
  keyword: "text-ink-2",
  string: "text-ink-2",
  class: "font-semibold text-ink",
  entity: "font-semibold text-ink",
  property: "text-ink-2",
  sign: "text-ink-3",
  comment: "text-ink-3",
}

function highlightedTokens(code: string) {
  let offset = 0
  return tokenize(code).map(([type, value]) => {
    const token = { value, offset, className: tokenClasses[SugarHigh.TokenTypes[type] ?? ""] ?? "" }
    offset += value.length
    return token
  })
}
