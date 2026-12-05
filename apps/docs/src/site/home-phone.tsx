import { BlurSwap } from "@plumbago/lib/blur-swap"
import { createVelocityTracker, springEasing } from "@plumbago/lib/spring"
import { Avatar } from "@plumbago/ui/avatar"
import { Button } from "@plumbago/ui/button"
import { PageStack } from "@plumbago/ui/page-stack"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { toast } from "@plumbago/ui/toast"
import { Bell, Home, Plus, Search, UserRound } from "lucide-react"
import { type CSSProperties, type PointerEvent, type ReactNode, type RefObject, useEffect, useRef, useState } from "react"
import { type Author, ana, focaccia, type Post, people } from "./home-chorus-data.ts"
import { ActivityPage, type ChorusApp, ChorusContext, FeedPage, MePage, ProfilePage, SearchPage } from "./home-chorus-pages.tsx"

export type PhoneAccent = { light: string; dark: string; tintLight: string; tintDark: string }

export type IncomingPosts = "none" | "pill" | "shown"

export type PhoneProps = {
  sheetOpen: boolean
  onSheetOpenChange: (open: boolean) => void
  nudge: number
  resetKey: number
  topLiked: boolean
  incoming: IncomingPosts
  accent: PhoneAccent | null
}

export const phoneWidth = 417
export const phoneHeight = 876

const dismissDistance = 120
const flingSpeed = 700
const startingFollowed = people.filter((person) => person.startsFollowed).map((person) => person.handle)

export function accentStyle(accent: PhoneAccent | null): CSSProperties | undefined {
  if (!accent) return undefined
  return {
    "--phone-accent-light": accent.light,
    "--phone-accent-dark": accent.dark,
    "--phone-tint-light": accent.tintLight,
    "--phone-tint-dark": accent.tintDark,
  } as CSSProperties
}

export const accentClasses =
  "[--pb-accent:var(--phone-accent-light)] [--pb-accent-tint:var(--phone-tint-light)] dark:[--pb-accent:var(--phone-accent-dark)] dark:[--pb-accent-tint:var(--phone-tint-dark)]"

function toggled(list: string[], id: string, on: boolean) {
  const without = list.filter((item) => item !== id)
  return on ? [...without, id] : without
}

const firstName = (post: Post) => post.author.name.split(" ")[0]

function SheetPanel({ open, onOpenChange, post }: { open: boolean; onOpenChange: (open: boolean) => void; post: Post | null }) {
  const drag = useRef<{ startY: number; tracker: ReturnType<typeof createVelocityTracker>; offset: number; scale: number } | null>(null)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.target as HTMLElement).closest("button")) return
    const tracker = createVelocityTracker()
    tracker.add(event.clientY)
    const box = event.currentTarget
    drag.current = { startY: event.clientY, tracker, offset: 0, scale: box.getBoundingClientRect().height / box.offsetHeight || 1 }
    box.setPointerCapture(event.pointerId)
    box.style.transitionDuration = "0s"
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    current.tracker.add(event.clientY)
    const raw = event.clientY - current.startY
    current.offset = (raw < 0 ? -Math.sqrt(-raw) * 2 : raw) / current.scale
    event.currentTarget.style.translate = `0 ${current.offset}px`
  }

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    drag.current = null
    const panel = event.currentTarget
    panel.style.transitionDuration = ""
    panel.style.translate = ""
    if (current.offset > dismissDistance || current.tracker.velocity() > flingSpeed) onOpenChange(false)
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className={`absolute inset-0 z-20 bg-scrim transition-opacity duration-base ease-out ${open ? "" : "pointer-events-none opacity-0"}`}
      />
      <div
        role="dialog"
        aria-label={post ? `Reply to ${firstName(post)}` : "New post"}
        inert={!open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={`absolute inset-x-0 bottom-0 z-30 flex h-[54%] cursor-grab touch-none flex-col rounded-t-xl bg-bg pb-8 shadow-float after:absolute after:inset-x-0 after:top-full after:h-24 after:bg-bg transition-[translate,opacity] duration-spring ease-spring select-none active:cursor-grabbing ${
          open ? "translate-y-0" : "translate-y-[105%] motion-reduce:translate-y-0 motion-reduce:opacity-0"
        }`}
      >
        <div aria-hidden="true" className="mx-auto mt-2 h-[5px] w-9 shrink-0 rounded-full bg-line" />
        <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center px-4 pt-1">
          <Button variant="plain" onClick={() => onOpenChange(false)} className="-ml-3 justify-self-start px-3 text-[17px] font-normal">
            Cancel
          </Button>
          <h3 className="text-[17px]/6 font-semibold">{post ? "Reply" : "New post"}</h3>
          <Button
            size="sm"
            className="h-8 justify-self-end bg-accent px-4 text-[15px] text-on-ink after:-inset-y-1.5"
            onClick={() => {
              onOpenChange(false)
              toast({ title: post ? "Reply posted" : "Post published" })
            }}
          >
            Post
          </Button>
        </div>
        <div className="flex flex-col px-4 pt-3">
          {post && (
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1.5">
                <Avatar size="md" name={post.author.name} src={post.author.photo} className="size-10" />
                <span aria-hidden="true" className="min-h-6 w-0.5 flex-1 rounded-full bg-line" />
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 pb-4">
                <p className="text-[15px]/5">
                  <span className="font-semibold">{post.author.name}</span> <span className="text-ink-2">@{post.author.handle}</span>
                </p>
                <p className="text-[15px]/5 text-pretty text-ink-2">{post.text}</p>
              </div>
            </div>
          )}
          <div className="flex gap-3">
            <Avatar size="md" name="Noa Berg" className="size-10" />
            <p className={`min-w-0 pt-1.5 text-[17px]/6 text-pretty ${post ? "" : "text-ink-3"}`}>
              {post ? "That crust looks great. Which flour do you use?" : "What's on your mind?"}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

const clockFormat = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" })

const statusBarTime = (date: Date) =>
  clockFormat
    .formatToParts(date)
    .filter((part) => part.type === "hour" || part.type === "minute" || (part.type === "literal" && part.value.trim() !== ""))
    .map((part) => part.value)
    .join("")

function useClock() {
  const [time, setTime] = useState(() => statusBarTime(new Date()))
  useEffect(() => {
    let timer = 0
    const tick = () => {
      const now = new Date()
      setTime(statusBarTime(now))
      timer = window.setTimeout(tick, 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()))
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])
  return time
}

function StatusBar() {
  const time = useClock()
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[54px] items-center justify-between px-9 pt-2 text-ink">
      <BlurSwap text={time} className="text-[17px] font-semibold tabular-nums" />
      <div className="flex items-center gap-1.5">
        <svg aria-hidden="true" viewBox="0 0 18 12" className="h-3 w-[18px] fill-current">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 16 12" className="h-3 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round">
          <path d="M1.2 4.2a9.6 9.6 0 0 1 13.6 0" />
          <path d="M3.9 7a5.8 5.8 0 0 1 8.2 0" />
          <circle cx="8" cy="10" r="1.1" className="fill-current stroke-none" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 27 12" className="h-3 w-[27px]">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" className="fill-none stroke-current opacity-45" />
          <rect x="2" y="2" width="16" height="8" rx="2" className="fill-current" />
          <rect x="24" y="4" width="2" height="4" rx="1" className="fill-current opacity-45" />
        </svg>
      </div>
    </div>
  )
}

function Frame({ children }: { children: ReactNode }) {
  const sideButton = "absolute -z-10 w-1 bg-ink-3"
  return (
    <>
      <span aria-hidden="true" className={`${sideButton} top-[118px] -left-1 h-8 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-[178px] -left-1 h-14 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-[250px] -left-1 h-14 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-[210px] -right-1 h-24 rounded-r-sm`} />
      <div className="h-full rounded-[67px] bg-ink-3 p-1 shadow-float ring-1 ring-ink/10">
        <div className="h-full rounded-[63px] bg-black p-2">
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[55px] bg-bg">
            <span aria-hidden="true" className="absolute top-[11px] left-1/2 z-50 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden="true" className="absolute bottom-2 left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-ink" />
            <StatusBar />
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

function useSwipeNudge(nudge: number, rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const row = rootRef.current?.querySelector<HTMLElement>("[data-slot=feed-item][data-shown] [data-slot=swipe-row]")
    const front = row?.querySelector<HTMLElement>("[data-slot=swipe-row-front]")
    if (nudge === 0 || !row || !front || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const easing = springEasing(row)
    let slide: Animation | null = null
    let timer = 0
    const finish = () => {
      slide?.cancel()
      row.removeAttribute("data-shifted")
    }
    const cancelOnTouch = () => {
      window.clearTimeout(timer)
      finish()
    }
    row.addEventListener("pointerdown", cancelOnTouch, { once: true })
    row.setAttribute("data-shifted", "")
    slide = front.animate([{ translate: "0 0" }, { translate: "-90px 0" }], { duration: 450, easing, fill: "forwards" })
    timer = window.setTimeout(() => {
      slide = front.animate([{ translate: "-90px 0" }, { translate: "0 0" }], { duration: 450, easing, fill: "forwards" })
      timer = window.setTimeout(finish, 480)
    }, 1300)
    return () => {
      row.removeEventListener("pointerdown", cancelOnTouch)
      window.clearTimeout(timer)
      finish()
    }
  }, [nudge, rootRef])
}

const tabItemClasses = "data-active:text-accent"

export function Phone({ sheetOpen, onSheetOpenChange, nudge, resetKey, topLiked, incoming, accent }: PhoneProps) {
  const rootRef = useRef<HTMLElement>(null)
  const feedScroll = useRef(0)
  const resetSeen = useRef(resetKey)
  const [tab, setTab] = useState("home")
  const [path, setPath] = useState("/")
  const [feedTab, setFeedTab] = useState("for-you")
  const [hidden, setHidden] = useState<string[]>([])
  const [liked, setLiked] = useState<string[]>([])
  const [reposted, setReposted] = useState<string[]>([])
  const [followed, setFollowed] = useState(startingFollowed)
  const [sheetPost, setSheetPost] = useState<Post | null>(focaccia)
  const [revealed, setRevealed] = useState(false)
  useSwipeNudge(nudge, rootRef)

  const newShown = incoming === "shown" || revealed
  const pillShown = incoming === "pill" && !revealed && path === "/" && feedTab === "for-you" && tab === "home"
  const profileAuthor: Author | null = path === "/" ? null : (people.find((person) => `/${person.handle}` === path) ?? ana)

  useEffect(() => {
    setLiked((current) => toggled(current, focaccia.id, topLiked))
  }, [topLiked])

  useEffect(() => {
    if (incoming === "none") setRevealed(false)
  }, [incoming])

  useEffect(() => {
    if (resetSeen.current === resetKey) return
    resetSeen.current = resetKey
    feedScroll.current = 0
    rootRef.current?.querySelector<HTMLElement>("[data-scroller=feed]")?.scrollTo({ top: 0 })
    setTab("home")
    setPath("/")
    setFeedTab("for-you")
    setSheetPost(focaccia)
  })

  useEffect(() => {
    if (hidden.length < 5 || feedTab !== "for-you") return
    const timer = window.setTimeout(() => setHidden([]), 1200)
    return () => window.clearTimeout(timer)
  }, [hidden, feedTab])

  const app: ChorusApp = {
    feedTab,
    setFeedTab,
    hidden,
    hide: (id) => setHidden((current) => [...current, id]),
    newShown,
    liked,
    reposted,
    followed,
    toggleLike: (id) => setLiked((current) => toggled(current, id, !current.includes(id))),
    toggleRepost: (id) => setReposted((current) => toggled(current, id, !current.includes(id))),
    toggleFollow: (handle) => setFollowed((current) => toggled(current, handle, !current.includes(handle))),
    openProfile: (author) => setPath(`/${author.handle}`),
    closeProfile: () => setPath("/"),
    openReply: (post) => {
      setSheetPost(post)
      onSheetOpenChange(true)
    },
    openCompose: () => {
      setSheetPost(null)
      onSheetOpenChange(true)
    },
    feedScroll,
  }

  return (
    <section
      ref={rootRef}
      data-lenis-prevent
      aria-label="A sample social feed called Chorus. You can touch it."
      style={accentStyle(accent)}
      className={`relative isolate h-[876px] w-[417px] shrink-0 ${accent ? accentClasses : ""}`}
    >
      <ChorusContext value={app}>
        <Frame>
          <TabBarRoot value={tab} onValueChange={(value) => setTab(String(value))} className="h-full">
            <TabBarContent>
              <TabBarPanel value="home" className="relative">
                <PageStack path={path} onBack={app.closeProfile} className="min-h-0 flex-1">
                  {profileAuthor ? <ProfilePage author={profileAuthor} /> : <FeedPage />}
                </PageStack>
                <div
                  inert={!pillShown}
                  className={`pointer-events-none absolute inset-x-0 top-[168px] z-10 flex justify-center transition-[opacity,filter,translate,scale] ${
                    pillShown
                      ? "opacity-100 duration-spring ease-spring"
                      : "opacity-0 duration-base ease-in motion-safe:translate-y-1.5 motion-safe:scale-98 motion-safe:blur-[8px]"
                  }`}
                >
                  <Button size="sm" className="pointer-events-auto bg-accent text-on-ink shadow-float" onClick={() => setRevealed(true)}>
                    2 new posts
                  </Button>
                </div>
              </TabBarPanel>
              <TabBarPanel value="search">
                <SearchPage />
              </TabBarPanel>
              <TabBarPanel value="activity">
                <ActivityPage />
              </TabBarPanel>
              <TabBarPanel value="profile">
                <MePage />
              </TabBarPanel>
            </TabBarContent>
            <TabBarList aria-label="Sections" className="on-surface pb-8">
              <TabBarItem
                value="home"
                icon={<Home strokeWidth={1.75} />}
                className={tabItemClasses}
                onReselect={() => {
                  setPath("/")
                  rootRef.current?.querySelector<HTMLElement>("[data-scroller=feed]")?.scrollTo({ top: 0, behavior: "smooth" })
                }}
              >
                Home
              </TabBarItem>
              <TabBarItem value="search" icon={<Search strokeWidth={1.75} />} className={tabItemClasses}>
                Search
              </TabBarItem>
              <button
                type="button"
                aria-label="New post"
                onClick={app.openCompose}
                className="group/compose relative flex h-[50px] min-w-0 flex-1 cursor-pointer items-center justify-center rounded-full outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="grid h-9 w-12 place-items-center rounded-full bg-fill-secondary text-ink transition-transform duration-[90ms] group-active/compose:scale-press">
                  <Plus className="size-5" strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
              <TabBarItem value="activity" icon={<Bell strokeWidth={1.75} />} className={tabItemClasses}>
                Activity
              </TabBarItem>
              <TabBarItem value="profile" icon={<UserRound strokeWidth={1.75} />} className={tabItemClasses}>
                Profile
              </TabBarItem>
            </TabBarList>
          </TabBarRoot>
          <SheetPanel open={sheetOpen} onOpenChange={onSheetOpenChange} post={sheetPost} />
        </Frame>
      </ChorusContext>
    </section>
  )
}
