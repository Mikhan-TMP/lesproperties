import type { Metadata } from "next";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { propertyService } from "@/services/property-service";

export const metadata: Metadata = { title: "Properties", description: "Explore the current sample collection of homes and commercial spaces." };

export default async function PropertiesPage() {
  const properties = await propertyService.list();
  return <><section className="page-hero"><div className="page-heading"><span className="eyebrow">THE PROPERTY COLLECTION · SAMPLE DATA</span><h1>Find your place.</h1><p>These demonstration listings are illustrative only and are not verified properties from Bea Apelo. Replace them with current, verified inventory before publishing.</p></div></section><section className="listing-section"><div className="listing-inner"><PropertyFilters properties={properties}/></div></section></>;
}
