import type { APIRoute } from 'astro';
import { cvMarkdown, textResponse } from '../lib/markdown';

export const GET: APIRoute = () => textResponse(`${cvMarkdown('en')}\n\n---\n\n${cvMarkdown('es')}`);
