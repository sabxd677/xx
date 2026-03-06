import { Accommodation } from "@/types/accommodation";

export const WHATSAPP_NUMBER = "27612345678";

export const accommodations: Accommodation[] = [
  {
    id: "sandton-flat-1",
    title: "Modern 2-Bed Flat in Sandton",
    description:
      "Spacious 2-bedroom flat in the heart of Sandton, close to Gautrain and Sandton City. Secure complex with 24hr security.",
    longDescription:
      "This modern 2-bedroom flat is located in a secure complex in Sandton, Johannesburg. Walking distance to the Gautrain station and Sandton City Mall. The flat features an open-plan lounge and kitchen, built-in cupboards in both bedrooms, and a neat bathroom. The complex has 24-hour security, covered parking, a communal pool, and a braai area. Perfect for young professionals or a small family looking for convenience and safety.",
    location: "Sandton, Johannesburg",
    province: "Gauteng",
    monthlyRent: 6000,
    deposit: 1000,
    adminFee: 350,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
    ],
    amenities: [
      "24hr Security",
      "Covered Parking",
      "Built-in Cupboards",
      "Prepaid Electricity",
      "Water Included",
      "Pool",
      "Braai Area",
      "Close to Gautrain",
    ],
    maxOccupants: 4,
    bedrooms: 2,
    bathrooms: 1,
    type: "flat",
    available: true,
    featured: true,
  },
  {
    id: "soweto-room-2",
    title: "Neat Room in Soweto (Protea Glen)",
    description:
      "Affordable furnished room in a safe yard in Protea Glen. Includes water & electricity. Close to Maponya Mall.",
    longDescription:
      "A clean and well-maintained room available for rent in a safe, family-friendly yard in Protea Glen, Soweto. The room is fully furnished with a bed, wardrobe, and small table. Water and electricity are included in the rent. There is a shared bathroom and kitchen area. The property is close to Maponya Mall, local schools, and public transport routes. Ideal for a single working person or student looking for affordable accommodation in a vibrant community.",
    location: "Protea Glen, Soweto",
    province: "Gauteng",
    monthlyRent: 1800,
    deposit: 200,
    adminFee: 100,
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Furnished",
      "Water Included",
      "Electricity Included",
      "Secure Yard",
      "Near Public Transport",
      "Near Shops",
      "Shared Kitchen",
      "Shared Bathroom",
    ],
    maxOccupants: 1,
    bedrooms: 1,
    bathrooms: 0,
    type: "room",
    available: true,
    featured: true,
  },
  {
    id: "cape-town-bachelor-3",
    title: "Bachelor Flat in Woodstock, Cape Town",
    description:
      "Trendy bachelor flat in Woodstock with kitchenette and bathroom. Walking distance to the CBD and public transport.",
    longDescription:
      "This compact bachelor flat in Woodstock, Cape Town is perfect for a single professional. Located in a vibrant, up-and-coming area close to the CBD, restaurants, and the Old Biscuit Mill. The unit includes a kitchenette with a stove and mini-fridge, a separate bathroom with shower, and enough space for a double bed and small lounge area. The building has security gates and intercom access. Prepaid electricity meter installed.",
    location: "Woodstock, Cape Town",
    province: "Western Cape",
    monthlyRent: 3500,
    deposit: 500,
    adminFee: 200,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Kitchenette",
      "Own Bathroom",
      "Prepaid Electricity",
      "Security Gates",
      "Near CBD",
      "Near Public Transport",
      "Water Included",
      "Pet Friendly",
    ],
    maxOccupants: 2,
    bedrooms: 1,
    bathrooms: 1,
    type: "bachelor",
    available: true,
    featured: true,
  },
  {
    id: "durban-cottage-4",
    title: "Garden Cottage in Durban North",
    description:
      "Private garden cottage with own entrance, close to Umhlanga and the beach. Quiet neighbourhood with secure parking.",
    longDescription:
      "A beautiful, private garden cottage in Durban North, KwaZulu-Natal. The cottage has its own entrance, a lounge/bedroom area, a fitted kitchen, and a modern bathroom. Set in a lush, tropical garden with off-street parking behind a secure gate. The property is a short drive from Umhlanga Promenade, Gateway Theatre of Shopping, and the beach. The area is quiet and residential, perfect for someone who values peace and privacy while being close to all amenities.",
    location: "Durban North, Durban",
    province: "KwaZulu-Natal",
    monthlyRent: 4500,
    deposit: 700,
    adminFee: 250,
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Own Entrance",
      "Fitted Kitchen",
      "Secure Parking",
      "Garden",
      "Near Beach",
      "Near Shops",
      "Water Included",
      "Prepaid Electricity",
    ],
    maxOccupants: 2,
    bedrooms: 1,
    bathrooms: 1,
    type: "cottage",
    available: true,
    featured: true,
  },
  {
    id: "pretoria-sharing-5",
    title: "Sharing Room in Hatfield, Pretoria",
    description:
      "Affordable sharing room near University of Pretoria. All utilities included. Perfect for students.",
    longDescription:
      "Budget-friendly sharing accommodation in Hatfield, Pretoria, ideal for students at the University of Pretoria or Tshwane University of Technology. You will share the room with one other person. The house has a communal kitchen, lounge with DStv, and shared bathrooms. All utilities (water, electricity, Wi-Fi) are included in the rent. The property is within walking distance of Hatfield Square, campus, and public transport. A safe, social environment for students.",
    location: "Hatfield, Pretoria",
    province: "Gauteng",
    monthlyRent: 1200,
    deposit: 200,
    adminFee: 100,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Wi-Fi",
      "DStv",
      "All Utilities Included",
      "Communal Kitchen",
      "Near Campus",
      "Near Public Transport",
      "Study Area",
      "Laundry Facilities",
    ],
    maxOccupants: 2,
    bedrooms: 1,
    bathrooms: 0,
    type: "sharing",
    available: true,
    featured: false,
  },
  {
    id: "bloemfontein-house-6",
    title: "3-Bed House in Bloemfontein",
    description:
      "Spacious family home in Universitas with a large yard, double garage, and close to schools and Mimosa Mall.",
    longDescription:
      "A spacious 3-bedroom house in the well-established suburb of Universitas, Bloemfontein. The house features a large lounge, separate dining room, fitted kitchen, main bedroom with ensuite, and a family bathroom. The property has a big, enclosed yard perfect for kids and pets, a double garage, and a separate domestic worker's quarters. Close to schools, Mimosa Mall, and major routes. Perfect for a family looking for space and value in the Free State.",
    location: "Universitas, Bloemfontein",
    province: "Free State",
    monthlyRent: 5500,
    deposit: 900,
    adminFee: 300,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    ],
    amenities: [
      "Double Garage",
      "Large Yard",
      "Pet Friendly",
      "Fitted Kitchen",
      "Near Schools",
      "Near Mall",
      "Domestic Quarters",
      "Prepaid Electricity",
    ],
    maxOccupants: 6,
    bedrooms: 3,
    bathrooms: 2,
    type: "house",
    available: true,
    featured: false,
  },
];

export function getAccommodation(id: string): Accommodation | undefined {
  return accommodations.find((a) => a.id === id);
}

export function getFeaturedAccommodations(): Accommodation[] {
  return accommodations.filter((a) => a.featured);
}

export function formatZAR(amount: number): string {
  return `R${amount.toLocaleString("en-ZA")}`;
}
