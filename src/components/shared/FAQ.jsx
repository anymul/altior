import React, { useId, useState } from 'react';

// Every answer stays in the HTML (just visually collapsed), so search engines and AI crawlers can read it.
// Opening one question closes the others, and the panels slide open and shut.
export default function FAQ({ items, title }) {
    const [openIndex, setOpenIndex] = useState(null);
    const baseId = useId();

    return (
        <section className="hm-section hm-on-marble-2">
            <div className="hm-wrap hm-faq-grid">
                <h2 className="hm-h2">{title}</h2>
                <div className="hm-faq">
                    {items.map((item, i) => {
                        const open = openIndex === i;
                        const panelId = `${baseId}-panel-${i}`;
                        return (
                            <div key={item.q} className={`hm-faq-item ${open ? 'is-open' : ''}`}>
                                <h3>
                                    <button
                                        type="button"
                                        className="hm-faq-q"
                                        id={`${baseId}-q-${i}`}
                                        aria-expanded={open}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(open ? null : i)}
                                    >
                                        <span>{item.q}</span>
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </h3>
                                <div id={panelId} role="region" aria-labelledby={`${baseId}-q-${i}`} className="hm-faq-a">
                                    <div className="hm-faq-a-inner">
                                        <p>{item.a}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
