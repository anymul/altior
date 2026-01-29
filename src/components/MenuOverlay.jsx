import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function MenuOverlay({ menuOpen, setMenuOpen }) {
    const [activeAccordion, setActiveAccordion] = useState(null);

    const toggleAccordion = (id) => {
        setActiveAccordion(activeAccordion === id ? null : id);
    };

    const handleLinkClick = () => {
        setMenuOpen(false);
        setActiveAccordion(null);
    };

    return (
        <div
            className={`menu-overlay fixed inset-0 bg-zinc-900 z-[100] flex flex-col justify-center pl-12 md:pl-32 w-screen h-screen
        ${menuOpen ? 'menu-open-active' : ''}
      `}
        >
            <div className="flex flex-col gap-6 text-3xl md:text-5xl font-light text-slate-300 z-10 max-w-2xl mt-20">

                {/* Products */}
                <div>
                    <button
                        onClick={() => toggleAccordion('products')}
                        className="hover:text-white transition flex items-center gap-4 group w-full text-left outline-none"
                    >
                        Products
                        <span className={`text-sm text-sky-400 transition transform ${activeAccordion === 'products' ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>↓</span>
                    </button>

                    <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === 'products' ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                        <div className="pl-8 flex flex-col gap-3 text-lg text-slate-500 font-mono border-l border-slate-700 ml-2">
                            <Link to="/amr" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">01 / AMRs</Link>
                            <Link to="/coming-soon" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">02 / Humanoids</Link>
                            <Link to="/coming-soon" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">03 / Actuators</Link>
                        </div>
                    </div>
                </div>

                <Link to="/solutions" onClick={handleLinkClick} className="hover:text-white transition w-fit">Solutions</Link>
                <Link to="/customers" onClick={handleLinkClick} className="hover:text-white transition w-fit">Customers</Link>

                {/* At Studio */}
                <div>
                    <button
                        onClick={() => toggleAccordion('studio')}
                        className="hover:text-white transition flex items-center gap-4 group w-full text-left outline-none"
                    >
                        At Studio
                        <span className={`text-sm text-sky-400 transition transform ${activeAccordion === 'studio' ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>↓</span>
                    </button>

                    <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === 'studio' ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                        <div className="pl-8 flex flex-col gap-3 text-lg text-slate-500 font-mono border-l border-slate-700 ml-2">
                            <Link to="/vision-mission" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">Vision & Mission</Link>
                            <Link to="/ethics" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">Ethics</Link>
                            <Link to="/updates" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">Updates</Link>
                            <Link to="/careers" onClick={handleLinkClick} className="hover:text-sky-300 transition block py-1">Careers</Link>
                        </div>
                    </div>
                </div>

                <Link to="/investors" onClick={handleLinkClick} className="hover:text-white transition w-fit">Investors</Link>
                <Link to="/contact" onClick={handleLinkClick} className="hover:text-sky-400 transition w-fit text-white">Contact</Link>
            </div>

            <div className="absolute bottom-16 right-16 flex flex-col items-center justify-center pointer-events-none opacity-50 hidden md:flex">
                {/* <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Stark_Coat_of_Arms.svg/1200px-Stark_Coat_of_Arms.svg.png"
                    className="w-48 h-48 object-contain animate-levitate drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" alt="Tech Logo" /> */}
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
                    ALTIOR
                </h1>
                <div className="w-24 h-4 bg-black rounded-[100%] blur-md mt-8 animate-shadow-pulse"></div>
            </div>
        </div>
    );
}
