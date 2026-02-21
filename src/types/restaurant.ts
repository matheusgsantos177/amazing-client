export interface AllergenBadge {
  id: string;
  name: string;
  type: "lactose-free" | "gluten-free" | "nut-free";
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  imageUrl: string;
  distanceKm: number;
  latitude: number;
  longitude: number;
  allergenBadges: AllergenBadge[];
  categories: string[];
  rating?: number;
}

export interface NearbyRestaurantsResponse {
  restaurants: Restaurant[];
  total: number;
  page: number;
  pageSize: number;
}

export interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
