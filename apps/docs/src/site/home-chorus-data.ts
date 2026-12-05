export type Author = {
  handle: string
  name: string
  photo: string
  bio: string
  followers: number
  following: number
  startsFollowed: boolean
}

export type Post = {
  id: string
  author: Author
  time: string
  text: string
  replies: number
  reposts: number
  likes: number
  suggestFollow?: boolean
  fresh?: boolean
}

export const ana: Author = {
  handle: "analima",
  name: "Ana Lima",
  photo: "/people/ana-lima.webp",
  bio: "Cooks too much on Sundays. Sourdough, olive oil and long lunches.",
  followers: 12408,
  following: 318,
  startsFollowed: true,
}

export const jonas: Author = {
  handle: "jonasw",
  name: "Jonas Weber",
  photo: "/people/jonas-weber.webp",
  bio: "Product designer. Fewer buttons, better words.",
  followers: 8920,
  following: 211,
  startsFollowed: false,
}

export const marta: Author = {
  handle: "martarossi",
  name: "Marta Rossi",
  photo: "/people/marta-rossi.webp",
  bio: "Runs before breakfast. Reads after dinner. Trail shoes everywhere.",
  followers: 5310,
  following: 402,
  startsFollowed: true,
}

export const tom: Author = {
  handle: "tomokafor",
  name: "Tom Okafor",
  photo: "/people/tom-okafor.webp",
  bio: "Photographer walking the city at the wrong hours.",
  followers: 3870,
  following: 295,
  startsFollowed: true,
}

export const people = [ana, jonas, marta, tom]

export const focaccia: Post = {
  id: "ana-focaccia",
  author: ana,
  time: "2h",
  text: "Slow Sunday: no-knead focaccia with rosemary and sea salt. The crust is still crackling on the counter.",
  replies: 24,
  reposts: 18,
  likes: 1283,
}

const forYou: Post[] = [
  {
    id: "tom-run",
    author: tom,
    time: "now",
    text: "Sunrise run on Saturday? I'll bring the thermos and the good route along the river.",
    replies: 3,
    reposts: 1,
    likes: 24,
    fresh: true,
  },
  {
    id: "marta-book",
    author: marta,
    time: "1m",
    text: "Finished a book I'll be thinking about all week. No spoilers, just go read it.",
    replies: 6,
    reposts: 2,
    likes: 58,
    fresh: true,
  },
  focaccia,
  {
    id: "jonas-tip",
    author: jonas,
    time: "4h",
    text: "Design tip: if a screen needs three buttons, one of them is probably a link.",
    replies: 41,
    reposts: 96,
    likes: 842,
    suggestFollow: true,
  },
  {
    id: "marta-run",
    author: marta,
    time: "5h",
    text: "First 10k before breakfast. My legs say no, the sunrise says come back tomorrow.",
    replies: 12,
    reposts: 7,
    likes: 410,
  },
  {
    id: "tom-walk",
    author: tom,
    time: "7h",
    text: "Photo walk through the old harbour. The light on wet cobblestones is hard to beat.",
    replies: 9,
    reposts: 14,
    likes: 267,
  },
  {
    id: "ana-water",
    author: ana,
    time: "9h",
    text: "Reminder to drink some water. That's the whole post.",
    replies: 3,
    reposts: 5,
    likes: 98,
  },
]

const following: Post[] = [
  {
    id: "ana-carrots",
    author: ana,
    time: "20m",
    text: "Tomorrow's special: roasted carrots, whipped feta and way too much dill.",
    replies: 8,
    reposts: 4,
    likes: 176,
  },
  {
    id: "marta-shoes",
    author: marta,
    time: "1h",
    text: "Trail shoes or road shoes for a mixed 15k? Asking for my knees.",
    replies: 33,
    reposts: 3,
    likes: 94,
  },
  {
    id: "tom-bridge",
    author: tom,
    time: "3h",
    text: "Blue hour over the bridge, handheld at 1/15. I held my breath for this one.",
    replies: 15,
    reposts: 21,
    likes: 530,
  },
  {
    id: "ana-market",
    author: ana,
    time: "6h",
    text: "Saturday market haul: figs, two kinds of plums and a bunch of basil that smells like July.",
    replies: 5,
    reposts: 2,
    likes: 143,
  },
]

const jonasExtra: Post = {
  id: "jonas-checkout",
  author: jonas,
  time: "2d",
  text: "The new checkout is live. The trick was removing a step, not adding a feature.",
  replies: 18,
  reposts: 40,
  likes: 615,
}

export const forYouFeed = forYou
export const followingFeed = following
export const allPosts = [...forYou, ...following, jonasExtra]

export function postsBy(author: Author) {
  return allPosts.filter((post) => post.author === author).slice(0, 3)
}
