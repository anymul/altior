import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import '../styles/pages.css';

export default function ComingSoon() {
    return (
        <div className="hm">
            <section className="pg-center">
                <div className="hm-wrap">
                    <h1>This page is on its way.</h1>
                    <p className="hm-lede">We are still building it. In the meantime, you can look at the robots or talk to our team.</p>
                    <div className="hm-actions">
                        <Link to="/" className="hm-btn hm-btn-primary">Back to home</Link>
                        <Link to="/contact" className="hm-btn hm-btn-ghost">Contact us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
