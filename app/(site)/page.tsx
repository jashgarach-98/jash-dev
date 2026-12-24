import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Creator } from "@/components/home/Creator";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Practice } from "@/components/home/Practice";
import { Product } from "@/components/home/Product";
import { Skills } from "@/components/home/Skills";
import { Work } from "@/components/home/Work";
import manifest from "@/lib/portrait-manifest.json";
import { profile, siteUrl, socials } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/assets/portrait/square-${Math.max(...manifest.square.widths)}.jpg`,
  jobTitle: profile.role,
  description: profile.description,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: "Fin Infocom × Grafterr" },
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  knowsAbout: [
    "Product management",
    "Android",
    "Flutter",
    "Kotlin",
    "Java",
    "Dart",
    "Jetpack Compose",
    "Mobile architecture",
  ],
  sameAs: socials.map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Work />
      <Product />
      <About />
      <Skills />
      <Experience />
      <Practice />
      <Creator />
      <Contact />
    </>
  );
}
