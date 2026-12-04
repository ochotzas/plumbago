import { BlurSwap } from "@plumbago/lib/blur-swap"
import { createVelocityTracker, springEasing } from "@plumbago/lib/spring"
import { Avatar } from "@plumbago/ui/avatar"
import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { StatValue } from "@plumbago/ui/stat"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { toast } from "@plumbago/ui/toast"
import { ArrowUp, Heart, MessageCircle, Repeat2 } from "lucide-react"
import { type CSSProperties, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react"

export type PhoneAccent = { light: string; dark: string; tintLight: string; tintDark: string }

export type IncomingPosts = "none" | "pill" | "shown"

export type PhoneProps = {
  sheetOpen: boolean
  onSheetOpenChange: (open: boolean) => void
  nudge: number
  topLiked: boolean
  incoming: IncomingPosts
  accent: PhoneAccent | null
}

type Post = {
  id: string
  name: string
  handle: string
  time: string
  photo: string
  text: string
  replies: number
  reposts: number
  likes: number
  suggestFollow?: boolean
  fresh?: boolean
}

const firstPost: Post = {
  id: "ana-focaccia",
  name: "Ana Lima",
  handle: "analima",
  time: "2h",
  photo: "/people/ana-lima.webp",
  text: "Slow Sunday: no-knead focaccia with rosemary and sea salt. The crust is still crackling on the counter.",
  replies: 24,
  reposts: 18,
  likes: 1283,
}

const feed: Post[] = [
  {
    id: "tom-harbour",
    name: "Tom Okafor",
    handle: "tomokafor",
    time: "now",
    photo: "/people/tom-okafor.webp",
    text: "Sunrise run on Saturday? I'll bring the thermos and the good route along the river.",
    replies: 3,
    reposts: 1,
    likes: 24,
    fresh: true,
  },
  {
    id: "marta-book",
    name: "Marta Rossi",
    handle: "martarossi",
    time: "1m",
    photo: "/people/marta-rossi.webp",
    text: "Finished a book I'll be thinking about all week. No spoilers, just go read it.",
    replies: 6,
    reposts: 2,
    likes: 58,
    fresh: true,
  },
  firstPost,
  {
    id: "jonas-tip",
    name: "Jonas Weber",
    handle: "jonasw",
    time: "4h",
    photo: "/people/jonas-weber.webp",
    text: "Design tip: if a screen needs three buttons, one of them is probably a link.",
    replies: 41,
    reposts: 96,
    likes: 842,
    suggestFollow: true,
  },
  {
    id: "marta-run",
    name: "Marta Rossi",
    handle: "martarossi",
    time: "5h",
    photo: "/people/marta-rossi.webp",
    text: "First 10k before breakfast. My legs say no, the sunrise says come back tomorrow.",
    replies: 12,
    reposts: 7,
    likes: 410,
  },
  {
    id: "tom-walk",
    name: "Tom Okafor",
    handle: "tomokafor",
    time: "7h",
    photo: "/people/tom-okafor.webp",
    text: "Photo walk through the old harbour. The light on wet cobblestones is hard to beat.",
    replies: 9,
    reposts: 14,
    likes: 267,
  },
  {
    id: "ana-water",
    name: "Ana Lima",
    handle: "analima",
    time: "9h",
    photo: "/people/ana-lima.webp",
    text: "Reminder to drink some water. That's the whole post.",
    replies: 3,
    reposts: 5,
    likes: 98,
  },
]

const allIds = feed.map((post) => post.id)
const dismissDistance = 80
const flingSpeed = 700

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

const tabClasses = "h-7 px-2.5 text-footnote after:-inset-y-2 data-active:text-accent"

const firstName = (post: Post) => post.name.split(" ")[0]

function SheetPanel({ open, onOpenChange, post }: { open: boolean; onOpenChange: (open: boolean) => void; post: Post }) {
  const drag = useRef<{ startY: number; tracker: ReturnType<typeof createVelocityTracker>; offset: number; scale: number } | null>(null)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.target as HTMLElement).closest("button")) return
    const tracker = createVelocityTracker()
    tracker.add(event.clientY)
    const box = event.currentTarget
    drag.current = { startY: event.clientY, tracker, offset: 0, scale: box.getBoundingClientRect().height / box.offsetHeight || 1 }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.style.transitionDuration = "0s"
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    current.tracker.add(event.clientY)
    const raw = event.clientY - current.startY
    current.offset = (raw < 0 ? raw * 0.2 : raw) / current.scale
    event.currentTarget.style.translate = `0 ${current.offset}px`
  }

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    drag.current = null
    const panel = event.currentTarget
    panel.style.transitionDuration = ""
    panel.style.translate = ""
    if (current.offset * current.scale > dismissDistance || current.tracker.velocity() > flingSpeed) onOpenChange(false)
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
        aria-label={`Reply to ${firstName(post)}`}
        inert={!open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={`absolute inset-x-0 bottom-0 z-30 flex cursor-grab touch-none flex-col gap-3 rounded-t-xl bg-bg px-3 pt-2.5 pb-8 shadow-[0_200px_0_0_var(--pb-bg),var(--pb-shadow-float)] transition-[translate,opacity] duration-spring ease-spring select-none active:cursor-grabbing ${
          open ? "translate-y-0" : "translate-y-[105%] motion-reduce:translate-y-0 motion-reduce:opacity-0"
        }`}
      >
        <div aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-line" />
        <h3 className="px-1 text-headline font-bold">Reply to {firstName(post)}</h3>
        <Island className="flex flex-col gap-3 p-3">
          <div className="flex items-start gap-2.5">
            <Avatar size="sm" name={post.name} src={post.photo} />
            <div className="flex min-w-0 flex-col">
              <p className="text-footnote font-semibold">{post.name}</p>
              <p className="line-clamp-2 text-footnote text-ink-2">{post.text}</p>
            </div>
          </div>
          <div className="rounded-md bg-fill-field px-3 py-2.5 text-footnote text-pretty">That crust looks great. Which flour do you use?</div>
        </Island>
        <Button
          size="lg"
          className="bg-accent text-on-ink"
          onClick={() => {
            onOpenChange(false)
            toast({ title: "Reply posted" })
          }}
        >
          Post
        </Button>
      </div>
    </>
  )
}

function ActionButton({
  label,
  count,
  active,
  onClick,
  children,
}: {
  label: string
  count: number
  active?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`relative inline-flex h-8 cursor-pointer items-center gap-1 text-caption font-medium outline-none transition-colors duration-base ease-out after:absolute after:-inset-x-2 after:-inset-y-1.5 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-[18px] ${active ? "text-accent" : "text-ink-2"}`}
    >
      {children}
      <StatValue className="text-caption font-medium text-inherit">{count.toLocaleString("en-US")}</StatValue>
    </button>
  )
}

function LikeIcon({ liked }: { liked: boolean }) {
  return (
    <span aria-hidden="true" className="relative grid size-[18px] place-items-center">
      <Heart strokeWidth={1.75} className="col-start-1 row-start-1" />
      <Heart
        strokeWidth={1.75}
        className={`col-start-1 row-start-1 fill-accent transition-[opacity,filter,scale] duration-spring ease-spring ${
          liked ? "opacity-100" : "opacity-0 motion-safe:scale-50 motion-safe:blur-[3px]"
        }`}
      />
    </span>
  )
}

function FollowButton() {
  const [followed, setFollowed] = useState(false)
  return (
    <Button
      size="sm"
      aria-pressed={followed}
      onClick={() => setFollowed(!followed)}
      className={`ml-auto h-7 px-3 text-caption after:-inset-x-2 after:-inset-y-[18px] ${followed ? "bg-fill-secondary text-ink" : "bg-accent text-on-ink"}`}
    >
      <BlurSwap text={followed ? "Following" : "Follow"} align="center" />
    </Button>
  )
}

const itemShown = "grid-rows-[1fr] opacity-100 duration-spring ease-spring"
const itemHidden = "pointer-events-none grid-rows-[0fr] opacity-0 duration-base ease-in motion-safe:translate-y-1.5 motion-safe:scale-98 motion-safe:blur-[8px]"

function PostItem({
  post,
  shown,
  liked,
  reposted,
  onLike,
  onRepost,
  onReply,
  onHide,
}: {
  post: Post
  shown: boolean
  liked: boolean
  reposted: boolean
  onLike: () => void
  onRepost: () => void
  onReply: () => void
  onHide: () => void
}) {
  return (
    <div
      data-slot="feed-item"
      data-shown={shown ? "" : undefined}
      inert={!shown}
      className={`grid transition-[grid-template-rows,opacity,filter,translate,scale] ${shown ? itemShown : itemHidden}`}
    >
      <div className="min-h-0 overflow-hidden">
        <SwipeRow onDelete={onHide} deleteLabel="Hide" className="border-b border-line">
          <div className="flex w-full min-w-0 items-start gap-3">
            <Avatar size="md" name={post.name} src={post.photo} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex min-w-0 items-center gap-1.5 text-footnote">
                <span className="shrink-0 font-semibold">{post.name}</span>
                <span className="truncate text-ink-2">
                  @{post.handle} · {post.time}
                </span>
                {post.suggestFollow && <FollowButton />}
              </div>
              <p className="text-footnote text-pretty">{post.text}</p>
              <div className="-mb-1.5 mt-1 flex items-center gap-5">
                <ActionButton label={`Reply to ${firstName(post)}`} count={post.replies} onClick={onReply}>
                  <MessageCircle strokeWidth={1.75} aria-hidden="true" />
                </ActionButton>
                <ActionButton label="Repost" count={post.reposts + (reposted ? 1 : 0)} active={reposted} onClick={onRepost}>
                  <Repeat2 strokeWidth={1.75} aria-hidden="true" />
                </ActionButton>
                <ActionButton label="Like" count={post.likes + (liked ? 1 : 0)} active={liked} onClick={onLike}>
                  <LikeIcon liked={liked} />
                </ActionButton>
              </div>
            </div>
          </div>
        </SwipeRow>
      </div>
    </div>
  )
}

function toggled(list: string[], id: string, on: boolean) {
  const without = list.filter((item) => item !== id)
  return on ? [...without, id] : without
}

function Wordmark() {
  return (
    <div className="flex items-center gap-2">
      <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-ink text-on-ink">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
          <rect x="1.5" y="6" width="2.5" height="4" rx="1.25" />
          <rect x="5.5" y="3" width="2.5" height="10" rx="1.25" />
          <rect x="9.5" y="5" width="2.5" height="6" rx="1.25" />
          <rect x="13" y="7" width="2" height="2" rx="1" />
        </svg>
      </span>
      <span className="text-headline font-bold tracking-tight">Chorus</span>
    </div>
  )
}

function StatusBar() {
  return (
    <div aria-hidden="true" className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-ink">
      <span className="text-footnote font-semibold tabular-nums">9:41</span>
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
  const sideButton = "absolute -z-10 w-[3px] bg-ink-3"
  return (
    <>
      <span aria-hidden="true" className={`${sideButton} top-24 -left-[3px] h-7 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-40 -left-[3px] h-11 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-56 -left-[3px] h-11 rounded-l-sm`} />
      <span aria-hidden="true" className={`${sideButton} top-44 -right-[3px] h-[72px] rounded-r-sm`} />
      <div className="h-full rounded-[52px] bg-ink-3 p-[3px] shadow-float ring-1 ring-ink/10">
        <div className="h-full rounded-[49px] bg-black p-[9px]">
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[40px] bg-bg">
            <span aria-hidden="true" className="absolute top-2.5 left-1/2 z-40 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden="true" className="absolute bottom-2 left-1/2 z-40 h-1 w-28 -translate-x-1/2 rounded-full bg-ink" />
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

function useSwipeNudge(nudge: number, rowsRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const row = rowsRef.current?.querySelector<HTMLElement>("[data-shown] [data-slot=swipe-row]")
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
  }, [nudge, rowsRef])
}

export function Phone({ sheetOpen, onSheetOpenChange, nudge, topLiked, incoming, accent }: PhoneProps) {
  const rowsRef = useRef<HTMLDivElement>(null)
  const [ids, setIds] = useState(allIds)
  const [liked, setLiked] = useState<string[]>([])
  const [reposted, setReposted] = useState<string[]>([])
  const [replyId, setReplyId] = useState(firstPost.id)
  const [revealed, setRevealed] = useState(false)
  const [tab, setTab] = useState("for-you")
  useSwipeNudge(nudge, rowsRef)

  const newShown = incoming === "shown" || revealed
  const pillShown = incoming === "pill" && !revealed
  const visibleCount = feed.filter((post) => ids.includes(post.id) && (!post.fresh || newShown)).length
  const replyPost = feed.find((post) => post.id === replyId) ?? firstPost

  useEffect(() => {
    setLiked((current) => toggled(current, firstPost.id, topLiked))
  }, [topLiked])

  useEffect(() => {
    if (incoming === "none") setRevealed(false)
  }, [incoming])

  useEffect(() => {
    if (visibleCount > 0) return
    const timer = window.setTimeout(() => setIds(allIds), 1200)
    return () => window.clearTimeout(timer)
  }, [visibleCount])

  return (
    <section
      aria-label="A sample social feed called Chorus. You can touch it."
      style={accentStyle(accent)}
      className={`relative isolate h-[736px] w-[340px] shrink-0 lg:h-[min(680px,calc(100dvh-120px))] ${accent ? accentClasses : ""}`}
    >
      <Frame>
        <StatusBar />
        <div className="flex shrink-0 items-center justify-between gap-2 px-3 pb-2.5">
          <Wordmark />
          <SegmentedControl aria-label="Feed" value={tab} onValueChange={setTab} className="ml-auto p-0.5">
            <SegmentedControlItem value="for-you" className={tabClasses}>
              For you
            </SegmentedControlItem>
            <SegmentedControlItem value="following" className={tabClasses}>
              Following
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
        <div ref={rowsRef} className="relative min-h-0 flex-1 overflow-hidden px-2.5">
          <Island variant="list">
            {feed
              .filter((post) => ids.includes(post.id))
              .map((post) => (
                <PostItem
                  key={post.id}
                  post={post}
                  shown={!post.fresh || newShown}
                  liked={liked.includes(post.id)}
                  reposted={reposted.includes(post.id)}
                  onLike={() => setLiked((current) => toggled(current, post.id, !current.includes(post.id)))}
                  onRepost={() => setReposted((current) => toggled(current, post.id, !current.includes(post.id)))}
                  onReply={() => {
                    setReplyId(post.id)
                    onSheetOpenChange(true)
                  }}
                  onHide={() => setIds((current) => current.filter((id) => id !== post.id))}
                />
              ))}
          </Island>
          <div
            inert={!pillShown}
            className={`pointer-events-none absolute inset-x-0 top-2 z-10 flex justify-center transition-[opacity,filter,translate,scale] ${
              pillShown
                ? "opacity-100 duration-spring ease-spring"
                : "opacity-0 duration-base ease-in motion-safe:translate-y-1.5 motion-safe:scale-98 motion-safe:blur-[8px]"
            }`}
          >
            <Button size="sm" className="pointer-events-auto bg-accent text-on-ink shadow-float" onClick={() => setRevealed(true)}>
              <ArrowUp strokeWidth={1.75} aria-hidden="true" />2 new posts
            </Button>
          </div>
        </div>
        <SheetPanel open={sheetOpen} onOpenChange={onSheetOpenChange} post={replyPost} />
      </Frame>
    </section>
  )
}
