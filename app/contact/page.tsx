
import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Bea Apelo for property inquiries, home searches, and real estate investment opportunities.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  const ways = [
    {
      label: "PHONE",
      value: contact.phone,
      href: `tel:${contact.phone}`,
    },
    {
      label: "EMAIL",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      label: "MESSENGER",
      value: "Send a message",
      href: contact.messenger,
    },
    {
      label: "FACEBOOK",
      value: "Visit the page",
      href: contact.facebook,
    },
    {
      label: "VIBER",
      value: "Send a message",
      href: contact.viber,
    },
  ];

  return (
    <section className="contact-page">
      <div className="contact-layout">
        <div className="contact-intro">
          <span className="eyebrow">LET’S MAKE THE CONNECTION</span>

          <h1>
            Let’s talk
            <br />
            about <em>what’s next.</em>
          </h1>

          <p>
            Whether you have a property in mind, are exploring your
            options, or simply want to know where to begin, Bea
            would be happy to hear from you.
          </p>

          <p>
            Every property journey starts somewhere. Reach out,
            share what you’re looking for, and let’s explore
            the possibilities together.
          </p>

          <div className="contact-list">
            {ways.map((way) => (
              <div className="contact-row" key={way.label}>
                <span>{way.label}</span>
                <a
                  href={way.href}
                  target={
                    way.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    way.href.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                >
                  {way.value} ↗
                </a>
              </div>
            ))}
          </div>

          <div className="placeholder-note">
            Looking for a home, considering an investment, or
            have a property to discuss? Whatever brings you here,
            you’re always welcome to reach out.
          </div>
        </div>

        <div className="contact-card">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
            alt="A thoughtfully designed and welcoming home interior"
            fill
            sizes="(max-width: 680px) 90vw, 40vw"
          />

          <div className="contact-card-caption">
            <span>BEA APELO PROPERTIES</span>
            <p>Good places. New possibilities.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
