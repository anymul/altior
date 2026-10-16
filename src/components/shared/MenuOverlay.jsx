import React, { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../../styles/menu.css';

const PRIMARY = [
    { label: 'Home', path: '/' },
    { label: 'Robots', path: '/amr', sub: 'Steward and Bellman' },
    { label: 'Customers', path: '/customers' },
];

const STUDIO = [
    { label: 'About', path: '/about' },
    { label: 'Vision & Mission', path: '/vision-mission' },
    { label: 'Ethics & Safety', path: '/ethics' },
    { label: 'Awards', path: '/updates' },
    { label: 'Careers', path: '/careers' },
];

const EMAIL = 'contact@thealtiorstudio.com';

export default function MenuOverlay({ isOpen, onClose }) {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus({ preventScroll: true });
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKey);
        };
    }, [isOpen, onClose]);

    let step = 0;
    const item = () => ({ '--i': step++ });

    return (
        <div
            className={`mo ${isOpen ? 'is-open' : ''}`}
            inert={!isOpen}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
        >
            <div className="mo-bar">
                <Link to="/" className="mo-logo" onClick={onClose}>
                    <img src="/logo-mark.png" alt="" width="37" height="30" />
                    Altior Studios
                </Link>
                <button type="button" className="mo-close" ref={closeRef} onClick={onClose} aria-label="Close menu">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
            </div>

            <div className="mo-body">
                <nav aria-label="Main">
                    <ul className="mo-primary">
                        {PRIMARY.map(({ label, path, sub }) => (
                            <li key={path} style={item()}>
                                <NavLink to={path} end={path === '/'} onClick={onClose} className="mo-link">
                                    <span>{label}</span>
                                    {sub && <small>{sub}</small>}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <p className="mo-label" style={item()}>The studio</p>
                    <ul className="mo-studio">
                        {STUDIO.map(({ label, path }) => (
                            <li key={path} style={item()}>
                                <NavLink to={path} onClick={onClose} className="mo-link-sm">{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="mo-foot" style={item()}>
                <Link to="/contact" className="mo-cta" onClick={onClose}>Talk to our team</Link>
                <div className="mo-meta">
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <a
                        href="https://www.linkedin.com/company/thealtiorstudios"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Altior Studios on LinkedIn (opens in a new tab)"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
}
