import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFormSubmit, FALLBACK_EMAIL } from '../../lib/web3forms';

const EMPTY_FORM = { name: '', phone: '', property: '', city: '' };
const MAX_QTY = 99;
const CLOSE_MS = 260; // keep in step with em-fade-out / em-pop-out in amr.css

export default function EnquiryModal({ isOpen, ...props }) {
    return isOpen ? <EnquiryDialog {...props} /> : null;
}

function EnquiryDialog({ onClose: onClosed, robots, initialRobot }) {
    // picks: { 'Steward Core': 2, 'Bellman Prime': 1 }. A robot is selected when it has a quantity.
    const [picks, setPicks] = useState(() => (initialRobot ? { [initialRobot]: 1 } : {}));
    const [form, setForm] = useState(EMPTY_FORM);
    const [pickError, setPickError] = useState(false);
    const quote = useFormSubmit('quote');
    const dialogRef = useRef(null);
    const firstFieldRef = useRef(null);
    const [closing, setClosing] = useState(false);
    const closeTimer = useRef(null);

    // Play the exit animation, then tell the parent to unmount the dialog.
    const onClose = useCallback(() => {
        if (closeTimer.current) return;
        setClosing(true);
        closeTimer.current = setTimeout(onClosed, CLOSE_MS);
    }, [onClosed]);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    useEffect(() => {
        const opener = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        firstFieldRef.current?.focus();
        return () => {
            document.body.style.overflow = previousOverflow;
            opener?.focus?.();
        };
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') { onClose(); return; }
            if (e.key !== 'Tab') return;
            const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea');
            if (!focusable?.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const selected = robots.filter((r) => picks[r.fullName] !== undefined);
    const totalUnits = selected.reduce((sum, r) => sum + picks[r.fullName], 0);

    const toggle = (name) => {
        setPickError(false);
        setPicks((p) => {
            const next = { ...p };
            if (next[name] === undefined) next[name] = 1; else delete next[name];
            return next;
        });
    };
    const setQty = (name, value) => {
        const qty = Math.min(MAX_QTY, Math.max(1, Number.parseInt(value, 10) || 1));
        setPicks((p) => ({ ...p, [name]: qty }));
    };
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        if (selected.length === 0) {
            e.preventDefault();
            setPickError(true);
            return;
        }
        quote.submit(e, () => ({
            subject: `Quote request: ${selected.map((r) => `${r.fullName} x${picks[r.fullName]}`).join(', ')}`,
            fields: {
                robots: selected.map((r) => `${r.fullName} x${picks[r.fullName]}`).join(', '),
                total_units: String(totalUnits),
                name: form.name,
                phone: form.phone,
                property: form.property,
                city: form.city,
            },
        }));
    };

    return (
        <div className={`em-overlay ${closing ? 'is-closing' : ''}`} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="em-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="em-title">
                <button type="button" className="em-close" onClick={onClose} aria-label="Close">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>

                <aside className="em-summary" aria-live="polite">
                    <div className="em-summary-title">Your selection</div>
                    {selected.length === 0 ? (
                        <p className="em-summary-empty">No robot selected yet.</p>
                    ) : (
                        <ul className="em-summary-list">
                            {selected.map((r) => (
                                <li key={r.id}>
                                    <img src={r.img} alt="" width="48" height="64" />
                                    <span className="em-summary-name">{r.fullName}</span>
                                    <span className="em-summary-qty">&times; {picks[r.fullName]}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </aside>

                <form className="em-form" onSubmit={handleSubmit}>
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                    <h2 id="em-title">Request a quote</h2>
                    <p className="em-lede">Tell us about your property and we will send a quote and we will schedule a demo.</p>

                    <fieldset className="em-picks" aria-describedby={pickError ? 'em-pick-error' : undefined}>
                        <legend>Robots and quantity</legend>
                        {robots.map((r, i) => {
                            const qty = picks[r.fullName];
                            const on = qty !== undefined;
                            return (
                                <div key={r.id} className={`em-pick ${on ? 'is-on' : ''}`}>
                                    <label className="em-pick-main">
                                        <input
                                            ref={i === 0 ? firstFieldRef : undefined}
                                            type="checkbox"
                                            checked={on}
                                            onChange={() => toggle(r.fullName)}
                                        />
                                        <span>
                                            <b>{r.fullName}</b>
                                            <small>{r.tagline}</small>
                                        </span>
                                    </label>
                                    <div className="em-qty">
                                        <button type="button" aria-label={`Decrease quantity of ${r.fullName}`} disabled={!on || qty <= 1} onClick={() => setQty(r.fullName, qty - 1)}>&minus;</button>
                                        <input
                                            type="number"
                                            min="1"
                                            max={MAX_QTY}
                                            value={on ? qty : ''}
                                            placeholder="0"
                                            disabled={!on}
                                            aria-label={`Quantity of ${r.fullName}`}
                                            onChange={(e) => setQty(r.fullName, e.target.value)}
                                        />
                                        <button type="button" aria-label={`Increase quantity of ${r.fullName}`} disabled={!on || qty >= MAX_QTY} onClick={() => setQty(r.fullName, qty + 1)}>+</button>
                                    </div>
                                </div>
                            );
                        })}
                        {pickError && <p id="em-pick-error" className="em-note em-sent em-error" role="alert">Choose at least one robot.</p>}
                    </fieldset>

                    <div className="em-row">
                        <div className="em-field">
                            <label htmlFor="em-name">Your name</label>
                            <input id="em-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} required />
                        </div>
                        <div className="em-field">
                            <label htmlFor="em-phone">Phone number</label>
                            <input id="em-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="em-field">
                        <label htmlFor="em-property">Hotel or restaurant name</label>
                        <input id="em-property" name="property" type="text" autoComplete="organization" value={form.property} onChange={handleChange} required />
                    </div>
                    <div className="em-field">
                        <label htmlFor="em-city">City</label>
                        <input id="em-city" name="city" type="text" autoComplete="address-level2" value={form.city} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="hm-btn hm-btn-primary" disabled={quote.status === 'sending' || quote.status === 'sent'}>
                        {quote.status === 'sending' ? 'Sending…' : quote.status === 'sent' ? 'Request sent' : 'Send quote request'}
                    </button>
                    {quote.status === 'sent' && (
                        <p className="em-note em-sent" role="status">
                            Thanks, {form.name.split(' ')[0]}. We have your request for {totalUnits} {totalUnits === 1 ? 'robot' : 'robots'} and will send a quote shortly.
                        </p>
                    )}
                    {quote.status === 'error' && (
                        <p className="em-note em-sent em-error" role="alert">
                            Something went wrong and your request was not sent. Please try again, or email {FALLBACK_EMAIL}.
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}
