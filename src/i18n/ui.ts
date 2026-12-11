import type { Lang } from '../data/cv';

export const ui = {
  es: {
    htmlLang: 'es-ES',
    ogLocale: 'es_ES',
    title: 'Pedro José Asensio Gálvez — Senior Data Engineer · Analytics & BI',
    skip: 'Saltar al contenido',
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      stack: 'Stack',
      certifications: 'Certificaciones',
      education: 'Formación',
      contact: 'Contacto',
    },
    current: 'Actual',
    present: 'Actualidad',
    details: 'Ver detalles',
    print: 'Descargar CV',
    printLabel: 'Descargar o imprimir el CV en PDF',
    theme: 'Cambiar tema claro / oscuro',
    langSwitch: 'English',
    langSwitchLabel: 'Read this page in English',
    contactCta: 'Contactar',
    contactTitle: '¿Hablamos de datos?',
    contactText:
      'Abierto a conversar sobre plataformas de datos, analytics engineering, Power BI / Fabric y proyectos donde los datos tengan que ser fiables de verdad.',
    emailLabel: 'Escríbeme',
    languages: 'Idiomas',
    footer: 'Hecho con Astro · Sin cookies ni rastreadores',
    source: 'Código fuente',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'Esta consulta no devolvió filas.',
    backHome: 'Volver al inicio',
    menu: 'Secciones',
  },
  en: {
    htmlLang: 'en-US',
    ogLocale: 'en_US',
    title: 'Pedro José Asensio Gálvez — Senior Data Engineer · Analytics & BI',
    skip: 'Skip to content',
    nav: {
      about: 'About',
      experience: 'Experience',
      stack: 'Stack',
      certifications: 'Certifications',
      education: 'Education',
      contact: 'Contact',
    },
    current: 'Current',
    present: 'Present',
    details: 'Show details',
    print: 'Download CV',
    printLabel: 'Download or print the CV as PDF',
    theme: 'Toggle light / dark theme',
    langSwitch: 'Español',
    langSwitchLabel: 'Leer esta página en español',
    contactCta: 'Get in touch',
    contactTitle: "Let's talk data",
    contactText:
      'Happy to talk about data platforms, analytics engineering, Power BI / Fabric and projects where data has to be truly reliable.',
    emailLabel: 'Email me',
    languages: 'Languages',
    footer: 'Built with Astro · No cookies, no trackers',
    source: 'Source code',
    notFoundTitle: 'Page not found',
    notFoundText: 'This query returned no rows.',
    backHome: 'Back home',
    menu: 'Sections',
  },
} as const;

export const sectionIds = ['about', 'experience', 'stack', 'certifications', 'education', 'contact'] as const;

export const t = (lang: Lang) => ui[lang];

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
