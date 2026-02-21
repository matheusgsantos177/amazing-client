import { Category, Restaurant } from "@/types/restaurant";

export const mockCategories: Category[] = [
  { id: "1", name: "Italian", icon: "pizza" },
  { id: "2", name: "Asian", icon: "noodles" },
  { id: "3", name: "Healthy", icon: "salad" },
  { id: "4", name: "Cafe", icon: "coffee" },
];

export const mockRestaurants: Restaurant[] = [
  {
    id: "1",
    name: "Bella Italia",
    address: "Rua Padre Caldas Barbosa, 199",
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    distanceKm: 0.3,
    latitude: -23.5505,
    longitude: -46.6333,
    allergenBadges: [
      { id: "a1", name: "Lactose-Free", type: "lactose-free" },
      { id: "a2", name: "Gluten-Free", type: "gluten-free" },
    ],
    categories: ["Italian"],
    rating: 4.5,
  },
  {
    id: "2",
    name: "Tokyo Sushi Bar",
    address: "Av. Paulista, 1578 - Bela Vista",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop",
    distanceKm: 0.5,
    latitude: -23.5614,
    longitude: -46.6558,
    allergenBadges: [
      { id: "a3", name: "Gluten-Free", type: "gluten-free" },
      { id: "a4", name: "Lactose-Free", type: "lactose-free" },
    ],
    categories: ["Asian"],
    rating: 4.7,
  },
  {
    id: "3",
    name: "The Burger Joint",
    address: "Rua Oscar Freire, 2500 - Jardins",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    distanceKm: 0.7,
    latitude: -23.5639,
    longitude: -46.6725,
    allergenBadges: [
      { id: "a5", name: "Lactose-Free", type: "lactose-free" },
    ],
    categories: ["American"],
    rating: 4.2,
  },
  {
    id: "4",
    name: "Casa Mexicana",
    address: "Rua da Consolacao, 3555 - Cerqueira Cesar",
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
    distanceKm: 1.2,
    latitude: -23.5568,
    longitude: -46.6627,
    allergenBadges: [
      { id: "a6", name: "Gluten-Free", type: "gluten-free" },
      { id: "a7", name: "Lactose-Free", type: "lactose-free" },
    ],
    categories: ["Mexican"],
    rating: 4.4,
  },
  {
    id: "5",
    name: "The Daily Grind Cafe",
    address: "Rua Augusta, 2690 - Jardim Paulista",
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop",
    distanceKm: 1.5,
    latitude: -23.5601,
    longitude: -46.6619,
    allergenBadges: [
      { id: "a8", name: "Gluten-Free", type: "gluten-free" },
      { id: "a9", name: "Lactose-Free", type: "lactose-free" },
    ],
    categories: ["Cafe"],
    rating: 4.6,
  },
];
