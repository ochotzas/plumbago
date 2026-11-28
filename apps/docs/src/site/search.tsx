import { Autocomplete } from "@base-ui/react/autocomplete"
import { Dialog } from "@base-ui/react/dialog"
import { CornerDownLeft, Search } from "lucide-react"
import { useEffect } from "react"
import { type NavItem, navGroups } from "./nav.ts"
import { HB } from "./pencil.tsx"
import { navigate } from "./router.tsx"

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type SearchGroup = { value: string; items: NavItem[] }

const searchGroups: SearchGroup[] = navGroups.map((group) => ({ value: group.title, items: group.items }))

export function useSearchShortcut(open: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const choose = (item: NavItem) => {
    onOpenChange(false)
    navigate(item.path)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-[6px] transition-opacity duration-base ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[max(16px,12vh)] pb-4">
          <Dialog.Popup
            aria-label="Search the docs"
            className="on-surface flex max-h-[min(560px,calc(100dvh-32px))] w-full max-w-[600px] origin-top flex-col overflow-hidden rounded-xl bg-surface text-ink shadow-float outline-none transition-[scale,opacity] duration-spring ease-spring data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-fast data-ending-style:ease-in data-starting-style:scale-96 data-starting-style:opacity-0"
          >
            <Autocomplete.Root
              open
              inline
              items={searchGroups}
              itemToStringValue={(item: NavItem) => [item.title, ...(item.keywords ?? []), item.description].join(" ")}
              autoHighlight="always"
              keepHighlight
            >
              <Autocomplete.InputGroup className="flex h-14 shrink-0 cursor-text items-center gap-3 border-b border-line px-5">
                <Search className="size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
                <Autocomplete.Input
                  aria-label="Search components and guides"
                  placeholder="Search components and guides"
                  className="h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-ink-3"
                />
                <Dialog.Close className="hidden h-7 cursor-pointer rounded-full bg-press px-2.5 text-caption font-semibold text-ink-2 sm:block">
                  Esc
                </Dialog.Close>
              </Autocomplete.InputGroup>
              <div className="min-h-0 overflow-y-auto overscroll-contain p-2 [scroll-padding-block:8px]">
                <Autocomplete.Empty>
                  <div className="flex items-center justify-center gap-4 px-3 py-6">
                    <HB pose="shrug" className="h-24 w-auto shrink-0" />
                    <div className="flex flex-col gap-1">
                      <p className="text-ink-2">No pages match that.</p>
                      <p className="-rotate-2 font-hand text-[21px] leading-[1.1] text-ink-2">I looked everywhere. even behind the eraser.</p>
                    </div>
                  </div>
                </Autocomplete.Empty>
                <Autocomplete.List className="flex flex-col gap-2">
                  {(group: SearchGroup) => (
                    <Autocomplete.Group key={group.value} items={group.items} className="flex flex-col">
                      <Autocomplete.GroupLabel className="px-3 pt-2 pb-1 text-footnote font-medium text-ink-2 select-none">
                        {group.value}
                      </Autocomplete.GroupLabel>
                      <Autocomplete.Collection>
                        {(item: NavItem) => (
                          <Autocomplete.Item
                            key={item.path}
                            value={item}
                            onClick={() => choose(item)}
                            className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-ink-2 outline-none select-none data-highlighted:bg-press data-highlighted:text-ink"
                          >
                            <item.icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span className="min-w-0 flex-1 truncate font-medium text-ink">{item.title}</span>
                            <CornerDownLeft className="hidden size-4 shrink-0 text-ink-3 group-data-highlighted:block" strokeWidth={1.75} aria-hidden="true" />
                          </Autocomplete.Item>
                        )}
                      </Autocomplete.Collection>
                    </Autocomplete.Group>
                  )}
                </Autocomplete.List>
              </div>
            </Autocomplete.Root>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-full items-center gap-3 rounded-full bg-surface pr-2 pl-4 text-ink-2 transition-[scale,color] duration-spring ease-spring hover:text-ink active:scale-press"
    >
      <Search className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="flex-1 text-left text-[15px]">Search</span>
      <kbd className="rounded-full bg-press px-2.5 py-0.5 font-sans text-caption font-semibold text-ink-2">⌘K</kbd>
    </button>
  )
}
