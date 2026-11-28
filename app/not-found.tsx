import Link from "next/link";

export default function NotFound() { return <section className="page-hero"><div className="page-heading"><span className="eyebrow">A LITTLE DETOUR</span><h1>Place not found.</h1><p>That page may have moved, or the property is no longer in this collection.</p><Link className="text-link" href="/properties">Explore properties <span>↗</span></Link></div></section>; }
