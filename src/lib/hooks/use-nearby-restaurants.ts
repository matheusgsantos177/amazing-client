"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchNearbyRestaurants } from "@/lib/api";
import { useGeolocationStore } from "@/stores/geolocation-store";
import { useSearchStore } from "@/stores/search-store";

export function useNearbyRestaurants() {
  const { latitude, longitude } = useGeolocationStore();
  const { query, selectedCategory } = useSearchStore();

  return useQuery({
    queryKey: [
      "nearby-restaurants",
      latitude,
      longitude,
      query,
      selectedCategory,
    ],
    queryFn: () =>
      fetchNearbyRestaurants({
        latitude: latitude ?? -23.5505,
        longitude: longitude ?? -46.6333,
        query: query || undefined,
        category: selectedCategory || undefined,
      }),
    // Always fetch with mock data even without geolocation
    enabled: true,
  });
}
