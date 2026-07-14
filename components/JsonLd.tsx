import { profile } from "@/data/profile";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN"
    },
    email: profile.email,
    telephone: profile.phone,
    url: profile.linkedin,
    sameAs: [profile.linkedin],
    knowsAbout: profile.skills.flatMap((skill) => skill.items)
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
