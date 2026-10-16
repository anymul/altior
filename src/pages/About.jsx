import React, { useEffect, useRef, useState } from 'react';
import '../styles/home.css';
import '../styles/pages.css';

const MISSION = 'Entrusting the loop of labor to machines, so the human mind can address its highest calling: Creation.';

const STORY = [
    {
        text: 'The human brain is the most complex processor in the known universe. It is a biological miracle designed for empathy, abstract reasoning, and rigorous innovation.',
        label: 'The human mind',
    },
    {
        text: 'Yet, for centuries, we have utilized this infinite potential for finite tasks—waiting tables, moving crates, and repetitive assembly. We believe this is an error in civilization’s architecture.',
        label: 'Finite tasks',
    },
    {
        text: 'A human being is a servant of nature and a vessel for creativity, not a mechanism for logistics.',
        label: 'A vessel for creativity',
        big: true,
    },
    {
        text: 'At Altior Studios, our mission is to correct this imbalance. We build robots to handle the friction of physical existence, liberating humanity to focus on what actually matters: building a better world.',
        label: 'Our mission',
    },
];

const FOUNDERS = [
    { name: 'Malhar Karade', initials: 'MK', photo: '/cofounder-malhar.webp', role: 'Co-founder and CEO' },
    { name: 'Anmol Kumar', initials: 'AK', photo: '/cofounder-anmol.webp', role: 'Co-founder and CDO' },
];

// ── Dot field: the same dots rearrange themselves for each part of the story ──
const DOTS = 56;
const C = 300; // centre of the 600 x 600 stage

function layoutMind(i) {
    // sunflower spiral: dense, organic, many connections
    const a = i * 2.39996;
    const r = Math.sqrt(i + 1) * 31;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
}
function layoutTasks(i) {
    // rigid grid of identical tasks
    const cols = 8;
    const col = i % cols;
    const row = Math.floor(i / cols);
    return [C + (col - (cols - 1) / 2) * 52, C + (row - 3) * 52];
}
function layoutVessel(i) {
    // the arch: two straight sides and a semicircle on top
    const R = 130;
    const side = 190;
    const perimeter = 2 * side + Math.PI * R;
    const s = (i / DOTS) * perimeter;
    if (s < side) return [C - R, C + side - s];
    if (s < side + Math.PI * R) {
        const a = Math.PI - (s - side) / R;
        return [C + R * Math.cos(a), C - R * Math.sin(a)];
    }
    return [C + R, C + (s - side - Math.PI * R)];
}
function layoutLoop(i) {
    // a loop around the centre, where the robot stands
    const a = (i / DOTS) * Math.PI * 2 - Math.PI / 2;
    return [C + 225 * Math.cos(a), C + 225 * Math.sin(a)];
}
const LAYOUTS = [layoutMind, layoutTasks, layoutVessel, layoutLoop];
const POSITIONS = LAYOUTS.map((fn) => Array.from({ length: DOTS }, (_, i) => fn(i).map((n) => Math.round(n * 10) / 10)));

const STEP_VH = 90;

function Story() {
    const outerRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const count = STORY.length;
    const active = Math.min(count - 1, Math.floor(progress * count));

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
    }, []);

    const goTo = (i) => {
        const el = outerRef.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const top = el.getBoundingClientRect().top + window.scrollY + total * ((i + 0.5) / count);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <section className="ab-story" ref={outerRef} style={{ height: `${100 + (count - 1) * STEP_VH}vh` }} aria-label="What we stand for">
            <div className="ab-story-sticky">
                <div className="hm-wrap ab-story-grid">
                    <div className="ab-stage" aria-hidden="true">
                        <svg viewBox="0 0 600 600" className={`ab-dots step-${active}`}>
                            {POSITIONS[active].map(([x, y], i) => (
                                <circle
                                    key={i}
                                    r="7"
                                    cx="0"
                                    cy="0"
                                    style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${i * 9}ms` }}
                                />
                            ))}
                        </svg>
                        <img
                            className={`ab-stage-robot ${active === 3 ? 'is-on' : ''}`}
                            src="/steward-ultra-md.webp"
                            alt=""
                            width="759"
                            height="1000"
                            loading="lazy"
                        />
                    </div>

                    <div className="ab-copy">
                        <div className="ab-rail" role="tablist" aria-label="Story steps">
                            {STORY.map((s, i) => (
                                <button
                                    key={s.label}
                                    type="button"
                                    role="tab"
                                    aria-selected={i === active}
                                    aria-label={s.label}
                                    className="ab-rail-seg"
                                    style={{ '--fill': i < active ? 1 : i === active ? progress * count - active : 0 }}
                                    onClick={() => goTo(i)}
                                />
                            ))}
                        </div>
                        <div className="ab-statements">
                            {STORY.map((s, i) => (
                                <p
                                    key={s.label}
                                    className={`ab-statement ${s.big ? 'is-big' : ''} ${i === active ? 'is-active' : ''}`}
                                    aria-hidden={i === active ? undefined : 'true'}
                                >
                                    {s.text}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Loop() {
    return (
        <div className="ab-loop" aria-hidden="true">
            <svg viewBox="0 0 400 400">
                <circle className="ab-loop-ring" cx="200" cy="200" r="168" pathLength="1" />
                <circle className="ab-loop-ring faint" cx="200" cy="200" r="124" pathLength="1" />
                <g className="ab-orbit">
                    <circle cx="368" cy="200" r="8" />
                </g>
                <g className="ab-orbit reverse">
                    <circle cx="76" cy="200" r="5" />
                </g>
            </svg>
            <img src="/logo-mark.png" alt="" width="472" height="384" />
        </div>
    );
}

export default function About() {
    const words = MISSION.split(' ');
    return (
        <div className="hm">
            <section className="pg-hero ab-hero">
                <div className="hm-wrap ab-hero-grid">
                    <h1 aria-label={MISSION}>
                        {words.map((w, i) => (
                            <React.Fragment key={i}>
                                <span className="hm-word" aria-hidden="true"><span style={{ '--i': i }}>{w}</span></span>
                                {i < words.length - 1 ? ' ' : null}
                            </React.Fragment>
                        ))}
                    </h1>
                    <Loop />
                </div>
            </section>

            <Story />

            <section className="hm-section pg-quote">
                <div className="hm-wrap">
                    <blockquote>Liberating humanity to focus on building a better world.</blockquote>
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap">
                    <h2 className="hm-h2">The people behind Altior.</h2>
                    <ul className="ab-founders">
                        {FOUNDERS.map((f) => (
                            <li key={f.name}>
                                <div className="ab-avatar">
                                    <img src={f.photo} alt={`${f.name}, ${f.role}`} width="1086" height="1448" loading="lazy" />
                                </div>
                                <div className="ab-founder-text">
                                    <h3>{f.name}</h3>
                                    <p>{f.role}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
