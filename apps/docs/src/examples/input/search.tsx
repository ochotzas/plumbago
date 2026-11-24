import { SearchInput } from "@plumbago/ui/input"

export default function InputSearch() {
  return (
    <div className="w-full max-w-sm">
      <SearchInput placeholder="Search dishes" aria-label="Search dishes" />
    </div>
  )
}
