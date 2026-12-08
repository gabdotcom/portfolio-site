import { Hero } from "@/components/hero";
import {
  CareerPath,
  FeaturedLabs,
  FinalCta,
  LabMethod,
  Toolbox,
} from "@/components/home-sections";
import { getFeaturedLabs } from "@/lib/labs";
import { site } from "@/lib/site";

export default function HomePage() {
  const featuredLabs = getFeaturedLabs();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: site.url,
    sameAs: [site.github, site.labRepo],
    knowsAbout: [
      "Cisco networking",
      "VLANs",
      "802.1Q trunking",
      "Inter-VLAN routing",
      "Network security",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <FeaturedLabs labs={featuredLabs} />
      <LabMethod />
      <Toolbox />
      <CareerPath />
      <FinalCta />
    </>
  );
}
