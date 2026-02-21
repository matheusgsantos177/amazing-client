import { SearchBar } from "@/components/home/search-bar";
import { CategoryGrid } from "@/components/home/category-grid";
import { RestaurantList } from "@/components/home/restaurant-list";
import { GeolocationBanner } from "@/components/home/geolocation-banner";
import { BottomNav } from "@/components/layout/bottom-nav";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-hungry-surface pb-24">
      <main className="mx-auto max-w-md px-4 pt-6">
        {/* Brand Header */}
        <h1 className="mb-4 text-3xl font-bold text-hungry-primary">Hungry</h1>

        {/* Geolocation Banner */}
        <div className="mb-4">
          <GeolocationBanner />
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Categories */}
        <section className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-hungry-text-primary">
            Popular Categories
          </h2>
          <CategoryGrid />
        </section>

        {/* Restaurant List */}
        <section>
          <h2 className="mb-3 text-lg font-semibold text-hungry-text-primary">
            Near You
          </h2>
          <RestaurantList />
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeItem="home" />
    </div>
  );
}
