import type { APIRoute } from 'astro';
import { about, person, site } from '../data/cv';
import { textResponse } from '../lib/markdown';

// Formato llmstxt.org: H1, resumen en blockquote, secciones con enlaces
export const GET: APIRoute = () =>
  textResponse(
    [
      `# ${person.name}`,
      '',
      `> ${about.en.description}`,
      '',
      about.es.description,
      '',
      `Current role: ${person.jobTitle.en}. Location: ${person.locationLabel.en}. Contact via LinkedIn (${person.linkedin}) or ${person.email.user}@${person.email.domain}.`,
      '',
      '## CV',
      '',
      `- [CV (English, Markdown)](${site.url}/en/cv.md): full résumé — experience, stack, certifications, education`,
      `- [CV (Español, Markdown)](${site.url}/cv.md): currículum completo — experiencia, stack, certificaciones, formación`,
      '',
      '## Web',
      '',
      `- [Inicio (ES)](${site.url}/): página principal en español`,
      `- [Home (EN)](${site.url}/en/): main page in English`,
      '',
      '## Optional',
      '',
      `- [Full text (ES + EN)](${site.url}/llms-full.txt): both CVs in a single file`,
      `- [LinkedIn](${person.linkedin})`,
      '',
    ].join('\n'),
  );
