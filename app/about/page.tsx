
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Bea",
  description:
    "Meet Bea Apelo, a real estate professional combining years of property experience with a background in banking and finance to help clients make confident property decisions.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-layout">
          <div className="about-copy">
            <span className="eyebrow">A LITTLE ABOUT YOUR PROPERTY PARTNER</span>

            <h1>
              Meet <em>Bea.</em>
            </h1>

            <p>
              A property decision is rarely just about the place itself.
              It’s about the plans you’re making, the possibilities you’re
              exploring, and finding something that feels right for where
              life is taking you.
            </p>

            <p>
              With years of experience in real estate and a foundation in
              banking and finance, Bea brings both industry insight and a
              practical perspective to every conversation. She values
              understanding the person behind the search just as much as
              the property itself — helping clients see their options,
              weigh their decisions, and move forward with confidence.
            </p>

            <div className="placeholder-note">
              From finding a place to call home to exploring opportunities
              for investment, Bea believes the experience should feel
              personal, considered, and built around what matters most
              to you.
            </div>

            <Link className="text-link" href="/contact">
              Get in touch with Bea <span>↗</span>
            </Link>
          </div>

          <div className="about-photo">
            <Image
              src={siteConfig.profile.portrait}
              alt="Portrait of Bea Apelo"
              fill
              sizes="(max-width: 680px) 90vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="approach-section">
        <div>
          <span className="eyebrow">THE WAY WE’LL FIND IT</span>

          <h2>A search that starts with you.</h2>

          <p>
            The right property looks different for everyone. It might be
            a home to settle into, a space that brings you closer to
            the life you want, or an investment that makes sense for
            your future. Whatever brings you here, the starting point
            is always the same: knowing what matters to you.
          </p>

          <p>
            Bea believes in making the process feel less like a search
            and more like a conversation — one built on honest advice,
            careful consideration, and the freedom to make decisions
            at your own pace. Because finding the right property
            shouldn't feel complicated. It should feel right.
          </p>
        </div>
      </section>

      <section className="contact-banner">
        <span className="eyebrow">A GOOD PLACE TO START</span>

        <h2>Tell Bea what you’re looking for.</h2>

        <Link className="button-light" href="/contact">
          Say hello <span>↗</span>
        </Link>
      </section>
    </>
  );
}
