import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MenuOverlay from '../components/MenuOverlay';
import Footer from '../components/Footer';
import { Outlet, useLocation } from 'react-router-dom';

export default function RootLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <div className={`font-sans text-white bg-black min-h-screen ${menuOpen ? 'menu-open' : ''}`}>
            <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />
            <MenuOverlay menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
            <Outlet />
            <Footer />
        </div>
    );
}
