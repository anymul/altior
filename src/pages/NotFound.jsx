import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import '../styles/pages.css';

export default function NotFound() {
    return (
        <div className="hm">
            <section className="pg-center">
                <div className="hm-wrap">
                    <div className="pg-code" aria-hidden="true">404</div>
                    <h1>We could not find that page.</h1>
                    <p className="hm-lede">The link may be out of date, or the address may have a typo.</p>
                    <div className="hm-actions">
                        <Link to="/" className="hm-btn hm-btn-primary">Back to home</Link>
                        <Link to="/amr" className="hm-btn hm-btn-ghost">See the robots</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
