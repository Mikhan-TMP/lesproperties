export type ListingType = "sale" | "rent";
export type PropertyStatus = "available" | "reserved" | "sold" | "rented";

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  listingType: ListingType;
  propertyType: string;
  price: number;
  currency: "PHP";
  rentalPeriod?: "monthly" | "weekly" | "daily";
  location: { address?: string; city: string; province?: string; region?: string };
  specifications: { bedrooms?: number; bathrooms?: number; floorArea?: number; lotArea?: number; parkingSpaces?: number };
  amenities: string[];
  images: string[];
  coverImage: string;
  status: PropertyStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
