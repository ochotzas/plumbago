import type { ReactNode } from "react"
import { DocPage, Prose, Section } from "./doc-page.tsx"

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

const contactEmail = "me@ochotzas.com"
const lastUpdated = "5 December 2026"

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={inlineLink}>
      {children}
    </a>
  )
}

function EmailLink({ className = inlineLink }: { className?: string }) {
  return (
    <a href={`mailto:${contactEmail}`} className={className}>
      {contactEmail}
    </a>
  )
}

const facts: { label: string; value: ReactNode }[] = [
  { label: "Cookies", value: "None" },
  { label: "Analytics and tracking", value: "None" },
  { label: "Hosted by", value: "GitHub Pages" },
  { label: "Questions", value: <EmailLink className="hover:underline hover:underline-offset-4" /> },
]

const sections = [
  { id: "who", title: "Who runs this site" },
  { id: "nothing-collected", title: "What this site collects" },
  { id: "hosting", title: "Hosting and server logs" },
  { id: "your-browser", title: "What stays in your browser" },
  { id: "cli", title: "The plumbago CLI" },
  { id: "other-sites", title: "Links to other sites" },
  { id: "rights", title: "Your rights" },
]

export function PrivacyPage() {
  return (
    <DocPage title="Privacy Policy" description={`This site collects nothing about you. Last updated ${lastUpdated}.`} toc={sections}>
      <dl className="on-surface -mt-4 grid rounded-lg bg-surface px-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-6 sm:p-6 2xl:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex min-w-0 flex-col gap-1 border-line py-3 max-sm:not-last:border-b sm:py-0">
            <dt className="text-footnote text-ink-2">{fact.label}</dt>
            <dd className="truncate text-headline font-semibold text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <Section id="who" title="Who runs this site">
        <Prose wide>
          <p>
            Plumbago is run by Olger Chotza, a private person in Greece. It's a free, open-source project with no ads and nothing for sale. For any question
            about your data, write to <EmailLink />.
          </p>
        </Prose>
      </Section>
      <Section id="nothing-collected" title="What this site collects">
        <Prose wide>
          <p>
            Nothing on our side. There are no accounts, no cookies, no analytics, no ads and no tracking. Fonts and images come from this site itself, so your
            browser doesn't contact other companies while you read.
          </p>
        </Prose>
      </Section>
      <Section id="hosting" title="Hosting and server logs">
        <Prose wide>
          <p>
            The site is hosted on GitHub Pages by GitHub, Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, USA. To deliver the pages, GitHub receives
            your IP address and may log it with the time and your browser, to keep the service running and secure. The legal basis is our legitimate interest in
            running a working, safe website (Article 6(1)(f) GDPR).
          </p>
          <p>
            GitHub is based in the United States. How long it keeps these logs and how it protects transfers out of the EU is set out in{" "}
            <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub's privacy statement
            </ExternalLink>
            .
          </p>
        </Prose>
      </Section>
      <Section id="your-browser" title="What stays in your browser">
        <Prose wide>
          <p>
            If you switch between light and dark, your choice is saved in your browser's local storage under <code>plumbago-theme</code>, so the site looks the
            same next time. It never leaves your device, and clearing this site's data removes it.
          </p>
        </Prose>
      </Section>
      <Section id="cli" title="The plumbago CLI">
        <Prose wide>
          <p>
            The CLI runs on your computer and sends nothing about you or your project anywhere. It reads components from the copy bundled inside it, and only
            downloads from a registry if you point it at one with <code>--registry</code>. Fetching the CLI itself with <code>npx</code> goes through npm, which
            has its own privacy policy.
          </p>
        </Prose>
      </Section>
      <Section id="other-sites" title="Links to other sites">
        <Prose wide>
          <p>Links to other sites, such as Base UI or Claude, open those sites, which follow their own privacy policies.</p>
        </Prose>
      </Section>
      <Section id="rights" title="Your rights">
        <Prose wide>
          <p>
            Under the GDPR you can ask to see, correct or delete data about you, to limit how it's used, and to object to it being used. Since this site keeps
            no data about you itself, requests about server logs go to GitHub, but write to <EmailLink /> and you'll get help either way.
          </p>
          <p>
            You can also complain to the Hellenic Data Protection Authority at <ExternalLink href="https://www.dpa.gr">dpa.gr</ExternalLink>, or to the
            authority where you live.
          </p>
        </Prose>
      </Section>
    </DocPage>
  )
}
