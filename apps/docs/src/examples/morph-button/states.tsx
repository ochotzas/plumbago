import { MorphButton, type MorphButtonStatus } from "@plumbago/ui/morph-button"

const states: { status: MorphButtonStatus; caption: string; progress?: number; error?: string }[] = [
  { status: "idle", caption: "Ready" },
  { status: "working", caption: "Sending, 60%", progress: 0.6 },
  { status: "working", caption: "Sending, no estimate" },
  { status: "done", caption: "Sent" },
  { status: "error", caption: "Failed", error: "Kitchen printer offline." },
]

export default function MorphButtonStates() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] items-start gap-x-4 gap-y-6">
      {states.map((state) => (
        <div key={state.caption} className="flex flex-col items-center gap-2">
          <MorphButton status={state.status} progress={state.progress} error={state.error} workingLabel="Sending…" doneLabel="Sent">
            Send
          </MorphButton>
          <span className="text-footnote text-ink-2">{state.caption}</span>
        </div>
      ))}
    </div>
  )
}
