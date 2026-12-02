export const morphFromTrigger = [
  "[--morph-radius-start:40px] [--morph-radius-end:var(--pb-radius-md)] [--morph-shape-start:round] [--morph-gap:6px] [--morph-color-end:var(--pb-popup-fill)] [@media(prefers-reduced-transparency:reduce)]:[--morph-color-end:var(--pb-surface)]",
  "data-[side=bottom]:[--morph-top:calc(-1_*_(var(--anchor-height)_+_var(--morph-gap)))] data-[side=bottom]:[--morph-bottom:calc(100%_+_var(--morph-gap))]",
  "data-[side=top]:[--morph-top:calc(100%_+_var(--morph-gap))] data-[side=top]:[--morph-bottom:calc(-1_*_(var(--anchor-height)_+_var(--morph-gap)))]",
  "[--morph-align-shift:0px] data-[align=start]:[--morph-left:var(--morph-align-shift)] data-[align=start]:[--morph-right:calc(100%_-_var(--anchor-width)_-_var(--morph-align-shift))]",
  "data-[align=center]:[--morph-left:calc((100%_-_var(--anchor-width))/2)] data-[align=center]:[--morph-right:calc((100%_-_var(--anchor-width))/2)]",
  "data-[align=end]:[--morph-left:calc(100%_-_var(--anchor-width))] data-[align=end]:[--morph-right:0px]",
  "[--morph-shift:0px] data-[side=inline-end]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=inline-start]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=right]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=left]:data-[align=start]:[--morph-top:var(--morph-shift)]",
  "data-[side=inline-end]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=inline-start]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=right]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=left]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))]",
  "data-[side=inline-end]:data-[align=start]:[--morph-left:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=inline-end]:data-[align=start]:[--morph-right:calc(100%_+_var(--morph-gap))] data-[side=right]:data-[align=start]:[--morph-left:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=right]:data-[align=start]:[--morph-right:calc(100%_+_var(--morph-gap))]",
  "data-[side=inline-start]:data-[align=start]:[--morph-left:calc(100%_+_var(--morph-gap))] data-[side=inline-start]:data-[align=start]:[--morph-right:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=left]:data-[align=start]:[--morph-left:calc(100%_+_var(--morph-gap))] data-[side=left]:data-[align=start]:[--morph-right:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-(--morph-radius-end) before:[corner-shape:squircle] before:bg-(--morph-color-end) before:shadow-float before:backdrop-blur-(--pb-popup-blur) before:content-[''] [@media(prefers-reduced-transparency:reduce)]:before:backdrop-blur-none",
  "before:transition-[inset,border-radius,corner-shape,opacity,background-color] before:duration-spring before:ease-spring",
  "motion-safe:has-data-starting-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-starting-style:before:bg-[var(--morph-color-start,var(--morph-color-end))] motion-safe:has-data-starting-style:before:rounded-(--morph-radius-start) motion-safe:has-data-starting-style:before:[corner-shape:var(--morph-shape-start)] motion-reduce:has-data-starting-style:before:opacity-0",
  "motion-safe:has-data-ending-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-ending-style:before:bg-[var(--morph-color-start,var(--morph-color-end))] motion-safe:has-data-ending-style:before:rounded-(--morph-radius-start) motion-safe:has-data-ending-style:before:[corner-shape:var(--morph-shape-start)] has-data-ending-style:before:opacity-0 has-data-ending-style:before:[transition:inset_220ms_var(--pb-ease-out),border-radius_220ms_var(--pb-ease-out),corner-shape_220ms_var(--pb-ease-out),background-color_220ms_var(--pb-ease-out),opacity_70ms_linear_150ms] has-data-starting-style:before:transition-none",
].join(" ")

export const morphUnfold = [
  "[--morph-radius-start:var(--pb-radius-md)] [--morph-radius-end:var(--pb-radius-md)] [--morph-shape-start:squircle] [--morph-top:0px] [--morph-left:0px] [--morph-right:0px] [--morph-color-end:var(--pb-popup-fill)] [@media(prefers-reduced-transparency:reduce)]:[--morph-color-end:var(--pb-surface)]",
  "data-[side=bottom]:[--morph-bottom:100%] data-[side=top]:[--morph-top:100%] data-[side=top]:[--morph-bottom:0px]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-(--morph-radius-end) before:[corner-shape:squircle] before:bg-(--morph-color-end) before:shadow-float before:backdrop-blur-(--pb-popup-blur) before:content-[''] [@media(prefers-reduced-transparency:reduce)]:before:backdrop-blur-none",
  "before:transition-[inset,border-radius,corner-shape,opacity,background-color] before:duration-spring before:ease-spring",
  "motion-safe:has-data-starting-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-starting-style:before:bg-[var(--morph-color-start,var(--morph-color-end))] motion-reduce:has-data-starting-style:before:opacity-0",
  "motion-safe:has-data-ending-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-ending-style:before:bg-[var(--morph-color-start,var(--morph-color-end))] has-data-ending-style:before:opacity-0 has-data-ending-style:before:[transition:inset_220ms_var(--pb-ease-out),border-radius_220ms_var(--pb-ease-out),corner-shape_220ms_var(--pb-ease-out),background-color_220ms_var(--pb-ease-out),opacity_70ms_linear_150ms] has-data-starting-style:before:transition-none",
].join(" ")

export const morphPanel = [
  "relative [clip-path:inset(0_round_var(--morph-clip-end,calc(var(--morph-radius-end)/var(--pb-corner-scale,1))))] transition-[clip-path,opacity,filter] duration-spring ease-spring [&>*]:animate-content-in",
  "motion-safe:data-starting-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_calc(var(--morph-radius-start)/var(--pb-corner-scale,1)))] motion-reduce:data-starting-style:opacity-0",
  "motion-safe:data-ending-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_calc(var(--morph-radius-start)/var(--pb-corner-scale,1)))] data-ending-style:opacity-0 motion-safe:data-ending-style:blur-[4px] data-ending-style:[transition:clip-path_220ms_var(--pb-ease-out),opacity_220ms_var(--pb-ease-in),filter_220ms_var(--pb-ease-out)] data-starting-style:transition-none",
].join(" ")

export const isVisibleColor = (color: string) => {
  if (!color || color === "transparent") return false
  const alpha = (color.match(/[\d.]+%?/g) ?? [])[3]
  if (alpha === undefined) return true
  return alpha.endsWith("%") ? Number.parseFloat(alpha) > 50 : Number(alpha) > 0.5
}

const triggerOf = (positioner: HTMLElement) => {
  const ids = Array.from(positioner.querySelectorAll<HTMLElement>("[id]"), (element) => element.id)
  for (const id of ids) {
    const trigger = document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(id)}"]`)
    if (trigger) return trigger
  }
  return null
}

export function morphColor(positioner: HTMLElement | null) {
  if (!positioner) return
  const trigger = triggerOf(positioner)
  const color = trigger ? getComputedStyle(trigger).backgroundColor : ""
  if (isVisibleColor(color)) positioner.style.setProperty("--morph-color-start", color)
  else positioner.style.removeProperty("--morph-color-start")
}
