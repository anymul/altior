// Single source of truth for the robot range: used by the pages, the structured data and the FAQs.

export const STEWARDS = [
    {
        id: 'steward-mini',
        family: 'Steward',
        name: 'Mini',
        tagline: 'Family resorts and quick errands',
        specs: [
            { label: 'Carries', value: '15–20 kg', sub: '2–3 fixed trays' },
            { label: 'Battery', value: '8–10 hrs', sub: 'Per charge' },
            { label: 'Screen', value: '8" touch', sub: 'Command center' },
        ],
        features: [
            { title: 'Kid-friendly companion mode', desc: 'Best for assisting clients under 12.' },
            { title: 'Fast safety stops', desc: 'Redundant sensors keep the user safe.' },
            { title: 'Short errand runs', desc: 'Fetching and delivering for about 8 hours.' },
        ],
        img: '/steward-mini-md.webp',
    },
    {
        id: 'steward-core',
        family: 'Steward',
        name: 'Core',
        tagline: 'High-volume dining and room service',
        specs: [
            { label: 'Carries', value: '30–40 kg', sub: '4 weight-sensor trays' },
            { label: 'Battery', value: '12–14 hrs', sub: 'Quick-swap system' },
            { label: 'Screen', value: '10" bionic', sub: 'AI voice and haptics' },
        ],
        features: [
            { title: 'Spill-free suspension', desc: 'Smart trays for heavy loads.' },
            { title: 'Heated trays', desc: 'Keep the food hot.' },
            { title: 'Room service', desc: 'Delivers room-service items like linens and utensils along with food and beverages.' },
        ],
        img: '/steward-core-md.webp',
    },
    {
        id: 'steward-ultra',
        family: 'Steward',
        name: 'Ultra',
        tagline: 'Multi-floor luxury hotels and banquets',
        specs: [
            { label: 'Carries', value: '55–65 kg', sub: 'Enclosed secure cabins' },
            { label: 'Battery', value: '~22 hrs', sub: 'Continuous operation' },
            { label: 'Screen', value: '18.5" dual', sub: 'Multi-lingual concierge' },
        ],
        features: [
            { title: 'Two-hour climate control', desc: 'Holds food and drinks at serving temperature for up to two hours.' },
            { title: 'Whisper-quiet drive', desc: 'Dampers keep every move quiet.' },
            { title: 'Banquet-ready', desc: 'Built for bustling, crowded environments.' },
        ],
        img: '/steward-ultra-md.webp',
    },
];

export const BELLMANS = [
    {
        id: 'bellman-prime',
        family: 'Bellman',
        name: 'Prime',
        tagline: 'Boutique and business hotels',
        specs: [
            { label: 'Carries', value: '150 kg', sub: '2–3 checked bags plus carry-ons' },
            { label: 'Battery', value: '8–10 hrs', sub: 'Active service' },
            { label: 'Screen', value: '8" touch', sub: 'Control console' },
        ],
        features: [
            { title: 'Rigid body', desc: 'Metal-reinforced chassis.' },
            { title: 'Pedestrian safety braking', desc: 'A redundant set of sensors to ferry heavy loads safely.' },
            { title: 'Fast set-up', desc: 'Just map and use.' },
        ],
        img: '/bellman-prime-md.webp',
    },
    {
        id: 'bellman-elite',
        family: 'Bellman',
        name: 'Elite',
        tagline: 'Luxury resorts and convention properties',
        specs: [
            { label: 'Carries', value: '450 kg', sub: '5–8 heavy trunks and sports gear' },
            { label: 'Battery', value: '12–16 hrs', sub: 'Rapid fast-charging' },
            { label: 'Screen', value: '10" command', sub: 'Multi-lingual core' },
        ],
        features: [
            { title: 'Classic Bellman frame', desc: 'Royal and regal, simply a classic.' },
            { title: 'Elevator integration', desc: 'Integrates with a Wi-Fi lift.' },
            { title: 'Corridor awareness', desc: 'Reinforced mapping ensures safe transit.' },
        ],
        img: '/bellman-elite-md.webp',
    },
];

export const ALL_ROBOTS = [...STEWARDS, ...BELLMANS].map((r) => ({ ...r, fullName: `${r.family} ${r.name}` }));
export const STEWARD_LIST = ALL_ROBOTS.filter((r) => r.family === 'Steward');
export const BELLMAN_LIST = ALL_ROBOTS.filter((r) => r.family === 'Bellman');

export const HOME_FAQ = [
    {
        q: 'What does Altior Studios make?',
        a: 'Altior Studios is a deep tech company currently specializing in robotics. We build autonomous service robots for hotels and restaurants. The Steward series carries food, drinks and room-service orders, and the Bellman\u2019s Cart series carries guest luggage. All of them are managed together from NETRA, our robot management platform.',
    },
    {
        q: 'How quickly does a robot pay for itself?',
        a: 'Our typical estimate is 9 to 11 months, depending on your staffing costs. The savings calculator on the home page lets you test your own salaries, hiring costs and staff turnover.',
    },
    {
        q: 'Are the robots safe around guests?',
        a: 'The robots use redundant LiDAR, ultrasonics and 3D vision to avoid contact with people, and operators keep hardware-level emergency overrides.',
    },
    {
        q: 'How much do the robots cost?',
        a: 'It depends on the robot and how many you need. Fill the demo form below and we will send you a quote.',
    },
    {
        q: 'How do I book a demo?',
        a: 'Fill the demo form below.',
    },
];

export const AMR_FAQ = [
    {
        q: 'Which robot should I choose for a restaurant or hotel?',
        a: 'Steward Core suits high-volume dining and room service. Steward Mini suits family resorts and quick errands, and Steward Ultra suits multi-floor luxury hotels and banquets. For luggage, Bellman Prime suits boutique and business hotels and Bellman Elite suits large resorts and convention properties.',
    },
    {
        q: 'How much can each robot carry?',
        a: 'Steward Mini carries 15\u201320 kg, Steward Core 30\u201340 kg and Steward Ultra 55\u201365 kg. Bellman Prime carries 150 kg and Bellman Elite carries 450 kg.',
    },
    {
        q: 'How long does the battery last?',
        a: 'Steward Mini and Bellman Prime run 8\u201310 hours per charge. Steward Core runs 12\u201314 hours, Bellman Elite 12\u201316 hours, and Steward Ultra about 22 hours.',
    },
    {
        q: 'Can I manage several robots together?',
        a: 'Yes. NETRA, which stands for Network Engine for Telemetry and Robotic Administration, shows every Steward and Bellman robot on a live floor map, with battery, charging status and the current task for each one.',
    },
    {
        q: 'How do I get a quote?',
        a: 'Press Request a quote on any robot, choose one or more robots and how many of each you need, and tell us about your property. We will send a quote and schedule a demo.',
    },
];
