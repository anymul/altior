import React from 'react';
import { Routes, Route } from 'react-router-dom';

import SapiensLayout from './layouts/SapiensLayout';
import NotFound from './pages/NotFound';

import Home from './pages/Home';
import About from './pages/About';
import AMR from './pages/AMR';
import VisionMission from './pages/VisionMission';
import Ethics from './pages/Ethics';
import Careers from './pages/Careers';
import Updates from './pages/Updates';
import Customers from './pages/Customers';
import Contact from './pages/Contact';
import ComingSoon from './pages/ComingSoon';

// The router lives in main.jsx (browser) and entry-server.jsx (build-time prerender).
function App() {
  return (
    <Routes>
      <Route path="/" element={<SapiensLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="amr" element={<AMR />} />
        <Route path="vision-mission" element={<VisionMission />} />
        <Route path="ethics" element={<Ethics />} />
        <Route path="careers" element={<Careers />} />
        <Route path="updates" element={<Updates />} />
        <Route path="customers" element={<Customers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="coming-soon" element={<ComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
