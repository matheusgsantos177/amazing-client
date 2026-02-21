import { ShieldCheck, Wheat, Nut } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AllergenBadge as AllergenBadgeType } from "@/types/restaurant";

const badgeConfig: Record<
  AllergenBadgeType["type"],
  { icon: typeof ShieldCheck; textClass: string; bgClass: string }
> = {
  "lactose-free": {
    icon: ShieldCheck,
    textClass: "text-hungry-badge-lactose",
    bgClass: "bg-hungry-badge-lactose-bg",
  },
  "gluten-free": {
    icon: Wheat,
    textClass: "text-hungry-badge-gluten",
    bgClass: "bg-hungry-badge-gluten-bg",
  },
  "nut-free": {
    icon: Nut,
    textClass: "text-hungry-badge-nut",
    bgClass: "bg-hungry-badge-nut-bg",
  },
};

interface AllergenBadgeProps {
  badge: AllergenBadgeType;
}

export function AllergenBadge({ badge }: AllergenBadgeProps) {
  const config = badgeConfig[badge.type];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        config.textClass,
        config.bgClass
      )}
    >
      <Icon className="size-3" />
      {badge.name}
    </span>
  );
}
