import type { Property } from "@/types/property";

// Public assets use folders per listing, e.g. public/listing1/picture1.jpg.
const photo = (listingFolder: string, picture: string) => `/${listingFolder}/${picture}.jpg`;

export const properties: Property[] = [
  { 
    id: "picture1", 
    slug: "gateway-regency-studios", 
    title: "GATEWAY REGENCY STUDIOS", 
    description: "Experience the perfect blend of comfort and convenience in this fully furnished, beach-themed studio on the 9th floor. Enjoy an east-facing unit with a relaxing coastal vibe and a stunning view of BGC.", 
    listingType: "rent", 
    propertyType: "Condominium", 
    price: 22000, 
    currency: "PHP", 
    rentalPeriod: "monthly",
    location: 
      { address: "Gateway Regency Studios", 
        city: "Mandaluyong", 
        province: "Metro Manila", 
        region: "NCR" 
      }, 
    specifications: 
      { 
        bedrooms: "Studio / 0", 
        bathrooms: 1, 
        floorArea: 23.5, 
        parkingSpaces: 0 
      }, 
    amenities: [
      "Pool", 
      "Fitness studio", 
      "24-hour security",
      "Inclusive of Association Dues"
    ], 
    images: [
      photo("listing1", "picture1"),
      photo("listing1", "picture2"),
      photo("listing1", "picture3"),
      photo("listing1", "picture4"),
      photo("listing1", "picture5"),
    ],
    coverImage: photo("listing1", "picture1"),
    status: "available", 
    featured: true, 
    createdAt: "2026-11-21", 
    updatedAt: "2026-11-21" 
  },
  { 
    id: "picture1", 
    slug: "gateway-regency-studios", 
    title: "GATEWAY REGENCY STUDIOS", 
    description: "Experience the perfect blend of comfort and convenience in this fully furnished, beach-themed studio on the 9th floor. Enjoy an east-facing unit with a relaxing coastal vibe and a stunning view of BGC.", 
    listingType: "rent", 
    propertyType: "Condominium", 
    price: 22000, 
    currency: "PHP", 
    rentalPeriod: "monthly",
    location: 
      { address: "Gateway Regency Studios", 
        city: "Mandaluyong", 
        province: "Metro Manila", 
        region: "NCR" 
      }, 
    specifications: 
      { 
        bedrooms: "Studio / 0", 
        bathrooms: 1, 
        floorArea: 23.5, 
        parkingSpaces: 0 
      }, 
    amenities: [
      "Pool", 
      "Fitness studio", 
      "24-hour security",
      "Inclusive of Association Dues"
    ], 
    images: [
      photo("listing1", "picture1"),
      photo("listing1", "picture2"),
      photo("listing1", "picture3"),
      photo("listing1", "picture4"),
      photo("listing1", "picture5"),
    ],
    coverImage: photo("listing1", "picture1"),
    status: "available", 
    featured: true, 
    createdAt: "2026-11-21", 
    updatedAt: "2026-11-21" 
  },
];
