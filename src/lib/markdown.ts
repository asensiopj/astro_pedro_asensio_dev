import { about, certifications, education, experience, fmtDate, person, site, skills, type Lang } from '../data/cv';
import { homePath, t } from '../i18n/ui';

const H = {
  es: { about: 'Sobre mí', exp: 'Experiencia', stack: 'Stack técnico', certs: 'Certificaciones', edu: 'Formación', lang: 'Idiomas', contact: 'Contacto' },
  en: { about: 'About', exp: 'Experience', stack: 'Tech stack', certs: 'Certifications', edu: 'Education', lang: 'Languages', contact: 'Contact' },
};

/** CV completo en Markdown limpio (para LLMs, buscadores de IA y humanos). */
export function cvMarkdown(lang: Lang): string {
  const h = H[lang];
  const ui = t(lang);
  const email = `${person.email.user}@${person.email.domain}`;
  const out: string[] = [];

  out.push(`# ${person.name}`, '', `> ${person.headline[lang]} · ${person.locationLabel[lang]}`, '');
  out.push(about[lang].description, '');
  out.push(`- Web: ${new URL(homePath(lang), site.url).href}`, `- LinkedIn: ${person.linkedin}`, `- Email: ${email}`, '');

  out.push(`## ${h.about}`, '', ...about[lang].paragraphs.flatMap((p) => [p, '']), `_${about[lang].tagline}_`, '');

  out.push(`## ${h.exp}`, '');
  for (const e of experience) {
    const period = `${fmtDate(e.start)} – ${e.end ? fmtDate(e.end) : ui.present}`;
    out.push(`### ${e.role[lang]} · ${e.company}`, '', `*${period}*${e.companyNote ? ` · ${e.companyNote[lang]}` : ''}`, '');
    out.push(e.summary[lang], '');
    out.push(...e.highlights[lang].map((x) => `- ${x}`), '');
    out.push(`**Stack:** ${e.tech.join(', ')}`, '');
  }

  out.push(`## ${h.stack}`, '');
  out.push(...skills.map((g) => `- **${g.name[lang]}:** ${g.items.join(', ')}`), '');

  out.push(`## ${h.certs}`, '');
  out.push(
    ...certifications.map(
      (c) => `- ${c.code ? `**${c.code}** — ` : ''}${c.name[lang]} (${c.issuer}, ${c.year}${c.note ? `, ${c.note[lang]}` : ''})`,
    ),
    '',
  );

  out.push(`## ${h.edu}`, '');
  out.push(...education.map((e) => `- **${e.title[lang]}** — ${e.school} (${e.start}–${e.end})`), '');

  out.push(`## ${h.lang}`, '');
  out.push(...person.languages.map((l) => `- ${l.name[lang]}: ${l.level[lang]}`), '');

  out.push(`## ${h.contact}`, '', `- LinkedIn: ${person.linkedin}`, `- Email: ${email}`, '');
  return out.join('\n');
}

export const textResponse = (body: string, type = 'text/plain') =>
  new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
