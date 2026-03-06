import { Accommodation } from "@/types/accommodation";

export const accommodations: Accommodation[] = [
  {
    id: "coastal-retreat-1",
    title: "Oceanview Coastal Retreat",
    description:
      "Wake up to panoramic ocean views in this stunning beachfront apartment with modern furnishings and a private balcony.",
    longDescription:
      "Experience the ultimate coastal living in this beautifully appointed beachfront retreat. Floor-to-ceiling windows frame breathtaking ocean views, while the open-plan living area flows seamlessly onto a spacious private balcony. The fully equipped gourmet kitchen features premium appliances, and the master suite includes an ensuite bathroom with a rainfall shower. Just steps from the sand, this is the perfect base for a relaxing getaway.",
    location: "Malibu, California",
    price: 320,
    depositPercent: 25,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Ocean View",
      "Wi-Fi",
      "Air Conditioning",
      "Kitchen",
      "Parking",
      "Pool",
      "Balcony",
      "Washer/Dryer",
    ],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.9,
    reviewCount: 127,
    type: "apartment",
    featured: true,
  },
  {
    id: "mountain-cabin-2",
    title: "Rustic Mountain Cabin",
    description:
      "Escape to the mountains in this charming log cabin surrounded by towering pines with a cozy fireplace and hot tub.",
    longDescription:
      "Nestled among ancient pines at 6,000 feet elevation, this authentic log cabin offers a perfect mountain escape. The great room features vaulted ceilings with exposed beams, a stone fireplace, and large windows overlooking the forest. Step outside to find a private hot tub on the deck, with nothing but stars above. The cabin sleeps six comfortably and includes a fully stocked kitchen, board games, and hiking trails right from the doorstep.",
    location: "Aspen, Colorado",
    price: 275,
    depositPercent: 30,
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Fireplace",
      "Hot Tub",
      "Wi-Fi",
      "Kitchen",
      "Parking",
      "Pet Friendly",
      "Mountain View",
      "Hiking Trails",
    ],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    rating: 4.8,
    reviewCount: 89,
    type: "cabin",
    featured: true,
  },
  {
    id: "city-loft-3",
    title: "Modern Downtown Loft",
    description:
      "Stylish industrial loft in the heart of downtown with exposed brick, high ceilings, and walkable access to restaurants and nightlife.",
    longDescription:
      "This converted warehouse loft blends industrial character with contemporary luxury. Soaring 14-foot ceilings, original exposed brick walls, and polished concrete floors create a dramatic living space. The open-concept kitchen features a waterfall marble island, and the bedroom sits on a mezzanine level overlooking the living area. Located on a vibrant downtown block, you're within walking distance of acclaimed restaurants, galleries, and entertainment venues.",
    location: "Brooklyn, New York",
    price: 210,
    depositPercent: 20,
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Wi-Fi",
      "Air Conditioning",
      "Kitchen",
      "Gym Access",
      "Rooftop Terrace",
      "Smart TV",
      "Washer/Dryer",
      "Doorman",
    ],
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.7,
    reviewCount: 203,
    type: "studio",
    featured: true,
  },
  {
    id: "lakeside-villa-4",
    title: "Luxury Lakeside Villa",
    description:
      "Sprawling lakefront villa with private dock, infinity pool, and stunning sunset views over the water.",
    longDescription:
      "This magnificent lakefront villa offers unparalleled luxury and privacy. The 4,000 sq ft home features an open floor plan with walls of glass overlooking the lake. The chef's kitchen opens to a great room with a double-sided fireplace. Outside, an infinity-edge pool appears to merge with the lake beyond, while the private dock awaits your boat or kayak. Five bedrooms, each with ensuite baths, make this ideal for families or groups seeking an unforgettable retreat.",
    location: "Lake Tahoe, Nevada",
    price: 550,
    depositPercent: 25,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Lake View",
      "Private Dock",
      "Infinity Pool",
      "Wi-Fi",
      "Kitchen",
      "Fireplace",
      "Parking",
      "Kayaks",
      "BBQ Grill",
    ],
    maxGuests: 10,
    bedrooms: 5,
    bathrooms: 5,
    rating: 4.95,
    reviewCount: 64,
    type: "villa",
    featured: true,
  },
  {
    id: "desert-house-5",
    title: "Minimalist Desert Oasis",
    description:
      "Architectural gem in the desert with floor-to-ceiling windows, a private pool, and uninterrupted views of the desert landscape.",
    longDescription:
      "This striking contemporary home is a masterclass in desert architecture. Clean lines and natural materials create a seamless connection between indoor and outdoor spaces. The open living area features floor-to-ceiling glass doors that slide away to reveal a private courtyard with a heated pool and fire pit. Watch spectacular sunsets paint the desert sky from the rooftop observation deck. The home includes a meditation room, an outdoor shower, and is minutes from Joshua Tree National Park.",
    location: "Joshua Tree, California",
    price: 195,
    depositPercent: 20,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Pool",
      "Fire Pit",
      "Wi-Fi",
      "Kitchen",
      "Parking",
      "Air Conditioning",
      "Outdoor Shower",
      "Star Gazing Deck",
    ],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.85,
    reviewCount: 156,
    type: "house",
    featured: false,
  },
  {
    id: "vineyard-cottage-6",
    title: "Charming Vineyard Cottage",
    description:
      "Romantic cottage nestled among rolling vineyards with a wraparound porch, gourmet kitchen, and complimentary wine tasting.",
    longDescription:
      "Set among acres of sun-drenched vineyards, this enchanting cottage is a wine lover's dream. The French country-inspired interior features reclaimed wood floors, a farmhouse kitchen with a copper sink, and a cozy living room with a wood-burning stove. The wraparound porch offers 360-degree views of the vine rows and distant mountains. Your stay includes a private wine tasting at the estate winery and a basket of locally sourced artisan goodies upon arrival.",
    location: "Napa Valley, California",
    price: 245,
    depositPercent: 25,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Vineyard View",
      "Wine Tasting",
      "Wi-Fi",
      "Kitchen",
      "Parking",
      "Fireplace",
      "Porch",
      "BBQ Grill",
      "Bikes",
    ],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1,
    rating: 4.9,
    reviewCount: 98,
    type: "house",
    featured: false,
  },
];

export function getAccommodation(id: string): Accommodation | undefined {
  return accommodations.find((a) => a.id === id);
}

export function getFeaturedAccommodations(): Accommodation[] {
  return accommodations.filter((a) => a.featured);
}

export function filterAccommodations(filters: {
  type?: string;
  maxPrice?: number;
  minPrice?: number;
  guests?: number;
  location?: string;
}): Accommodation[] {
  return accommodations.filter((a) => {
    if (filters.type && filters.type !== "all" && a.type !== filters.type)
      return false;
    if (filters.maxPrice && a.price > filters.maxPrice) return false;
    if (filters.minPrice && a.price < filters.minPrice) return false;
    if (filters.guests && a.maxGuests < filters.guests) return false;
    if (
      filters.location &&
      !a.location.toLowerCase().includes(filters.location.toLowerCase())
    )
      return false;
    return true;
  });
}
