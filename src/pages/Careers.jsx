import React from 'react';

const Careers = () => {
    return (
        <main className="w-full flex flex-col items-center relative z-10 pt-32 pb-20">

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full mb-20">
                <div className="inline-flex items-center gap-2 border border-sky-400 bg-sky-400/10 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></span>
                    <span className="font-mono text-sky-400 text-xs tracking-widest">HIRING NOW</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-white">
                    Careers<span className="text-sky-600">.</span>
                </h1>
            </div>


            <div className="border border-slate-800 bg-zinc-900/50 p-12 text-center rounded-sm">
                <p className="font-mono text-sky-400 mb-4 animate-pulse">INITIALIZING_HIRING_PROTOCOLS</p>
                <h3 className="text-2xl text-white font-light mb-4">We're Creating Opportunities</h3>
                <p className="text-slate-500 max-w-lg mx-auto">
                    Our HRs are processing new position requirements.
                    Please standby for transmission of updated opportunities.
                </p>
            </div>

        </main>
    );
};

export default Careers;
