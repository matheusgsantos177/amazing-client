import Image from "next/image";
import { MapPin } from "lucide-react";
import { AllergenBadge } from "@/components/home/allergen-badge";
import type { Restaurant } from "@/types/restaurant";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-hungry-border bg-hungry-surface-elevated shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-hungry-text-primary">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 text-sm text-hungry-text-secondary">
            <MapPin className="size-4" />
            {restaurant.distanceKm} km
          </div>
        </div>
        <p className="text-sm text-hungry-text-secondary">
          {restaurant.address}
        </p>
        {restaurant.allergenBadges.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {restaurant.allergenBadges.map((badge) => (
              <AllergenBadge key={badge.id} badge={badge} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
