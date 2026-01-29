import React from 'react';

const Investor = () => {
    return (
        <main className="w-full flex flex-col items-center relative z-10 pt-32 pb-20">

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full mb-24 flex flex-col md:flex-row gap-12 items-end">
                <div className="md:w-2/3">
                    <div
                        className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3 py-1 mb-8 rounded-sm">
                        <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                        <span className="font-mono text-slate-400 text-xs tracking-widest">SERIES C</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
                        Scaling<br />Velocity<span className="text-sky-600">.</span>
                    </h1>
                    <p className="text-slate-400 text-xl font-light leading-relaxed max-w-2xl">
                        Altior Sapiens is the fastest growing robotics ecosystem in the hemisphere. We are capitalizing on
                        the $400B market opportunity in autonomous labor.
                    </p>
                </div>
                <div className="md:w-1/3 text-right">
                    <button
                        className="bg-white text-black px-8 py-4 font-bold font-mono uppercase hover:bg-sky-400 transition mb-4 w-full md:w-auto">
                        Download FY25 Deck
                    </button>
                    <div className="text-slate-500 text-xs font-mono">SECURE ACCESS REQUIRED</div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="w-full bg-slate-900 border-y border-slate-800 mb-32">
                <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-800">
                    <div className="p-8 text-center md:text-left">
                        <div className="text-4xl md:text-6xl font-bold text-white mb-2">2.5<span className="text-sky-500">M</span>
                        </div>
                        <div className="text-slate-500 font-mono text-xs uppercase">Safe Operating Hours</div>
                    </div>
                    <div className="p-8 text-center md:text-left">
                        <div className="text-4xl md:text-6xl font-bold text-white mb-2">450<span className="text-sky-500">+</span>
                        </div>
                        <div className="text-slate-500 font-mono text-xs uppercase">Active Deployments</div>
                    </div>
                    <div className="p-8 text-center md:text-left">
                        <div className="text-4xl md:text-6xl font-bold text-white mb-2">300<span className="text-sky-500">%</span>
                        </div>
                        <div className="text-slate-500 font-mono text-xs uppercase">YoY Revenue Growth</div>
                    </div>
                    <div className="p-8 text-center md:text-left">
                        <div className="text-4xl md:text-6xl font-bold text-white mb-2">12</div>
                        <div className="text-slate-500 font-mono text-xs uppercase">Global Patents</div>
                    </div>
                </div>
            </div>

        </main>
    );
};

export default Investor;
