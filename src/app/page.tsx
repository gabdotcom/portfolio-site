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
    image: `${site.url}/images/gabriel-reyes-graduation.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Legazpi City",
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
      "VTP",
      "STP / PVST+",
      "PortFast and BPDU Guard",
      "Inter-VLAN routing",
      "VLAN and trunk troubleshooting",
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
      <Hero />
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
