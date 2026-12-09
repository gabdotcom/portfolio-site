import { Hero } from "@/components/hero";
import {
  AboutPreview,
  ExperienceSection,
  FeaturedLabs,
  FinalCta,
  LabMethod,
  Toolbox,
} from "@/components/home-sections";
import { getFeaturedLabs } from "@/lib/labs";
import { education } from "@/lib/profile";
import { site } from "@/lib/site";

export default function HomePage() {
  const featuredLabs = getFeaturedLabs();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    jobTitle: "Entry-Level Network Operations Candidate",
    description: site.description,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    url: site.url,
    image: `${site.url}/images/gabriel-reyes.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Makati City",
      addressCountry: "PH",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
    sameAs: [site.linkedin, site.github, site.labRepo],
    knowsAbout: [
      "Cisco networking",
      "NOC operations",
      "VLANs",
      "802.1Q trunking",
      "Inter-VLAN routing",
      "Network management",
      "SSH hardening",
      "SQL",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero
        labs={featuredLabs.map(({ meta, topology }) => ({ meta, topology }))}
      />
      <FeaturedLabs
        labs={featuredLabs.map(({ meta, topology }) => ({ meta, topology }))}
      />
      <ExperienceSection />
      <LabMethod />
      <Toolbox />
      <AboutPreview />
      <FinalCta />
    </>
  );
}
