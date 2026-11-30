import { Island, ListRow, ListRowText } from "@plumbago/ui/island"
import { Skeleton, SkeletonText } from "@plumbago/ui/skeleton"

export default function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3" role="status" aria-label="Loading tonight's orders">
      <h3 className="px-1 text-title2 font-bold text-ink">Tonight's orders</h3>
      <Island variant="list">
        {["w-2/3", "w-1/2", "w-3/5"].map((width) => (
          <ListRow key={width}>
            <Skeleton className="size-[34px] shrink-0 rounded-full" />
            <ListRowText>
              <SkeletonText className={`text-body/[22px] ${width}`} />
              <SkeletonText className="w-1/3 text-footnote" />
            </ListRowText>
            <SkeletonText className="w-12 text-body" />
          </ListRow>
        ))}
      </Island>
    </div>
  )
}
