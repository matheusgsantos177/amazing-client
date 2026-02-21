import { NearbyRestaurantsResponse } from "@/types/restaurant";
import { mockRestaurants } from "@/lib/mock-data";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

interface FetchNearbyParams {
  latitude: number;
  longitude: number;
  query?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}

export async function fetchNearbyRestaurants(
  params: FetchNearbyParams
): Promise<NearbyRestaurantsResponse> {
  const { latitude, longitude, query, category, page = 0, pageSize = 10 } = params;

  // TODO: Replace mock with real API call when backend is ready
  // const searchParams = new URLSearchParams({
  //   latitude: latitude.toString(),
  //   longitude: longitude.toString(),
  //   page: page.toString(),
  //   pageSize: pageSize.toString(),
  // });
  // if (query) searchParams.set("query", query);
  // if (category) searchParams.set("category", category);
  //
  // const response = await fetch(
  //   `${API_BASE_URL}/b2c/restaurants/nearby?${searchParams.toString()}`
  // );
  // if (!response.ok) throw new Error("Failed to fetch restaurants");
  // return response.json();

  // Mock implementation with filtering
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filtered = [...mockRestaurants];

  if (query) {
    const lowerQuery = query.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.name.toLowerCase().includes(lowerQuery) ||
        r.categories.some((c) => c.toLowerCase().includes(lowerQuery)) ||
        r.address.toLowerCase().includes(lowerQuery)
    );
  }

  if (category) {
    const lowerCategory = category.toLowerCase();
    filtered = filtered.filter((r) =>
      r.categories.some((c) => c.toLowerCase().includes(lowerCategory))
    );
  }

  // Sort by distance (simulated based on coordinates)
  filtered.sort((a, b) => a.distanceKm - b.distanceKm);

  const start = page * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  return {
    restaurants: paged,
    total: filtered.length,
    page,
    pageSize,
  };
}

// Export the base URL for reference
export { API_BASE_URL };
