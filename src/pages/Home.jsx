import React from 'react';
import img from '../../legacy_site/img.jpeg'; // Ensure this image exists or use a placeholder

export default function Home() {
    return (
        <div className="w-full">
            {/* HERO SECTION */}
            <section className="w-full h-screen flex flex-col items-center justify-center relative z-15 tech-grid overflow-hidden">
                <div className="text-center z-10 px-4">


                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6">
                        {['A', 'L', 'T', 'I', 'O', 'R'].map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent animate-slide-up opacity-0"
                                style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
                            >
                                {letter}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-slate-400 tracking-[0.3em] uppercase mb-12 animate-slide-up-delay">
                        Sapiens Studio
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <a href="/amr" className="px-8 py-4 border border-slate-600 hover:bg-white hover:text-black transition duration-300 font-mono text-sm uppercase tracking-wider">
                            Explore Latest
                        </a>
                        <a href="/contact" className="px-8 py-4 bg-sky-600 text-white hover:bg-sky-500 transition duration-300 font-mono text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(2,132,199,0.3)]">
                            Initiate Contact
                        </a>
                    </div>
                </div>

                {/* Background Ambience */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-900/10 rounded-full blur-[100px]"></div>
                </div>

                {/* Chevron Down to encourage scrolling */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* SPLIT SCREEN CONTENT SECTION */}
            <main className="w-full flex flex-col lg:flex-row min-h-screen">
                <div
                    className="bg-black text-white relative flex flex-col justify-start min-h-screen lg:w-1/2 w-full z-10 pt-40 md:pt-48 pb-20">
                    <div className="px-8 md:px-20">
                        <div className="max-w-xl">
                            <h1 className="text-3xl md:text-5xl leading-tight font-light mb-16 tracking-tight">
                                Entrusting the loop of labor to machines, so the human mind can address its highest calling:
                                <span className="text-sky-400 font-normal italic block mt-3">Creation.</span>
                            </h1>
                            <div className="w-12 h-[1px] bg-slate-800 mb-16"></div>
                            <article
                                className="text-slate-400 font-serif text-lg md:text-xl leading-relaxed space-y-12 text-justify">
                                <p>
                                    The human brain is the most complex processor in the known universe. It is a biological
                                    miracle designed for empathy, abstract reasoning, and rigorous innovation.
                                </p>
                                <p>
                                    Yet, for centuries, we have utilized this infinite potential for finite tasks—waiting
                                    tables, moving crates, and repetitive assembly. We believe this is an error in
                                    civilization’s architecture.
                                </p>
                                <p className="text-slate-200 border-l-2 border-sky-900 pl-6 italic">
                                    A human being is a servant of nature and a vessel for creativity, not a mechanism for
                                    logistics.
                                </p>
                                <p>
                                    At Altior Sapiens Studio, our mission is to correct this imbalance. We build robots to
                                    handle the friction of physical existence, liberating humanity to focus on what actually
                                    matters: building a better world.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Bright Video/Image */}
                <div
                    className="hidden lg:block lg:w-1/2 h-screen sticky top-0 border-l border-slate-800 bg-slate-200 overflow-hidden z-0">
                    {/* VIDEO PLACEHOLDER */}
                    <div
                        className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 relative flex items-center justify-center">
                        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-100 group-hover:opacity-100 transition duration-500">
                            <source src="https://res.cloudinary.com/dv4ncyc1h/video/upload/v1768869734/Generated_File_January_20_2026_-_5_43AM_eu89ki.mp4" type="video/mp4" />
                        </video>
                    </div>
                </div>
            </main>
        </div>
    );
}
