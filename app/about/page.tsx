import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = { title: "About Bea", description: "Meet Bea Apelo and learn about her thoughtful approach to finding the right place." };

export default function AboutPage() {
  return <><section className="about-hero"><div className="about-layout"><div className="about-copy"><span className="eyebrow">A LITTLE ABOUT YOUR PROPERTY PARTNER</span><h1>Meet <em>Bea.</em></h1><p>Finding a place to call yours is personal. It deserves a little more listening, a little more care, and someone who understands that the right place is the one that feels right to you.</p><p>This is where Bea’s story belongs. Add her own introduction here, along with the details that matter to her clients.</p><div className="placeholder-note">PROFILE PLACEHOLDER — Replace with Bea’s own biography, verified background, credentials, and professional experience before publishing.</div><Link className="text-link" href="/contact">Get in touch with Bea <span>↗</span></Link></div><div className="about-photo"><Image src={siteConfig.profile.portrait} alt="Portrait placeholder for Bea Apelo" fill sizes="(max-width: 680px) 90vw, 50vw"/></div></div></section><section className="approach-section"><div><span className="eyebrow">THE WAY WE’LL FIND IT</span><h2>A search that starts with you.</h2><p>What are you hoping to find? What does a good day at home look like? The details that shape a home search are different for everyone. Share Bea’s real approach and service promise here, and let clients know what to expect when they reach out.</p></div></section><section className="contact-banner"><span className="eyebrow">A GOOD PLACE TO START</span><h2>Tell Bea what you’re looking for.</h2><Link className="button-light" href="/contact">Say hello <span>↗</span></Link></section></>;
}
