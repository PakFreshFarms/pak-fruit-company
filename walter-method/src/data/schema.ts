/** JSON-LD builders. Output is rendered by BaseLayout. */
import { site, services, testimonials, credentials, type Service } from './site';

const orgId = `${site.url}/#organization`;
const personId = `${site.url}/#ben-walter`;

export const organizationSchema = () => ({
  '@type': 'ProfessionalService',
  '@id': orgId,
  name: site.name,
  url: `${site.url}/`,
  description: site.description,
  email: site.email,
  image: `${site.url}/og-default.jpg`,
  logo: `${site.url}/favicon.svg`,
  founder: { '@id': personId },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
  areaServed: [{ '@type': 'City', name: 'London' }, { '@type': 'Place', name: 'Worldwide' }],
  sameAs: [site.social.linkedin, site.social.instagram],
  knowsAbout: [
    'Superyacht personal training',
    'Residential personal training',
    'Private gym design',
    'Luxury wellness retreats',
    'Family office wellness',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${site.url}/services/${s.slug}/#service`, name: s.title },
    })),
  },
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  publisher: { '@id': orgId },
  inLanguage: 'en-GB',
});

export const personSchema = () => ({
  '@type': 'Person',
  '@id': personId,
  name: site.founder,
  jobTitle: 'Private Wellness Consultant and Personal Trainer',
  worksFor: { '@id': orgId },
  url: `${site.url}/about/`,
  email: site.email,
  sameAs: [site.social.linkedin, site.social.instagram],
  homeLocation: { '@type': 'Place', name: 'London, United Kingdom' },
  hasCredential: credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.title })),
  knowsAbout: ['Personal training', 'Strength and conditioning', 'Superyacht wellness', 'Wellness space design', 'Endurance sport'],
});

export const serviceSchema = (s: Service) => ({
  '@type': 'Service',
  '@id': `${site.url}/services/${s.slug}/#service`,
  name: s.title,
  description: s.summary,
  serviceType: s.shortTitle,
  provider: { '@id': orgId },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
  url: `${site.url}/services/${s.slug}/`,
});

export const reviewSchemas = () =>
  testimonials.map((t) => ({
    '@type': 'Review',
    reviewBody: t.quote,
    author: { '@type': 'Person', name: `${t.author}, ${t.location}` },
    itemReviewed: { '@id': orgId },
  }));

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});
