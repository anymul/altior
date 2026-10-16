import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import EnquiryModal from '../components/shared/EnquiryModal';
import { ALL_ROBOTS, STEWARD_LIST, BELLMAN_LIST, AMR_FAQ } from '../data/robots';
import FAQ from '../components/shared/FAQ';
import '../styles/home.css';
import '../styles/amr.css';

const FLEET_POINTS = [
    'See where every robot is on a live floor map.',
    'Check battery, charging status and the task each robot is on.',
    'Manage Steward and Bellman robots together in one place.',
];

function Check() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

const STEP_VH = 85; // scroll distance per robot, in viewport heights

function scrollToStep(outerEl, index, count) {
    if (!outerEl) return;
    const total = outerEl.offsetHeight - window.innerHeight;
    const top = outerEl.getBoundingClientRect().top + window.scrollY + total * ((index + 0.5) / count);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}

const SERIES_COPY = {
    Steward: {
        title: 'The Steward Series',
        lede: 'Three sizes for serving food, drinks and room-service orders.',
    },
    Bellman: {
        title: 'The Bellman\u2019s Cart Series',
        lede: 'Two carts for moving guest luggage across your property.',
    },
};

function RobotShowcase({ outerRef, onQuote }) {
    const tabRefs = useRef([]);
    const [progress, setProgress] = useState(0);
    const count = ALL_ROBOTS.length;
    const active = Math.min(count - 1, Math.floor(progress * count));
    const robot = ALL_ROBOTS[active];
    const series = SERIES_COPY[robot.family];

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const el = outerRef.current;
            if (!el) return;
            const total = el.offsetHeight - window.innerHeight;
            const raw = total > 0 ? -el.getBoundingClientRect().top / total : 0;
            setProgress(Math.min(1, Math.max(0, raw)));
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [outerRef]);

    // Keep the active tab visible when the tab strip scrolls sideways (phones)
    useEffect(() => {
        const tab = tabRefs.current[active];
        const strip = tab?.parentElement;
        if (!strip || strip.scrollWidth <= strip.clientWidth) return;
        strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }, [active]);

    const handleKey = (e, i) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === count - 1 ? 0 : i + 1;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? count - 1 : i - 1;
        if (next === null) return;
        e.preventDefault();
        scrollToStep(outerRef.current, next, count);
        tabRefs.current[next]?.focus();
    };

    return (
        <section
            className="am-show"
            id="showcase"
            ref={outerRef}
            style={{ height: `${100 + (count - 1) * STEP_VH}vh` }}
        >
            <div className={`am-show-sticky ${robot.family === 'Bellman' ? 'is-bellman' : ''}`}>
                <div className="hm-wrap am-show-wrap">
                    <div className="am-show-bar">
                        <div className="am-show-title">
                            <h2>{series.title}</h2>
                            <p>{series.lede}</p>
                        </div>
                        <div className="am-tabs" role="tablist" aria-label="Robots">
                            {ALL_ROBOTS.map((r, i) => {
                                const fill = i < active ? 1 : i === active ? progress * count - active : 0;
                                return (
                                    <button
                                        key={r.id}
                                        ref={(el) => { tabRefs.current[i] = el; }}
                                        id={`tab-${r.id}`}
                                        type="button"
                                        role="tab"
                                        className="am-tab"
                                        style={{ '--fill': fill }}
                                        aria-selected={i === active}
                                        aria-controls="robot-panel"
                                        tabIndex={i === active ? 0 : -1}
                                        onClick={() => scrollToStep(outerRef.current, i, count)}
                                        onKeyDown={(e) => handleKey(e, i)}
                                    >
                                        {r.fullName}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="am-show-main" id="robot-panel" role="tabpanel" aria-labelledby={`tab-${robot.id}`}>
                        <div className="am-stage">
                            <div className="am-arch">
                                {ALL_ROBOTS.map((r, i) => (
                                    <img
                                        key={r.id}
                                        src={r.img}
                                        alt={i === active ? r.fullName : ''}
                                        className={i === active ? 'is-active' : i < active ? 'is-past' : ''}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="am-info" key={robot.id}>
                            <h3 className="am-name">{robot.fullName}</h3>
                            <p className="am-for">{robot.tagline}</p>

                            <dl className="am-specs">
                                {robot.specs.map((sp) => (
                                    <div key={sp.label}>
                                        <dt>{sp.label}</dt>
                                        <dd>{sp.value}</dd>
                                        <dd className="am-spec-sub">{sp.sub}</dd>
                                    </div>
                                ))}
                            </dl>

                            <ul className="am-features">
                                {robot.features.map((f) => (
                                    <li key={f.title}>
                                        <strong>{f.title}</strong>
                                        <span>{f.desc}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="am-buy">
                                <button type="button" className="hm-btn hm-btn-ink" onClick={() => onQuote(robot.fullName)}>
                                    Request a quote
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function CompareTable({ onSelect }) {
    const rows = [
        ['Carries', (r) => r.specs[0].value],
        ['Battery', (r) => r.specs[1].value],
        ['Screen', (r) => r.specs[2].value],
        ['Best for', (r) => r.tagline],
    ];
    return (
        <div className="am-table-wrap" role="region" aria-label="Robot comparison table" tabIndex={0}>
            <table className="am-table">
                <thead>
                    <tr>
                        <td />
                        {ALL_ROBOTS.map((r) => (
                            <th key={r.id} scope="col">
                                <button type="button" onClick={() => onSelect(r.id)}>{r.fullName}</button>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map(([label, get]) => (
                        <tr key={label}>
                            <th scope="row">{label}</th>
                            {ALL_ROBOTS.map((r) => <td key={r.id}>{get(r)}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function AMR() {
    const [quote, setQuote] = useState({ open: false, robot: ALL_ROBOTS[1].fullName });
    const showcaseRef = useRef(null);

    const openQuote = (robot) => setQuote({ open: true, robot: robot || ALL_ROBOTS[1].fullName });
    const goToRobot = (id) => {
        const i = ALL_ROBOTS.findIndex((r) => r.id === id);
        scrollToStep(showcaseRef.current, Math.max(0, i), ALL_ROBOTS.length);
    };

    return (
        <div className="hm am">
            {/* Hero */}
            <section className="hm-hero am-hero">
                <div className="hm-wrap hm-hero-grid">
                    <div className="hm-hero-copy">
                        <h1>A robot for every corner of your property.</h1>
                        <p className="hm-lede">
                            The Steward robots carry food, drinks and room-service orders. The Bellman&rsquo;s Cart robots carry guest luggage. Manage them all with NETRA.
                        </p>
                        <div className="hm-actions">
                            <button type="button" className="hm-btn hm-btn-primary" onClick={() => goToRobot(ALL_ROBOTS[0].id)}>See the robots</button>
                            <button type="button" className="hm-btn hm-btn-ghost" onClick={() => openQuote()}>Request a quote</button>
                        </div>
                    </div>

                    <div className="am-duo">
                        <button type="button" className="am-duo-item am-rise-1" onClick={() => goToRobot(STEWARD_LIST[0].id)}>
                            <div className="am-duo-arch tall">
                                <img src="/steward-core-md.webp" alt="" width="781" height="1000" fetchPriority="high" decoding="async" />
                            </div>
                            <span>The Steward Series</span>
                        </button>
                        <button type="button" className="am-duo-item am-rise-2" onClick={() => goToRobot(BELLMAN_LIST[0].id)}>
                            <div className="am-duo-arch">
                                <img src="/bellman-prime-md.webp" alt="" width="668" height="1000" fetchPriority="high" decoding="async" />
                            </div>
                            <span>The Bellman&rsquo;s Cart Series</span>
                        </button>
                    </div>
                </div>

                <div className="hm-wrap">
                    <ul className="hm-facts">
                        <li>
                            <strong>15 kg to 450 kg</strong>
                            <span>Carrying range, from food trays to heavy luggage</span>
                        </li>
                        <li>
                            <strong>8 to 22 hours</strong>
                            <span>Battery per charge across the range</span>
                        </li>
                        <li>
                            <strong>Managed by NETRA</strong>
                            <span>One platform for every Steward and Bellman robot</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Pinned showcase: scroll steps through the five robots */}
            <RobotShowcase outerRef={showcaseRef} onQuote={openQuote} />

            {/* Compare */}
            <section className="hm-section" id="compare">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Compare all five robots.</h2>
                    <CompareTable onSelect={goToRobot} />
                </div>
            </section>

            {/* NETRA */}
            <section className="hm-section hm-on-ink">
                <div className="hm-wrap hm-dash-grid">
                    <div className="hm-dash-copy">
                        <h2 className="hm-h2">Meet NETRA.</h2>
                        <p className="hm-lede">
                            Network Engine for Telemetry and Robotic Administration. NETRA shows your whole team of robots, so a manager always knows what is moving and what is waiting.
                        </p>
                        <ul className="hm-checks">
                            {FLEET_POINTS.map((p) => (
                                <li key={p}><Check /><span>{p}</span></li>
                            ))}
                        </ul>
                    </div>
                    <div className="hm-frame">
                        <img src="/dashboard.webp" alt="NETRA dashboard with a live floor map, task feed and fleet analytics" loading="lazy" />
                    </div>
                </div>
            </section>

            <FAQ items={AMR_FAQ} title="Choosing the right robot." />

            {/* Quote CTA */}
            <section className="hm-section hm-cta">
                <div className="hm-wrap hm-cta-grid">
                    <h2 className="hm-h2">Not sure which robot fits your property?</h2>
                    <div className="am-cta-side">
                        <p className="hm-lede">
                            Tell us about your hotel or restaurant. We will recommend the right robots, send a quote and set up a demo.
                        </p>
                        <div className="hm-actions">
                            <button type="button" className="hm-btn hm-btn-ink" onClick={() => openQuote()}>Request a quote</button>
                            <Link to="/contact" className="am-btn-outline">Talk to the team</Link>
                        </div>
                    </div>
                </div>
            </section>

            <EnquiryModal
                isOpen={quote.open}
                onClose={() => setQuote((q) => ({ ...q, open: false }))}
                robots={ALL_ROBOTS}
                initialRobot={quote.robot}
            />
        </div>
    );
}
