
import type { Metadata } from "next";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { propertyService } from "@/services/property-service";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Explore properties for sale and lease with Bea Apelo. Discover homes, investment opportunities, and spaces suited to your needs.",
};

export default async function PropertiesPage() {
  const properties = await propertyService.list();

  return (
    <>
      <section className="page-hero">
        <div className="page-heading">
          <span className="eyebrow">EXPLORE THE COLLECTION</span>

          <h1>Find your place.</h1>

          <p>
            From places to call home to opportunities worth exploring,
            discover properties that match your plans, preferences,
            and the possibilities you're looking for.
          </p>
        </div>
      </section>

      <section className="listing-section">
        <div className="listing-inner">
          <PropertyFilters properties={properties} />
        </div>
      </section>
    </>
  );
}
