import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SapiensNavbar from '../components/sapiens/SapiensNavbar';
import SapiensFooter from '../components/sapiens/SapiensFooter';
import MenuOverlay from '../components/shared/MenuOverlay';
import '../styles/sapiens.css';
import { applySeo } from '../seo/seo';

export default function SapiensLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    applySeo(location.pathname);
  }, [location]);

  return (
    <div className="sapiens-root">
      <SapiensNavbar
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
      />
      <MenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
      <main>
        <Outlet />
      </main>
      <SapiensFooter />
    </div>
  );
}