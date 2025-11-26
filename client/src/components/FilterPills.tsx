import { Button } from "@/components/ui/button";
import { type Platform } from "@shared/schema";

type FilterOption = Platform | "all";

interface FilterPillsProps {
  selected: FilterOption;
  onSelect: (filter: FilterOption) => void;
}

const filters: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All" },
  { value: "reddit", label: "Reddit" },
  { value: "hackernews", label: "Hacker News" },
  { value: "twitter", label: "Twitter" },
];

export function FilterPills({ selected, onSelect }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={selected === filter.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(filter.value)}
          className="rounded-full"
          data-testid={`button-filter-${filter.value}`}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
}
