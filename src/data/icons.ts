/**
 * Logos de marca para los chips de habilidades (SVG en public/icons/).
 * Origen: gilbarbara/logos y Simple Icons, ambos CC0-1.0.
 * Sin logo con licencia libre: Microsoft Fabric, SQL Server, DAX → se muestran sin icono.
 */
const map: Record<string, string> = {
  Python: 'python',
  'Power BI': 'powerbi',
  'Microsoft Azure': 'azure',
  Azure: 'azure',
  'Google Cloud': 'googlecloud',
  BigQuery: 'bigquery',
  'Cloud Run': 'cloudrun',
  'Cloud Storage': 'cloudstorage',
  dbt: 'dbt',
  Tableau: 'tableau',
  'Qlik Sense': 'qlik',
  Docker: 'docker',
  PostgreSQL: 'postgresql',
  'MySQL / MariaDB': 'mysql',
  MySQL: 'mysql',
  Git: 'git',
  'GitLab CI/CD': 'gitlab',
};

export const iconFor = (skill: string): string | undefined => (map[skill] ? `/icons/${map[skill]}.svg` : undefined);
