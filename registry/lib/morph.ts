export const morphFromTrigger = [
  "[--morph-radius-start:40px] [--morph-radius-end:14px] [--morph-gap:6px]",
  "data-[side=bottom]:[--morph-top:calc(-1_*_(var(--anchor-height)_+_var(--morph-gap)))] data-[side=bottom]:[--morph-bottom:calc(100%_+_var(--morph-gap))]",
  "data-[side=top]:[--morph-top:calc(100%_+_var(--morph-gap))] data-[side=top]:[--morph-bottom:calc(-1_*_(var(--anchor-height)_+_var(--morph-gap)))]",
  "[--morph-align-shift:0px] data-[align=start]:[--morph-left:var(--morph-align-shift)] data-[align=start]:[--morph-right:calc(100%_-_var(--anchor-width)_-_var(--morph-align-shift))]",
  "data-[align=center]:[--morph-left:calc((100%_-_var(--anchor-width))/2)] data-[align=center]:[--morph-right:calc((100%_-_var(--anchor-width))/2)]",
  "data-[align=end]:[--morph-left:calc(100%_-_var(--anchor-width))] data-[align=end]:[--morph-right:0px]",
  "[--morph-shift:0px] data-[side=inline-end]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=inline-start]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=right]:data-[align=start]:[--morph-top:var(--morph-shift)] data-[side=left]:data-[align=start]:[--morph-top:var(--morph-shift)]",
  "data-[side=inline-end]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=inline-start]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=right]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))] data-[side=left]:data-[align=start]:[--morph-bottom:calc(100%_-_var(--morph-shift)_-_var(--anchor-height))]",
  "data-[side=inline-end]:data-[align=start]:[--morph-left:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=inline-end]:data-[align=start]:[--morph-right:calc(100%_+_var(--morph-gap))] data-[side=right]:data-[align=start]:[--morph-left:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=right]:data-[align=start]:[--morph-right:calc(100%_+_var(--morph-gap))]",
  "data-[side=inline-start]:data-[align=start]:[--morph-left:calc(100%_+_var(--morph-gap))] data-[side=inline-start]:data-[align=start]:[--morph-right:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))] data-[side=left]:data-[align=start]:[--morph-left:calc(100%_+_var(--morph-gap))] data-[side=left]:data-[align=start]:[--morph-right:calc(-1_*_(var(--anchor-width)_+_var(--morph-gap)))]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-(--morph-radius-end) before:bg-surface before:shadow-float before:content-['']",
  "before:transition-[inset,border-radius,opacity] before:duration-spring before:ease-spring",
  "motion-safe:has-data-starting-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-starting-style:before:rounded-(--morph-radius-start) motion-reduce:has-data-starting-style:before:opacity-0",
  "motion-safe:has-data-ending-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-safe:has-data-ending-style:before:rounded-(--morph-radius-start) has-data-ending-style:before:opacity-0 has-data-ending-style:before:[transition:inset_var(--pb-dur-spring)_var(--pb-ease-in),border-radius_var(--pb-dur-spring)_var(--pb-ease-in),opacity_80ms_linear_calc(var(--pb-dur-spring)_-_80ms)]",
].join(" ")

export const morphUnfold = [
  "[--morph-radius-start:14px] [--morph-radius-end:14px] [--morph-top:0px] [--morph-left:0px] [--morph-right:0px]",
  "data-[side=bottom]:[--morph-bottom:100%] data-[side=top]:[--morph-top:100%] data-[side=top]:[--morph-bottom:0px]",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-(--morph-radius-end) before:bg-surface before:shadow-float before:content-['']",
  "before:transition-[inset,border-radius,opacity] before:duration-spring before:ease-spring",
  "motion-safe:has-data-starting-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] motion-reduce:has-data-starting-style:before:opacity-0",
  "motion-safe:has-data-ending-style:before:[inset:var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)] has-data-ending-style:before:opacity-0 has-data-ending-style:before:[transition:inset_var(--pb-dur-spring)_var(--pb-ease-in),border-radius_var(--pb-dur-spring)_var(--pb-ease-in),opacity_80ms_linear_calc(var(--pb-dur-spring)_-_80ms)]",
].join(" ")

export const morphPanel = [
  "relative [clip-path:inset(0_round_var(--morph-radius-end))] transition-[clip-path,opacity,filter] duration-spring ease-spring [&>*]:animate-content-in",
  "motion-safe:data-starting-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_var(--morph-radius-start))] motion-reduce:data-starting-style:opacity-0",
  "motion-safe:data-ending-style:[clip-path:inset(var(--morph-top)_var(--morph-right)_var(--morph-bottom)_var(--morph-left)_round_var(--morph-radius-start))] data-ending-style:opacity-0 motion-safe:data-ending-style:blur-[4px] data-ending-style:[transition:clip-path_var(--pb-dur-spring)_var(--pb-ease-in),opacity_var(--pb-dur-base)_var(--pb-ease-out),filter_var(--pb-dur-base)_var(--pb-ease-out)]",
].join(" ")
