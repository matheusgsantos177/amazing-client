"use client";

import { RestaurantCard } from "@/components/home/restaurant-card";
import { useNearbyRestaurants } from "@/lib/hooks/use-nearby-restaurants";
import { Loader2 } from "lucide-react";

export function RestaurantList() {
  const { data, isLoading, isError, error } = useNearbyRestaurants();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-8 animate-spin text-hungry-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-center">
        <p className="text-sm text-destructive">
          {error instanceof Error
            ? error.message
            : "Failed to load restaurants"}
        </p>
      </div>
    );
  }

  if (!data?.restaurants.length) {
    return (
      <div className="rounded-xl border border-hungry-border bg-hungry-surface p-8 text-center">
        <p className="text-sm text-hungry-text-secondary">
          No restaurants found. Try a different search or category.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
}
