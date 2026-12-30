/**
 * Common tasks with build-url-ts. Run it with: bun examples/recipes.ts
 * In your project, import from 'build-url-ts'.
 */
import { buildUrl } from '../src';

// Query for a list page; undefined values are left out, so optional filters need no if.
const filters: { status?: string; owner?: string } = { status: 'open' };
console.log(buildUrl('https://api.example.com', { paths: ['v1', 'orders'], queryParams: { ...filters, page: 2 } }));

// Arrays, in the format that the API expects.
const ids = [1, 2, 3];
console.log(buildUrl('https://api.example.com', { queryParams: { id: ids } }));
console.log(buildUrl('https://api.example.com', { queryParams: { id: ids }, disableCSV: true }));
console.log(buildUrl('https://api.example.com', { queryParams: { id: ids }, disableCSV: 'array' }));

// Change one parameter of an existing URL; the others stay as they are.
console.log(buildUrl('https://example.com/search?q=a+b&page=1', { queryParams: { page: 2 } }));

// A relative link.
console.log(buildUrl({ path: 'docs', hash: 'install' }));

// User input as a path segment: encode it first, so that a slash cannot add a segment.
console.log(buildUrl('https://api.example.com', { paths: ['files', encodeURIComponent('a/b?.txt')] }));

// Dates: pass the format that the API expects.
console.log(buildUrl('https://api.example.com', { queryParams: { from: new Date(0).toISOString() } }));
