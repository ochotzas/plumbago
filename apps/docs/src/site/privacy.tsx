import { type ReactNode, useEffect } from "react"
import { useScrollToHash } from "./doc-page.tsx"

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

function PolicySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-3 border-line py-8 not-last:border-b first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-x-12 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
    >
      <h2 id={id} className="scroll-mt-20 text-headline font-semibold text-ink text-balance lg:scroll-mt-8">
        {title}
      </h2>
      <div className="flex max-w-read flex-col gap-4 text-ink-2 text-pretty [&_code]:font-mono [&_code]:text-[14px] [&_code]:text-ink">{children}</div>
    </section>
  )
}

export function PrivacyPage() {
  useScrollToHash()
  useEffect(() => {
    document.title = "Privacy Policy · Plumbago"
  }, [])

  return (
    <main className="flex min-w-0 max-w-5xl flex-col gap-10 pt-6 pb-24 lg:gap-14 lg:pt-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-title1 font-bold text-balance">Privacy Policy</h1>
        <p className="max-w-read text-headline font-normal text-ink-2 text-pretty">This site collects nothing about you. Last updated {lastUpdated}.</p>
      </header>

      <dl className="on-surface grid rounded-lg bg-surface max-sm:px-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-6 sm:p-6 xl:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex min-w-0 flex-col gap-1 max-sm:border-line max-sm:py-3 max-sm:not-last:border-b">
            <dt className="text-footnote text-ink-2">{fact.label}</dt>
            <dd className="truncate text-headline font-semibold text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col">
        <PolicySection id="who" title="Who runs this site">
          <p>
            Plumbago is run by Olger Chotza, a private person in Greece. It's a free, open-source project with no ads and nothing for sale. For any question
            about your data, write to <EmailLink />.
          </p>
        </PolicySection>
        <PolicySection id="nothing-collected" title="What this site collects">
          <p>
            Nothing on our side. There are no accounts, no cookies, no analytics, no ads and no tracking. Fonts and images come from this site itself, so your
            browser doesn't contact other companies while you read.
          </p>
        </PolicySection>
        <PolicySection id="hosting" title="Hosting and server logs">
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
        </PolicySection>
        <PolicySection id="your-browser" title="What stays in your browser">
          <p>
            If you switch between light and dark, your choice is saved in your browser's local storage under <code>plumbago-theme</code>, so the site looks the
            same next time. It never leaves your device, and clearing this site's data removes it.
          </p>
        </PolicySection>
        <PolicySection id="cli" title="The plumbago CLI">
          <p>
            The CLI runs on your computer and sends nothing about you or your project anywhere. It reads components from the copy bundled inside it, and only
            downloads from a registry if you point it at one with <code>--registry</code>. Fetching the CLI itself with <code>npx</code> goes through npm, which
            has its own privacy policy.
          </p>
        </PolicySection>
        <PolicySection id="other-sites" title="Links to other sites">
          <p>Links to other sites, such as Base UI or Claude, open those sites, which follow their own privacy policies.</p>
        </PolicySection>
        <PolicySection id="rights" title="Your rights">
          <p>
            Under the GDPR you can ask to see, correct or delete data about you, to limit how it's used, and to object to it being used. Since this site keeps
            no data about you itself, requests about server logs go to GitHub, but write to <EmailLink /> and you'll get help either way.
          </p>
          <p>
            You can also complain to the Hellenic Data Protection Authority at <ExternalLink href="https://www.dpa.gr">dpa.gr</ExternalLink>, or to the
            authority where you live.
          </p>
        </PolicySection>
      </div>
    </main>
  )
}
