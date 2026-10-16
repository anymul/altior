import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import '../styles/pages.css';

const TYPES = [
    {
        title: 'Hotels',
        desc: 'Room service, banquet food and guest luggage moved between floors without tying up your team.',
        robots: [['Steward Ultra', '/amr'], ['Bellman Prime', '/amr']],
    },
    {
        title: 'Restaurants and banquet halls',
        desc: 'Heavy trays out, dirty plates back, on every shift and without back pain.',
        robots: [['Steward Core', '/amr'], ['Steward Mini', '/amr']],
    },
    {
        title: 'Resorts and convention centers',
        desc: 'Long distances, heavy loads and large events handled by robots built for scale.',
        robots: [['Bellman Elite', '/amr'], ['Steward Ultra', '/amr']],
    },
];

export default function Customers() {
    return (
        <div className="hm">
            <section className="pg-hero">
                <div className="hm-wrap">
                    <h1>Be one of our first customers.</h1>
                    <p className="hm-lede">
                        We are working with hotels and restaurants on early deployments. Book a demo to see what a Steward or Bellman robot would do on your floor.
                    </p>
                    <div className="hm-actions">
                        <Link to="/contact" className="hm-btn hm-btn-primary">Book a demo</Link>
                        <Link to="/amr" className="hm-btn hm-btn-ghost">See the robots</Link>
                    </div>
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Who our robots are built for.</h2>
                    <div className="pg-types">
                        {TYPES.map((t) => (
                            <div key={t.title}>
                                <h3>{t.title}</h3>
                                <p>{t.desc}</p>
                                <p>
                                    {t.robots.map(([name, to], i) => (
                                        <React.Fragment key={name}>
                                            {i > 0 && ', '}
                                            <Link to={to}>{name}</Link>
                                        </React.Fragment>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="hm-section hm-on-ink">
                <div className="hm-wrap pg-split even">
                    <h2 className="hm-h2">See the savings before you commit.</h2>
                    <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
                        <p className="hm-lede">
                            Use the savings calculator on the home page to estimate how quickly a robot pays for itself in your property.
                        </p>
                        <Link to="/" className="hm-btn hm-btn-primary">Open the calculator</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
