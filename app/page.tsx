import Image from "next/image";
import Link from "next/link";
import { PropertyCard } from "@/components/property/PropertyCard";
import { siteConfig } from "@/data/site-config";
import { propertyService } from "@/services/property-service";

export default async function Home() {
  const listings = await propertyService.list();
  const featured = listings.filter((p) => p.featured).slice(0, 3);
  const recent = listings.slice(0, 3);
  return <>
    <section className="hero"><Image className="hero-image" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90" alt="Sunlit, thoughtfully designed home interior" fill priority sizes="100vw"/><div className="hero-content"><span className="eyebrow">A MORE PERSONAL PROPERTY SEARCH</span><h1>Find a place<br/>to call yours.</h1><p className="hero-copy">A considered collection of homes, spaces, and places to begin something new.</p><div className="hero-actions"><Link className="button-primary" href="/properties">Explore properties <span>↗</span></Link><Link className="button-light" href="/contact">Get in touch <span>↗</span></Link></div></div><span className="scroll-note">SCROLL TO EXPLORE</span></section>
    <div className="intro-band"><span>Sample collection for demonstration</span><i>✳</i><span>Replace with verified listings</span></div>
    <section className="section"><div className="section-inner"><div className="section-head"><div><span className="eyebrow">A FEW PLACES TO BEGIN</span><h2>Featured properties</h2></div><Link className="text-link" href="/properties">View all properties <span>↗</span></Link></div><div className="property-grid">{featured.map((property, i) => <PropertyCard key={property.id} property={property} index={i}/>)}</div></div></section>
    <section className="section section-tint"><div className="section-inner"><div className="section-head"><div><span className="eyebrow">FRESH ON THE MARKET</span><h2>Recently added</h2></div><p>New possibilities, just added to the collection. Your next chapter might be here.</p></div><div className="property-grid">{recent.map((property, i) => <PropertyCard key={property.id} property={property} index={i}/>)}</div></div></section>
    <section className="section"><div className="editorial-split"><div className="editorial-image"><Image src={siteConfig.profile.portrait} alt="Portrait placeholder for Bea Apelo" fill sizes="(max-width: 680px) 90vw, 50vw"/></div><div className="editorial-copy"><span className="eyebrow">A PERSONAL APPROACH</span><h2>Good places.<br/>Good people.<br/><em>Good beginnings.</em></h2><p>Finding a home is about more than square footage. It’s about the feeling of a place, the life you’ll make there, and having someone thoughtful beside you along the way.</p><Link className="text-link" href="/about">A little about Bea <span>↗</span></Link></div></div></section>
    <section className="contact-banner"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Let’s find a place<br/>that feels like yours.</h2><p>Tell me what you’re looking for. We’ll take it from there.</p><Link className="button-light" href="/contact">Start a conversation <span>↗</span></Link></section>
  </>;
}
