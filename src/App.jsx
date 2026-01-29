import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import AMR from './pages/AMR';
import ComingSoon from './pages/ComingSoon';
import Contact from './pages/Contact';
import Solutions from './pages/Solutions';
import VisionMission from './pages/VisionMission';
import Ethics from './pages/Ethics';
import Careers from './pages/Careers';
import Updates from './pages/Updates';
import Customers from './pages/Customers';
import Investor from './pages/Investor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="amr" element={<AMR />} />
          <Route path="coming-soon" element={<ComingSoon />} />
          <Route path="contact" element={<Contact />} />
          <Route path="investors" element={<Investor />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="vision-mission" element={<VisionMission />} />
          <Route path="ethics" element={<Ethics />} />
          <Route path="careers" element={<Careers />} />
          <Route path="updates" element={<Updates />} />
          <Route path="customers" element={<Customers />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
