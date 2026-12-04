import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRow, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { ChevronRight, FileQuestion } from "lucide-react"
import { useEffect } from "react"
import { searchGroups } from "./nav.ts"
import { Link } from "./router.tsx"
import { rankPages } from "./search.tsx"

const pages = searchGroups.flatMap((group) => group.items)

function editDistance(first: string, second: string) {
  let previous = Array.from({ length: second.length + 1 }, (_, index) => index)
  for (let row = 1; row <= first.length; row++) {
    const current = [row]
    for (let column = 1; column <= second.length; column++) {
      const swap = first[row - 1] === second[column - 1] ? 0 : 1
      current[column] = Math.min((previous[column] ?? 0) + 1, (current[column - 1] ?? 0) + 1, (previous[column - 1] ?? 0) + swap)
    }
    previous = current
  }
  return previous[second.length] ?? 0
}

function slugOf(path: string) {
  return path.split("/").filter(Boolean).at(-1) ?? ""
}

export function closestPages(path: string) {
  const wanted = decodeURIComponent(slugOf(path)).toLowerCase()
  if (!wanted) return []
  const ranked = rankPages(wanted.replaceAll("-", " "))
  if (ranked.length > 0) return ranked.slice(0, 3)
  const allowed = Math.max(2, Math.floor(wanted.length / 3))
  return pages
    .map((page) => ({ page, distance: Math.min(editDistance(wanted, slugOf(page.path) || "introduction"), editDistance(wanted, page.title.toLowerCase())) }))
    .filter((entry) => entry.distance <= allowed)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map((entry) => entry.page)
}

const enter =
  "transition-[opacity,filter,translate,scale] duration-spring ease-spring starting:opacity-0 motion-safe:starting:translate-y-1.5 motion-safe:starting:scale-98 motion-safe:starting:blur-[8px]"

export function NotFoundPage({ path }: { path: string }) {
  const suggestions = closestPages(path)

  useEffect(() => {
    document.title = "Page not found · Plumbago"
  }, [])

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-sm flex-col items-center justify-center gap-8 py-16 text-center lg:min-h-dvh">
      <div className={`flex flex-col items-center gap-3 ${enter}`}>
        <FileQuestion className="size-10 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="text-title2 font-bold text-balance">Page not found</h1>
        <p className="text-footnote text-ink-2 text-pretty">
          Nothing lives at <span className="font-mono break-all text-ink">{path}</span>. It may have moved when the docs were reorganized.
        </p>
      </div>
      {suggestions.length > 0 && (
        <section aria-label="Did you mean" className={`w-full text-left delay-75 ${enter}`}>
          <IslandLabel>Did you mean</IslandLabel>
          <Island variant="list">
            {suggestions.map((page) => (
              <ListRow key={page.path} render={<Link href={page.path} />}>
                <page.icon className="size-5 shrink-0 text-ink-2" strokeWidth={1.75} aria-hidden="true" />
                <ListRowText>
                  <ListRowTitle>{page.title}</ListRowTitle>
                </ListRowText>
                <ChevronRight className="size-4 shrink-0 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
              </ListRow>
            ))}
          </Island>
        </section>
      )}
      <Button variant={suggestions.length > 0 ? "secondary" : "primary"} nativeButton={false} render={<Link href="/" />} className={`delay-100 ${enter}`}>
        Go to the introduction
      </Button>
    </main>
  )
}
