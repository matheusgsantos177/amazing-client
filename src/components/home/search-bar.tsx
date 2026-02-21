"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearchStore } from "@/stores/search-store";

export function SearchBar() {
  const { query, setQuery, clearSearch } = useSearchStore();

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-hungry-text-muted" />
      <Input
        type="text"
        placeholder="Search for dishes or restaurants..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10 pr-10 h-12 rounded-xl border-hungry-border bg-hungry-surface text-hungry-text-primary placeholder:text-hungry-text-muted focus-visible:ring-hungry-primary"
      />
      {query && (
        <button
          onClick={clearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-hungry-text-muted hover:text-hungry-text-secondary transition-colors"
        >
          <X className="size-5" />
        </button>
      )}
    </div>
  );
}
