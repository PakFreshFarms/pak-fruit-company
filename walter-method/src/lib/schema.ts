import { site, services } from '@/data/site';

const abs = (path: string) => new URL(path, site.url).toString();

export const orgId = `${site.url}/#organisation`;
export const personId = `${site.url}/#ben-walter`;

export function professionalService() {
  return {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: site.name,
    url: site.url,
    description: site.description,
    image: abs(site.ogImage),
    email: site.email,
    founder: { '@id': personId },
    areaServed: 'Worldwide',
    address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
    sameAs: [site.social.linkedin, site.social.instagram],
    knowsAbout: [
      'Superyacht personal training',
      'Private personal training',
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
        itemOffered: { '@type': 'Service', name: s.title, url: abs(`/services/${s.slug}`) },
      })),
    },
  };
}

export function person() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.founder,
    jobTitle: 'Founder and Private Wellness Consultant',
    worksFor: { '@id': orgId },
    url: abs('/about'),
    email: site.email,
    sameAs: [site.social.linkedin, site.social.instagram],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Level 3 Diploma in Personal Training' },
      { '@type': 'EducationalOccupationalCredential', name: 'CIMSPA Registered' },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
export { abs };
