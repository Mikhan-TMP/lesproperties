import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { propertyService } from "@/services/property-service";

export async function generateStaticParams() { return (await propertyService.list()).map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps<"/properties/[slug]">): Promise<Metadata> { const { slug } = await params; const property = await propertyService.findBySlug(slug); return property ? { title: property.title, description: property.description } : { title: "Property not found" }; }

const peso = (value: number) => new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(value);

export default async function PropertyDetail({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params; const property = await propertyService.findBySlug(slug); if (!property) notFound();
  const location = [property.location.city, property.location.province].filter(Boolean).join(", ");
  const specs = [[property.specifications.bedrooms, "BEDROOMS"], [property.specifications.bathrooms, "BATHROOMS"], [property.specifications.floorArea && `${property.specifications.floorArea} m²`, "FLOOR AREA"], [property.specifications.lotArea && `${property.specifications.lotArea} m²`, "LOT AREA"], [property.specifications.parkingSpaces, "PARKING"]] as const;
  const inquiry = `${siteConfig.contact.messenger}?text=${encodeURIComponent(`Hello Bea, I'm interested in ${property.title}. Could you share more details?`)}`;
  return <section className="detail-section"><div className="detail-inner"><Link href="/properties" className="back-link"><span>←</span> BACK TO PROPERTIES</Link><div className="gallery">{property.images.slice(0,3).map((image,i)=><div className="gallery-item" key={`${image}-${i}`}><Image src={image} alt={`${property.title} — view ${i+1}`} fill sizes="(max-width: 680px) 100vw, 50vw" priority={i===0}/>{i===0&&<span className="gallery-label">PROPERTY PHOTOGRAPHS · SAMPLE</span>}</div>)}</div><div className="detail-grid"><div><span className="availability">{property.status}</span><h1 className="detail-title">{property.title}</h1><p className="detail-location">{property.location.address ? `${property.location.address} · ` : ""}{location}</p><p className="detail-price">{peso(property.price)}{property.rentalPeriod&&<small> / {property.rentalPeriod}</small>}</p><p className="detail-description">{property.description}</p><div className="spec-grid">{specs.filter(([value])=>value!==undefined).map(([value,label])=><div key={label}><span>{value}</span><small>{label}</small></div>)}<div><span>{property.propertyType}</span><small>PROPERTY TYPE</small></div></div><div className="amenities"><h2>Thoughtful details</h2><div className="amenity-list">{property.amenities.map((a)=><span key={a}>{a}</span>)}</div></div></div><aside className="inquiry-box"><span className="eyebrow">A PLACE THAT CAUGHT YOUR EYE?</span><h2>Let’s talk about it.</h2><p>Ask a question, request more details, or arrange a viewing. Bea would be happy to help.</p><a className="button-primary" href={inquiry} target="_blank" rel="noreferrer">Inquire about this property ↗</a><p className="sample-note">Sample listing · Please verify availability and details.</p></aside></div></div></section>;
}
