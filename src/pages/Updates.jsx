import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import '../styles/pages.css';

const AWARDS = [
    {
        tone: 'ink wide',
        kind: 'Grant',
        when: '2025',
        name: 'NIDHI PRAYAS',
        logo: '/logos/nidhi-prayas.png',
        desc: 'Received the NIDHI PRAYAS Grant for prototype development.',
    },
    {
        tone: 'sand narrow',
        kind: 'Bootcamp',
        when: '2026',
        name: 'Bharat Innovates',
        logo: '/logos/bharat-innovates.png',
        desc: 'Took part in the national-level bootcamp at IIT Bombay.',
    },
    {
        tone: 'deep feature',
        kind: 'Programme',
        when: 'Member',
        name: 'NVIDIA Inception',
        logo: '/logos/nvidia.svg',
        desc: 'Altior Studios is part of the NVIDIA Inception programme, which supports startups building with AI and accelerated computing.',
    },
];

const SUBJECT = encodeURIComponent('Keep me updated');

export default function Updates() {
    return (
        <div className="hm">
            <section className="pg-hero">
                <div className="hm-wrap">
                    <h1>Backed by grants and national programmes.</h1>
                    <p className="hm-lede">
                        Recognition for Altior Studios from government, IIT Bombay and global technology programmes.
                    </p>
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap">
                    <ul className="pg-board" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        {AWARDS.map((a) => (
                            <li key={a.name} className={`pg-tile ${a.tone}`}>
                                <span className="pg-tile-logo" style={{ '--logo': `url(${a.logo})` }} aria-hidden="true" />
                                <div className="pg-tile-top">
                                    <span className="pg-tile-kind">{a.kind}</span>
                                    <span>{a.when}</span>
                                </div>
                                <div>
                                    <h2 className="pg-tile-name">{a.name}</h2>
                                    <p className="pg-tile-desc">{a.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="hm-section hm-cta">
                <div className="hm-wrap hm-cta-grid">
                    <h2 className="hm-h2">Hear about our next announcement.</h2>
                    <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
                        <p className="hm-lede">Email us and we will keep you posted on new releases and milestones.</p>
                        <div className="hm-actions">
                            <a href={`mailto:contact@thealtiorstudio.com?subject=${SUBJECT}`} className="hm-btn hm-btn-ink">Email me updates</a>
                            <Link to="/amr" className="pg-btn-outline">See the robots</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
