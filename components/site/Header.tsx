"use client";

import Link from "next/link";
import { useState } from "react";

const links = [{ href: "/", label: "Home" }, { href: "/properties", label: "Properties" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <Link className="wordmark" href="/" onClick={() => setOpen(false)}><span className="wordmark-mark">B<span>.</span></span><span>BEA APELO<small>PROPERTIES</small></span></Link>
    <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Inquire now <span>↗</span></Link></nav>
  </div></header>;
}
