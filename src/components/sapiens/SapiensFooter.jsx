import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/footer.css';

const COLUMNS = [
    {
        heading: 'Robots',
        links: [
            ['All robots', '/amr'],
            ['Customers', '/customers'],
            ['Updates', '/updates'],
        ],
    },
    {
        heading: 'Studio',
        links: [
            ['About us', '/about'],
            ['Vision and mission', '/vision-mission'],
            ['Safety and ethics', '/ethics'],
            ['Careers', '/careers'],
        ],
    },
];

export default function SapiensFooter() {
    return (
        <footer className="sf">
            <div className="sf-wrap">
                <div className="sf-top">
                    <p className="sf-statement">Let robots carry the load, so people can look after guests.</p>
                    <Link to="/contact" className="sf-cta">Talk to our team</Link>
                </div>

                <div className="sf-main">
                    <div className="sf-brand">
                        <Link to="/" className="sf-logo" aria-label="Altior Studios home">
                            <img src="/logo-mark.png" alt="" width="37" height="30" />
                            Altior Studios
                        </Link>
                        <p>Building autonomous machines so humanity can focus on creation.</p>
                        <a
                            className="sf-social"
                            href="https://www.linkedin.com/company/thealtiorstudios"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Altior Studios on LinkedIn (opens in a new tab)"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                            </svg>
                            <span>LinkedIn</span>
                        </a>
                    </div>

                    <nav className="sf-cols" aria-label="Footer">
                        {COLUMNS.map(({ heading, links }) => (
                            <div key={heading}>
                                <h2>{heading}</h2>
                                <ul>
                                    {links.map(([label, to]) => (
                                        <li key={to}><Link to={to}>{label}</Link></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <div>
                            <h2>Contact</h2>
                            <ul>
                                <li><a href="mailto:contact@thealtiorstudio.com">contact@thealtiorstudio.com</a></li>
                                <li>
                                    <address>
                                        302, IIEC IIT Gandhinagar,<br />
                                        Research Park, Gandhinagar, India
                                    </address>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>

                <div className="sf-bottom">
                    <span>&copy; 2026 Altior Studios. All rights reserved.</span>
                    <span>Steward and Bellman service robots</span>
                </div>
            </div>
        </footer>
    );
}
