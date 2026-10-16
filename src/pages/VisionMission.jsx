import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import '../styles/pages.css';

const PILLARS = [
    {
        title: 'Human-first automation',
        desc: 'Every system we build is designed to elevate the humans working alongside it, not replace them.',
    },
    {
        title: 'No rebuilding your property',
        desc: 'Our robots work in your existing space without QR codes, floor modifications or costly retrofitting.',
    },
    {
        title: 'Open integration',
        desc: 'NETRA, our robot management platform, exposes a full REST API, so our robots fit into your existing software.',
    },
];

const ROADMAP = [
    {
        year: '2026',
        status: 'Done',
        title: 'Altior Studios established',
        desc: 'We set out to build robots that take the heavy lifting off the people who serve guests and run facilities.',
    },
    {
        year: 'End of 2026',
        status: 'In progress',
        title: 'Our first AMR',
        desc: 'The first autonomous mobile robot from Altior Studios, with intelligent routing and mapping that needs no changes to your property.',
        current: true,
    },
    {
        year: 'Next',
        status: 'Planned',
        title: 'Fleet orchestration with NETRA',
        desc: 'NETRA, our central control layer, coordinates many robots at once and plugs into existing WMS and ERP systems through its API.',
    },
    {
        year: 'Then',
        status: 'Planned',
        title: 'Mobile manipulation',
        desc: 'Robotic arms on our mobile bases for autonomous picking and handling in unstructured environments, starting with an early-access pilot program.',
    },
    {
        year: 'Later',
        status: 'Planned',
        title: 'Facility-wide autonomy',
        desc: 'Full interoperability across different robotics platforms, making Altior Studios the standard operating system for how things move through a facility.',
    },
];

export default function VisionMission() {
    return (
        <div className="hm">
            <section className="pg-hero">
                <div className="hm-wrap">
                    <h1>Elevating human potential through autonomy.</h1>
                    <p className="hm-lede">
                        We build the robotics infrastructure that connects what a business intends to happen with what physically happens on its floors.
                    </p>
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap pg-split">
                    <h2 className="hm-h2">Machines for the heavy lifting. People for the rest.</h2>
                    <div className="pg-prose">
                        <p>
                            By automating the repetitive and physically demanding tasks of industry, we unlock the true potential of the human workforce. Moving things from place to place is a job for machines, which lets people focus on strategy, oversight and care.
                        </p>
                        <p>
                            Altior Studios exists to bridge the gap between operational intent and physical execution. We are building the foundational robotics infrastructure for the modern, automated facility.
                        </p>
                    </div>
                </div>
            </section>

            <section className="hm-section hm-on-marble-2">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Principles we build on.</h2>
                    <ul className="pg-rows" style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}>
                        {PILLARS.map((p) => (
                            <li key={p.title}>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="hm-section hm-on-ink">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Where we are and where we are going.</h2>
                    <ol className="pg-timeline" style={{ margin: 'clamp(28px, 4vw, 48px) 0 0', padding: 0, listStyle: 'none' }}>
                        {ROADMAP.map((r) => (
                            <li key={r.year} className={r.current ? 'is-current' : ''}>
                                <div className="pg-year">{r.year}</div>
                                <div>
                                    <h3>{r.title}</h3>
                                    <p>{r.desc}</p>
                                </div>
                                <span className="pg-chip">{r.status}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="hm-section hm-cta">
                <div className="hm-wrap hm-cta-grid">
                    <h2 className="hm-h2">See the robots we have built so far.</h2>
                    <div className="hm-actions" style={{ alignSelf: 'center' }}>
                        <Link to="/amr" className="hm-btn hm-btn-ink">Explore the robots</Link>
                        <Link to="/careers" className="pg-btn-outline">Work with us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
