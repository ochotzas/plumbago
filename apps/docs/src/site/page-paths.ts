export const guidePaths = ["/", "/installation", "/theming", "/create", "/cli", "/changelog", "/privacy"] as const

export type GuidePath = (typeof guidePaths)[number]
