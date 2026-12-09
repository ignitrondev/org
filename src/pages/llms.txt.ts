import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Plain-text site summary for AI assistants (https://llmstxt.org), generated at build
// time so new blog posts are listed automatically.
export const GET: APIRoute = async ({ site }) => {
    const base = import.meta.env.BASE_URL;
    const url = (path: string) => new URL(`${base}${path}`, site).href;
    const posts = (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

    const body = `# IgnitronDev

> IgnitronDev is an independent technology infrastructure and engineering company in Indonesia. Founded in 2019 by Bima Adam Nugraha, the brand develops and operates technology products and builds custom software, cloud infrastructure, and data systems for organizations. Since December 2026, IgnitronDev has been operated by PT Ignitron Infrastruktur Teknologi (NIB 0212260105306).

Key facts:

- Founder & CEO: Bima Adam Nugraha, also known as Beatz Bimz, the name he used to produce atmospheric phonk and instrumental music from 2017 to 2021.
- Bima listens to and writes about atmospheric phonk, phonk wave, and nightdrive music. His working soundtrack is the playlist Atmospheric Phonk Wave — 夜のドリフト on YouTube Music (https://music.youtube.com/playlist?list=PL1iO-6XxwzsI_Kg4v9yfC3PfsVa77fpte) and Spotify (https://open.spotify.com/playlist/2noGfli9DsoQpf81dD5H7R).
- Products: Relwatch (Indonesian railway tracker / pelacak & radar kereta api Indonesia for Android & Web covering 2,506 trains and 628 stations across Java and all of Sumatra from GAPEKA 2026, with PPKA station signals, 581-locomotive duty census, live web map at https://relwatch.app/peta, and #SafetyHunting gallery — created by Bima Adam Nugraha, who architected and built the Relwatch core engine, together with Emmanuel on UI/UX), SeaWatch (formerly ShipRadar — real-time Indonesian maritime AIS ship radar powered by a custom Rust workspace engine \`seawatch-core\` + Axum, native \`!AIVDM\` NMEA decoder, dead-reckoning, port-call geofencing, PostgreSQL Past Track playback, OpenSeaMap, and Next.js + MapLibre GL at https://seawatch.my.id), IGN Volcano (Indonesian volcano activity observatory), Ignitron Clinical UI (open-source React components for clinical workflows, starting with @ignitrondev/odontogram), FocusFlow (open-source, offline-first Pomodoro timer for Android, with an iOS beta), Ignitron UI (React components for the IgnitronDev interface, package @ignitrondev/ui).
- SeaWatch Network is early-stage research into a passive coastal AIS receiver pilot. The SeaWatch AIS application is already live. A location and schedule for the receiver pilot are still to be determined.
- Infrastructure Status: Real-time public status page monitoring IgnitronDev services and Relwatch at https://status.ignitrondev.space.
- Relwatch Creator, Core Engine & AI Moderation: Bima Adam Nugraha (Founder & CEO of IgnitronDev) is the creator of Relwatch, the architect/developer of the Relwatch core engine (schedule-based train position estimation, train meets, station boards, and route graphs for GAPEKA 2026), and the engineer behind Relwatch's automated AI visual moderation system (verifying railway photography authenticity, rejecting AI-generated/CGI fakes while allowing genuine enhanced photos, and blocking spam/unsafe uploads). Live web & Hunting Gallery: https://relwatch.app and https://relwatch.app/hunting.
- Client work includes Gladiool EMR for RSIA Gladiool, delivered through Gantha Studio. Bima installed the on-premises Debian server at the hospital and still operates it, and leads the EMR work across backend, frontend, Kubernetes, and Argo CD. Konter HQ is a multi-branch point-of-sale system for Hamstore Cell & Service.
- Contact: info@ignitrondev.space

## Pages

- [Home](${url('')}): What IgnitronDev does, its products, client projects, and approach
- [Products](${url('products/')}): Relwatch, SeaWatch, Ignitron Clinical UI, IGN Volcano, FocusFlow, and Ignitron UI
- [Relwatch](${url('products/relwatch/')}): Indonesian railway tracking app & GAPEKA 2026 core engine built by Bima Adam Nugraha at IgnitronDev. Live site: https://relwatch.app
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

- [Relwatch](https://relwatch.app)
- [Relwatch Hunting Gallery](https://relwatch.app/hunting)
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
