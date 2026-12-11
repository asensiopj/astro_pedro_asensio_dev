import { about, certifications, education, experience, person, site, allSkills, type Lang } from '../data/cv';
import { homePath } from '../i18n/ui';

/** JSON-LD (schema.org) para ProfilePage + Person + WebSite. */
export function buildJsonLd(lang: Lang) {
  const url = new URL(homePath(lang), site.url).href;
  const personId = `${site.url}/#person`;
  const current = experience.find((e) => !e.end);

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: person.name,
    givenName: person.givenName,
    familyName: person.familyName,
    alternateName: person.shortName,
    jobTitle: person.jobTitle[lang],
    description: about[lang].description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    sameAs: [person.linkedin, person.github],
    address: {
      '@type': 'PostalAddress',
      addressLocality: person.location.city,
      addressRegion: person.location.region,
      addressCountry: person.location.country,
    },
    ...(current && {
      worksFor: { '@type': 'Organization', name: current.company },
      hasOccupation: {
        '@type': 'Occupation',
        name: current.role[lang],
        occupationLocation: { '@type': 'City', name: person.location.city },
        skills: allSkills.join(', '),
      },
    }),
    knowsAbout: allSkills,
    knowsLanguage: person.languages.map((l) => ({ '@type': 'Language', name: l.name.en, alternateName: l.code })),
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
    hasCredential: certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.code ? `${c.code} — ${c.name[lang]}` : c.name[lang],
      credentialCategory: c.code ? 'certification' : 'certificate',
      recognizedBy: { '@type': 'Organization', name: c.issuer },
      dateCreated: String(c.year),
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: person.name,
        inLanguage: ['es-ES', 'en-US'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: `${person.name} — ${person.headline[lang]}`,
        inLanguage: lang === 'es' ? 'es-ES' : 'en-US',
        isPartOf: { '@id': `${site.url}/#website` },
        dateModified: new Date().toISOString(),
        mainEntity: { '@id': personId },
      },
      personNode,
    ],
  };
}
