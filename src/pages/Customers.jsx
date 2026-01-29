import React from 'react';

const Customers = () => {
    return (
        <main className="w-full flex flex-col items-center justify-center min-h-screen relative z-10 pt-32 pb-20">

            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-900/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full text-center relative z-20">
                <div
                    className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    <span className="font-mono text-slate-400 text-xs tracking-widest">PARTNERSHIPS</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
                    Trusted by<br />Industry Giants<span className="text-sky-600">.</span>
                </h1>
                <p className="text-slate-400 text-xl font-light leading-relaxed max-w-2xl mx-auto">
                    Powering the logistics backbone of the world's most demanding infrastructure.
                </p>
            </div>

        </main>
    );
};

export default Customers;
