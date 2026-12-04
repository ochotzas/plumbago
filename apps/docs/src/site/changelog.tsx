import { components } from "./content.ts"
import { DocPage, Prose, Section } from "./doc-page.tsx"
import { guides } from "./nav.ts"
import { Link } from "./router.tsx"

type Release = { version: string; status: string; changes: string[] }

const releases: Release[] = [
  {
    version: "0.1.0",
    status: "Not published to npm yet",
    changes: [
      `${components.length} components, from buttons and fields to sheets you drag, rows you swipe and cards that zoom open.`,
      "The init, add, apply and list commands, with the registry bundled into the CLI so it works offline.",
      "Preset codes for accent, grays, corners, density, menu style and fonts, made on the Create page.",
      "Light and dark themes from the Graphite tokens.",
    ],
  },
]

const releaseId = (version: string) => `v${version.replaceAll(".", "-")}`

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

export function ChangelogPage() {
  const { title, description } = guides.find((item) => item.path === "/changelog") ?? { title: "", description: "" }
  return (
    <DocPage title={title} description={description} toc={releases.map((release) => ({ id: releaseId(release.version), title: release.version }))}>
      <Prose>
        <p>
          Components don't carry versions: once they're copied, they're your files. A version here is a release of the CLI and the components it brings. To pick
          up a newer one, see{" "}
          <Link href="/cli#updating" className={inlineLink}>
            Updating components
          </Link>
          .
        </p>
      </Prose>
      {releases.map((release) => (
        <Section key={release.version} id={releaseId(release.version)} title={release.version}>
          <p className="text-footnote text-ink-2">{release.status}</p>
          <ul className="flex max-w-read list-disc flex-col gap-2 pl-5 text-body text-ink marker:text-ink-3">
            {release.changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </Section>
      ))}
    </DocPage>
  )
}
