import React, { useState, useSyncExternalStore } from 'react';
import { Link, NavLink } from 'react-router-dom';

const ACCENT = '#f5b02e';

function useIsMobile() {
    return useSyncExternalStore(
        (cb) => {
            const mq = window.matchMedia('(max-width: 860px)');
            mq.addEventListener('change', cb);
            return () => mq.removeEventListener('change', cb);
        },
        () => window.matchMedia('(max-width: 860px)').matches,
        () => false
    );
}

export default function SapiensNavbar({ menuOpen, onMenuToggle }) {
    const [mobileDropdown, setMobileDropdown] = useState(null);
    const isMobile = useIsMobile();

    const textMuted = 'rgba(255,255,255,0.62)';

    const headerBg = '#0c2420';

    const headerBorder = '1px solid rgba(255,255,255,0.07)';

    const navLinkStyle = (isActive) => ({
        fontFamily: 'var(--sh-font-body, "Hanken Grotesk", sans-serif)',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: isActive ? ACCENT : textMuted,
        textDecoration: 'none',
        transition: 'color 200ms ease',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    });

    const toggleDropdown = (e, menuName) => {
        if (isMobile) {
            e.preventDefault();
            setMobileDropdown(mobileDropdown === menuName ? null : menuName);
        }
    };

    const closeMobileMenu = () => {
        if (isMobile && menuOpen) {
            onMenuToggle();
            setMobileDropdown(null);
        }
    };

    return (
        <header style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            height: '68px',
            background: headerBg,
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: headerBorder,
            transition: 'background 350ms ease, border-color 350ms ease',
            display: 'flex', alignItems: 'center',
            padding: '0 clamp(1.5rem, 5vw, 3rem)',
            justifyContent: 'space-between',
        }}>

            {/* Logo */}
            <Link to="/" onClick={closeMobileMenu} style={{
                fontFamily: 'var(--sh-font-display, "Bricolage Grotesque", sans-serif)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                textDecoration: 'none',
                letterSpacing: '-0.01em',
                transition: 'opacity 200ms ease',
                zIndex: 101,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
            }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
                <img src="/logo-mark.png" alt="" width="37" height="30" style={{ height: '30px', width: 'auto', display: 'block' }} />
                Altior Studios
            </Link>

            {/* Nav */}
            <nav
                className={`sapiens-nav-menu ${menuOpen ? 'is-open' : ''}`}
                aria-label="Sapiens Studio navigation"
            >
                <NavLink
                    to="/about"
                    style={({ isActive }) => navLinkStyle(isActive)}
                    onClick={closeMobileMenu}
                >
                    About
                </NavLink>

                {/* Products dropdown */}
                <div className="sapiens-dropdown">
                    <span
                        className={`sapiens-trigger ${mobileDropdown === 'products' ? 'active-mobile' : ''}`}
                        onClick={(e) => toggleDropdown(e, 'products')}
                    >
                        Products
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="sapiens-caret">
                            <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <div className={`sapiens-dropdown-menu ${mobileDropdown === 'products' ? 'show-mobile' : ''}`}>
                        <NavLink to="/amr" className="sapiens-dropdown-item" onClick={closeMobileMenu}>
                            <span className="dropdown-item-inner">
                                <span>
                                    <span className="dropdown-item-title">AMR Platform</span>
                                    <span className="dropdown-item-sub">Steward and Bellman service robots</span>
                                </span>
                            </span>
                        </NavLink>
                    </div>
                </div>

                {/* At Studio dropdown */}
                <div className="sapiens-dropdown">
                    <span
                        className={`sapiens-trigger ${mobileDropdown === 'studio' ? 'active-mobile' : ''}`}
                        onClick={(e) => toggleDropdown(e, 'studio')}
                    >
                        At Studio
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="sapiens-caret">
                            <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <div className={`sapiens-dropdown-menu ${mobileDropdown === 'studio' ? 'show-mobile' : ''}`}>
                        {[
                            ['Vision & Mission', '/vision-mission'],
                            ['Ethics', '/ethics'],
                            ['Customers', '/customers'],
                            ['Awards & Updates', '/updates'],
                        ].map(([label, to]) => (
                            <NavLink key={to} to={to} className="sapiens-dropdown-item" onClick={closeMobileMenu}>
                                <span className="dropdown-item-inner">
                                    <span className="dropdown-item-title">{label}</span>
                                </span>
                            </NavLink>
                        ))}
                    </div>
                </div>

                <NavLink
                    to="/careers"
                    style={({ isActive }) => navLinkStyle(isActive)}
                    onClick={closeMobileMenu}
                >
                    Careers
                </NavLink>

                {/* CTA */}
                <Link
                    to="/contact"
                    onClick={closeMobileMenu}
                    style={{
                        background: ACCENT,
                        border: `1px solid ${ACCENT}`,
                        color: '#0c2420',
                        padding: '0.5rem 1.25rem',
                        borderRadius: '999px',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        textDecoration: 'none',
                        transition: 'all 200ms ease',
                        marginTop: isMobile ? '1rem' : '0',
                        whiteSpace: 'nowrap',
                        display: 'inline-block',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#ffc456';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(245,176,46,0.35)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = ACCENT;
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    Contact
                </Link>
            </nav>

            {/* Hamburger */}
            <button
                onClick={onMenuToggle}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                className="sapiens-hamburger"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', zIndex: 101 }}
            >
                <HamburgerIcon open={menuOpen} />
            </button>

            <style>{`
                                .sapiens-nav-menu {
                    display: flex;
                    align-items: center;
                    gap: 2.25rem;
                }

                .sapiens-dropdown {
                    position: relative;
                    padding: 1rem 0;
                }

                .sapiens-trigger {
                    font-family: var(--sh-font-body, 'Hanken Grotesk', sans-serif);
                    font-size: 0.9rem;
                    font-weight: 500;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    color: rgba(255,255,255,0.62);
                    transition: color 200ms ease;
                    user-select: none;
                }
                .sapiens-trigger:hover { color: #ffffff; }

                .sapiens-caret {
                    transition: transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
                    opacity: 0.6;
                }

                /* Dropdown panel — always dark */
                .sapiens-dropdown-menu {
                    position: absolute;
                    top: calc(100% - 6px);
                    left: -12px;
                    background: #123631;
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 6px;
                    padding: 6px 0;
                    min-width: 220px;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(8px);
                    transition: opacity 200ms cubic-bezier(0.16,1,0.3,1),
                                transform 200ms cubic-bezier(0.16,1,0.3,1),
                                visibility 200ms;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                }

                .sapiens-dropdown-item {
                    display: block;
                    padding: 8px 14px;
                    text-decoration: none;
                    transition: background 150ms ease;
                }
                .sapiens-dropdown-item:hover,
                .sapiens-dropdown-item.active {
                    background: rgba(255,255,255,0.04);
                }

                .dropdown-item-inner {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                }
                .dropdown-item-title {
                    display: block;
                    font-family: var(--sh-font-body, 'Hanken Grotesk', sans-serif);
                    font-size: 0.875rem;
                    font-weight: 500;
                    color: #E8ECF2;
                    transition: color 150ms ease;
                }
                .sapiens-dropdown-item:hover .dropdown-item-title { color: #ffffff; }

                .dropdown-item-sub {
                    display: block;
                    font-size: 0.75rem;
                    margin-top: 2px;
                    line-height: 1.4;
                    color: #6B7A94;
                }

                /* Hover reveal — desktop */
                @media (min-width: 861px) {
                    .sapiens-dropdown:hover .sapiens-trigger { color: #ffffff; }
                    .sapiens-dropdown:hover .sapiens-caret { transform: rotate(180deg); opacity: 1; }
                    .sapiens-dropdown:hover .sapiens-dropdown-menu {
                        opacity: 1;
                        visibility: visible;
                        transform: translateY(0);
                    }
                }

                /* Hamburger — hidden on desktop */
                .sapiens-hamburger { display: none; }

                /* Mobile */
                @media (max-width: 860px) {
                    .sapiens-hamburger { display: flex; }

                    .sapiens-nav-menu { display: none; }
                }
            `}</style>
        </header>
    );
}

function HamburgerIcon({ open }) {
    const bar = (type) => ({
        display: 'block',
        width: '20px', height: '1.5px',
        background: '#ffffff',
        borderRadius: '2px',
        transformOrigin: 'center',
        transition: 'transform 300ms ease, opacity 300ms ease',
        transform: open
            ? (type === 'top' ? 'translateY(5px) rotate(45deg)'
                : type === 'bot' ? 'translateY(-5px) rotate(-45deg)' : '')
            : 'none',
        opacity: open && type === 'mid' ? 0 : 1,
        marginBottom: type !== 'bot' ? '4px' : 0,
    });
    return (
        <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={bar('top')} />
            <span style={bar('mid')} />
            <span style={bar('bot')} />
        </span>
    );
}