import type { APIRoute, GetStaticPaths } from 'astro';
import type { Lang } from '../../data/cv';
import { cvMarkdown, textResponse } from '../../lib/markdown';

// /cv.md (ES) · /en/cv.md (EN)
export const getStaticPaths = (() => [
  { params: { lang: undefined }, props: { lang: 'es' } },
  { params: { lang: 'en' }, props: { lang: 'en' } },
]) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => textResponse(cvMarkdown(props.lang as Lang), 'text/markdown');
