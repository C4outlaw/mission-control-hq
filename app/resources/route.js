import { page } from '../../lib/yard.mjs';
export const dynamic = 'force-static';
export function GET() { return page('resources'); }
