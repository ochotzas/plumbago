import { Island, ListRow } from "@plumbago/ui/island"
import { Skeleton } from "@plumbago/ui/skeleton"

export default function SkeletonListRows() {
  return (
    <Island variant="list" className="w-full max-w-md" role="status" aria-label="Loading orders">
      {["w-2/3", "w-1/2", "w-3/5"].map((width) => (
        <ListRow key={width}>
          <Skeleton className="size-9 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </ListRow>
      ))}
    </Island>
  )
}
