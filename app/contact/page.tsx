import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Bea Apelo about your property search." };

export default function ContactPage() {
  const { contact } = siteConfig;
  const ways = [{ label: "PHONE", value: contact.phone, href: `tel:${contact.phone}` }, { label: "EMAIL", value: contact.email, href: `mailto:${contact.email}` }, { label: "MESSENGER", value: "Send a message", href: contact.messenger }, { label: "FACEBOOK", value: "Visit the page", href: contact.facebook }, { label: "INSTAGRAM", value: "Follow along", href: contact.instagram }];
  return <section className="contact-page"><div className="contact-layout"><div className="contact-intro"><span className="eyebrow">THE FIRST STEP IS A HELLO</span><h1>Let’s talk<br/>about home.</h1><p>Have a question about a property, or still figuring out what you need? Drop a note. We’ll take it one step at a time.</p><div className="contact-list">{ways.map((way)=><div className="contact-row" key={way.label}><span>{way.label}</span><a href={way.href} target={way.href.startsWith("http")?"_blank":undefined} rel={way.href.startsWith("http")?"noreferrer":undefined}>{way.value} ↗</a></div>)}</div><div className="placeholder-note">CONTACT PLACEHOLDERS — Replace the sample phone, email, and social links in data/site-config.ts with Bea’s verified details before publishing.</div></div><div className="contact-card"><Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85" alt="Warm, welcoming home interior" fill sizes="(max-width: 680px) 90vw, 40vw"/><div className="contact-card-caption"><span>BEA APELO PROPERTIES</span><p>Find a place to call yours.</p></div></div></div></section>;
}
