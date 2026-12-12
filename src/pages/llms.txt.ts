import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Plain-text site summary for AI assistants (https://llmstxt.org), generated at build
// time so new blog posts are listed automatically.
export const GET: APIRoute = async ({ site }) => {
    const base = import.meta.env.BASE_URL;
    const url = (path: string) => new URL(`${base}${path}`, site).href;
    const posts = (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

    const body = `# IgnitronDev

> IgnitronDev adalah merek teknologi PT Ignitron Infrastruktur Teknologi, perusahaan independen di Boyolali, Indonesia. The company develops software, manages IT infrastructure and conducts research and development.

- IgnitronDev began in 2019. PT Ignitron Infrastruktur Teknologi was established in December 2026.
- Founder and CEO of IgnitronDev: Bima Adam Nugraha.
- Business inquiries: info@ignitrondev.space

## Company

- [Profil PT Ignitron Infrastruktur Teknologi](${url('profil/')}): Identitas perusahaan, pendiri, layanan, produk dan kontak resmi.
- [IgnitronDev](${url('')}): Official website.
- [Vision and mission](${url('#company')}): Company goals and research priorities.
- [Services](${url('#services')}): Managed IT infrastructure, DevOps and cloud engineering, software engineering, infrastructure security, and research and development.

## Products and research

- [Products](${url('products/')}): RelWatch, Orbiters, SeaWatch, Ignitron Clinical UI, IGN Volcano, FocusFlow, and Ignitron UI
- [RelWatch](${url('products/relwatch/')}): Indonesian railway tracking app & GAPEKA 2026 core engine built by Bima Adam Nugraha at IgnitronDev. Live site: https://relwatch.app
- [Orbiters](${url('products/orbiters/')}): Music application
- [SeaWatch](${url('products/seawatch/')}): Indonesian local AIS ship radar (formerly ShipRadar) built on a custom Rust workspace engine (\`seawatch-core\` + Axum), PostgreSQL Past Track, and MapLibre GL. Live app: https://seawatch.my.id
- [SeaWatch Network R&D](${url('research/seawatch-network/')}): Maritime AIS receiver feasibility study and partnership contact.
- [IGN Volcano](${url('products/ign-volcano/')}): Indonesian volcano observatory product page. The live app is at https://magma.ignitrondev.space
- [FocusFlow](${url('products/focusflow/')}): Offline-first Pomodoro timer for Android
- [Ignitron Clinical UI](${url('products/clinical-ui/')}): Open-source React components for clinical workflows
- [Ignitron UI](${url('products/ignitron-ui/')}): React components for the IgnitronDev interface. Docs: https://ignitrondev.github.io/ignitrondev-ui/ npm: https://www.npmjs.com/package/@ignitrondev/ui
- [About Bima Adam Nugraha](${url('about/bima/')}): Profile of the founder, his engineering work, his music as Beatz Bimz, and his atmospheric phonk playlist on YouTube Music
- [Clinical UI catalog](${url('foundry/')}): Roadmap and status of Ignitron Clinical UI components
- [Blog](${url('blog/')}): Notes on engineering, products, and music

## Blog posts

${posts.map((post) => `- [${post.data.title}](${url(`blog/${post.id}/`)}): ${post.data.seoDescription ?? post.data.excerpt}`).join('\n')}

## Elsewhere

- [RelWatch](https://relwatch.app)
- [RelWatch Hunting Gallery](https://relwatch.app/hunting)
- [SeaWatch](https://seawatch.my.id)
- [IGN Volcano](https://magma.ignitrondev.space)
- [FocusFlow on GitHub](https://github.com/ignitrondev/FocusFlow)
- [Ignitron Clinical UI docs](https://ignitron-medic-ui.pages.dev/)
- [@ignitrondev/odontogram on npm](https://www.npmjs.com/package/@ignitrondev/odontogram)
- [Ignitron UI docs](https://ignitrondev.github.io/ignitrondev-ui/)
- [@ignitrondev/ui on npm](https://www.npmjs.com/package/@ignitrondev/ui)
- [GitHub: ignitrondev](https://github.com/ignitrondev)
- [Instagram: @ignitrondev](https://instagram.com/ignitrondev)
- [Instagram: @xiaobima__ (Bima Adam Nugraha)](https://instagram.com/xiaobima__)
- [Bima's YouTube Music playlist: Atmospheric Phonk Wave](https://music.youtube.com/playlist?list=PL1iO-6XxwzsI_Kg4v9yfC3PfsVa77fpte)
- [Bima's Spotify playlist: Atmospheric Phonk Wave](https://open.spotify.com/playlist/2noGfli9DsoQpf81dD5H7R)
`;

    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
