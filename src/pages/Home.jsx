import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ROICalculator from './components/ROICalculator';
import FAQ from '../components/shared/FAQ';
import { useFormSubmit, FALLBACK_EMAIL } from '../lib/web3forms';
import { STEWARD_LIST, BELLMAN_LIST, HOME_FAQ } from '../data/robots';
import '../styles/home.css';

const HEADLINE = 'Your staff should greet guests, not haul trays.';

function AnimatedHeadline() {
    const words = HEADLINE.split(' ');
    return (
        <h1 aria-label={HEADLINE}>
            {words.map((w, i) => (
                <React.Fragment key={i}>
                    <span className="hm-word" aria-hidden="true"><span style={{ '--i': i }}>{w}</span></span>
                    {i < words.length - 1 ? ' ' : null}
                </React.Fragment>
            ))}
        </h1>
    );
}

const PROBLEMS = [
    {
        title: 'Every resignation resets your training',
        desc: 'Each time a waiter or housekeeper leaves, you lose the money and weeks you spent training them, and start again with someone new.',
    },
    {
        title: 'Heavy trays wear your team down',
        desc: 'Carrying thalis, clearing banquets and pushing room-service carts for 12 hours causes back pain and pushes good people to quit.',
    },
    {
        title: 'One late-night absence slows the whole floor',
        desc: 'When someone takes sudden leave, service slows and guests leave bad reviews.',
    },
];

const FEATURES = [
    {
        id: 'safety',
        title: 'Enclosed wheels',
        desc: 'The wheels sit completely inside the body. Nothing slips or traps dirt, so it stays safe on wet kitchen floors and hotel carpets.',
        img: '/base.webp',
        alt: 'Close-up of the robot base with its enclosed wheels on a wet floor',
    },
    {
        id: 'capacity',
        title: 'Heavy loads',
        desc: 'Carries large room-service orders, bulk catering food or dozens of dirty plates in a single trip.',
        img: '/capacity.webp',
        alt: 'Robot with shelves loaded with covered dishes, bowls and plates',
    },
    {
        id: 'navigation',
        title: 'Smart paths',
        desc: 'Moves around tables, guest luggage and walking customers without bumping into them.',
        img: '/navigation.webp',
        alt: 'Robot steering around a guest with a suitcase in a hotel lobby',
    },
];

const toTile = (r) => ({ name: r.fullName, for: r.tagline, load: r.specs[0].value, img: r.img });
const STEWARDS = STEWARD_LIST.map(toTile);
const BELLMANS = BELLMAN_LIST.map(toTile);

const DASHBOARD_POINTS = [
    'See where every robot is on a live floor map.',
    'Check battery, charging status and the task each robot is on.',
    'Get an alert the moment something needs a person.',
];

const OWNER_BENEFITS = [
    'Get your money back in 9 to 11 months.',
    'Stop paying for constant hiring and training.',
    'Deliver food and room service faster, and earn better guest reviews.',
];

const STAFF_BENEFITS = [
    'No more body pain from hauling heavy trays and carts.',
    'More time to talk to guests and give personal service.',
    'Unburdened staff stay in their jobs longer.',
];

function Check() {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function CheckList({ items }) {
    return (
        <ul className="hm-checks">
            {items.map((item) => (
                <li key={item}>
                    <Check />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

function ScrollFeatures() {
    const outerRef = useRef(null);
    const tabRefs = useRef([]);
    const [progress, setProgress] = useState(0);
    const count = FEATURES.length;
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

    const handleKey = (e, i) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === count - 1 ? 0 : i + 1;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? count - 1 : i - 1;
        if (next === null) return;
        e.preventDefault();
        goTo(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <section className="hm-on-ink hm-scroll" ref={outerRef}>
            <div className="hm-scroll-sticky">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Built for busy kitchens and hotel corridors.</h2>
                    <p className="hm-lede hm-scroll-lede">
                        The robot does not replace your staff. It carries the heavy weight so your team stays fresh, polite and energetic.
                    </p>

                    <div className="hm-tabs-grid">
                        <div className="hm-photo" id="feature-panel" role="tabpanel" aria-labelledby={`feature-tab-${FEATURES[active].id}`}>
                            {FEATURES.map((f, i) => (
                                <img
                                    key={f.id}
                                    src={f.img}
                                    alt={i === active ? f.alt : ''}
                                    className={i === active ? 'is-active' : ''}
                                />
                            ))}
                        </div>

                        <div className="hm-tablist" role="tablist" aria-label="Robot features">
                            {FEATURES.map((f, i) => {
                                const fill = i < active ? 1 : i === active ? progress * count - active : 0;
                                return (
                                    <button
                                        key={f.id}
                                        id={`feature-tab-${f.id}`}
                                        ref={(el) => { tabRefs.current[i] = el; }}
                                        type="button"
                                        role="tab"
                                        className="hm-tab"
                                        style={{ '--fill': fill }}
                                        aria-selected={i === active}
                                        aria-controls="feature-panel"
                                        tabIndex={i === active ? 0 : -1}
                                        onClick={() => goTo(i)}
                                        onKeyDown={(e) => handleKey(e, i)}
                                    >
                                        <span className="hm-tab-title">{f.title}</span>
                                        <span className="hm-tab-body"><span>{f.desc}</span></span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ProductTile({ product, family }) {
    return (
        <Link to="/amr" className={`hm-product ${family}`}>
            <div className="hm-product-img">
                <img src={product.img} alt={product.name} loading="lazy" />
            </div>
            <div className="hm-product-body">
                <div className="hm-product-name">{product.name}</div>
                <div className="hm-product-for">{product.for}</div>
                <div className="hm-product-meta">
                    <span>Carries <b>{product.load}</b></span>
                </div>
            </div>
        </Link>
    );
}

export default function Home() {
    const [showROI, setShowROI] = useState(false);
    const demo = useFormSubmit('demo');
    const [form, setForm] = useState({ name: '', phone: '', property: '', city: '' });
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => demo.submit(e, () => ({
        subject: `Demo request: ${form.property}, ${form.city}`,
        fields: { name: form.name, phone: form.phone, property: form.property, city: form.city },
    }));

    return (
        <div className="hm">
            {/* Hero */}
            <section className="hm-hero">
                <div className="hm-wrap hm-hero-grid">
                    <div className="hm-hero-copy">
                        <AnimatedHeadline />
                        <p className="hm-lede">
                            Altior service robots carry room-service orders, banquet food and dirty plates through Indian hotels and restaurants, so your team can focus on the people they serve.
                        </p>
                        <div className="hm-actions">
                            <button type="button" className="hm-btn hm-btn-primary" onClick={() => setShowROI(true)}>
                                Calculate your savings
                            </button>
                            <a href="#fleet" className="hm-btn hm-btn-ghost">See the robots</a>
                        </div>
                    </div>

                    <div className="hm-stage" aria-hidden="true">
                        <div className="hm-halo" />
                        <div className="hm-parallax">
                            <div className="hm-arch" />
                            <svg className="hm-arch-line" viewBox="0 0 460 586">
                                <path pathLength="1" d="M15.6 586 V202.4 A214.4 214.4 0 0 1 444.4 202.4 V586" />
                            </svg>
                        </div>
                        <svg className="hm-route" viewBox="0 0 460 586">
                            <path pathLength="1" d="M20 520 C 120 590, 310 585, 345 470 S 440 270, 440 150" />
                            <circle className="start" cx="20" cy="520" r="6" />
                            <circle className="end" cx="440" cy="150" r="6" />
                        </svg>
                        <div className="hm-robot-layer">
                            <img className="hm-robot" src="/steward-ultra-md.webp" alt="" width="759" height="1000" fetchPriority="high" decoding="async" />
                        </div>
                        <div className="hm-glow" />
                        <span className="hm-route-label start">Kitchen</span>
                        <span className="hm-route-label end">Room 412</span>
                    </div>
                </div>

                <div className="hm-wrap">
                    <ul className="hm-facts">
                        <li>
                            <strong>Pays back in 9–11 months</strong>
                            <span>Typical return on a Steward or Bellman robot</span>
                        </li>
                        <li>
                            <strong>Up to 22 hours per charge</strong>
                            <span>Steward Ultra covers a full day of service</span>
                        </li>
                        <li>
                            <strong>Safe on wet floors</strong>
                            <span>Fully enclosed wheels, no slipping or trapped dirt</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Problem */}
            <section className="hm-section">
                <div className="hm-wrap hm-problem-grid">
                    <div className="hm-problem-intro">
                        <h2 className="hm-h2">Running a hotel is hard. Managing staff is harder.</h2>
                        <p className="hm-lede">
                            Every hotel and restaurant owner in India faces staff related problems. Good staff is hard to find, and if you do, retaining them is another set of tasks.
                        </p>
                    </div>
                    <ul className="hm-problem-list">
                        {PROBLEMS.map((p) => (
                            <li key={p.title}>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* How it works: pinned, scroll-controlled */}
            <ScrollFeatures />

            {/* Fleet */}
            <section className="hm-section" id="fleet">
                <div className="hm-wrap">
                    <div className="hm-fleet-head">
                        <h2 className="hm-h2">Five robots for dining, rooms and luggage.</h2>
                        <Link to="/amr" className="hm-btn hm-btn-ink">Compare all robots</Link>
                    </div>

                    <div className="hm-family">
                        <div className="hm-family-head">
                            <h3>The Steward Series</h3>
                            <p>Carry food, drinks and room-service orders.</p>
                        </div>
                        <div className="hm-products steward">
                            {STEWARDS.map((p) => <ProductTile key={p.name} product={p} family="steward" />)}
                        </div>
                    </div>

                    <div className="hm-family">
                        <div className="hm-family-head">
                            <h3>The Bellman&rsquo;s Cart Series</h3>
                            <p>Carry guest luggage from the lobby to the room.</p>
                        </div>
                        <div className="hm-products bellman">
                            {BELLMANS.map((p) => <ProductTile key={p.name} product={p} family="bellman" />)}
                        </div>
                    </div>
                </div>
            </section>

            {/* Fleet dashboard */}
            <section className="hm-section hm-on-marble-2">
                <div className="hm-wrap hm-dash-grid">
                    <div className="hm-dash-copy">
                        <h2 className="hm-h2">Meet NETRA.</h2>
                        <p className="hm-lede">
                            Network Engine for Telemetry and Robotic Administration. NETRA shows your whole team of robots, so a manager always knows what is moving and what is waiting.
                        </p>
                        <CheckList items={DASHBOARD_POINTS} />
                    </div>
                    <div className="hm-frame">
                        <img
                            src="/dashboard.webp"
                            alt="NETRA dashboard with a live floor map, task feed and fleet analytics"
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="hm-section hm-on-ink">
                <div className="hm-wrap">
                    <h2 className="hm-h2">Good for the owner. Good for the team.</h2>
                    <div className="hm-benefit-grid">
                        <div className="hm-benefit">
                            <h3>For the owner</h3>
                            <CheckList items={OWNER_BENEFITS} />
                        </div>
                        <div className="hm-benefit">
                            <h3>For the staff</h3>
                            <CheckList items={STAFF_BENEFITS} />
                        </div>
                    </div>
                </div>
            </section>

            <FAQ items={HOME_FAQ} title="FAQs" />

            {/* Demo request */}
            <section className="hm-section hm-cta" id="demo">
                <div className="hm-wrap hm-cta-grid">
                    <div>
                        <h2 className="hm-h2">See what a robot would save your property.</h2>
                        <p className="hm-lede">
                            Tell us about your hotel or restaurant and we will set up a free demo and work out your monthly savings.
                        </p>
                    </div>

                    <form className="hm-form" onSubmit={handleSubmit}>
                        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                        <div className="hm-form-row">
                            <div className="hm-field">
                                <label htmlFor="demo-name">Your name</label>
                                <input id="demo-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="hm-field">
                                <label htmlFor="demo-phone">Phone number</label>
                                <input id="demo-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} required />
                            </div>
                        </div>
                        <div className="hm-field">
                            <label htmlFor="demo-property">Hotel or restaurant name</label>
                            <input id="demo-property" name="property" type="text" autoComplete="organization" value={form.property} onChange={handleChange} required />
                        </div>
                        <div className="hm-field">
                            <label htmlFor="demo-city">City</label>
                            <input id="demo-city" name="city" type="text" autoComplete="address-level2" value={form.city} onChange={handleChange} required />
                        </div>
                        <button type="submit" className="hm-btn hm-btn-ink" disabled={demo.status === 'sending' || demo.status === 'sent'}>
                            {demo.status === 'sending' ? 'Sending…' : demo.status === 'sent' ? 'Request sent' : 'Book a free demo'}
                        </button>
                        {demo.status === 'sent' && (
                            <p className="hm-sent" role="status">
                                Thanks, {form.name.split(' ')[0]}. We have your details and will be in touch to set up your demo.
                            </p>
                        )}
                        {demo.status === 'error' && (
                            <p className="hm-sent hm-error" role="alert">
                                Something went wrong and your request was not sent. Please try again, or email {FALLBACK_EMAIL}.
                            </p>
                        )}
                    </form>
                </div>
            </section>

            {showROI && <ROICalculator onClose={() => setShowROI(false)} />}
        </div>
    );
}
