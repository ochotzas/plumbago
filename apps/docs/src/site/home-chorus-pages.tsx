import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Avatar } from "@plumbago/ui/avatar"
import { BackButton } from "@plumbago/ui/back-button"
import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { StatValue } from "@plumbago/ui/stat"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Heart, MessageCircle, Repeat2, Search, UserRound } from "lucide-react"
import { createContext, type ReactNode, type RefObject, useCallback, useContext, useEffect, useRef, useState } from "react"
import { type Author, ana, followingFeed, forYouFeed, jonas, marta, type Post, postsBy } from "./home-chorus-data.ts"

export type ChorusApp = {
  feedTab: string
  setFeedTab: (tab: string) => void
  hidden: string[]
  hide: (id: string) => void
  newShown: boolean
  liked: string[]
  reposted: string[]
  followed: string[]
  toggleLike: (id: string) => void
  toggleRepost: (id: string) => void
  toggleFollow: (handle: string) => void
  openProfile: (author: Author) => void
  closeProfile: () => void
  openReply: (post: Post) => void
  openCompose: () => void
  feedScroll: RefObject<number>
}

export const ChorusContext = createContext<ChorusApp | null>(null)

function useApp() {
  const app = useContext(ChorusContext)
  if (!app) throw new Error("ChorusContext is missing.")
  return app
}

const scroller = "h-full overflow-y-auto overscroll-contain [scrollbar-width:none] max-lg:overflow-hidden [&::-webkit-scrollbar]:hidden"

const stickyHeader =
  "scroll-edge sticky top-0 z-10 pt-[54px] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-6 before:-z-10 before:bg-bg/85 before:backdrop-blur-xl before:[mask-image:linear-gradient(to_bottom,black_calc(100%-36px),transparent)]"

const firstName = (post: Post) => post.author.name.split(" ")[0]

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
      className={`relative inline-flex h-9 cursor-pointer items-center gap-1.5 text-footnote font-medium outline-none transition-colors duration-base ease-out after:absolute after:-inset-x-2 after:-inset-y-1 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5 ${active ? "text-accent" : "text-ink-2"}`}
    >
      {children}
      <StatValue className="text-footnote/5 font-medium text-inherit">{count.toLocaleString("en-US")}</StatValue>
    </button>
  )
}

function LikeIcon({ liked }: { liked: boolean }) {
  return (
    <span aria-hidden="true" className="relative grid size-5 place-items-center">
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

function FollowButton({ author, className = "" }: { author: Author; className?: string }) {
  const app = useApp()
  const followed = app.followed.includes(author.handle)
  return (
    <Button
      size="sm"
      aria-pressed={followed}
      onClick={() => app.toggleFollow(author.handle)}
      className={`h-8 px-3.5 text-[15px] after:-inset-x-1 after:-inset-y-1.5 ${followed ? "bg-fill-secondary text-ink" : "bg-accent text-on-ink"} ${className}`}
    >
      <BlurSwap text={followed ? "Following" : "Follow"} align="center" />
    </Button>
  )
}

const itemShown = "grid-rows-[1fr] opacity-100 duration-spring ease-spring"
const itemHidden = "pointer-events-none grid-rows-[0fr] opacity-0 duration-base ease-in motion-safe:translate-y-1.5 motion-safe:scale-98 motion-safe:blur-[8px]"

function PostItem({ post, shown, hideable }: { post: Post; shown: boolean; hideable: boolean }) {
  const app = useApp()
  const liked = app.liked.includes(post.id)
  const reposted = app.reposted.includes(post.id)
  const { author } = post
  return (
    <div
      data-slot="feed-item"
      data-shown={shown ? "" : undefined}
      inert={!shown}
      className={`grid transition-[grid-template-rows,opacity,filter,translate,scale] ${shown ? itemShown : itemHidden}`}
    >
      <div className="min-h-0 overflow-hidden border-b border-line">
        <SwipeRow onDelete={hideable ? () => app.hide(post.id) : undefined} deleteLabel="Hide">
          <div className="flex w-full min-w-0 items-start gap-3">
            <button
              type="button"
              aria-label={`Open ${author.name}'s profile`}
              onClick={() => app.openProfile(author)}
              className="relative shrink-0 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar size="md" name={author.name} src={author.photo} className="size-10" />
            </button>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex min-w-0 items-center gap-1.5 text-[15px]/5">
                <button
                  type="button"
                  onClick={() => app.openProfile(author)}
                  className="relative shrink-0 cursor-pointer font-semibold outline-none after:absolute after:-inset-y-3 after:inset-x-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {author.name}
                </button>
                <span className="truncate text-ink-2">
                  @{author.handle} · {post.time}
                </span>
                {post.suggestFollow && <FollowButton author={author} className="ml-auto" />}
              </div>
              <p className="text-[15px]/5 text-pretty">{post.text}</p>
              <div className="-mb-2 mt-1 flex items-center gap-7">
                <ActionButton label={`Reply to ${firstName(post)}`} count={post.replies} onClick={() => app.openReply(post)}>
                  <MessageCircle strokeWidth={1.75} aria-hidden="true" />
                </ActionButton>
                <ActionButton label="Repost" count={post.reposts + (reposted ? 1 : 0)} active={reposted} onClick={() => app.toggleRepost(post.id)}>
                  <Repeat2 strokeWidth={1.75} aria-hidden="true" />
                </ActionButton>
                <ActionButton label="Like" count={post.likes + (liked ? 1 : 0)} active={liked} onClick={() => app.toggleLike(post.id)}>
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

function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-ink text-on-ink">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[18px] fill-current">
          <rect x="1.5" y="6" width="2.5" height="4" rx="1.25" />
          <rect x="5.5" y="3" width="2.5" height="10" rx="1.25" />
          <rect x="9.5" y="5" width="2.5" height="6" rx="1.25" />
          <rect x="13" y="7" width="2" height="2" rx="1" />
        </svg>
      </span>
      <span className="text-[22px]/7 font-bold tracking-tight">Chorus</span>
    </div>
  )
}

type SwapPhase = "in" | "out" | "pre"

const swapClasses: Record<SwapPhase, string> = {
  in: "opacity-100 duration-spring ease-spring",
  out: "opacity-0 duration-[160ms] ease-in motion-safe:-translate-y-1 motion-safe:scale-98 motion-safe:blur-[8px]",
  pre: "opacity-0 transition-none motion-safe:translate-y-1.5 motion-safe:scale-98 motion-safe:blur-[8px]",
}

function FeedList({ tab }: { tab: string }) {
  const app = useApp()
  const [shownTab, setShownTab] = useState(tab)
  const [phase, setPhase] = useState<SwapPhase>("in")
  const rootRef = useRef<HTMLDivElement>(null)

  const shownRef = useRef(tab)
  const frames = useRef({ timer: 0, frame: 0 })

  useEffect(() => {
    if (tab === shownRef.current) return
    const pending = frames.current
    window.clearTimeout(pending.timer)
    cancelAnimationFrame(pending.frame)
    setPhase("out")
    pending.timer = window.setTimeout(() => {
      const scrolling = rootRef.current?.closest<HTMLElement>("[data-scroller]")
      if (scrolling) scrolling.scrollTop = 0
      shownRef.current = tab
      setShownTab(tab)
      setPhase("pre")
      pending.frame = requestAnimationFrame(() => {
        pending.frame = requestAnimationFrame(() => setPhase("in"))
      })
    }, 160)
  }, [tab])

  useEffect(() => {
    const pending = frames.current
    return () => {
      window.clearTimeout(pending.timer)
      cancelAnimationFrame(pending.frame)
    }
  }, [])

  const posts = (shownTab === "following" ? followingFeed : forYouFeed).filter((post) => !app.hidden.includes(post.id))

  return (
    <div ref={rootRef} className={`px-3 pb-8 transition-[opacity,filter,translate,scale] ${swapClasses[phase]}`}>
      <Island variant="list">
        {posts.map((post) => (
          <PostItem key={post.id} post={post} shown={!post.fresh || app.newShown} hideable />
        ))}
      </Island>
    </div>
  )
}

const tabClasses = "data-active:text-accent"

export function FeedPage() {
  const app = useApp()
  const attach = useCallback(
    (element: HTMLDivElement | null) => {
      if (element) element.scrollTop = app.feedScroll.current
    },
    [app.feedScroll],
  )
  return (
    <div
      ref={attach}
      data-scroller="feed"
      onScroll={(event) => {
        app.feedScroll.current = event.currentTarget.scrollTop
      }}
      className={scroller}
    >
      <header className={stickyHeader}>
        <div className="flex h-11 items-center px-4">
          <Wordmark />
        </div>
        <div className="px-4 pt-1 pb-2">
          <SegmentedControl aria-label="Feed" value={app.feedTab} onValueChange={(value) => app.setFeedTab(String(value))} className="w-full">
            <SegmentedControlItem value="for-you" className={tabClasses}>
              For you
            </SegmentedControlItem>
            <SegmentedControlItem value="following" className={tabClasses}>
              Following
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      </header>
      <FeedList tab={app.feedTab} />
    </div>
  )
}

export function ProfilePage({ author }: { author: Author }) {
  const app = useApp()
  const followed = app.followed.includes(author.handle)
  const followers = author.followers + (followed ? 1 : 0) - (author.startsFollowed ? 1 : 0)
  return (
    <div data-scroller="profile" className={scroller}>
      <header className={`${stickyHeader} px-4`}>
        <div className="flex h-11 items-center">
          <BackButton aria-label="Back to the feed" onClick={app.closeProfile}>
            Chorus
          </BackButton>
        </div>
      </header>
      <div className="flex flex-col gap-3 px-4 pt-2 pb-5">
        <div className="flex items-end justify-between">
          <Avatar size="xl" name={author.name} src={author.photo} className="size-20" />
          <FollowButton author={author} />
        </div>
        <div className="flex flex-col">
          <h2 className="text-title2 font-bold">{author.name}</h2>
          <p className="text-[15px]/5 text-ink-2">@{author.handle}</p>
        </div>
        <p className="text-[15px]/5 text-pretty">{author.bio}</p>
        <div className="flex gap-5 text-[15px]/5 text-ink-2">
          <span className="flex gap-1.5">
            <StatValue className="text-[15px]/5 font-semibold text-ink">{followers.toLocaleString("en-US")}</StatValue>
            followers
          </span>
          <span className="flex gap-1.5">
            <span className="font-semibold text-ink">{author.following}</span>
            following
          </span>
        </div>
      </div>
      <div className="px-3 pb-8">
        <Island variant="list">
          {postsBy(author).map((post) => (
            <PostItem key={post.id} post={post} shown hideable={false} />
          ))}
        </Island>
      </div>
    </div>
  )
}

function LargeTitlePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={scroller}>
      <header className={`${stickyHeader} px-4`}>
        <h1 className="pt-1 pb-2 text-[34px]/[41px] font-bold tracking-tight">{title}</h1>
      </header>
      {children}
    </div>
  )
}

export function SearchPage() {
  return (
    <LargeTitlePage title="Search">
      <div className="flex flex-col gap-4 px-4 pb-8">
        <div className="flex h-11 items-center gap-2 rounded-md bg-fill-field px-3 text-[17px] text-ink-3">
          <Search className="size-5" strokeWidth={1.75} aria-hidden="true" />
          People and posts
        </div>
        <Empty>
          <EmptyIcon>
            <Search strokeWidth={1.5} />
          </EmptyIcon>
          <EmptyTitle>Find something to read</EmptyTitle>
          <EmptyDescription>Search for people you know or words you saw in a post.</EmptyDescription>
        </Empty>
      </div>
    </LargeTitlePage>
  )
}

const activity = [
  { who: ana, line: "liked your post", detail: "Walking the dog before the rain.", time: "2m" },
  { who: marta, line: "replied to you", detail: "Which trail was this?", time: "14m" },
  { who: jonas, line: "started following you", detail: "", time: "1h" },
]

export function ActivityPage() {
  return (
    <LargeTitlePage title="Activity">
      <div className="px-3 pb-8">
        <Island variant="list">
          {activity.map((item) => (
            <ListRow key={item.who.handle}>
              <Avatar size="lg" name={item.who.name} src={item.who.photo} />
              <ListRowText>
                <ListRowTitle>
                  {item.who.name.split(" ")[0]} {item.line}
                </ListRowTitle>
                {item.detail && <ListRowSubtitle>{item.detail}</ListRowSubtitle>}
              </ListRowText>
              <ListRowValue>{item.time}</ListRowValue>
            </ListRow>
          ))}
        </Island>
      </div>
    </LargeTitlePage>
  )
}

export function MePage() {
  const app = useApp()
  return (
    <LargeTitlePage title="Profile">
      <Empty className="pt-12">
        <EmptyIcon>
          <UserRound strokeWidth={1.5} />
        </EmptyIcon>
        <EmptyTitle>No posts yet</EmptyTitle>
        <EmptyDescription>What you write shows up here.</EmptyDescription>
        <EmptyActions>
          <Button onClick={app.openCompose}>Write a post</Button>
        </EmptyActions>
      </Empty>
    </LargeTitlePage>
  )
}
