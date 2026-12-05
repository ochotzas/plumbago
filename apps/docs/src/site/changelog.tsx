import { DocPage, Prose, Section } from "./doc-page.tsx"
import { changelogItem } from "./nav.ts"
import { releases } from "./releases.ts"
import { Link } from "./router.tsx"

const releaseDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

function InlineCode({ text }: { text: string }) {
  const codeSpans = new Set(Array.from(text.matchAll(/`([^`]+)`/g), (match) => match[1]))
  return text.split(/`([^`]+)`/).map((part) => (codeSpans.has(part) ? <code key={`code-${part}`}>{part}</code> : part))
}

const releaseId = (version: string) => `v${version.replaceAll(".", "-")}`

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

export function ChangelogPage() {
  const { title, description } = changelogItem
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
          <p className="text-footnote text-ink-2">
            {releaseDate.format(new Date(release.date))} ·{" "}
            <a href={`https://www.npmjs.com/package/plumbago/v/${release.version}`} target="_blank" rel="noreferrer" className={inlineLink}>
              On npm
            </a>
          </p>
          <ul className="flex max-w-read list-disc flex-col gap-2 pl-5 text-body text-ink marker:text-ink-3 [&_code]:font-mono [&_code]:text-[14px]">
            {release.changes.map((change) => (
              <li key={change}>
                <InlineCode text={change} />
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </DocPage>
  )
}
