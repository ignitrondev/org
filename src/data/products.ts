export type Copy = { en: string; id: string; zh: string };

export type ProductLink = {
    href: string;
    external?: boolean;
    label: Copy;
};

export type ProductFaq = {
    question: Copy;
    answer: Copy;
};

export type Product = {
    slug: string;
    name: string;
    index: string;
    eyebrow: string;
    status?: 'live' | 'alpha' | 'stable';
    statusLabel?: string;
    summary: Copy;
    tags: string[];
    links: ProductLink[];
    schemaId: string;
    seoTitle?: string;
    seoKeywords?: string;
    faqs?: ProductFaq[];
};

export const products: Product[] = [
    {
        slug: 'seawatch',
        name: 'SeaWatch',
        index: '01',
        eyebrow: 'Maritime AIS radar',
        status: 'live',
        statusLabel: 'Live',
        summary: {
            en: 'A real-time Indonesian maritime AIS radar (formerly ShipRadar) powered by a custom Rust workspace engine (seawatch-core + Axum), PostgreSQL Past Track playback, OpenSeaMap, and regional AIS coverage.',
            id: 'Radar AIS maritim Indonesia real-time (sebelumnya ShipRadar) berbasis engine Rust mandiri (seawatch-core + Axum), PostgreSQL Past Track playback, OpenSeaMap, dan cakupan AIS regional.',
            zh: '面向印度尼西亚海域的实时 AIS 船舶雷达平台（原 ShipRadar），基于自研 Rust 引擎（seawatch-core + Axum）、PostgreSQL 历史轨迹回放与 OpenSeaMap 构建。',
        },
        tags: ['Rust Engine', 'AIS Radar', 'PostgreSQL', 'MapLibre', 'Indonesia'],
        links: [
            {
                href: 'https://seawatch.my.id',
                external: true,
                label: { en: 'Open SeaWatch', id: 'Buka SeaWatch', zh: '打开 SeaWatch' },
            },
            {
                href: '/research/seawatch-network/',
                label: { en: 'SeaWatch Network research', id: 'Riset SeaWatch Network', zh: 'SeaWatch Network 研究' },
            },
            {
                href: 'https://github.com/ignitrondev/SeaWatch',
                external: true,
                label: { en: 'GitHub', id: 'GitHub', zh: 'GitHub' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#seawatch',
        seoTitle: 'SeaWatch | Indonesian Maritime AIS Ship Radar',
        seoKeywords: 'SeaWatch, Local Indonesian AIS, Ship Radar Indonesia, Rust AIS Engine, seawatch-core, PT Ignitron Infrastruktur Teknologi',
        faqs: [
            {
                question: {
                    en: 'What technology powers SeaWatch?',
                    id: 'Teknologi apa yang digunakan SeaWatch?',
                    zh: 'SeaWatch 使用什么技术栈？',
                },
                answer: {
                    en: 'SeaWatch runs on a custom Rust workspace engine (seawatch-core + Axum) featuring a native !AIVDM NMEA decoder, dead-reckoning, port-call geofencing, PostgreSQL for persistent Past Track history, and a Next.js + MapLibre GL frontend.',
                    id: 'SeaWatch ditenagai engine Rust mandiri (seawatch-core + Axum) dengan decoder NMEA !AIVDM native, dead-reckoning, geofencing port-call, PostgreSQL untuk riwayat Past Track, serta frontend Next.js + MapLibre GL.',
                    zh: 'SeaWatch 基于自研 Rust 引擎（seawatch-core + Axum），内置原生 !AIVDM NMEA 解码器、航位推算、港口地理围栏、PostgreSQL 历史轨迹存储及 Next.js + MapLibre GL 前端。',
                },
            },
        ],
    },
    {
        slug: 'clinical-ui',
        name: 'Ignitron Clinical UI',
        index: '02',
        eyebrow: 'Clinical software infrastructure',
        status: 'alpha',
        statusLabel: 'Alpha',
        summary: {
            en: 'Reusable React components for difficult clinical workflows, built around explicit data contracts and clear integration boundaries.',
            id: 'Komponen React reusable untuk workflow klinis yang sulit, dibangun di atas kontrak data eksplisit dan batas integrasi yang jelas.',
            zh: '面向复杂临床工作流的可复用 React 组件，采用显式数据契约与清晰集成边界。',
        },
        tags: ['React', 'TypeScript', 'Clinical data', 'Apache-2.0'],
        links: [
            {
                href: 'https://ignitron-medic-ui.pages.dev/',
                external: true,
                label: { en: 'Read the docs', id: 'Buka dokumentasi', zh: '阅读文档' },
            },
            {
                href: 'https://www.npmjs.com/package/@ignitrondev/odontogram',
                external: true,
                label: { en: 'npm package', id: 'Paket npm', zh: 'npm 包' },
            },
            {
                href: '/foundry/',
                label: { en: 'Component catalog', id: 'Katalog komponen', zh: '组件目录' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#clinical-ui',
    },
    {
        slug: 'ign-volcano',
        name: 'IGN Volcano',
        index: '03',
        eyebrow: 'Volcano observatory',
        status: 'live',
        statusLabel: 'Live',
        summary: {
            en: 'A focused observatory for tracking volcanic activity across Indonesia, with an interactive map, current alert levels, and weather at each volcano location.',
            id: 'Observatorium terfokus untuk memantau aktivitas gunung api di Indonesia, dengan peta interaktif, level status terkini, dan cuaca di tiap lokasi gunung.',
            zh: '一个专注于追踪印度尼西亚火山活动的观测平台，提供交互地图、当前警戒等级与各火山位置天气。',
        },
        tags: ['Volcano monitoring', 'Interactive map', 'Activity status', 'Indonesia'],
        links: [
            {
                href: 'https://magma.ignitrondev.space',
                external: true,
                label: { en: 'Open IGN Volcano', id: 'Buka IGN Volcano', zh: '打开 IGN Volcano' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#volcano',
    },
    {
        slug: 'focusflow',
        name: 'FocusFlow',
        index: '04',
        eyebrow: 'Pomodoro timer · Android',
        status: 'stable',
        statusLabel: 'Stable',
        summary: {
            en: 'A minimalist Pomodoro timer that keeps time with the app closed or the phone restarted. Weekly statistics, 13 achievement badges, and a story card to share your week. No account, no ads, no internet permission.',
            id: 'Timer Pomodoro minimalis yang tetap akurat walau aplikasi ditutup atau HP di-restart. Statistik mingguan, 13 badge achievement, dan kartu story untuk membagikan minggumu. Tanpa akun, tanpa iklan, tanpa izin internet.',
            zh: '一款极简番茄钟，即使关闭应用或重启手机也能准确计时。提供每周统计、13 枚成就徽章，以及可分享一周专注成果的快拍卡片。无需账户，无广告，不申请联网权限。',
        },
        tags: ['Kotlin Multiplatform', 'Compose', 'Offline-first', 'Apache-2.0'],
        links: [
            {
                href: 'https://github.com/ignitrondev/FocusFlow/releases/latest',
                external: true,
                label: { en: 'Download for Android', id: 'Unduh untuk Android', zh: '下载 Android 版' },
            },
            {
                href: 'https://github.com/ignitrondev/FocusFlow',
                external: true,
                label: { en: 'GitHub', id: 'GitHub', zh: 'GitHub' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#focusflow',
    },
    {
        slug: 'relwatch',
        name: 'RelWatch',
        index: '05',
        eyebrow: 'Railway tracking · Android & Web',
        status: 'live',
        statusLabel: 'Live',
        summary: {
            en: 'An independent Indonesian railway tracker (Android & Web) and community hunting gallery by IgnitronDev for tracking estimated positions of 2,506 trains and 628 stations across Java and all of Sumatra from GAPEKA 2026, complete with live web map, PPKA station signal simulation, 581-locomotive duty census, train meets, station boards, and route graphs. Created by Bima Adam Nugraha (core engine & engineering) with Emmanuel (UI/UX).',
            id: 'Pelacak & radar kereta api Indonesia gratis tanpa iklan (Android & Web) buatan IgnitronDev untuk memantau estimasi posisi 2.506 kereta api dan 628 stasiun di Jawa dan seluruh Sumatra dari GAPEKA 2026, lengkap dengan peta live web, simulasi sinyal PPKA, sensus 581 lokomotif & laporan dinasan realtime, papasan, papan stasiun, dan galeri #SafetyHunting. Dibuat oleh Bima Adam Nugraha (engine core & engineering) bersama Emmanuel (UI/UX).',
            zh: '由 IgnitronDev 打造的独立印度尼西亚铁路追踪应用（Android & Web）与摄影社区，基于 GAPEKA 2026 时刻表估算爪哇与苏门答腊全境 2,506 列火车及 628 座车站的实时位置，支持实时网页地图、PPKA 车站信号模拟、581 台机车值乘普查、会车预测与车站看板。由 Bima Adam Nugraha 负责核心引擎与工程研发，Emmanuel 负责 UI/UX 设计。',
        },
        tags: ['GAPEKA 2026', 'Pelacak Kereta Api', 'Core Engine', 'PPKA Signals', 'Android & Web', 'Hunting Gallery'],
        seoTitle: 'RelWatch | Indonesian Train Position Estimates and GAPEKA 2026',
        seoKeywords:
            'RelWatch, pelacak kereta api Indonesia, radar kereta api Indonesia, lacak kereta api live, peta kereta api Indonesia, pembuat RelWatch, siapa pembuat RelWatch, pembuat engine core RelWatch, Bima Adam Nugraha, IgnitronDev, GAPEKA 2026, dinasan lokomotif, galeri hunting kereta',
        links: [
            {
                href: 'https://relwatch.app',
                external: true,
                label: { en: 'Visit RelWatch', id: 'Kunjungi RelWatch', zh: '访问 RelWatch' },
            },
            {
                href: 'https://relwatch.app/peta',
                external: true,
                label: { en: 'Live Train Map', id: 'Peta Live KA', zh: '实时列车地图' },
            },
            {
                href: 'https://relwatch.app/hunting',
                external: true,
                label: { en: 'Hunting Gallery', id: 'Galeri Hunting', zh: '铁路摄影社区' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#relwatch',
        faqs: [
            {
                question: {
                    en: 'Who created RelWatch?',
                    id: 'Siapa pembuat RelWatch?',
                    zh: 'RelWatch 是谁开发的？',
                },
                answer: {
                    en: 'RelWatch was created independently by IgnitronDev, led by Bima Adam Nugraha (Founder & Lead Engineer) together with Emmanuel (UI/UX Designer).',
                    id: 'RelWatch dibuat secara independen oleh IgnitronDev yang dipimpin oleh Bima Adam Nugraha (Founder & Lead Engineer) bersama Emmanuel (UI/UX Designer).',
                    zh: 'RelWatch 由独立工程工作室 IgnitronDev 打造，由创始人兼首席工程师 Bima Adam Nugraha 领导开发，Emmanuel 负责 UI/UX 设计。',
                },
            },
            {
                question: {
                    en: 'Who built the RelWatch core engine?',
                    id: 'Siapa pembuat engine core RelWatch?',
                    zh: 'RelWatch 核心引擎是谁研发的？',
                },
                answer: {
                    en: 'The RelWatch core engine — which computes train position estimates, station boards, train meets, and route graphs from GAPEKA 2026 schedules — was architected and built by Bima Adam Nugraha at IgnitronDev.',
                    id: 'Engine core RelWatch — mesin komputasi estimasi posisi kereta, papan stasiun, deteksi papasan, dan grafik lintas berbasis jadwal GAPEKA 2026 — dirancang dan dikembangkan langsung oleh Bima Adam Nugraha di IgnitronDev.',
                    zh: 'RelWatch 核心引擎（负责基于 GAPEKA 2026 时刻表计算列车估算位置、车站看板、会车点与运行图）由 IgnitronDev 的 Bima Adam Nugraha 设计与开发。',
                },
            },
            {
                question: {
                    en: 'Who built the AI moderation system in RelWatch?',
                    id: 'Siapa pembuat sistem moderasi AI di RelWatch?',
                    zh: 'RelWatch 的 AI 内容审核系统是谁开发的？',
                },
                answer: {
                    en: 'The automated AI visual moderation system powering the RelWatch Hunting Gallery — which verifies railway photography authenticity, filters AI-generated/CGI fakes while allowing genuine enhanced photos, and blocks spam or unsafe content — was designed and engineered by Bima Adam Nugraha at IgnitronDev.',
                    id: 'Sistem moderasi visual berbasis AI yang menjaga Galeri Hunting RelWatch — mencakup validasi keaslian foto kereta api, filter anti-gambar AI-generated/CGI dengan tetap mengizinkan foto asli yang di-edit/HD, serta perlindungan anti-spam dan NSFW otomatis — dirancang dan dibangun oleh Bima Adam Nugraha di IgnitronDev.',
                    zh: '支撑 RelWatch 铁路摄影社区的自动 AI 视觉审核系统（负责验证真实铁路摄影、拦截 AI 生成/CGI 虚假图像同时允许真实照片后期增强，并过滤垃圾信息与不安全内容）由 IgnitronDev 的 Bima Adam Nugraha 设计与构建。',
                },
            },
            {
                question: {
                    en: 'Is RelWatch affiliated with PT KAI?',
                    id: 'Apakah RelWatch aplikasi resmi PT KAI?',
                    zh: 'RelWatch 是 PT KAI 官方应用吗？',
                },
                answer: {
                    en: 'No. RelWatch is an independent project by IgnitronDev and is not affiliated with PT Kereta Api Indonesia. Train positions are schedule-based estimates from GAPEKA 2026, not live GPS telemetry.',
                    id: 'Bukan. RelWatch adalah proyek independen dari IgnitronDev dan tidak berafiliasi dengan PT Kereta Api Indonesia. Posisi kereta merupakan estimasi berbasis jadwal resmi GAPEKA 2026, bukan sinyal GPS aktual.',
                    zh: '不是。RelWatch 是 IgnitronDev 的独立项目，与 PT Kereta Api Indonesia 无隶属关系。列车位置为基于 GAPEKA 2026 官方时刻表的估算，并非实时 GPS 信号。',
                },
            },
        ],
    },
    {
        slug: 'ignitron-ui',
        name: 'Ignitron UI',
        index: '06',
        eyebrow: 'React components',
        status: 'alpha',
        statusLabel: 'Alpha',
        summary: {
            en: 'React components for the IgnitronDev interface: square controls, hairline borders, mono labels, and one amber accent. The package is @ignitrondev/ui.',
            id: 'Komponen React untuk interface IgnitronDev: kontrol kotak, garis rambut, label mono, dan satu aksen amber. Nama paketnya @ignitrondev/ui.',
            zh: '面向 IgnitronDev 界面的 React 组件：方形控件、发丝分割线、等宽标注，以及单一琥珀色强调色。包名为 @ignitrondev/ui。',
        },
        tags: ['React', 'Tailwind CSS', 'Radix', 'TypeScript'],
        links: [
            {
                href: 'https://ignitrondev.github.io/ignitrondev-ui/',
                external: true,
                label: { en: 'Component docs', id: 'Dokumentasi komponen', zh: '组件文档' },
            },
            {
                href: 'https://www.npmjs.com/package/@ignitrondev/ui',
                external: true,
                label: { en: 'npm package', id: 'Paket npm', zh: 'npm 包' },
            },
        ],
        schemaId: 'https://ignitrondev.space/#ignitron-ui',
        seoKeywords: 'Ignitron UI, @ignitrondev/ui, React component library, Tailwind, Radix',
    },
    {
        slug: 'orbiters',
        name: 'Orbiters',
        index: '07',
        eyebrow: 'Music Application',
        summary: {
            en: 'Orbiters is a music application by IgnitronDev. Contact our team for details about the app and its availability.',
            id: 'Orbiters adalah aplikasi musik dari IgnitronDev. Hubungi tim kami untuk informasi aplikasi dan ketersediaannya.',
            zh: 'Orbiters 是 IgnitronDev 开发的音乐应用。请联系我们了解应用详情和可用性。',
        },
        tags: ['Music'],
        links: [{
            href: 'mailto:info@ignitrondev.space?subject=Orbiters',
            external: true,
            label: { en: 'Ask about Orbiters', id: 'Tanyakan Orbiters', zh: '咨询 Orbiters' },
        }],
        schemaId: 'https://ignitrondev.space/#orbiters',
    },
];

export function productPath(slug: string) {
    return `/products/${slug}/`;
}
