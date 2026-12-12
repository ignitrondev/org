import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { products } from '../data/products';

// Only content with a known revision date receives lastmod.
export const GET: APIRoute = async ({ site }) => {
    const base = import.meta.env.BASE_URL;
    const url = (path: string) => new URL(`${base}${path}`, site).href;
    const posts = await getCollection('blog');
    const paths = [
        '',
        'products/',
        ...products.map((product) => `products/${product.slug}/`),
        'research/seawatch-network/',
        'foundry/',
        'profil/',
        'about/bima/',
        'blog/',
    ];

    const entries = [
        ...paths.map((path) => `    <url><loc>${url(path)}</loc></url>`),
        ...posts.map((post) => `    <url>
        <loc>${url(`blog/${post.id}/`)}</loc>
        <lastmod>${(post.data.updated ?? post.data.date).toISOString()}</lastmod>
    </url>`),
    ];

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;

    return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
