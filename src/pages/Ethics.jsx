import React from 'react';

const Ethics = () => {
    return (
        <main className="w-full flex flex-col items-center relative z-10 pt-32 pb-20">

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full mb-20 text-center">
                <div
                    className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    <span className="font-mono text-slate-400 text-xs tracking-widest">PRINCIPLES</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
                    Ethics & Safety<span className="text-sky-600">.</span>
                </h1>
                <p className="text-slate-400 text-xl font-light leading-relaxed max-w-2xl mx-auto">
                    Power requires control. We embed safety into the silicon itself.
                </p>
            </div>

            {/* The Laws */}
            <div className="max-w-5xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">

                <div className="bg-zinc-900 border border-slate-800 p-8 flex flex-col items-center text-center">
                    <div className="text-6xl font-black text-slate-800 mb-4">I</div>
                    <h3 className="text-white font-bold mb-4">No Harm</h3>
                    <p className="text-slate-400 text-sm">
                        A robot may not injure a human being or, through inaction, allow a human being to come to harm. This
                        is hard-coded into our LIDAR reflex loops.
                    </p>
                </div>

                <div className="bg-zinc-900 border border-slate-800 p-8 flex flex-col items-center text-center">
                    <div className="text-6xl font-black text-slate-800 mb-4">II</div>
                    <h3 className="text-white font-bold mb-4">Obedience</h3>
                    <p className="text-slate-400 text-sm">
                        A robot must obey orders given it by human beings except where such orders would conflict with the
                        First Law. We prioritize verified operator tokens.
                    </p>
                </div>

                <div className="bg-zinc-900 border border-slate-800 p-8 flex flex-col items-center text-center">
                    <div className="text-6xl font-black text-slate-800 mb-4">III</div>
                    <h3 className="text-white font-bold mb-4">Self-Preservation</h3>
                    <p className="text-slate-400 text-sm">
                        A robot must protect its own existence as long as such protection does not conflict with the First
                        or Second Law. Asset longevity is key.
                    </p>
                </div>

            </div>

            {/* The Moral Imperative */}
            <div className="max-w-7xl mx-auto px-8 w-full">
                <h2 className="text-3xl font-light text-white mb-12 border-b border-slate-800 pb-6">The Moral Imperative</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Liberation */}
                    <div className="p-8 border border-slate-800 bg-zinc-900/40 hover:border-sky-600 transition group">
                        <div className="text-sky-500 font-mono text-xs mb-4">01 // LIBERATION</div>
                        <h3 className="text-2xl font-bold text-white mb-4">Liberation of Potential</h3>
                        <p className="text-slate-400 leading-relaxed">
                            The human mind is a vessel for creativity, empathy, and strategic thought—not a mechanism for repetition.
                            By delegating menial labor to machines, we free humanity to pursue its highest calling.
                        </p>
                    </div>

                    {/* Sanctity */}
                    <div className="p-8 border border-slate-800 bg-zinc-900/40 hover:border-sky-600 transition group">
                        <div className="text-sky-500 font-mono text-xs mb-4">02 // SANCTITY</div>
                        <h3 className="text-2xl font-bold text-white mb-4">Sanctity of Life</h3>
                        <p className="text-slate-400 leading-relaxed">
                            No human should risk their physical safety for a paycheck.
                            We send silicon into the fire, the cold, and the dark so that flesh and blood may remain safe.
                        </p>
                    </div>

                    {/* Scarcity */}
                    <div className="p-8 border border-slate-800 bg-zinc-900/40 hover:border-sky-600 transition group">
                        <div className="text-sky-500 font-mono text-xs mb-4">03 // ABUNDANCE</div>
                        <h3 className="text-2xl font-bold text-white mb-4">Eradication of Scarcity</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Robotic labor has a marginal cost that approaches zero.
                            This efficiency enables the democratization of goods and services, paving the way for a post-scarcity civilization.
                        </p>
                    </div>

                    {/* Servitude */}
                    <div className="p-8 border border-slate-800 bg-zinc-900/40 hover:border-sky-600 transition group">
                        <div className="text-sky-500 font-mono text-xs mb-4">04 // DIGNITY</div>
                        <h3 className="text-2xl font-bold text-white mb-4">End of Servitude</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Historically, society has relied on a class of humans to serve others.
                            We are building a new class of servants—made of metal and code—to serve us all equally, ending the era of human servitude.
                        </p>
                    </div>

                </div>
            </div>

        </main>
    );
};

export default Ethics;
