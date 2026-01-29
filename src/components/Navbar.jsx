import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ menuOpen, setMenuOpen, scrolled }) {
    return (
        <nav className="fixed w-full z-[110] px-8 py-8 flex justify-between items-start pointer-events-none">
            <Link
                to="/"
                id="brand-text"
                className={`pointer-events-auto text-xl tracking-[0.2em] font-light uppercase border-b border-transparent transition-all duration-700 text-white hover:text-sky-400
          ${scrolled ? 'opacity-0 -translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'}
        `}
            >
                Altior Sapiens Studio
            </Link>

            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="pointer-events-auto group flex flex-col gap-2 w-8 cursor-pointer relative"
            >
                <div
                    className={`hamburger-line w-full h-[1px] bg-white group-hover:bg-sky-400
            ${menuOpen ? 'rotate-45 translate-y-[5px] translate-x-[5px]' : ''}
          `}
                ></div>
                <div
                    className={`hamburger-line w-full h-[1px] bg-white group-hover:bg-sky-400
            ${menuOpen ? 'opacity-0' : 'opacity-100'}
          `}
                ></div>
                <div
                    className={`hamburger-line w-full h-[1px] bg-white group-hover:bg-sky-400
            ${menuOpen ? '-rotate-45 -translate-y-[5px] translate-x-[5px]' : ''}
          `}
                ></div>
            </button>
        </nav>
    );
}
