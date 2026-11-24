import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "footnote", "body", "headline", "title2", "title1", "display", "stat"],
      color: [
        "bg",
        "surface",
        "press",
        "track",
        "line",
        "ring",
        "ink",
        "ink-2",
        "ink-3",
        "on-ink",
        "scrim",
        "accent",
        "accent-tint",
        "success",
        "success-tint",
        "warning",
        "warning-tint",
        "danger",
        "danger-tint",
        ...["slate", "sage", "sand", "clay", "rose", "lilac"].flatMap((name) => [`cat-${name}`, `cat-${name}-tint`, `cat-${name}-text`]),
      ],
      radius: ["sm", "md", "lg", "xl", "full"],
      shadow: ["float"],
      ease: ["spring", "spring-fast", "spring-slow", "out", "in"],
    },
    classGroups: {
      duration: [{ duration: ["spring", "spring-fast", "spring-slow", "fast", "base"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs))
}
