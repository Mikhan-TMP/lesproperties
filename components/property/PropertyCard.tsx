import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";

const peso = (value: number) => new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(value);

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const { bedrooms, bathrooms, floorArea } = property.specifications;
  return <article className="property-card" style={{ "--card-index": index } as React.CSSProperties}>
    <Link href={`/properties/${property.slug}`} className="card-image-wrap" aria-label={`View ${property.title}`}><Image src={property.coverImage} alt={`${property.title}, ${property.location.city}`} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" className="card-image" /><span className="sample-badge">SAMPLE</span>{property.createdAt >= "2026-11-21" && <span className="new-badge">JUST ADDED</span>}<span className="listing-badge">{property.listingType === "sale" ? "FOR SALE" : "FOR RENT"}</span><span className="image-arrow">↗</span></Link>
    <div className="card-copy"><div className="card-location">{property.location.city}{property.location.province ? `, ${property.location.province}` : ""}</div><div className="card-title-line"><h3><Link href={`/properties/${property.slug}`}>{property.title}</Link></h3><span className="card-type">{property.propertyType}</span></div><p className="card-price">{peso(property.price)}{property.rentalPeriod && <span> / {property.rentalPeriod === "monthly" ? "mo" : property.rentalPeriod}</span>}</p><div className="card-specs">{bedrooms !== undefined && <span>{bedrooms} beds</span>}{bathrooms !== undefined && <span>{bathrooms} baths</span>}{(floorArea ?? property.specifications.lotArea) !== undefined && <span>{floorArea ?? property.specifications.lotArea} m²</span>}</div></div>
  </article>;
}
