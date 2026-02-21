"use client";

import { UtensilsCrossed, Leaf, Coffee, Soup } from "lucide-react";
import { useSearchStore } from "@/stores/search-store";
import { cn } from "@/lib/utils";
import { mockCategories } from "@/lib/mock-data";
import type { ReactNode } from "react";

const categoryIcons: Record<string, ReactNode> = {
  pizza: <UtensilsCrossed className="size-5 text-hungry-primary" />,
  noodles: <Soup className="size-5 text-hungry-primary" />,
  salad: <Leaf className="size-5 text-hungry-primary" />,
  coffee: <Coffee className="size-5 text-hungry-primary" />,
};

export function CategoryGrid() {
  const { selectedCategory, setSelectedCategory } = useSearchStore();

  return (
    <div className="grid grid-cols-2 gap-3">
      {mockCategories.map((category) => (
        <button
          key={category.id}
          onClick={() => setSelectedCategory(category.name)}
          className={cn(
            "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
            "hover:border-hungry-primary/30 hover:bg-hungry-primary/5",
            selectedCategory === category.name
              ? "border-hungry-primary bg-hungry-primary/10 shadow-sm"
              : "border-hungry-border bg-hungry-surface-elevated"
          )}
        >
          {categoryIcons[category.icon]}
          <span className="text-sm font-medium text-hungry-text-primary">
            {category.name}
          </span>
        </button>
      ))}
    </div>
  );
}
