import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div><Link className="wordmark footer-wordmark" href="/"><span className="wordmark-mark">B<span>.</span></span><span>BEA APELO<small>PROPERTIES</small></span></Link><p className="footer-note">A thoughtful approach to finding your next place.</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><Link href="/properties">Properties</Link><Link href="/about">About Bea</Link><Link href="/contact">Get in touch</Link></div><div><span className="eyebrow">SAY HELLO</span><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><a href={siteConfig.contact.facebook} target="_blank" rel="noreferrer">Facebook ↗</a><a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></div></div></div><div className="footer-bottom"><span>© Bea Apelo Properties</span><span>Find a place to call yours.</span></div></footer>;
}
