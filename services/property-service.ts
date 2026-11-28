import { properties } from "@/data/properties";
import type { Property } from "@/types/property";

// Keep UI components coupled to this interface, not the current in-memory data source.
export interface PropertyService {
  list(): Promise<Property[]>;
  findBySlug(slug: string): Promise<Property | undefined>;
}

export const propertyService: PropertyService = {
  async list() { return [...properties].sort((a, b) => b.createdAt.localeCompare(a.createdAt)); },
  async findBySlug(slug) { return properties.find((property) => property.slug === slug); },
};
