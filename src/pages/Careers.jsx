import React, { useState } from 'react';
import '../styles/home.css';
import '../styles/pages.css';

const OPEN_ROLES = [
    {
        id: 'digital-marketing',
        title: 'Digital Marketing Specialist',
        dept: 'Growth',
        type: 'Full-time',
        location: 'Remote / India',
        desc: 'Drive awareness and demand for Altior’s robotics and software portfolio across digital channels. Own campaigns, content strategy and performance analytics.',
        skills: ['Performance marketing', 'SEO/SEM', 'Content strategy', 'Analytics'],
    },
    {
        id: 'web-development',
        title: 'Web Development Specialist',
        dept: 'Engineering',
        type: 'Full-time',
        location: 'Remote / India',
        desc: 'Build and maintain the public web presence of Altior and its subsidiaries. Own the frontend stack, performance and integration with internal systems.',
        skills: ['React', 'TypeScript', 'Node.js', 'UI engineering'],
    },
    {
        id: 'design',
        title: 'Design Specialist',
        dept: 'Brand',
        type: 'Full-time',
        location: 'Remote / India',
        desc: 'Shape the visual identity of Altior across brand, product and communications. From system design to motion, you own the craft of how we look and feel.',
        skills: ['Brand identity', 'UI/UX', 'Motion design', 'Figma'],
    },
];

const SHOW_OPENINGS = false; // flip to true to bring back the open roles and the apply sections

const VALUES = [
    { title: 'Move with urgency', desc: 'We operate like the machines we build, with precision and speed and no wasted cycles.' },
    { title: 'Own the outcome', desc: 'Everyone is accountable end to end. We ship, we learn and we iterate without waiting for permission.' },
    { title: 'Build for the long term', desc: 'Every system we build, whether code, hardware or culture, is designed to last.' },
];

const PERKS = [
    'High ownership: no hand-holding, all impact',
    'A huge emphasis on being inter-disciplinary',
    'Real robot deployments from day one, with little to no time in simulation',
];

function Role({ role }) {
    const [open, setOpen] = useState(false);
    const panelId = `role-${role.id}`;
    return (
        <li className="pg-role">
            <button
                type="button"
                className="pg-role-btn"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((o) => !o)}
            >
                <span>
                    <span className="pg-role-title">{role.title}</span>
                    <span className="pg-role-meta">{role.dept} &middot; {role.type} &middot; {role.location}</span>
                </span>
                <span className="pg-plus" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </span>
            </button>
            <div id={panelId} role="region" aria-label={role.title} className={`pg-role-body ${open ? 'is-open' : ''}`}>
                <div className="pg-role-inner">
                    <div>
                        <p>{role.desc}</p>
                        <ul className="pg-skills">
                            {role.skills.map((s) => <li key={s}>{s}</li>)}
                        </ul>
                        <a
                            className="hm-btn hm-btn-ink"
                            href={`mailto:contact@thealtiorstudio.com?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                            tabIndex={open ? 0 : -1}
                        >
                            Apply for this role
                        </a>
                    </div>
                </div>
            </div>
        </li>
    );
}

export default function Careers() {
    return (
        <div className="hm">
            <section className="pg-hero">
                <div className="hm-wrap">
                    <h1>Build robots, build the future.</h1>
                    <p className="hm-lede">
                        We are looking for top-grade talent with hunger for challenge, not work.
                    </p>
                    {SHOW_OPENINGS && (
                        <div className="hm-actions">
                            <a href="#roles" className="hm-btn hm-btn-primary">See open roles</a>
                        </div>
                    )}
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap pg-split even">
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <h2 className="hm-h2">Great workplaces are made by Great People.</h2>
                        <div className="pg-prose">
                            <p>We hire slowly, selectively and categorically.</p>
                        </div>
                        <ul className="hm-checks">
                            {PERKS.map((p) => (
                                <li key={p}>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span>{p}</span>
                                </li>
                            ))}
                            <li>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>
                                    <span className="sr-only">Not a team, a family.</span>
                                    <span aria-hidden="true"><s className="careers-strike">Team</s> <strong>Family</strong></span>
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div className="pg-arch-photo">
                        <img src="/navigation.webp" alt="A Steward robot steering around guests in a hotel lobby" loading="lazy" />
                    </div>
                </div>
            </section>

            <section className="hm-section hm-on-ink">
                <div className="hm-wrap">
                    <h2 className="hm-h2">What we stand for.</h2>
                    <ul className="pg-rows" style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}>
                        {VALUES.map((v) => (
                            <li key={v.title}>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {SHOW_OPENINGS && (
                <>
            <section className="hm-section" id="roles">
                <div className="hm-wrap">
                    <div className="pg-split" style={{ marginBottom: 'clamp(28px, 4vw, 48px)' }}>
                        <h2 className="hm-h2">Roles we are hiring for.</h2>
                        <p className="hm-lede">
                            Technical, engineering and operations roles are handled directly by our internal committee. Write to{' '}
                            <a href="mailto:contact@thealtiorstudio.com" style={{ color: 'var(--ink)', fontWeight: 600 }}>contact@thealtiorstudio.com</a> to ask about them.
                        </p>
                    </div>
                    <ul>
                        {OPEN_ROLES.map((r) => <Role key={r.id} role={r} />)}
                    </ul>
                </div>
            </section>

            <section className="hm-section hm-cta">
                <div className="hm-wrap hm-cta-grid">
                    <h2 className="hm-h2">Do not see your role? Write to us.</h2>
                    <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
                        <p className="hm-lede">
                            If you are exceptional at what you do and believe in what we are building, we want to hear from you, whether or not a role is listed.
                        </p>
                        <a href="mailto:contact@thealtiorstudio.com" className="hm-btn hm-btn-ink">contact@thealtiorstudio.com</a>
                    </div>
                </div>
            </section>
                </>
            )}
        </div>
    );
}
