export const guidePaths = ["/", "/installation", "/theming", "/create", "/cli", "/ai", "/changelog", "/privacy"] as const

export type GuidePath = (typeof guidePaths)[number]
