/**
 * Única fuente de verdad del CV.
 * Alimenta: HTML (ES/EN), JSON-LD, /llms.txt, /llms-full.txt y /cv.md.
 *
 * Política de datos: aquí NO van teléfono, email personal ni detalles
 * internos de empleadores (sistemas, proveedores, cifras de negocio).
 */

export const locales = ['es', 'en'] as const;
export type Lang = (typeof locales)[number];
export type L10n = Record<Lang, string>;

export interface Experience {
  role: L10n;
  company: string;
  companyNote?: L10n;
  location?: L10n;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM · undefined = actual
  summary: L10n;
  highlights: Record<Lang, string[]>;
  tech: string[];
}

export interface Education {
  title: L10n;
  school: string;
  start: string;
  end: string;
}

export interface Certification {
  name: L10n;
  issuer: string;
  code?: string;
  year: number;
  note?: L10n;
}

export interface SkillGroup {
  name: L10n;
  items: string[];
}

export const site = {
  url: 'https://pedroasensio.dev',
  repo: 'https://github.com/asensiopj',
};

export const person = {
  name: 'Pedro José Asensio Gálvez',
  shortName: 'Pedro Asensio',
  givenName: 'Pedro José',
  familyName: 'Asensio Gálvez',
  jobTitle: { es: 'Senior Data Engineer', en: 'Senior Data Engineer' } as L10n,
  headline: {
    es: 'Senior Data Engineer · Analytics & BI',
    en: 'Senior Data Engineer · Analytics & BI',
  } as L10n,
  location: { city: 'Murcia', region: 'Región de Murcia', country: 'ES' },
  locationLabel: { es: 'Murcia, España · remoto / híbrido', en: 'Murcia, Spain · remote / hybrid' } as L10n,
  since: 2017,
  /** Email público (alias de Cloudflare Email Routing). Se ensambla en cliente. */
  email: { user: 'hola', domain: 'pedroasensio.dev' },
  linkedin: 'https://www.linkedin.com/in/pedro-jose-asensio/',
  github: 'https://github.com/asensiopj',
  languages: [
    { name: { es: 'Español', en: 'Spanish' } as L10n, level: { es: 'Nativo', en: 'Native' } as L10n, code: 'es' },
    { name: { es: 'Inglés', en: 'English' } as L10n, level: { es: 'C1', en: 'C1' } as L10n, code: 'en' },
  ],
};

const years = new Date().getFullYear() - person.since;

export const about: Record<Lang, { tagline: string; paragraphs: string[]; description: string }> = {
  es: {
    tagline: 'Resolviendo problemas de datos desde 2017. Mi visión: cuestionar lo que haga falta para llegar a la verdad.',
    description: `Pedro José Asensio Gálvez es Senior Data Engineer en Murcia (España) con más de ${years} años de experiencia en ingeniería de datos, analytics engineering y Business Intelligence con dbt, BigQuery, Python, Power BI y Microsoft Fabric.`,
    paragraphs: [
      `Soy Pedro José Asensio Gálvez, Senior Data Engineer en Murcia (España) con más de ${years} años convirtiendo datos de finanzas, ventas, compras y logística en decisiones de negocio.`,
      'Empecé como analista de datos y evolucioné hacia la ingeniería: hoy diseño plataformas de datos de extremo a extremo, desde la ingesta en Python y el modelado con dbt sobre BigQuery hasta los modelos semánticos de Power BI y Microsoft Fabric que consume negocio.',
      'He trabajado en consultoría (Capgemini, NTT Data, Inforges) y en producto/e-commerce (PcComponentes, PadelNuestro). Me importa que los datos sean fiables, estén probados y se entiendan: testing de calidad de datos, CI/CD y documentación forman parte del trabajo, no un extra.',
    ],
  },
  en: {
    tagline: 'Solving data problems since 2017. My vision: question whatever it takes to pursue the truth.',
    description: `Pedro José Asensio Gálvez is a Senior Data Engineer based in Murcia (Spain) with ${years}+ years of experience in data engineering, analytics engineering and Business Intelligence using dbt, BigQuery, Python, Power BI and Microsoft Fabric.`,
    paragraphs: [
      `I'm Pedro José Asensio Gálvez, a Senior Data Engineer based in Murcia, Spain, with ${years}+ years of experience turning finance, sales, purchasing and logistics data into business decisions.`,
      'I started as a data analyst and grew into engineering: today I design end-to-end data platforms — from Python ingestion and dbt modelling on BigQuery to the Power BI and Microsoft Fabric semantic models the business relies on.',
      "I've worked both in consulting (Capgemini, NTT Data, Inforges) and in product/e-commerce companies (PcComponentes, PadelNuestro). I care about data being reliable, tested and understood: data quality testing, CI/CD and documentation are part of the job, not an extra.",
    ],
  },
};

export const experience: Experience[] = [
  {
    role: { es: 'Senior Data Engineer', en: 'Senior Data Engineer' },
    company: 'PadelNuestro',
    companyNote: { es: 'E-commerce líder en material de pádel', en: 'Leading padel e-commerce retailer' },
    location: { es: 'Murcia, España', en: 'Murcia, Spain' },
    start: '2025-10',
    summary: {
      es: 'Diseño y desarrollo, junto al equipo de datos, de la plataforma de datos moderna de la compañía: ingesta, modelado, calidad, BI y despliegue continuo.',
      en: "Design and development, together with the data team, of the company's modern data platform: ingestion, modelling, data quality, BI and continuous delivery.",
    },
    highlights: {
      es: [
        'Plataforma de datos en Google Cloud (BigQuery) con dbt y arquitectura medallion: cientos de modelos incrementales (merge / insert_overwrite, particionado y clustering), macros reutilizables y más de 500 tests de calidad de datos.',
        'Framework ELT propio en Python dirigido por configuración YAML, con conectores a bases de datos (SQL Server, PostgreSQL, MySQL/MariaDB) y a más de 15 APIs de e-commerce, publicidad y analítica digital, marketing y logística, desplegado en contenedores Docker sobre Cloud Run, Cloud Storage y Secret Manager.',
        'CI/CD en GitLab con lint (Ruff, Black, Bandit), tests (Pytest) y despliegues por entornos dev / uat / prod; trunk-based development y Conventional Commits.',
        'Modelado financiero y contable con tests automáticos de cuadre y validación cruzada durante una migración de ERP.',
        'Power BI y Microsoft Fabric: modelos semánticos de ventas, finanzas y producto con DAX avanzado; gobierno y despliegue (workspaces, deployment pipelines, seguridad, refrescos y monitorización de la salud del BI).',
        'Fabric Data Apps en TypeScript/React que consultan modelos semánticos, además de previsión de demanda y automatización documental (extracción de datos de PDFs).',
        'Desarrollo asistido por agentes de IA (MCP, skills) integrado en el flujo de ingeniería.',
      ],
      en: [
        'Data platform on Google Cloud (BigQuery) with dbt and a medallion architecture: hundreds of incremental models (merge / insert_overwrite, partitioning and clustering), reusable macros and 500+ data quality tests.',
        'In-house, YAML-driven Python ELT framework with connectors to databases (SQL Server, PostgreSQL, MySQL/MariaDB) and 15+ APIs covering e-commerce, digital advertising and analytics, marketing and logistics, deployed as Docker containers on Cloud Run, Cloud Storage and Secret Manager.',
        'GitLab CI/CD with linting (Ruff, Black, Bandit), testing (Pytest) and dev / uat / prod deployments; trunk-based development and Conventional Commits.',
        'Finance and accounting data models with automated balancing tests and cross-validation during an ERP migration.',
        'Power BI and Microsoft Fabric: sales, finance and product semantic models with advanced DAX; governance and deployment (workspaces, deployment pipelines, security, refreshes and BI health monitoring).',
        'Fabric Data Apps in TypeScript/React querying semantic models, plus demand forecasting and document automation (PDF data extraction).',
        'AI-agent-assisted development (MCP, skills) built into the engineering workflow.',
      ],
    },
    tech: ['BigQuery', 'dbt', 'Python', 'Docker', 'Cloud Run', 'GitLab CI/CD', 'Power BI', 'Microsoft Fabric', 'DAX', 'TypeScript'],
  },
  {
    role: { es: 'Senior Data Analyst Consultant', en: 'Senior Data Analyst Consultant' },
    company: 'Capgemini',
    start: '2023-04',
    end: '2025-09',
    summary: {
      es: 'Consultoría de datos sobre el stack de Microsoft, con foco en información financiera.',
      en: 'Data consulting on the Microsoft stack, focused on financial information.',
    },
    highlights: {
      es: [
        'Diseño de modelos de datos financieros con Microsoft SQL Server y SAP PowerDesigner.',
        'Creación y gestión de pipelines de datos en Microsoft Azure.',
        'Implementación de cuadros de mando en Power BI.',
        'Certificaciones DP-600 (Fabric Analytics Engineer) y Data Storyteller niveles I y II.',
      ],
      en: [
        'Designed financial data models with Microsoft SQL Server and SAP PowerDesigner.',
        'Built and managed data pipelines on Microsoft Azure.',
        'Implemented Power BI dashboards.',
        'Earned DP-600 (Fabric Analytics Engineer) and Data Storyteller levels I and II.',
      ],
    },
    tech: ['SQL Server', 'Azure', 'Power BI', 'SAP PowerDesigner', 'Microsoft Fabric'],
  },
  {
    role: { es: 'Senior Data Analyst', en: 'Senior Data Analyst' },
    company: 'Inforges',
    start: '2021-11',
    end: '2023-04',
    summary: {
      es: 'Soluciones de datos de extremo a extremo para pymes sobre el stack de Microsoft.',
      en: 'End-to-end data solutions for SMEs on the Microsoft stack.',
    },
    highlights: {
      es: [
        'Participación en todo el ciclo de las soluciones de datos: Azure, SQL Server y Power BI.',
        'Análisis de información financiera, ventas, compras y logística para pymes.',
      ],
      en: [
        'Owned the full lifecycle of data solutions built on Azure, SQL Server and Power BI.',
        'Analysis of financial, sales, purchasing and logistics data for SMEs.',
      ],
    },
    tech: ['Azure', 'SQL Server', 'Power BI'],
  },
  {
    role: { es: 'Senior Data Analyst', en: 'Senior Data Analyst' },
    company: 'NTT Data (Everis)',
    start: '2020-12',
    end: '2021-11',
    summary: {
      es: 'Pipelines de datos y reporting con Power BI, SQL, Python y Pentaho Data Integration.',
      en: 'Data pipelines and reporting with Power BI, SQL, Python and Pentaho Data Integration.',
    },
    highlights: {
      es: [
        'Creación, monitorización y mejora de la ejecución de pipelines de datos.',
        'Desarrollo de cuadros de mando en Power BI.',
      ],
      en: ['Built, monitored and improved data pipeline execution.', 'Developed Power BI dashboards.'],
    },
    tech: ['Power BI', 'SQL', 'Python', 'Pentaho'],
  },
  {
    role: { es: 'Data Analyst', en: 'Data Analyst' },
    company: 'PcComponentes',
    start: '2019-05',
    end: '2020-12',
    summary: {
      es: 'Datos de logística y almacén en uno de los mayores e-commerce de tecnología de España.',
      en: "Logistics and warehouse data at one of Spain's largest tech e-commerce retailers.",
    },
    highlights: {
      es: [
        'Procesos ETL y administración de bases de datos MySQL.',
        'Cuadros de mando en Qlik Sense y algoritmos en Python para logística y almacenaje.',
      ],
      en: [
        'ETL processes and MySQL database administration.',
        'Qlik Sense dashboards and Python algorithms for logistics and storage.',
      ],
    },
    tech: ['Python', 'MySQL', 'Qlik Sense'],
  },
  {
    role: { es: 'Data Visualization & BI Specialist', en: 'Data Visualization & BI Specialist' },
    company: 'Movisat',
    start: '2018-12',
    end: '2019-05',
    summary: {
      es: 'Software para la gestión medioambiental de ciudades: logs y datos geoespaciales.',
      en: 'Software for environmental management of cities: logs and geospatial data.',
    },
    highlights: {
      es: [
        'Reporting, análisis de datos y KPIs adaptados a negocio.',
        'Cuadros de mando en Python y procesos ETL con Pentaho Spoon y MySQL.',
      ],
      en: [
        'Reporting, data analysis and business-tailored KPIs.',
        'Python-based dashboards and ETL processes with Pentaho Spoon and MySQL.',
      ],
    },
    tech: ['Python', 'Pentaho Spoon', 'MySQL'],
  },
  {
    role: { es: 'Data Analyst', en: 'Data Analyst' },
    company: 'Blendhub',
    start: '2017-04',
    end: '2018-12',
    summary: {
      es: 'Empresa agroalimentaria internacional: data warehouse y BI corporativo.',
      en: 'International agri-food company: data warehouse and corporate BI.',
    },
    highlights: {
      es: [
        'Construcción del data warehouse y despliegue de Tableau como herramienta corporativa de BI.',
        'Cuadros de mando para analizar clientes y el rendimiento de distintos modelos de negocio.',
      ],
      en: [
        'Built the data warehouse and rolled out Tableau as the corporate BI tool.',
        'Dashboards to analyse customers and the performance of different business models.',
      ],
    },
    tech: ['Tableau', 'SQL', 'Data Warehouse'],
  },
];

export const education: Education[] = [
  {
    title: { es: 'Máster en Big Data y Visualización de Datos', en: 'Master in Big Data and Data Visualization' },
    school: 'UNIR — Universidad Internacional de La Rioja',
    start: '2016',
    end: '2017',
  },
  {
    title: { es: 'Grado en Administración y Dirección de Empresas', en: 'Bachelor in Business Administration and Management' },
    school: 'Universidad de Murcia',
    start: '2011',
    end: '2015',
  },
];

export const certifications: Certification[] = [
  { name: { es: 'Microsoft Certified: Fabric Analytics Engineer Associate', en: 'Microsoft Certified: Fabric Analytics Engineer Associate' }, issuer: 'Microsoft', code: 'DP-600', year: 2024 },
  { name: { es: 'Microsoft Certified: Power BI Data Analyst Associate', en: 'Microsoft Certified: Power BI Data Analyst Associate' }, issuer: 'Microsoft', code: 'PL-300', year: 2023, note: { es: 'Renovada', en: 'Renewed' } },
  { name: { es: 'Microsoft Certified: Azure Data Fundamentals', en: 'Microsoft Certified: Azure Data Fundamentals' }, issuer: 'Microsoft', code: 'DP-900', year: 2022 },
  { name: { es: 'Data Storyteller — Nivel II', en: 'Data Storyteller — Level II' }, issuer: 'Capgemini', year: 2024 },
  { name: { es: 'Data Storyteller — Nivel I', en: 'Data Storyteller — Level I' }, issuer: 'Capgemini', year: 2023 },
  { name: { es: 'Qlik Sense Analytics Development (20\u00a0h)', en: 'Qlik Sense Analytics Development (20\u00a0h)' }, issuer: 'Udemy', year: 2020 },
  { name: { es: 'Python for Data Science and Machine Learning Bootcamp (23\u00a0h)', en: 'Python for Data Science and Machine Learning Bootcamp (23\u00a0h)' }, issuer: 'Udemy', year: 2019 },
  { name: { es: 'Tableau Desktop Intermediate', en: 'Tableau Desktop Intermediate' }, issuer: 'Visualitics', year: 2018 },
  { name: { es: 'Scrum Manager', en: 'Scrum Manager' }, issuer: 'Centic', year: 2017 },
];

export const skills: SkillGroup[] = [
  { name: { es: 'Lenguajes', en: 'Languages' }, items: ['SQL', 'Python', 'DAX', 'TypeScript'] },
  { name: { es: 'BI y visualización', en: 'BI & visualization' }, items: ['Power BI', 'Microsoft Fabric', 'Semantic models', 'Tableau', 'Qlik Sense'] },
  { name: { es: 'Cloud', en: 'Cloud' }, items: ['Google Cloud', 'BigQuery', 'Cloud Run', 'Cloud Storage', 'Microsoft Azure'] },
  { name: { es: 'Ingeniería de datos', en: 'Data engineering' }, items: ['dbt', 'ELT / ETL', 'Medallion architecture', 'Dimensional modelling', 'Docker', 'Pentaho'] },
  { name: { es: 'Bases de datos', en: 'Databases' }, items: ['BigQuery', 'SQL Server', 'PostgreSQL', 'MySQL / MariaDB'] },
  { name: { es: 'Prácticas', en: 'Practices' }, items: ['Git', 'GitLab CI/CD', 'Data quality testing', 'Data storytelling', 'Scrum', 'AI-assisted development'] },
];

/** Formatea YYYY-MM → MM.YYYY */
export const fmtDate = (d: string) => {
  const [y, m] = d.split('-');
  return m ? `${m}.${y}` : y;
};

export const allSkills = [...new Set(skills.flatMap((g) => g.items))];
